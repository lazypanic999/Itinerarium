// Itinerarium push notifications. A new row in trip_events calls this function (through pg_net) with the
// event id; it tells the trip's other members through Firebase Cloud Messaging.
//
// Needs one secret: FCM_SERVICE_ACCOUNT, the Firebase service account JSON
// (Firebase console > Project settings > Service accounts > Generate new private key), set in
// Supabase > Edge Functions > Secrets. SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.
//
// The caller only names an event; everything else is read from the database, an event is sent at most
// once (notified_at) and only while it is fresh, so a stray call cannot make up or repeat a message.
import { createClient } from 'npm:@supabase/supabase-js@2';

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });

type Lang = 'tr' | 'en';
const TEXT: Record<string, Record<Lang, (who: string, i: Record<string, unknown>) => string>> = {
  item_added: { tr: (w, i) => (Number(i.count) > 1 ? `${w} ${i.count} aktivite ekledi` : `${w} ekledi: ${i.title || 'aktivite'}`), en: (w, i) => (Number(i.count) > 1 ? `${w} added ${i.count} activities` : `${w} added ${i.title || 'an activity'}`) },
  item_removed: { tr: (w, i) => `${w} kaldırdı: ${i.title || 'aktivite'}`, en: (w, i) => `${w} removed ${i.title || 'an activity'}` },
  item_done: { tr: (w, i) => `${w} tamamladı: ${i.title || 'aktivite'}`, en: (w, i) => `${w} finished ${i.title || 'an activity'}` },
  expense_added: { tr: (w, i) => `${w} harcama ekledi: ${i.note || ''} ${i.amount ? `(${i.amount} ${i.cur || ''})` : ''}`.trim(), en: (w, i) => `${w} added an expense: ${i.note || ''} ${i.amount ? `(${i.amount} ${i.cur || ''})` : ''}`.trim() },
  poll_created: { tr: (w, i) => `${w} oylama başlattı: ${i.q || ''}. Oyunu ver!`, en: (w, i) => `${w} started a poll: ${i.q || ''}. Cast your vote!` },
  poll_closed: { tr: (_w, i) => `Oylama bitti: ${i.q || ''}${i.winner ? ' → ' + i.winner : ''}`, en: (_w, i) => `Poll closed: ${i.q || ''}${i.winner ? ' → ' + i.winner : ''}` },
  comment_added: { tr: (w, i) => `${w}${i.title ? ' (' + i.title + ')' : ''}: “${i.text || ''}”`, en: (w, i) => `${w}${i.title ? ' on ' + i.title : ''}: “${i.text || ''}”` },
  task_added: { tr: (w, i) => `${w} listeye ekledi: ${i.text || ''}`, en: (w, i) => `${w} added to the list: ${i.text || ''}` },
  task_done: { tr: (w, i) => `${w} tamamladı: ${i.text || ''}`, en: (w, i) => `${w} ticked off: ${i.text || ''}` },
  member_joined: { tr: (w) => `${w} plana katıldı`, en: (w) => `${w} joined the trip` },
  member_left: { tr: (w) => `${w} plandan ayrıldı`, en: (w) => `${w} left the trip` },
};

// --- Google OAuth for FCM: a short-lived token from the service account (RS256 JWT, Web Crypto) ---
let cached: { token: string; exp: number } | null = null;
const b64url = (data: ArrayBuffer | string) => {
  const bytes = typeof data === 'string' ? new TextEncoder().encode(data) : new Uint8Array(data);
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};
async function accessToken(sa: { client_email: string; private_key: string }) {
  if (cached && cached.exp > Date.now() + 60_000) return cached.token;
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = b64url(JSON.stringify({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/firebase.messaging', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, '').replace(/\s+/g, '');
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(`${head}.${claims}`));
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${head}.${claims}.${b64url(sig)}` }),
  });
  const json = await res.json();
  if (!json.access_token) throw new Error('token: ' + JSON.stringify(json).slice(0, 200));
  cached = { token: json.access_token, exp: Date.now() + json.expires_in * 1000 };
  return cached.token;
}

Deno.serve(async (req) => {
  try {
    const { event } = await req.json();
    if (!Number.isInteger(event)) return new Response('bad request', { status: 400 });

    // Claim the event: only a fresh, not yet notified one goes out, and only once.
    const fresh = new Date(Date.now() - 5 * 60_000).toISOString();
    const { data: ev } = await db.from('trip_events').update({ notified_at: new Date().toISOString() })
      .eq('id', event).is('notified_at', null).gt('created_at', fresh).select('*').maybeSingle();
    if (!ev || !TEXT[ev.kind]) return new Response('skip');

    const raw = Deno.env.get('FCM_SERVICE_ACCOUNT');
    if (!raw) return new Response('no FCM_SERVICE_ACCOUNT secret', { status: 503 });
    const sa = JSON.parse(raw);

    const [{ data: members }, { data: trip }, { data: actor }] = await Promise.all([
      db.from('trip_members').select('user_id').eq('trip_id', ev.trip_id),
      db.from('trips').select('place').eq('id', ev.trip_id).maybeSingle(),
      ev.actor ? db.from('profiles').select('display_name').eq('id', ev.actor).maybeSingle() : Promise.resolve({ data: null }),
    ]);
    const others = (members || []).map((m) => m.user_id).filter((id) => id !== ev.actor);
    if (!others.length) return new Response('nobody');
    const { data: tokens } = await db.from('push_tokens').select('token, lang, muted').in('user_id', others);

    const name = (actor && actor.display_name) || '?';
    const place = (trip && trip.place) || {};
    const access = await accessToken(sa);
    let sent = 0;
    for (const t of tokens || []) {
      if ((t.muted || []).includes(ev.trip_id)) continue;
      const lang: Lang = t.lang === 'en' ? 'en' : 'tr';
      const city = (place.name && (place.name[lang] || place.name.tr || place.name.en)) || 'Itinerarium';
      const res = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${access}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: {
            token: t.token,
            notification: { title: city, body: TEXT[ev.kind][lang](name, ev.info || {}).slice(0, 180) },
            data: { trip: ev.trip_id, kind: ev.kind },
            // One notification per trip on the device: a newer one replaces the older.
            android: { priority: 'high', notification: { tag: ev.trip_id, channel_id: 'team' } },
          },
        }),
      });
      if (res.ok) sent++;
      else if (res.status === 404) {
        // The app was uninstalled or the token rotated: forget it.
        if (/UNREGISTERED/.test(await res.text())) await db.from('push_tokens').delete().eq('token', t.token);
      }
    }
    return new Response(JSON.stringify({ sent }), { headers: { 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(String(e).slice(0, 300), { status: 500 });
  }
});
