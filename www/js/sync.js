/* Keeps a signed-in user's trips in their account and shares trips between friends.
   Each trip is one row in `trips` (dates, place, notes and the rest in `meta`) and one row per activity in
   `trip_items`, so two people editing different activities never overwrite each other. Photos and journal
   entries stay on the device. Edits are pushed shortly after they happen; other members' edits arrive through
   Supabase Realtime and the open screen is redrawn. A trip's local copy carries `cloud`:
   { id, uid (the account on this device), role, members, snap (last synced item JSON by id), dates, meta }. */
const Sync = (() => {
  let user = null;
  const queues = {};
  const timers = {};
  const channels = {};
  const present = {};
  let viewingId = null;
  let renderTimer = null;

  const db = () => Auth.client();
  const sig = (v) => JSON.stringify(v);
  const linked = (trip) => !!(user && trip && trip.cloud && trip.cloud.uid === user.id);
  const syncable = (trip) => !!(user && trip && (!trip.cloud || trip.cloud.uid === user.id));

  function metaOf(trip) {
    return {
      title: trip.title || '', notes: trip.notes || '', prefs: trip.prefs || null,
      flights: trip.flights || [], reservations: trip.reservations || [],
      budgetDaily: trip.budgetDaily || null
    };
  }
  // Expenses, polls, votes, comments, attendance, tasks and availability travel as one row each.
  function entriesOf(trip) {
    const rows = {};
    (trip.expenses || []).forEach((x) => { const { home, by, ...data } = x; rows[x.id] = { id: x.id, kind: 'expense', data }; });
    Object.entries((trip.team && trip.team.entries) || {}).forEach(([id, e]) => { rows[id] = { id, kind: e.kind, data: e.data }; });
    return rows;
  }
  function rowOf(act, day, pos) {
    const { photo, by, ...data } = act;
    return { id: act.id, day, pos, data };
  }
  function rowsOf(trip) {
    const rows = {};
    trip.days.forEach((d) => d.activities.forEach((a, i) => { rows[a.id] = rowOf(a, d.date, i); }));
    return rows;
  }
  function tripSig(trip) { return sig([trip.place, trip.days.map((d) => [d.date, d.activities.map(({ photo, ...a }) => a)]), metaOf(trip), (trip.cloud && trip.cloud.members) || [], entriesOf(trip)]); }

  // One operation at a time per trip, so a push and a pull never interleave.
  function enqueue(key, job) {
    const run = (queues[key] || Promise.resolve()).then(job, job);
    queues[key] = run.catch(() => null);
    return run;
  }

  /* ---------- pushing local edits ---------- */
  async function push(trip) {
    if (!syncable(trip) || !db()) return;
    if (!trip.cloud) {
      const id = crypto.randomUUID();
      const { error } = await db().from('trips').insert({ id, owner_id: user.id, place: trip.place, dates: trip.days.map((d) => d.date), meta: metaOf(trip) });
      if (error) throw error;
      trip.cloud = { id, uid: user.id, role: 'owner', members: [], snap: {}, dates: sig(trip.days.map((d) => d.date)), meta: sig(metaOf(trip)) };
      Store.save();
    }
    const c = trip.cloud;
    const dates = trip.days.map((d) => d.date), meta = metaOf(trip);
    if (sig(dates) !== c.dates || sig(meta) !== c.meta) {
      const { error } = await db().from('trips').update({ dates, meta, place: trip.place }).eq('id', c.id);
      if (error) throw error;
      c.dates = sig(dates); c.meta = sig(meta);
    }
    const rows = rowsOf(trip);
    const changed = Object.values(rows).filter((r) => c.snap[r.id] !== sig(r));
    const gone = Object.keys(c.snap).filter((id) => !rows[id]);
    if (changed.length) {
      const { error } = await db().from('trip_items').upsert(changed.map((r) => ({ trip_id: c.id, ...r, deleted: false })), { onConflict: 'trip_id,id' });
      if (error) throw error;
      changed.forEach((r) => { c.snap[r.id] = sig(r); });
    }
    if (gone.length) {
      const { error } = await db().from('trip_items').update({ deleted: true }).eq('trip_id', c.id).in('id', gone);
      if (error) throw error;
      gone.forEach((id) => { delete c.snap[id]; });
    }
    c.esnap = c.esnap || {};
    const entries = entriesOf(trip);
    const eChanged = Object.values(entries).filter((r) => c.esnap[r.id] !== sig(r));
    const eGone = Object.keys(c.esnap).filter((id) => !entries[id]);
    if (eChanged.length) {
      const { error } = await db().from('trip_entries').upsert(eChanged.map((r) => ({ trip_id: c.id, ...r, deleted: false })), { onConflict: 'trip_id,id' });
      if (error) throw error;
      eChanged.forEach((r) => { c.esnap[r.id] = sig(r); });
    }
    if (eGone.length) {
      const { error } = await db().from('trip_entries').update({ deleted: true }).eq('trip_id', c.id).in('id', eGone);
      if (error) throw error;
      eGone.forEach((id) => { delete c.esnap[id]; });
    }
    c.dirty = false;
    Store.save();
  }

  function changed(trip) {
    if (!syncable(trip)) return;
    if (trip.cloud) trip.cloud.dirty = true;
    clearTimeout(timers[trip.id]);
    timers[trip.id] = setTimeout(() => enqueue(trip.id, () => push(trip)).catch(() => null), 700);
  }
  function flush(trip) {
    clearTimeout(timers[trip.id]);
    return enqueue(trip.id, () => push(trip));
  }

  /* ---------- pulling the shared state ---------- */
  async function pull(trip) {
    if (!linked(trip)) return false;
    const c = trip.cloud;
    const [tr, it, mem, en] = await Promise.all([
      db().from('trips').select('*').eq('id', c.id).maybeSingle(),
      db().from('trip_items').select('*').eq('trip_id', c.id),
      db().from('trip_members').select('user_id, role, joined_at').eq('trip_id', c.id),
      db().from('trip_entries').select('*').eq('trip_id', c.id)
    ]);
    if (tr.error || it.error || mem.error) throw tr.error || it.error || mem.error;
    const entryRows = en.error ? null : (en.data || []);
    if (!tr.data) { lost(trip); return false; }
    const ids = (mem.data || []).map((m) => m.user_id);
    const pr = ids.length ? await db().from('profiles').select('id, display_name, avatar_url, color').in('id', ids) : { data: [] };
    const people = Object.fromEntries((pr.data || []).map((p) => [p.id, p]));
    const before = tripSig(trip);
    apply(trip, tr.data, it.data || [], (mem.data || []).map((m) => ({
      id: m.user_id, role: m.role,
      name: (people[m.user_id] && people[m.user_id].display_name) || '?',
      avatar: (people[m.user_id] && people[m.user_id].avatar_url) || '',
      color: (people[m.user_id] && people[m.user_id].color) || Profile.COLORS[0]
    })), entryRows);
    Store.save();
    return before !== tripSig(trip);
  }

  // Rebuilds the local trip from the server rows, keeping device-only bits (photos) by activity id.
  function apply(trip, row, items, members, entryRows) {
    const photos = {};
    (trip.days || []).forEach((d) => d.activities.forEach((a) => { if (a.photo) photos[a.id] = a.photo; }));
    const dates = Array.isArray(row.dates) && row.dates.length ? row.dates : (trip.days || []).map((d) => d.date);
    const byDay = Object.fromEntries(dates.map((d) => [d, []]));
    const live = items.filter((i) => !i.deleted).sort((a, b) => a.pos - b.pos);
    for (const i of live) (byDay[i.day] || byDay[dates[dates.length - 1]]).push(i);
    const c = trip.cloud;
    c.snap = {};
    trip.days = dates.map((date) => ({
      date,
      activities: byDay[date].map((i) => {
        const act = { ...i.data, id: i.id };
        c.snap[i.id] = sig(rowOf(act, i.day, i.pos));
        if (i.added_by) act.by = i.added_by;
        if (photos[i.id]) act.photo = photos[i.id];
        return act;
      })
    }));
    // Positions are re-read from the order above, so a snap entry only matches if day and pos also match.
    trip.days.forEach((d) => d.activities.forEach((a, i) => { c.snap[a.id] = sig(rowOf(a, d.date, i)); }));
    const m = row.meta || {};
    trip.place = row.place || trip.place;
    trip.title = m.title || ''; trip.notes = m.notes || ''; trip.prefs = m.prefs || trip.prefs;
    trip.flights = m.flights || []; trip.reservations = m.reservations || [];
    trip.budgetDaily = m.budgetDaily || null;
    if (entryRows) applyEntries(trip, entryRows, m.expenses);
    c.dates = sig(dates); c.meta = sig(metaOf(trip));
    c.members = members.sort((a, b) => (b.role === 'owner') - (a.role === 'owner'));
    c.role = (members.find((x) => x.id === user.id) || {}).role || c.role;
    c.syncedAt = Date.now();
    if (!trip.createdAt) trip.createdAt = Date.parse(row.created_at) || Date.now();
    trip.updatedAt = Date.parse(row.updated_at) || Date.now();
  }

  // Shared entries from the server, keeping each expense's converted amount from this device.
  function applyEntries(trip, rows, legacyExpenses) {
    const c = trip.cloud;
    const homeById = Object.fromEntries((trip.expenses || []).map((x) => [x.id, x.home]));
    const live = rows.filter((r) => !r.deleted);
    const exp = live.filter((r) => r.kind === 'expense');
    c.esnap = {};
    trip.expenses = exp.map((r) => {
      const x = { ...r.data, id: r.id, by: r.added_by };
      if (homeById[r.id] != null) x.home = homeById[r.id];
      return x;
    }).sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    exp.forEach((r) => { c.esnap[r.id] = sig({ id: r.id, kind: 'expense', data: r.data }); });
    // Trips shared before expenses had their own rows kept them in meta; those move over on the next push.
    if (!exp.length && Array.isArray(legacyExpenses) && legacyExpenses.length) trip.expenses = legacyExpenses;
    trip.team = trip.team || {};
    trip.team.entries = {};
    live.filter((r) => r.kind !== 'expense').forEach((r) => {
      trip.team.entries[r.id] = { kind: r.kind, data: r.data, by: r.added_by, at: Date.parse(r.updated_at) || 0 };
      c.esnap[r.id] = sig({ id: r.id, kind: r.kind, data: r.data });
    });
    // entriesOf strips `by`/`home` from expenses, so the snapshot must match that shape exactly.
    trip.expenses.forEach((x) => { if (c.esnap[x.id]) { const { home, by, ...data } = x; c.esnap[x.id] = sig({ id: x.id, kind: 'expense', data }); } });
  }

  // The latest activity feed of a shared trip, newest first.
  async function events(trip, limit = 60) {
    if (!linked(trip)) return [];
    const { data, error } = await db().from('trip_events').select('*').eq('trip_id', trip.cloud.id).order('id', { ascending: false }).limit(limit);
    return error ? [] : data;
  }

  // The trip was deleted or this user was removed from it.
  function lost(trip) {
    unsubscribe(trip.cloud.id);
    Store.removeTrip(trip.id, { local: true });
    toast(t('share').gone);
    if (location.hash.startsWith('#/trip/' + trip.id)) Router.go('', true);
    else if (!location.hash || location.hash === '#/') Router.render();
  }

  function refresh(trip) {
    return enqueue(trip.id, async () => {
      if (trip.cloud && trip.cloud.dirty) await push(trip);
      return pull(trip);
    });
  }

  /* ---------- realtime ---------- */
  function subscribe(trip) {
    const c = trip.cloud;
    if (!c || channels[c.id] || !db().channel) return;
    let debounce = null;
    const onChange = (payload) => {
      const who = payload && payload.new && payload.new.updated_by;
      clearTimeout(debounce);
      debounce = setTimeout(async () => {
        const local = Store.trip(trip.id);
        if (!local) return;
        const moved = await refresh(local).catch(() => false);
        if (moved && who && who !== user.id) {
          const m = (local.cloud.members || []).find((x) => x.id === who);
          if (m && viewingId === local.id) toast(t('share').live(m.name));
        }
        if (moved) redraw(local);
      }, 350);
    };
    const ch = db().channel('trip-' + c.id, { config: { presence: { key: user.id } } })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'trip_items', filter: `trip_id=eq.${c.id}` }, onChange)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'trips', filter: `id=eq.${c.id}` }, onChange)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'trip_members', filter: `trip_id=eq.${c.id}` }, onChange)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'trip_entries', filter: `trip_id=eq.${c.id}` }, onChange)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'trip_events', filter: `trip_id=eq.${c.id}` }, () => { window.dispatchEvent(new CustomEvent('itinerarium:feed', { detail: trip.id })); })
      .on('presence', { event: 'sync' }, () => {
        present[c.id] = Object.keys(ch.presenceState() || {});
        paintPresence(trip);
      });
    ch.subscribe((status) => { if (status === 'SUBSCRIBED' && viewingId === trip.id) ch.track({ at: Date.now() }); });
    channels[c.id] = ch;
  }
  function unsubscribe(cloudId) {
    const ch = channels[cloudId];
    if (!ch) return;
    delete channels[cloudId];
    try { db().removeChannel(ch); } catch { /* already closed */ }
  }

  // Presence: members see who has the same trip open right now.
  function viewing(trip) {
    if ((trip ? trip.id : null) === viewingId) return;
    const prev = viewingId && Store.trip(viewingId);
    if (prev && prev.cloud && channels[prev.cloud.id] && (!trip || prev.id !== trip.id)) channels[prev.cloud.id].untrack().catch(() => null);
    viewingId = trip ? trip.id : null;
    if (trip && linked(trip)) {
      const ch = channels[trip.cloud.id];
      if (ch) ch.track({ at: Date.now() }).catch(() => null);
      refresh(trip).then((moved) => { if (moved) redraw(trip); }).catch(() => null);
    }
  }
  function paintPresence(trip) {
    const here = new Set(present[trip.cloud.id] || []);
    document.querySelectorAll(`.members-strip[data-trip="${trip.id}"] [data-member]`).forEach((el) => {
      el.classList.toggle('here', here.has(el.dataset.member) && el.dataset.member !== (user && user.id));
    });
  }

  // Redraws the open trip unless the user is typing or has a sheet open; then it waits for them.
  function redraw(trip) {
    clearTimeout(renderTimer);
    const onTrip = location.hash.startsWith('#/trip/' + trip.id);
    const onHome = !location.hash || location.hash === '#/' || location.hash === '#';
    if (!onTrip && !onHome) return;
    const ae = document.activeElement;
    const busy = Sheet.isOpen() || (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName));
    if (busy) { renderTimer = setTimeout(() => redraw(trip), 1500); return; }
    const y = window.scrollY;
    Router.render();
    window.scrollTo(0, y);
  }

  /* ---------- signing in and out ---------- */
  async function start(u) {
    Object.keys(channels).forEach(unsubscribe);
    user = u;
    if (!u || !db()) return;
    // Trips made as a guest move into the account.
    for (const trip of Store.trips()) if (!trip.cloud) await enqueue(trip.id, () => push(trip)).catch(() => null);
    const { data: rows, error } = await db().from('trip_members').select('trip_id, role').eq('user_id', u.id);
    if (error) return;
    const ids = new Set(rows.map((r) => r.trip_id));
    const local = Object.fromEntries(Store.trips().filter((tr) => tr.cloud).map((tr) => [tr.cloud.id, tr]));
    for (const r of rows) {
      let trip = local[r.trip_id];
      if (!trip) trip = placeholder(r.trip_id, r.role);
      await refresh(trip).catch(() => null);
      if (Store.trip(trip.id)) subscribe(trip);
    }
    for (const trip of Store.trips()) {
      if (linked(trip) && !ids.has(trip.cloud.id)) Store.removeTrip(trip.id, { local: true });
    }
    Badges.check(true);
    if (!location.hash || location.hash === '#/' || location.hash.startsWith('#/profile')) Router.render();
  }

  function placeholder(cloudId, role) {
    const trip = { id: cloudId, place: { name: { tr: '…', en: '…' }, lat: 0, lon: 0 }, title: '', days: [], flights: [], reservations: [], notes: '', createdAt: Date.now(), updatedAt: Date.now(), cloud: { id: cloudId, uid: user.id, role, members: [], snap: {}, dates: '', meta: '' } };
    Store.put(trip);
    return trip;
  }

  // After deleting the account: the copies on this device become plain local trips again.
  function detachAll() {
    Object.keys(channels).forEach(unsubscribe);
    for (const trip of Store.trips()) if (trip.cloud) delete trip.cloud;
    Store.save();
  }

  /* ---------- sharing ---------- */
  async function share(trip) {
    const S = t('share');
    if (!Auth.configured()) { toast(t('account').notConfigured); return; }
    if (!user) {
      Sheet.open({
        title: S.together,
        body: `<p class="tool-note">${escapeHtml(S.needSignIn)}</p><button class="btn google block" id="shSignIn"><span class="g-mark" aria-hidden="true">G</span><span>${t('account').signIn}</span></button>`,
        render(sheet) { sheet.querySelector('#shSignIn').addEventListener('click', () => { Sheet.close(); Auth.signIn(); }); }
      });
      return;
    }
    Sheet.open({
      title: S.together,
      className: 'share-sheet',
      body: `<p class="tool-note">${escapeHtml(S.togetherInfo)}</p><div class="invite-box"><p class="near-loading">…</p></div><div class="members-box"></div>`,
      async render(sheet) {
        const box = sheet.querySelector('.invite-box');
        try {
          await flush(trip);
          const { data: code, error } = await db().rpc('create_invite', { t: trip.cloud.id });
          if (error) throw error;
          const city = cityName(trip.place);
          box.innerHTML = `
            <p class="pf-label">${S.code}</p>
            <p class="invite-code" aria-label="${escapeHtml(S.code)}">${escapeHtml(code.slice(0, 4))}<span>${escapeHtml(code.slice(4))}</span></p>
            <p class="tool-note">${escapeHtml(S.expires)}</p>
            <div class="row-btns">
              <button class="btn" id="shCopy">${icon('key')}<span>${S.copy}</span></button>
              <button class="btn primary" id="shSend">${icon('share')}<span>${S.send}</span></button>
            </div>`;
          box.querySelector('#shCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(code); toast(S.copied); } catch { /* clipboard blocked */ } });
          box.querySelector('#shSend').addEventListener('click', async () => {
            const text = S.message(city, code);
            const plug = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;
            try {
              if (Native.isApp() && plug) await plug.share({ title: 'Itinerarium', text });
              else if (navigator.share) await navigator.share({ title: 'Itinerarium', text });
              else { await navigator.clipboard.writeText(text); toast(S.copied); }
            } catch { /* share dismissed */ }
          });
          await refresh(trip).catch(() => null);
          subscribe(trip);
          membersList(sheet.querySelector('.members-box'), trip);
          if (typeof Push !== 'undefined') Push.enable(true);
        } catch {
          box.innerHTML = `<p class="empty">${escapeHtml(t('account').offline)}</p>`;
        }
      }
    });
  }

  function membersList(box, trip) {
    const S = t('share');
    const c = trip.cloud;
    const owner = c.role === 'owner';
    const here = new Set(present[c.id] || []);
    box.innerHTML = `<p class="pf-label">${S.members}</p><ul class="member-list">${(c.members || []).map((m) => `
      <li>
        ${Profile.avatar(m, 36)}
        <span><strong>${escapeHtml(m.name)}${m.id === user.id ? ` <small>(${S.you})</small>` : ''}</strong>
        <small>${m.role === 'owner' ? S.owner : ''}${here.has(m.id) && m.id !== user.id ? ` ${S.here}` : ''}</small></span>
        ${owner && m.id !== user.id ? `<button class="text-btn small" data-remove="${m.id}">${S.remove}</button>` : ''}
      </li>`).join('')}</ul>`;
    box.querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', async () => {
      const { error } = await db().rpc('remove_member', { t: c.id, member: b.dataset.remove });
      if (error) return;
      toast(S.removed);
      await refresh(trip).catch(() => null);
      membersList(box, trip);
    }));
  }

  function openJoin(prefill) {
    const S = t('share');
    if (!Auth.configured()) { toast(t('account').notConfigured); return; }
    if (!user) { share({}); return; }
    Sheet.open({
      title: S.joinTitle,
      body: `
        <form id="joinForm" class="join-form">
          <p class="tool-note">${escapeHtml(S.joinInfo)}</p>
          <input id="joinCode" class="code-input" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" value="${escapeHtml(prefill || '')}" placeholder="ABCD 2345" aria-label="${escapeHtml(S.code)}">
          <p class="form-error" id="joinErr" hidden></p>
          <button class="btn primary block" type="submit">${icon('users')}<span>${S.joinBtn}</span></button>
        </form>`,
      render(sheet) {
        const form = sheet.querySelector('#joinForm');
        const input = sheet.querySelector('#joinCode');
        const err = sheet.querySelector('#joinErr');
        input.addEventListener('input', () => { input.value = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8); });
        form.addEventListener('submit', async (e) => {
          e.preventDefault();
          const code = input.value.replace(/\s/g, '');
          if (code.length !== 8) { input.focus(); return; }
          const btn = form.querySelector('button'); btn.disabled = true; err.hidden = true;
          const { data: id, error } = await db().rpc('join_trip', { invite: code });
          btn.disabled = false;
          if (error || !id) { err.textContent = error && /full/.test(error.message || '') ? S.full : S.badCode; err.hidden = false; return; }
          let trip = Store.trips().find((tr) => tr.cloud && tr.cloud.id === id) || placeholder(id, 'editor');
          await refresh(trip).catch(() => null);
          subscribe(trip);
          Badges.check(false);
          Sheet.close();
          toast(S.joined(cityName(trip.place)));
          if (typeof Push !== 'undefined') Push.enable(true);
          Router.go('trip/' + trip.id);
        });
      }
    });
  }

  // Deleting a shared trip on this device means leaving it (the last member out deletes it on the server too).
  async function removed(trip) {
    if (!linked(trip)) return;
    unsubscribe(trip.cloud.id);
    clearTimeout(timers[trip.id]);
    await db().rpc('leave_trip', { t: trip.cloud.id }).catch(() => null);
  }

  /* ---------- small pieces other screens show ---------- */
  function isShared(trip) { return !!(trip && trip.cloud && trip.cloud.members && trip.cloud.members.length > 1); }
  function strip(trip) {
    if (!user || !isShared(trip)) return '';
    const here = new Set(present[trip.cloud.id] || []);
    const ms = trip.cloud.members;
    return `<button class="members-strip" data-trip="${trip.id}" id="membersStrip" aria-label="${escapeHtml(t('share').members)}">
      ${ms.slice(0, 5).map((m) => `<span data-member="${m.id}" class="${here.has(m.id) && m.id !== user.id ? 'here' : ''}">${Profile.avatar(m, 28)}</span>`).join('')}
      ${ms.length > 5 ? `<span class="more">+${ms.length - 5}</span>` : ''}
    </button>`;
  }
  function byline(trip, act) {
    if (!isShared(trip) || !act.by) return '';
    const m = trip.cloud.members.find((x) => x.id === act.by);
    if (!m) return '';
    return `<span class="act-by" style="--av:${escapeHtml(m.color)}" title="${escapeHtml(t('share').addedBy(m.name))}">${Profile.avatar(m, 18)}</span>`;
  }
  function ownedCount() { return Store.trips().filter((tr) => !tr.cloud || tr.cloud.role === 'owner' || tr.cloud.uid !== (user && user.id)).length; }

  window.addEventListener('itinerarium:trip', (e) => changed(e.detail));
  window.addEventListener('online', () => { if (user) Store.trips().filter(linked).forEach((tr) => { if (tr.cloud.dirty) changed(tr); }); });
  Auth.onChange((u) => { start(u).catch((e) => console.error(e)); });

  return { share, openJoin, removed, viewing, strip, byline, isShared, ownedCount, detachAll, flush, refresh, events, user: () => user, members: (trip) => (trip && trip.cloud && trip.cloud.members) || [] };
})();
