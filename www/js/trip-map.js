/* Map tab: the selected day's activities as numbered pins joined by a route line. */
const TripMap = (() => {
  let leaflet = null;
  let layer = null;
  let queue = Promise.resolve();
  let renderSeq = 0;

  // Nominatim allows about one request per second, so lookups are queued and cached.
  function geocode(query, place) {
    const key = 'geo:' + normalizeText(query) + '@' + place.lat.toFixed(2) + ',' + place.lon.toFixed(2);
    const cached = Cache.get(key);
    if (cached !== null) return Promise.resolve(cached || null);
    const job = queue.then(async () => {
      const d = 0.35;
      const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&accept-language=${APP_LANG}&bounded=1&viewbox=${place.lon - d},${place.lat + d},${place.lon + d},${place.lat - d}&q=${encodeURIComponent(query)}`;
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
        if (!res.ok) throw new Error(String(res.status));
        const [hit] = await res.json();
        const value = hit ? { lat: Number(hit.lat), lon: Number(hit.lon) } : false;
        Cache.set(key, value);
        return value || null;
      } catch {
        return undefined; // network problem: do not cache
      } finally {
        await new Promise((r) => setTimeout(r, 1100));
      }
    });
    queue = job.catch(() => {});
    return job;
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
    L.tileLayer(dark ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19, subdomains: 'abcd',
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, © <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(leaflet);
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

    withPlace.forEach(({ a, i }) => {
      const name = cityName(trip.place);
      const tryQueries = [a.place && `${a.title}, ${a.place}`, a.place, a.title].filter(Boolean);
      (async () => {
        let hit = null;
        for (const q of tryQueries) {
          hit = await geocode(`${q}, ${name}`, trip.place);
          if (seq !== renderSeq) return;
          if (hit) break;
        }
        finished++;
        const li = body.querySelector(`[data-stop="${i}"]`);
        if (hit) { found++; points[i] = { ...hit, a, i }; draw(); }
        else if (li) li.classList.add('missing'), li.querySelector('.stop-place').textContent = t('mapNotFound');
        if (finished === withPlace.length) status.hidden = true;
        else status.textContent = t('mapLoading')(finished, withPlace.length);
      })();
    });

    body.querySelectorAll('[data-stop]').forEach((li) => li.addEventListener('click', () => {
      const p = points[Number(li.dataset.stop)];
      if (p) leaflet.setView([p.lat, p.lon], 16, { animate: true });
    }));
  }

  return { render };
})();
