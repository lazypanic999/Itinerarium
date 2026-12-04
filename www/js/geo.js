/* Finding coordinates for activities, and simple distance helpers. Shared by the map, route optimiser,
   "near me" and offline download. */
const Geo = (() => {
  let queue = Promise.resolve();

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
  async function locate(a, place) {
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


  // Great-circle distance in kilometres.
  function km(a, b) {
    const R = 6371, rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  return { locate, km, near };
})();
