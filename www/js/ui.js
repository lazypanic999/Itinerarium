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
    root.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', close));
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
  Router.render();
}

function prefsButtons() {
  const dark = document.documentElement.dataset.theme === 'dark';
  return `
    <button class="icon-btn" data-action="theme" aria-label="${dark ? t('themeLight') : t('themeDark')}">${icon(dark ? 'sun' : 'moon')}</button>
    <button class="text-btn lang" data-action="lang" aria-label="${t('language')}">${APP_LANG === 'tr' ? 'EN' : 'TR'}</button>`;
}
function bindPrefs(scope) {
  scope.querySelectorAll('[data-action="theme"]').forEach((b) => b.addEventListener('click', () => { toggleTheme(); Router.render(); }));
  scope.querySelectorAll('[data-action="lang"]').forEach((b) => b.addEventListener('click', () => setLang(APP_LANG === 'tr' ? 'en' : 'tr')));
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
