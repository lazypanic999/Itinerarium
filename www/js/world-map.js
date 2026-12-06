/* Interactive SVG world map: drag to pan, pinch or wheel to zoom, tap a dot or a country. */
const Projection = (() => {
  const W = WORLD_VIEWBOX[2];
  function ne(lon, lat) {
    const l = lon * Math.PI / 180, p = lat * Math.PI / 180;
    const p2 = p * p, p4 = p2 * p2;
    const x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    const y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    return [x, y];
  }
  const XMAX = ne(180, 0)[0], YTOP = ne(0, 84)[1];
  const S = W / (2 * XMAX);
  return { project(lon, lat) { const [x, y] = ne(lon, Math.max(lat, -58)); return [(x + XMAX) * S, (YTOP - y) * S]; } };
})();

function createWorldMap(container, options) {
  const [, , W, H] = WORLD_VIEWBOX;
  const NS = 'http://www.w3.org/2000/svg';
  const MIN_W = 28; // narrowest view in map units (max zoom)
  let view = { x: 0, y: 0, w: W, h: H };
  let aspect = H / W;
  let dots = [];

  container.classList.add('world');
  container.innerHTML = `
    <svg class="world-svg" role="img" aria-label="World map" preserveAspectRatio="xMidYMid meet">
      <rect class="sea" x="-2000" y="-2000" width="${W + 4000}" height="${H + 4000}"/>
      <g class="graticule"></g>
      <g class="lands"></g>
      <g class="routes"></g>
      <g class="dots"></g>
      <g class="labels"></g>
    </svg>`;
  const svg = container.querySelector('svg');
  const lands = svg.querySelector('.lands');
  const dotLayer = svg.querySelector('.dots');
  const labelLayer = svg.querySelector('.labels');

  // Faint meridians and parallels every 30 degrees.
  const grat = svg.querySelector('.graticule');
  let gd = '';
  for (let lon = -180; lon <= 180; lon += 30) {
    gd += 'M' + Array.from({ length: 29 }, (_, i) => Projection.project(lon, 84 - i * 5).map((v) => v.toFixed(1)).join(',')).join('L');
  }
  for (let lat = -30; lat <= 60; lat += 30) {
    gd += 'M' + Array.from({ length: 37 }, (_, i) => Projection.project(-180 + i * 10, lat).map((v) => v.toFixed(1)).join(',')).join('L');
  }
  grat.innerHTML = `<path d="${gd}"/>`;

  lands.innerHTML = WORLD_SHAPES.map(([iso, name, d]) => `<path data-iso="${iso}" data-name="${escapeHtml(name)}" d="${d}"/>`).join('');

  let pxWidth = 1;
  // Redrawing the map is the expensive part, so pointer and wheel events only ask for a redraw and it
  // happens at most once per frame. Dot sizes change only with zoom, and labels are re-placed a few times
  // a second while a finger is down, then once more when it lifts.
  let lastU = 0, lastLabels = 0, frame = 0, gesturing = false;
  function applyView(force) {
    svg.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`);
    const u = view.w / pxWidth; // map units per screen pixel
    if (force || Math.abs(u - lastU) > lastU * 1e-4) {
      lastU = u;
      dotLayer.querySelectorAll('circle').forEach((c) => {
        const trip = c.classList.contains('trip');
        c.setAttribute('r', ((trip ? 7.5 : 4.5) * u).toFixed(3));
        c.setAttribute('stroke-width', ((trip ? 2.5 : 1.8) * u).toFixed(3));
      });
    }
    const showLabels = u < 0.6;
    labelLayer.style.display = showLabels ? '' : 'none';
    const now = performance.now();
    if (showLabels && (force || !gesturing || now - lastLabels > 180)) { placeLabels(u); lastLabels = now; }
  }
  function requestView() {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = 0; applyView(); });
  }

  // Greedy label placement: trips first, then cities; a label is hidden if it would overlap one already placed.
  function placeLabels(u) {
    const placed = [];
    const texts = [...labelLayer.querySelectorAll('text')].sort((a, b) => (b.classList.contains('trip') ? 1 : 0) - (a.classList.contains('trip') ? 1 : 0));
    for (const tx of texts) {
      const x = (Number(tx.getAttribute('x')) - view.x) / u, y = (Number(tx.getAttribute('y')) - view.y) / u;
      const inView = x > -40 && y > -20 && x < pxWidth + 40 && y < pxWidth * aspect + 30;
      const w = tx.textContent.length * 7.4 + 6, h = 16;
      const box = { l: x - w / 2, r: x + w / 2, t: y - 11 - h, b: y - 9 };
      const hit = !inView || placed.some((o) => box.l < o.r && box.r > o.l && box.t < o.b && box.b > o.t);
      tx.style.display = hit ? 'none' : '';
      if (hit) continue;
      placed.push(box);
      tx.setAttribute('font-size', (13 * u).toFixed(3));
      tx.setAttribute('dy', (-11 * u).toFixed(3));
      tx.setAttribute('stroke-width', (3.5 * u).toFixed(3));
    }
  }

  function clampView() {
    view.w = Math.min(W, Math.max(MIN_W, view.w));
    view.h = view.w * aspect;
    const padX = view.w * 0.25, padY = view.h * 0.25;
    view.x = Math.min(W - view.w + padX, Math.max(-padX, view.x));
    view.y = Math.min(H - view.h + padY, Math.max(-padY, view.y));
  }

  let fitted = false;
  function initialView() {
    // Portrait screens start on Europe, Türkiye and the Middle East; wide screens see most of the world.
    const w = Math.min(aspect > 0.9 ? W * 0.34 : aspect > 0.6 ? W * 0.55 : W * 0.8, (H * 0.6) / aspect);
    const [cx, cy] = Projection.project(aspect > 0.9 ? 24 : 15, aspect > 0.9 ? 40 : 30);
    return { x: cx - w / 2, y: cy - (w * aspect) / 2, w };
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pxWidth = rect.width;
    const cx = view.x + view.w / 2, cy = view.y + view.h / 2;
    aspect = rect.height / rect.width;
    if (!fitted) {
      fitted = true;
      Object.assign(view, initialView());
      view.h = view.w * aspect;
    } else {
      view.h = view.w * aspect;
      view.x = cx - view.w / 2; view.y = cy - view.h / 2;
    }
    clampView();
    applyView(true);
  }

  function clientToMap(clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    return [view.x + (clientX - rect.left) / rect.width * view.w, view.y + (clientY - rect.top) / rect.height * view.h];
  }

  function zoomAt(factor, clientX, clientY) {
    const [mx, my] = clientToMap(clientX, clientY);
    const nw = Math.min(W, Math.max(MIN_W, view.w / factor));
    const f = nw / view.w;
    view.x = mx - (mx - view.x) * f;
    view.y = my - (my - view.y) * f;
    view.w = nw;
    clampView();
    requestView();
  }

  let anim = null;
  function animateTo(target, ms = 650) {
    cancelAnimationFrame(anim);
    const from = { ...view };
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    const step = (now) => {
      const p = reduce ? 1 : Math.min(1, (now - start) / ms);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      view.x = from.x + (target.x - from.x) * e;
      view.w = from.w + (target.w - from.w) * e;
      view.y = from.y + (target.y - from.y) * e;
      view.h = view.w * aspect;
      applyView();
      if (p < 1) anim = requestAnimationFrame(step); else { clampView(); applyView(); }
    };
    anim = requestAnimationFrame(step);
  }

  // `at` is where the point should land vertically (0 top, 1 bottom); sheets cover the lower half.
  function flyTo(lat, lon, width = 70, at = 0.5) {
    const [x, y] = Projection.project(lon, lat);
    const w = Math.min(W, Math.max(MIN_W, width));
    animateTo({ x: x - w / 2, y: y - w * aspect * at, w });
  }

  function fitCountry(iso) {
    const path = lands.querySelector(`[data-iso="${iso}"]`);
    if (!path) return;
    const b = path.getBBox();
    // Countries spanning the antimeridian or overseas territories get a sensible cap.
    let w = Math.max(b.width * 1.6, b.height * 1.6 / aspect, 40);
    w = Math.min(w, W * 0.6);
    animateTo({ x: b.x + b.width / 2 - w / 2, y: b.y + b.height / 2 - w * aspect * 0.3, w });
  }

  function reset() { animateTo(initialView()); }

  function setDots(list) {
    dots = list;
    dotLayer.innerHTML = list.map((d) => {
      const [x, y] = Projection.project(d.lon, d.lat);
      return `<circle class="dot ${d.kind}" data-id="${escapeHtml(d.id)}" cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="3"><title>${escapeHtml(d.label)}</title></circle>`;
    }).join('');
    labelLayer.innerHTML = list.map((d) => {
      const [x, y] = Projection.project(d.lon, d.lat);
      return `<text x="${x.toFixed(2)}" y="${y.toFixed(2)}" class="${d.kind}">${escapeHtml(d.label)}</text>`;
    }).join('');
    // Trips are drawn last so they sit on top.
    dotLayer.querySelectorAll('circle.trip').forEach((c) => dotLayer.appendChild(c));
    applyView(true);
  }

  function setCountries(states) {
    lands.querySelectorAll('path').forEach((p) => {
      const s = states[p.dataset.iso];
      p.classList.toggle('has-cities', s === 'cities');
      p.classList.toggle('planned', s === 'planned');
    });
  }

  function highlightCountry(iso) {
    lands.querySelectorAll('path.selected').forEach((p) => p.classList.remove('selected'));
    if (iso) { const p = lands.querySelector(`[data-iso="${iso}"]`); if (p) p.classList.add('selected'); }
  }

  // Pointer handling: one pointer pans, two pointers pinch.
  const pointers = new Map();
  let downAt = null, moved = false, pinchStart = null;

  svg.addEventListener('pointerdown', (e) => {
    svg.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesturing = true;
    if (pointers.size === 1) { downAt = { x: e.clientX, y: e.clientY, t: performance.now(), target: e.target }; moved = false; }
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchStart = { dist: Math.hypot(a.x - b.x, a.y - b.y), w: view.w };
    }
  });
  svg.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 12) moved = true;
      if (!moved) return;
      const rect = svg.getBoundingClientRect();
      view.x -= (e.clientX - prev.x) / rect.width * view.w;
      view.y -= (e.clientY - prev.y) / rect.height * view.h;
      clampView(); requestView();
    } else if (pointers.size === 2 && pinchStart) {
      moved = true;
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
      const targetW = pinchStart.w * pinchStart.dist / Math.max(dist, 1);
      zoomAt(view.w / targetW, cx, cy);
    }
  });
  const end = (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 0 && downAt && !moved) handleTap(downAt.target, e);
    if (pointers.size === 0) { downAt = null; gesturing = false; applyView(true); }
  };
  svg.addEventListener('pointerup', end);
  // The map handles taps itself, so the browser's follow-up click is not needed (it would hit whatever opened).
  svg.addEventListener('touchend', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  svg.addEventListener('pointercancel', (e) => { pointers.delete(e.pointerId); downAt = null; pinchStart = null; if (!pointers.size) { gesturing = false; applyView(true); } });

  let lastTap = 0;
  function handleTap(target, e) {
    const now = performance.now();
    if (now - lastTap < 300) { zoomAt(2.2, e.clientX, e.clientY); lastTap = 0; return; }
    lastTap = now;
    // Dots are small; pick the nearest one within a finger's reach.
    // On a country a dot needs a nearly direct hit, so tapping a country opens the country; over sea the reach is wider.
    const land = target && target.closest && target.closest('[data-iso]');
    const rect = svg.getBoundingClientRect();
    const reach = (land ? 11 : 22) / rect.width * view.w;
    const [mx, my] = clientToMap(e.clientX, e.clientY);
    let best = null, bestD = Infinity;
    for (const d of dots) {
      const [x, y] = Projection.project(d.lon, d.lat);
      const dist = Math.hypot(x - mx, y - my);
      if (dist < reach && dist < bestD) { best = d; bestD = dist; }
    }
    if (best) { options.onDot && options.onDot(best.id); return; }
    if (land) options.onCountry && options.onCountry(land.dataset.iso, land.dataset.name);
  }

  svg.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomAt(Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY);
  }, { passive: false });

  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  return { setDots, setCountries, flyTo, fitCountry, highlightCountry, reset, zoomIn: () => { const r = svg.getBoundingClientRect(); zoomAt(1.8, r.left + r.width / 2, r.top + r.height / 2); }, zoomOut: () => { const r = svg.getBoundingClientRect(); zoomAt(1 / 1.8, r.left + r.width / 2, r.top + r.height / 2); }, destroy: () => ro.disconnect() };
}
