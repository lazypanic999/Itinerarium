/* Accounts: optional Google sign-in through Supabase. Without signing in the app works as before (guest mode),
   with everything on the device. The Supabase URL and anon key are public values set in runtime-config.js;
   what each user may read or change is enforced by the row level security rules in supabase/migrations. */
const Auth = (() => {
  let client = null;
  let session = null;
  let lastUserId = null;
  // True only right after the user signs in (not when a saved session is restored), so the welcome shows once.
  let fresh = /[?&]code=/.test(location.search);
  const listeners = new Set();

  function config() {
    return {
      url: window.ITINERARIUM_SUPABASE_URL || '',
      key: window.ITINERARIUM_SUPABASE_ANON_KEY || '',
      google: window.ITINERARIUM_GOOGLE_WEB_CLIENT_ID || ''
    };
  }
  // window.__itinerariumSupabase lets the browser tests plug in a stand-in client.
  function configured() { const c = config(); return !!(window.__itinerariumSupabase || (c.url && c.key && window.supabase)); }

  function emit() {
    const id = user() ? user().id : null;
    if (id === lastUserId) return;
    lastUserId = id;
    listeners.forEach((fn) => { try { fn(user()); } catch (e) { console.error(e); } });
  }

  function init() {
    if (!configured() || client) return;
    const c = config();
    client = window.__itinerariumSupabase || window.supabase.createClient(c.url, c.key, {
      auth: {
        storageKey: 'itinerarium-auth', // cleared together with everything else by "Delete all my data"
        flowType: 'pkce',               // ?code= in the query string, so the hash router is left alone
        detectSessionInUrl: !Native.isApp(),
        persistSession: true,
        autoRefreshToken: true
      }
    });
    // Supabase calls must not run inside this callback, so listeners are notified on the next tick.
    client.auth.onAuthStateChange((_event, s) => { session = s; setTimeout(emit, 0); });
    client.auth.getSession().then(({ data }) => { session = data && data.session; emit(); }).catch(() => null);
  }

  function user() { return session && session.user ? session.user : null; }
  function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

  function randomHex(bytes) {
    const a = new Uint8Array(bytes);
    crypto.getRandomValues(a);
    return [...a].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  async function sha256hex(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  // Android uses the system Google account picker and hands Supabase the ID token; the web redirects to Google.
  async function signIn() {
    const A = t('account');
    if (!client) { toast(A.notConfigured); return false; }
    const social = Native.isApp() && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SocialLogin;
    fresh = true;
    try {
      if (social) {
        await social.initialize({ google: { webClientId: config().google } });
        const rawNonce = randomHex(24);
        const res = await social.login({ provider: 'google', options: { scopes: ['email', 'profile'], nonce: await sha256hex(rawNonce) } });
        const token = res && res.result && res.result.idToken;
        if (!token) throw new Error('no id token');
        const { error } = await client.auth.signInWithIdToken({ provider: 'google', token, nonce: rawNonce });
        if (error) throw error;
      } else {
        const { error } = await client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } });
        if (error) throw error;
      }
      return true;
    } catch (e) {
      if (!/cancel/i.test(String(e && (e.message || e)))) toast(A.failed);
      return false;
    }
  }

  async function signOut() {
    if (!client) return;
    try {
      const social = Native.isApp() && window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.SocialLogin;
      if (social) await social.logout({ provider: 'google' }).catch(() => null);
      await client.auth.signOut({ scope: 'local' });
    } catch { /* the local session is dropped either way */ }
    session = null;
    emit();
  }

  // Google Play and KVKK both require that an account can be deleted from inside the app.
  async function deleteAccount() {
    if (!client || !user()) return false;
    // The photo goes first, through Storage (the database may not delete stored files directly).
    await client.storage.from('avatars').remove([`${user().id}/avatar.jpg`]).catch(() => null);
    const { error } = await client.rpc('delete_my_account');
    if (error) { toast(t('account').failed); return false; }
    if (typeof Sync !== 'undefined') Sync.detachAll();
    await signOut();
    toast(t('account').deleted);
    return true;
  }

  function takeFresh() { const f = fresh; fresh = false; return f; }

  return { init, configured, takeFresh, client: () => client, user, onChange, signIn, signOut, deleteAccount };
})();
