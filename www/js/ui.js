/* Shared UI pieces: toast, bottom sheet, theme and language, hash router. */
let toastTimer = null;
function toast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

const Sheet = (() => {
  let onClose = null;
  let lastFocus = null;

  function close() {
    const root = document.getElementById('sheetRoot');
    if (!root.firstChild) return;
    root.innerHTML = '';
    document.body.classList.remove('sheet-open');
    const cb = onClose; onClose = null;
    if (cb) cb();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // Opens a bottom sheet. `render` receives the sheet body element.
  function open({ title, body, className, onClose: cb, render }) {
    close();
    lastFocus = document.activeElement;
    onClose = cb || null;
    const root = document.getElementById('sheetRoot');
    root.innerHTML = `
      <div class="sheet-backdrop" data-close></div>
      <section class="sheet ${className || ''}" role="dialog" aria-modal="true" aria-label="${escapeHtml(title || '')}">
        <header class="sheet-head">
          <h2>${escapeHtml(title || '')}</h2>
          <button class="icon-btn" data-close aria-label="${t('close')}">${icon('close')}</button>
        </header>
        <div class="sheet-body">${body || ''}</div>
      </section>`;
    document.body.classList.add('sheet-open');
    // A tap that opened the sheet is followed by the browser's own click at the same spot; it must not land
    // on the new backdrop and close the sheet straight away.
    const openedAt = performance.now();
    root.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', () => { if (performance.now() - openedAt > 400) close(); }));
    const sheetBody = root.querySelector('.sheet-body');
    if (render) render(sheetBody);
    const first = root.querySelector('input, select, textarea, button:not([data-close])');
    if (first && first.tagName !== 'BUTTON') first.focus({ preventScroll: true });
    return sheetBody;
  }

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  return { open, close, isOpen: () => !!document.getElementById('sheetRoot').firstChild };
})();

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('itinerarium-theme', theme); } catch { /* optional */ }
  window.dispatchEvent(new Event('themechange'));
}
function toggleTheme() { setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); }

function setLang(lang) {
  APP_LANG = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem('itinerarium-lang', lang); } catch { /* optional */ }
  window.dispatchEvent(new Event('itinerarium:language'));
  Router.render();
}

function prefsButtons() {
  const dark = document.documentElement.dataset.theme === 'dark';
  return `
    <button class="icon-btn" data-action="theme" aria-label="${dark ? t('themeLight') : t('themeDark')}">${icon(dark ? 'sun' : 'moon')}</button>
    <button class="text-btn lang" data-action="lang" aria-label="${t('language')}">${APP_LANG === 'tr' ? 'EN' : 'TR'}</button>
    <button class="icon-btn${Premium.isPro() ? ' is-pro' : ''}" data-action="settings" aria-label="${t('settings').title}">${icon(Premium.isPro() ? 'crown' : 'settings')}</button>
    <a class="icon-btn me-btn${Auth.user() ? ' signed' : ''}" href="#/profile" aria-label="${t('account').profile}">${Profile.get().avatar || Auth.user() ? Profile.avatar(null, 30) : icon('user')}</a>`;
}
function bindPrefs(scope) {
  scope.querySelectorAll('[data-action="theme"]').forEach((b) => b.addEventListener('click', () => { toggleTheme(); Router.render(); }));
  scope.querySelectorAll('[data-action="lang"]').forEach((b) => b.addEventListener('click', () => setLang(APP_LANG === 'tr' ? 'en' : 'tr')));
  scope.querySelectorAll('[data-action="settings"]').forEach((b) => b.addEventListener('click', () => Settings.open()));
}

const Router = (() => {
  const routes = [];
  function parse() {
    const parts = (location.hash.replace(/^#\/?/, '') || '').split('/').filter(Boolean);
    return parts;
  }
  function render() {
    const parts = parse();
    for (const r of routes) {
      if (r.match(parts)) { r.render(parts); return; }
    }
    routes[routes.length - 1].render([]);
  }
  function go(path, replace) {
    const hash = '#/' + path;
    if (location.hash === hash) { render(); return; }
    if (replace) { history.replaceState(null, '', hash); render(); } else { location.hash = hash; }
  }
  window.addEventListener('hashchange', () => { Sheet.close(); render(); });
  return { add(match, renderFn) { routes.push({ match, render: renderFn }); }, render, go };
})();

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function slug(s) { return normalizeText(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'plan'; }

/* Links that let people see a place through other travellers' eyes. */
function socialLinks(query, tag) {
  const q = encodeURIComponent(query);
  const hashtag = encodeURIComponent(normalizeText(tag || query.split(' ').slice(0, 3).join('')).replace(/[^a-z0-9]/g, ''));
  return `
    <a class="social" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">${icon('map')}<span>${APP_LANG === 'en' ? 'Maps' : 'Harita'}</span></a>
    <a class="social" href="https://www.tiktok.com/search?q=${q}" target="_blank" rel="noopener">${icon('play')}<span>TikTok</span></a>
    <a class="social" href="https://www.instagram.com/explore/tags/${hashtag}/" target="_blank" rel="noopener">${icon('camera')}<span>Instagram</span></a>`;
}

/* Draws a line illustration as if inked by hand. Uses stroke-dashoffset only, so it stays cheap. */
function drawArt(svg) {
  if (!svg || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const paths = [...svg.querySelectorAll('path')];
  paths.forEach((p, i) => {
    let len = 0;
    try { len = p.getTotalLength(); } catch { return; }
    if (!len) return;
    p.style.strokeDasharray = `${len} ${len}`;
    p.style.strokeDashoffset = String(len);
    p.getBoundingClientRect();
    p.style.transition = `stroke-dashoffset ${(1.6 + i * 0.25).toFixed(2)}s cubic-bezier(.45, .05, .25, 1) ${(i * 0.18).toFixed(2)}s`;
    requestAnimationFrame(() => { p.style.strokeDashoffset = '0'; });
    p.addEventListener('transitionend', () => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; p.style.transition = ''; }, { once: true });
  });
}

/* Horizontal swipe on an element: calls onSwipe(+1) for a swipe to the left, -1 to the right. */
function bindSwipe(el, onSwipe) {
  if (!el) return;
  let x0 = null, y0 = null;
  el.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 45) onSwipe(dx < 0 ? 1 : -1);
  }, { passive: true });
}

/* One-time hints. */
function hintOnce(key) { try { return !localStorage.getItem('itinerarium-hint-' + key); } catch { return false; } }
function hintDone(key) { try { localStorage.setItem('itinerarium-hint-' + key, '1'); } catch { /* optional */ } }
