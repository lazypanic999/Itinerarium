/* Offline download: before leaving, store a trip's photos, place coordinates, map tiles, weather and
   exchange rate so the plan, map and guide keep working without a connection.
   Images and tiles go into the Cache Storage API; small JSON goes into localStorage. */
const Offline = (() => {
  const IMG = 'itinerarium-img-v1';
  const TILES = 'itinerarium-tiles-v1';
  const hasCaches = () => 'caches' in window;

  async function cachedUrl(url, bucket) {
    if (!url || !hasCaches()) return url;
    try {
      const hit = await (await caches.open(bucket || IMG)).match(url);
      if (hit) return URL.createObjectURL(await hit.blob());
    } catch { /* fall through */ }
    return url;
  }

  // Use instead of img.src = url: serves the stored copy when there is one.
  function setImg(img, url) {
    if (!hasCaches()) { img.src = url; return; }
    cachedUrl(url).then((u) => { img.src = u; });
  }

  async function store(bucket, url) {
    const cache = await caches.open(bucket);
    if (await cache.match(url)) return true;
    const res = await fetch(url, { mode: 'cors', signal: AbortSignal.timeout(15000) });
    if (!res.ok) return false;
    await cache.put(url, res);
    return true;
  }

  // Slippy-map tile numbers for a lat/lon at a zoom level.
  function tileXY(lat, lon, z) {
    const n = 2 ** z;
    const x = Math.floor((lon + 180) / 360 * n);
    const r = lat * Math.PI / 180;
    const y = Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * n);
    return [x, y];
  }
  function tileUrl(z, x, y, dark) {
    const s = 'abcd'[(x + y) % 4];
    return dark ? `https://${s}.basemaps.cartocdn.com/dark_all/${z}/${x}/${y}.png` : `https://${s}.basemaps.cartocdn.com/rastertiles/voyager/${z}/${x}/${y}.png`;
  }

  async function download(trip, onStep) {
    if (!hasCaches()) throw new Error('nocache');
    const steps = [];
    const id = trip.place.id;
    const list = (id && HIGHLIGHTS[id]) || [];
    let points = [];

    // 1. Place info and photos.
    onStep('photos', 0, list.length);
    let n = 0;
    for (const h of list) {
      try {
        const w = await Wiki.info(h[0]);
        if (APP_LANG === 'tr') await Wiki.turkish(h[0]).catch(() => null);
        if (w.thumb) await store(IMG, w.thumb).catch(() => false);
        if (w.thumb) await store(IMG, w.thumb.replace(/\/\d+px-/, '/640px-')).catch(() => false);
      } catch { /* keep going */ }
      onStep('photos', ++n, list.length);
    }

    // 2. Coordinates for every activity.
    const acts = trip.days.flatMap((d) => d.activities);
    n = 0;
    onStep('places', 0, acts.length);
    for (const a of acts) {
      const p = await Geo.locate(a, trip.place).catch(() => null);
      if (p) points.push(p);
      onStep('places', ++n, acts.length);
    }
    if (!points.length) points = [{ lat: trip.place.lat, lon: trip.place.lon }];

    // 3. Map tiles around the planned places, light and dark, zoom 12-16, capped to stay polite.
    const dark = document.documentElement.dataset.theme !== 'light';
    const lat = points.map((p) => p.lat), lon = points.map((p) => p.lon);
    const pad = 0.008;
    const box = [Math.min(...lat) - pad, Math.min(...lon) - pad, Math.max(...lat) + pad, Math.max(...lon) + pad];
    const urls = [];
    for (let z = 12; z <= 16; z++) {
      const [x0, y1] = tileXY(box[0], box[1], z), [x1, y0] = tileXY(box[2], box[3], z);
      for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) urls.push(tileUrl(z, x, y, dark));
    }
    const tiles = urls.slice(0, 450);
    n = 0;
    onStep('tiles', 0, tiles.length);
    for (let i = 0; i < tiles.length; i += 6) {
      await Promise.all(tiles.slice(i, i + 6).map((u) => store(TILES, u).catch(() => false)));
      n = Math.min(tiles.length, i + 6);
      onStep('tiles', n, tiles.length);
    }

    // 4. Weather and exchange rate snapshots.
    onStep('extras', 0, 1);
    await Tools.prefetch(trip).catch(() => null);
    onStep('extras', 1, 1);

    trip.offlineAt = new Date().toISOString();
    Store.touch(trip);
    return { tiles: tiles.length, places: points.length };
  }

  function open(trip) {
    const S = t('offline');
    Sheet.open({
      title: S.title,
      className: 'offline-sheet',
      body: `
        <p>${escapeHtml(S.intro)}</p>
        ${trip.offlineAt ? `<p class="sheet-sub">${escapeHtml(S.last(fmtDay(trip.offlineAt.slice(0, 10), { day: 'numeric', month: 'long' })))}</p>` : ''}
        <ol class="dl-steps">${['photos', 'places', 'tiles', 'extras'].map((k) => `<li data-dl="${k}"><span class="dl-label">${escapeHtml(S.steps[k])}</span><span class="dl-bar"><span></span></span><span class="dl-n"></span></li>`).join('')}</ol>
        <p class="tool-note">${escapeHtml(S.note)}</p>
        <button class="btn primary block" id="dlGo">${icon('offline')}<span>${S.go}</span></button>`,
      render(sheet) {
        const go = sheet.querySelector('#dlGo');
        go.addEventListener('click', async () => {
          go.disabled = true;
          try {
            await download(trip, (step, n, total) => {
              const li = sheet.querySelector(`[data-dl="${step}"]`);
              if (!li) return;
              li.classList.toggle('done', n >= total);
              li.querySelector('.dl-bar span').style.transform = `scaleX(${total ? n / total : 1})`;
              li.querySelector('.dl-n').textContent = total ? `${n}/${total}` : '';
            });
            go.innerHTML = `${icon('check')}<span>${S.done}</span>`;
            toast(S.done);
          } catch {
            go.disabled = false;
            toast(S.failed);
          }
        });
      }
    });
  }

  // A Leaflet tile layer that serves stored tiles first.
  function tileLayer(url, options) {
    const Layer = L.TileLayer.extend({
      createTile(coords, done) {
        const img = document.createElement('img');
        img.alt = '';
        img.setAttribute('role', 'presentation');
        const src = this.getTileUrl(coords);
        const fail = () => { if (img.dataset.tried) { done(new Error('tile'), img); return; } img.dataset.tried = '1'; img.src = src; };
        img.onload = () => done(null, img);
        img.onerror = fail;
        cachedUrl(src.replace(/@2x/, ''), TILES).then((u) => { img.src = u; });
        return img;
      }
    });
    return new Layer(url, options);
  }

  return { open, download, setImg, cachedUrl, tileLayer };
})();
