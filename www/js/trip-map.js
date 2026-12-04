/* Map tab: the selected day's activities as numbered pins joined by a route line. */
const TripMap = (() => {
  let leaflet = null;
  let layer = null;
  let queue = Promise.resolve();
  let renderSeq = 0;

  const near = (hit, place) => hit && Math.abs(hit.lat - place.lat) < 0.6 && Math.abs(hit.lon - place.lon) < 0.8;

  // Photon (komoot) is CORS-friendly and has no strict rate limit, so it goes first.
  async function photon(query, place) {
    const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&lat=${place.lat}&lon=${place.lon}&limit=3`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    const hit = (data.features || []).map((f) => ({ lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0] })).find((h) => near(h, place));
    return hit || null;
  }

  // Nominatim allows about one request per second, so calls are queued.
  function nominatim(query, place) {
    const job = queue.then(async () => {
      const d = 0.35;
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=${APP_LANG}&bounded=1&viewbox=${place.lon - d},${place.lat + d},${place.lon + d},${place.lat - d}&q=${encodeURIComponent(query)}`;
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
        if (!res.ok) throw new Error(String(res.status));
        const [hit] = await res.json();
        return hit ? { lat: Number(hit.lat), lon: Number(hit.lon) } : null;
      } finally {
        await new Promise((r) => setTimeout(r, 1100));
      }
    });
    queue = job.catch(() => {});
    return job;
  }

  // Known places use their Wikipedia coordinates; everything else is searched near the city.
  async function geocode(a, place) {
    const name = cityName(place);
    const key = 'geo2:' + normalizeText(a.title + '|' + (a.place || '')) + '@' + place.lat.toFixed(2) + ',' + place.lon.toFixed(2);
    const cached = Cache.get(key);
    if (cached !== null) return cached || null;
    let online = false;
    const h = (place.id && HIGHLIGHTS[place.id] || []).find((x) => normalizeText(a.title) === normalizeText(x[1] || '') || normalizeText(a.title) === normalizeText(x[0].replace(/ \([^)]*\)$/, '').replace(/, .*$/, '')));
    if (h) {
      try { const w = await Wiki.info(h[0]); online = true; if (w.lat != null && near(w, place)) { Cache.set(key, { lat: w.lat, lon: w.lon }); return { lat: w.lat, lon: w.lon }; } } catch { /* try search */ }
    }
    const queries = [a.place && a.place !== name ? `${a.title}, ${a.place}` : null, a.title, a.place && a.place !== name ? a.place : null].filter(Boolean);
    for (const q of queries) {
      for (const fn of [photon, nominatim]) {
        try {
          const hit = await fn(`${q}, ${name}`, place);
          online = true;
          if (hit) { Cache.set(key, hit); return hit; }
        } catch { /* next service */ }
      }
    }
    if (online) Cache.set(key, false);
    return online ? null : undefined;
  }

  function color(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

  function render(body, trip, activeDay, setDay) {
    const seq = ++renderSeq;
    const day = trip.days[activeDay];
    const acts = [...day.activities].sort((a, b) => a.time.localeCompare(b.time));
    body.innerHTML = `
      ${Trip.dayStrip()}
      <div class="trip-map-wrap"><div id="tripMap" class="trip-map"></div><p class="map-status" id="mapStatus" hidden></p></div>
      <ol class="stop-list" id="stopList">${acts.map((a, i) => `
        <li data-stop="${i}"><span class="stop-n cat-${a.cat}">${i + 1}</span><span class="stop-title">${escapeHtml(a.title)}</span><span class="stop-place">${escapeHtml(a.place || '')}</span></li>`).join('')}</ol>`;
    Trip.bindDayStrip(body, () => { setDay(Trip.getActiveDay()); render(body, trip, Trip.getActiveDay(), setDay); });

    const status = body.querySelector('#mapStatus');
    if (typeof L === 'undefined') { status.hidden = false; status.textContent = t('mapOffline'); return; }

    if (leaflet) { leaflet.remove(); leaflet = null; }
    leaflet = L.map(body.querySelector('#tripMap'), { zoomControl: false, attributionControl: true }).setView([trip.place.lat, trip.place.lon], 13);
    const dark = document.documentElement.dataset.theme === 'dark';
    const tiles = L.tileLayer(dark ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19, subdomains: 'abcd',
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, © <a href="https://carto.com/attributions">CARTO</a>'
    });
    tiles.addTo(leaflet);
    let tileErrors = 0;
    tiles.on('tileerror', () => {
      if (++tileErrors !== 6) return;
      // CARTO unreachable: fall back to the standard OpenStreetMap tiles.
      leaflet.removeLayer(tiles);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(leaflet);
    });
    leaflet.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    L.control.zoom({ position: 'bottomright' }).addTo(leaflet);
    layer = L.layerGroup().addTo(leaflet);
    setTimeout(() => leaflet && leaflet.invalidateSize(), 60);

    const withPlace = acts.map((a, i) => ({ a, i })).filter(({ a }) => a.place || a.title);
    if (!withPlace.length) { status.hidden = false; status.textContent = t('mapEmpty'); return; }

    const points = [];
    let found = 0, finished = 0;
    status.hidden = false;
    status.textContent = t('mapLoading')(0, withPlace.length);

    const draw = () => {
      layer.clearLayers();
      const ordered = points.filter(Boolean).sort((x, y) => x.i - y.i);
      if (ordered.length > 1) {
        L.polyline(ordered.map((p) => [p.lat, p.lon]), { color: color('--route'), weight: 3, opacity: 0.8, dashArray: '2 8', lineCap: 'round' }).addTo(layer);
      }
      ordered.forEach((p) => {
        const marker = L.marker([p.lat, p.lon], {
          icon: L.divIcon({ className: 'pin-wrap', html: `<span class="pin cat-${p.a.cat}">${p.i + 1}</span>`, iconSize: [30, 30], iconAnchor: [15, 15] }),
          title: p.a.title
        }).addTo(layer);
        marker.bindPopup(`<strong>${escapeHtml(p.a.time)} ${escapeHtml(p.a.title)}</strong>${p.a.place ? `<br>${escapeHtml(p.a.place)}` : ''}`);
      });
      if (ordered.length) leaflet.fitBounds(L.latLngBounds(ordered.map((p) => [p.lat, p.lon])).pad(0.3), { maxZoom: 15 });
    };

    let offline = 0;
    withPlace.forEach(({ a, i }) => {
      (async () => {
        const hit = await geocode(a, trip.place);
        if (seq !== renderSeq) return;
        finished++;
        const li = body.querySelector(`[data-stop="${i}"]`);
        if (hit) { found++; points[i] = { ...hit, a, i }; draw(); }
        else {
          if (hit === undefined) offline++;
          if (li) { li.classList.add('missing'); li.querySelector('.stop-place').textContent = t('mapNotFound'); }
        }
        if (finished === withPlace.length) {
          status.hidden = !offline || found > 0;
          status.textContent = t('mapOffline');
        } else status.textContent = t('mapLoading')(finished, withPlace.length);
      })();
    });

    body.querySelectorAll('[data-stop]').forEach((li) => li.addEventListener('click', () => {
      const p = points[Number(li.dataset.stop)];
      if (p) leaflet.setView([p.lat, p.lon], 16, { animate: true });
    }));
  }

  return { render };
})();
