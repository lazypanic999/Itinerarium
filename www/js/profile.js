/* The traveller's profile: name, photo, colour, travel style (the planner wizard's defaults), history and badges.
   Guests keep it on the device; signed-in users also keep it in their Supabase profile row. */
const Profile = (() => {
  const KEY = 'itinerarium-profile';
  const COLORS = ['#c9a227', '#c25a47', '#6f8a63', '#7d9cab', '#d39a8d', '#8e6bb0', '#3e9b94', '#d9822b'];
  let data = read();
  let pushTimer = null;
  let map = null;

  function read() {
    let stored = {};
    try { stored = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { /* start fresh */ }
    return { name: '', color: COLORS[0], avatar: '', style: null, badges: {}, stats: {}, ...stored };
  }
  function write() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* storage full */ } }
  function get() { return data; }

  function set(patch) {
    data = { ...data, ...patch };
    write();
    schedulePush();
  }

  function displayName() {
    const u = typeof Auth !== 'undefined' && Auth.user();
    const meta = (u && u.user_metadata) || {};
    return data.name || meta.full_name || meta.name || t('profile').namePh;
  }
  function style() { return data.style || null; }

  /* ---------- account sync ---------- */
  function schedulePush() {
    if (!Auth.user()) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, 900);
  }
  async function push() {
    const u = Auth.user(), db = Auth.client();
    if (!u || !db) return;
    await db.from('profiles').update({
      display_name: (data.name || '').slice(0, 40) || null,
      avatar_url: /^https:/.test(data.avatar) ? data.avatar : null,
      color: data.color,
      style: data.style || {},
      badges: data.badges || {},
      stats: data.stats || {}
    }).eq('id', u.id);
  }
  // After signing in: take what the account already has, keep what was earned as a guest, then save the union.
  async function pull() {
    const u = Auth.user(), db = Auth.client();
    if (!u || !db) return;
    const { data: row } = await db.from('profiles').select('*').eq('id', u.id).maybeSingle();
    if (!row) return;
    const badges = { ...(row.badges || {}) };
    for (const [id, day] of Object.entries(data.badges || {})) if (!badges[id] || day < badges[id]) badges[id] = day;
    // A brand-new account row only holds Google's name and photo, so what was set up as a guest wins there.
    const fresh = !Object.keys(row.style || {}).length && !Object.keys(row.badges || {}).length;
    data = fresh
      ? { ...data, name: data.name || row.display_name || '', avatar: data.avatar || row.avatar_url || '', badges }
      : { ...data, name: row.display_name || data.name, color: row.color || data.color, avatar: row.avatar_url || data.avatar, style: Object.keys(row.style || {}).length ? row.style : data.style, badges };
    write();
    if (/^data:/.test(data.avatar)) await uploadAvatar(data.avatar).catch(() => null);
    await push();
  }

  async function uploadAvatar(dataUrl) {
    const u = Auth.user(), db = Auth.client();
    if (!u || !db) return dataUrl;
    const blob = await (await fetch(dataUrl)).blob();
    const path = `${u.id}/avatar.jpg`;
    const { error } = await db.storage.from('avatars').upload(path, blob, { upsert: true, contentType: 'image/jpeg', cacheControl: '3600' });
    if (error) return dataUrl;
    const url = db.storage.from('avatars').getPublicUrl(path).data.publicUrl + '?v=' + Date.now();
    data.avatar = url;
    write();
    return url;
  }

  /* ---------- small shared pieces ---------- */
  // A round avatar: the photo if there is one, otherwise the initial on the person's colour.
  function avatar(person, size) {
    const p = person || { name: displayName(), avatar: data.avatar, color: data.color };
    const name = p.name || '?';
    const s = size || 36;
    const style = `--av:${/^#[0-9a-f]{6}$/i.test(p.color || '') ? p.color : COLORS[0]};width:${s}px;height:${s}px;font-size:${Math.round(s * 0.42)}px`;
    if (p.avatar && /^(https:|data:image\/)/.test(p.avatar)) return `<span class="avatar" style="${style}"><img src="${escapeHtml(p.avatar)}" alt="" referrerpolicy="no-referrer" loading="lazy"></span>`;
    return `<span class="avatar" style="${style}" aria-hidden="true">${escapeHtml(name.trim().charAt(0).toLocaleUpperCase(locale()) || '?')}</span>`;
  }
  function me() { const u = Auth.user(); return { id: u ? u.id : null, name: displayName(), avatar: data.avatar, color: data.color }; }

  /* ---------- the profile screen ---------- */
  function choiceRow(name, options, selected, multi) {
    return `<div class="choice-row" role="${multi ? 'group' : 'radiogroup'}">${options.map(([value, label]) => {
      const on = multi ? (selected || []).includes(value) : String(selected) === String(value);
      return `<button type="button" class="chip" data-choice="${name}" data-value="${value}" aria-pressed="${on}">${escapeHtml(label)}</button>`;
    }).join('')}</div>`;
  }

  function render() {
    const P = t('profile'), A = t('account'), W = t('wizard');
    const u = Auth.user();
    const s = Badges.stats();
    const st = { ...Planner.defaults, ...(data.style || {}) };
    const g = Badges.grid();
    applyPlaceTheme(null);
    const app = document.getElementById('app');
    app.className = 'screen profile';
    app.innerHTML = `
      <header class="topbar">
        <a class="back" href="#/">${icon('back')}<span>${t('back')}</span></a>
        <div class="topbar-actions">${prefsButtons()}</div>
      </header>
      <section class="profile-head">
        <button class="avatar-edit" id="pfPhoto" aria-label="${escapeHtml(P.changePhoto)}">${avatar(null, 96)}<span class="avatar-cam">${icon('camera', 'small')}</span></button>
        <input type="file" id="pfFile" accept="image/*" hidden>
        <label class="pf-name"><span class="visually-hidden">${escapeHtml(P.name)}</span>
          <input id="pfName" maxlength="40" value="${escapeHtml(data.name || (u ? displayName() : ''))}" placeholder="${escapeHtml(P.namePh)}">
        </label>
        ${data.avatar ? `<button class="text-btn small" id="pfRemovePhoto">${escapeHtml(P.removePhoto)}</button>` : ''}
        <div class="account-card${u ? ' on' : ''}">
          ${u ? `
            <p>${icon('cloud', 'small')}<span>${escapeHtml(A.signedInAs(u.email || displayName()))}</span></p>
            <button class="btn" id="pfSignOut">${icon('logout')}<span>${A.signOut}</span></button>` : `
            <p>${escapeHtml(Auth.configured() ? A.signInWhy : A.guest)}</p>
            ${Auth.configured() ? `<button class="btn google" id="pfSignIn"><span class="g-mark" aria-hidden="true">G</span><span>${A.signIn}</span></button>` : ''}`}
        </div>
      </section>

      <section class="pf-section">
        <h2 class="section-title">${P.color}</h2>
        <div class="swatches" role="radiogroup" aria-label="${escapeHtml(P.color)}">
          ${COLORS.map((c) => `<button class="swatch" style="--sw:${c}" data-color="${c}" role="radio" aria-checked="${c === data.color}" aria-label="${c}"></button>`).join('')}
        </div>
        <p class="tool-note">${escapeHtml(P.colorHint)}</p>
      </section>

      <section class="pf-section">
        <h2 class="section-title">${P.style}</h2>
        <p class="tool-note">${escapeHtml(P.styleHint)}</p>
        <h3 class="pf-label">${P.who}</h3>
        ${choiceRow('who', Object.entries(W.whoOpts).map(([k, v]) => [k, v[0]]), st.who)}
        <h3 class="pf-label">${P.budget}</h3>
        ${choiceRow('budget', Object.entries(W.budgetOpts).map(([k, v]) => [k, v[0]]), st.budget)}
        <h3 class="pf-label">${P.pace}</h3>
        ${choiceRow('pace', Object.entries(W.paceOpts).map(([k, v]) => [k, v[0]]), st.pace)}
        <h3 class="pf-label">${P.interests}</h3>
        ${choiceRow('interests', Object.entries(W.interestOpts).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v]), st.interests, true)}
      </section>

      <section class="pf-section">
        <h2 class="section-title">${P.history}</h2>
        <div class="pf-stats">
          <p><strong>${s.cities}</strong><span>${P.statCities}</span></p>
          <p><strong>${s.countries}</strong><span>${P.statCountries}</span></p>
          <p><strong>${s.continents}</strong><span>${P.statContinents}</span></p>
          <p><strong>${s.days}</strong><span>${P.statDays}</span></p>
        </div>
        ${s.trips ? `<div class="pf-map" id="pfMap"></div>
          <ul class="pf-places">${Store.trips().map((tr) => `<li><a class="chip" href="#/trip/${tr.id}">${escapeHtml(cityName(tr.place))}<small>${escapeHtml(fmtDay(tr.days[0].date, { month: 'short', year: 'numeric' }))}</small></a></li>`).join('')}</ul>`
        : `<p class="empty">${escapeHtml(P.noHistory)}</p>`}
      </section>

      <section class="pf-section">
        <h2 class="section-title">${P.badges} <small class="count">${escapeHtml(P.badgesCount(g.count, g.total))}</small></h2>
        ${g.html}
        ${u ? '' : `<p class="tool-note">${escapeHtml(P.guestNote)}</p>`}
      </section>

      ${u ? `<section class="pf-section danger-zone">
        <p>${escapeHtml(A.deleteAccountInfo)}</p>
        <button class="btn danger block" id="pfDelete">${icon('trash')}<span>${A.deleteAccount}</span></button>
      </section>` : ''}`;
    bindPrefs(app);
    bind(app);

    if (map) { map.destroy(); map = null; }
    const mapEl = app.querySelector('#pfMap');
    if (mapEl) {
      map = createWorldMap(mapEl, { onDot(id) { const [, key] = id.split(':'); Router.go('trip/' + key); }, onCountry() {} });
      const states = {};
      Store.trips().forEach((tr) => { if (tr.place.iso3) states[tr.place.iso3] = 'planned'; });
      map.setCountries(states);
      map.setDots(Store.trips().map((tr) => ({ id: 'trip:' + tr.id, lat: tr.place.lat, lon: tr.place.lon, kind: 'trip', label: cityName(tr.place) })));
    }
    window.scrollTo(0, 0);
  }

  function bind(app) {
    const P = t('profile'), A = t('account');
    const name = app.querySelector('#pfName');
    name.addEventListener('change', () => { set({ name: name.value.trim().slice(0, 40) }); toast(P.saved); });

    const file = app.querySelector('#pfFile');
    app.querySelector('#pfPhoto').addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
      const f = file.files && file.files[0];
      if (!f) return;
      try {
        const small = await readPhoto(f, 256);
        set({ avatar: small });
        if (Auth.user()) { await uploadAvatar(small); schedulePush(); }
        render();
      } catch { /* unreadable image */ }
    });
    const rm = app.querySelector('#pfRemovePhoto');
    if (rm) rm.addEventListener('click', () => { set({ avatar: '' }); render(); });

    app.querySelectorAll('[data-color]').forEach((b) => b.addEventListener('click', () => {
      set({ color: b.dataset.color });
      app.querySelectorAll('[data-color]').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      app.querySelector('#pfPhoto .avatar').style.setProperty('--av', b.dataset.color);
    }));

    app.querySelectorAll('[data-choice]').forEach((b) => b.addEventListener('click', () => {
      const key = b.dataset.choice;
      const st = { ...Planner.defaults, ...(data.style || {}) };
      if (key === 'interests') {
        const list = new Set(st.interests);
        list.has(b.dataset.value) ? list.delete(b.dataset.value) : list.add(b.dataset.value);
        if (!list.size) return;
        st.interests = [...list];
        b.setAttribute('aria-pressed', String(list.has(b.dataset.value)));
      } else {
        st[key] = key === 'budget' ? Number(b.dataset.value) : b.dataset.value;
        app.querySelectorAll(`[data-choice="${key}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      }
      const { days, ...rest } = st;
      set({ style: rest });
    }));

    const signIn = app.querySelector('#pfSignIn');
    if (signIn) signIn.addEventListener('click', () => Auth.signIn());
    const out = app.querySelector('#pfSignOut');
    if (out) out.addEventListener('click', async () => { await Auth.signOut(); toast(A.signOutInfo); render(); });
    const del = app.querySelector('#pfDelete');
    if (del) {
      let armed = false;
      del.addEventListener('click', async () => {
        if (!armed) { armed = true; del.querySelector('span').textContent = A.deleteAccountConfirm; del.classList.add('armed'); return; }
        del.disabled = true;
        if (await Auth.deleteAccount()) render(); else del.disabled = false;
      });
    }
  }

  Auth.onChange(async (u) => {
    if (u) {
      await pull().catch(() => null);
      Badges.check(true);
      if (Auth.takeFresh()) toast(t('account').welcome(displayName()));
    }
    if (/^#\/profile/.test(location.hash)) render();
  });

  return { get, set, style, displayName, avatar, me, render, COLORS };
})();
