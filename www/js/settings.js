/* Settings: Pro status, restoring purchases, legal texts, contact, and deleting everything stored on the device. */
const Settings = (() => {
  const VERSION = '1.0.0';
  const FILES = { privacy: ['gizlilik', 'privacy'], terms: ['kosullar', 'terms'], licenses: ['lisanslar', 'lisanslar'] };

  function open() {
    const S = t('settings'), L = t('legal'), P = t('pro');
    const pro = Premium.isPro();
    Sheet.open({
      title: S.title,
      className: 'settings-sheet',
      body: `
        <button class="pro-banner${pro ? ' on' : ''}" id="setPro">
          <span class="pro-banner-ic">${icon('crown')}</span>
          <span><strong>${pro ? P.owned : P.title}</strong><small>${pro ? P.thanks : P.short}</small></span>
        </button>
        <ul class="menu-list settings-list">
          <li><a class="menu-item account-row" href="#/profile">${Profile.avatar(null, 32)}<span><strong>${escapeHtml(Profile.displayName())}</strong><small>${escapeHtml(Auth.user() ? (Auth.user().email || '') : t('account').guest)}</small></span></a></li>
          ${Push.available() && Auth.user() ? `<li><label class="menu-item switch-row"><input type="checkbox" id="setPush" ${Push.wanted() ? 'checked' : ''}>${icon('bell')}<span>${t('push').toggle}<small>${t('push').toggleInfo}</small></span></label></li>` : ''}
          ${!Auth.user() ? `<li><button class="menu-item" id="setSignIn"><span class="g-mark" aria-hidden="true">G</span><span>${t('account').signIn}</span></button></li>` : ''}
          ${Premium.isNative() ? `<li><button class="menu-item" id="setRestore">${icon('download')}<span>${P.restore}</span></button></li>` : ''}
          ${pro ? `<li><button class="menu-item" id="setManage">${icon('settings')}<span>${P.manage}</span></button></li>` : ''}
          <li><button class="menu-item" data-legal="privacy">${icon('shield')}<span>${L.privacy}</span></button></li>
          <li><button class="menu-item" data-legal="terms">${icon('docs')}<span>${L.terms}</span></button></li>
          <li><button class="menu-item" data-legal="licenses">${icon('book')}<span>${L.licenses}</span></button></li>
          <li><a class="menu-item" id="setMail" href="#">${icon('info')}<span>${S.contact}</span></a></li>
        </ul>
        <div class="danger-zone">
          <p>${escapeHtml(S.deleteInfo)}</p>
          <button class="btn danger block" id="setDelete">${icon('trash')}<span>${S.deleteAll}</span></button>
        </div>
        <p class="tool-note center">Itinerarium ${VERSION}</p>`,
      render(sheet) {
        sheet.querySelector('#setPro').addEventListener('click', () => Premium.open());
        const sp = sheet.querySelector('#setPush');
        if (sp) sp.addEventListener('change', async () => { const ok = await Push.setWanted(sp.checked); if (sp.checked && !ok) { sp.checked = false; toast(t('push').denied); } });
        const si = sheet.querySelector('#setSignIn'); if (si) si.addEventListener('click', () => { Sheet.close(); Auth.signIn(); });
        sheet.querySelector('.account-row').addEventListener('click', () => Sheet.close());
        const r = sheet.querySelector('#setRestore'); if (r) r.addEventListener('click', Premium.restore);
        const m = sheet.querySelector('#setManage'); if (m) m.addEventListener('click', Premium.manage);
        sheet.querySelectorAll('[data-legal]').forEach((b) => b.addEventListener('click', () => openLegal(b.dataset.legal)));
        const mail = sheet.querySelector('#setMail');
        mail.href = `mailto:${window.ITINERARIUM_CONTACT || ''}?subject=${encodeURIComponent('Itinerarium ' + VERSION)}`;
        const del = sheet.querySelector('#setDelete');
        let armed = false;
        del.addEventListener('click', async () => {
          if (!armed) { armed = true; del.querySelector('span').textContent = S.deleteConfirm; del.classList.add('armed'); return; }
          await deleteEverything();
        });
      }
    });
  }

  // Shows one of the legal pages bundled with the app (the same files are published on the web).
  async function openLegal(kind) {
    const L = t('legal');
    const file = (FILES[kind] || FILES.privacy)[APP_LANG === 'tr' ? 0 : 1];
    Sheet.open({
      title: L[kind] || L.privacy,
      className: 'legal-sheet',
      body: `<div class="legal-body in-app"><p class="near-loading">…</p></div>`,
      async render(sheet) {
        const box = sheet.querySelector('.legal-body');
        try {
          const html = await (await fetch(`legal/${file}.html`)).text();
          const doc = new DOMParser().parseFromString(html, 'text/html');
          doc.querySelectorAll('nav, h1, script, link').forEach((n) => n.remove());
          doc.querySelectorAll('.contact-email').forEach((n) => { n.textContent = window.ITINERARIUM_CONTACT || ''; if (n.tagName === 'A') n.href = 'mailto:' + (window.ITINERARIUM_CONTACT || ''); });
          doc.querySelectorAll('a[href]').forEach((a) => {
            const h = a.getAttribute('href');
            if (/^[a-z]+\.html$/.test(h)) { a.dataset.local = h.replace('.html', ''); a.href = '#'; } else { a.target = '_blank'; a.rel = 'noopener'; }
          });
          box.innerHTML = doc.body.innerHTML;
          box.querySelectorAll('[data-local]').forEach((a) => a.addEventListener('click', (e) => {
            e.preventDefault();
            const k = Object.keys(FILES).find((key) => FILES[key].includes(a.dataset.local));
            if (k) openLegal(k);
          }));
        } catch {
          box.innerHTML = `<p class="empty">${t('offlineInfo')}</p>`;
        }
      }
    });
  }

  async function deleteEverything() {
    if (Auth.user()) await Auth.signOut().catch(() => null);
    try {
      for (const tr of Store.trips()) await Native.cancelReminders(tr).catch(() => null);
    } catch { /* no trips */ }
    try {
      Object.keys(localStorage).filter((k) => k.startsWith('itinerarium')).forEach((k) => localStorage.removeItem(k));
    } catch { /* storage blocked */ }
    try {
      if ('caches' in window) for (const k of await caches.keys()) if (k.startsWith('itinerarium')) await caches.delete(k);
    } catch { /* no cache storage */ }
    Sheet.close();
    location.hash = '';
    location.reload();
  }

  return { open, openLegal, VERSION };
})();
