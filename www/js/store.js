/* Trips, journal entries and caches in localStorage. */
const STORE_KEY = 'itinerarium-v3';
const LEGACY_STORE_KEY = 'itinerarium-world-v2';
const LEGACY_JOURNAL_KEY = 'itinerarium-journal';

const Store = (() => {
  let data = null;

  function empty() { return { version: 3, trips: {}, journal: [], lastTripId: null }; }

  function placeFromCity(id) {
    const c = CITIES[id];
    return { id, name: { ...c.name }, cc: c.cc, iso3: c.iso3, cur: c.cur, lat: c.lat, lon: c.lon };
  }

  function newTrip(place, start, plan) {
    const days = (plan && plan.length ? plan : [[], [], []]).map((acts, i) => ({
      date: addDays(start, i),
      activities: acts.map((a) => ({ id: uid(), time: a.time, title: a.title, cat: a.cat, place: a.place || '', note: a.note || '', done: false, photo: null, ...(a.tier ? { tier: a.tier, kind: a.kind, dish: a.dish } : {}) }))
    }));
    return { id: uid(), place, title: '', days, flights: [], reservations: [], notes: '', createdAt: Date.now(), updatedAt: Date.now() };
  }

  // Moves plans saved by the previous version (one plan per curated city) into the trip list.
  function migrate() {
    const next = empty();
    try {
      const legacy = JSON.parse(localStorage.getItem(LEGACY_STORE_KEY) || 'null');
      if (legacy && legacy.trips) {
        for (const [destId, old] of Object.entries(legacy.trips)) {
          if (!CITIES[destId] || !Array.isArray(old.days) || !old.days.length) continue;
          const trip = newTrip(placeFromCity(destId), old.days[0].date, null);
          trip.title = old.subtitle || '';
          trip.days = old.days.map((d) => ({ date: d.date, activities: (d.activities || []).map((a) => ({ done: false, ...a })) }));
          trip.flights = old.flights || [];
          trip.reservations = old.reservations || [];
          trip.notes = old.notes || '';
          next.trips[trip.id] = trip;
          if (legacy.selected === destId) next.lastTripId = trip.id;
        }
      }
      const journal = JSON.parse(localStorage.getItem(LEGACY_JOURNAL_KEY) || '[]');
      if (Array.isArray(journal)) next.journal = journal.map((e) => ({ ...e, tripId: e.tripId || next.lastTripId }));
    } catch { /* ignore broken legacy data */ }
    return next;
  }

  function load() {
    if (data) return data;
    try {
      const raw = localStorage.getItem(STORE_KEY);
      data = raw ? JSON.parse(raw) : migrate();
      if (!data.trips) data.trips = {};
      if (!data.journal) data.journal = [];
    } catch {
      data = empty();
    }
    return data;
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(load()));
      window.dispatchEvent(new Event('itinerarium:saved'));
      return true;
    } catch {
      toast(t('storageFull'));
      return false;
    }
  }

  return {
    load,
    save,
    placeFromCity,
    // A shared trip that has not finished downloading has no days yet and stays hidden until it has.
    trips() { return Object.values(load().trips).filter((tr) => tr.days && tr.days.length).sort((a, b) => (a.days[0]?.date || '').localeCompare(b.days[0]?.date || '')); },
    trip(id) { return load().trips[id] || null; },
    createTrip(place, plan, prefs) {
      const start = addDays(todayStr(), 21);
      const trip = newTrip(place, start, plan);
      if (prefs) trip.prefs = prefs;
      load().trips[trip.id] = trip;
      save();
      window.dispatchEvent(new CustomEvent('itinerarium:trip', { detail: trip }));
      return trip;
    },
    tripForPlace(placeId) { return this.trips().find((tr) => tr.place.id && tr.place.id === placeId) || null; },
    touch(trip) {
      trip.updatedAt = Date.now(); load().trips[trip.id] = trip; load().lastTripId = trip.id;
      const ok = save();
      window.dispatchEvent(new CustomEvent('itinerarium:trip', { detail: trip }));
      return ok;
    },
    put(trip) { load().trips[trip.id] = trip; save(); },
    // opts.local: only forget the copy on this device (the server already dropped it).
    removeTrip(id, opts) {
      const tr = load().trips[id];
      if (tr && !(opts && opts.local) && typeof Sync !== 'undefined') Sync.removed(tr);
      delete load().trips[id];
      load().journal = load().journal.filter((e) => e.tripId !== id);
      save();
    },
    journal(tripId) { return load().journal.filter((e) => e.tripId === tripId).sort((a, b) => (b.date || '').localeCompare(a.date || '') || b.createdAt - a.createdAt); },
    addJournal(entry) { load().journal.push(entry); if (save()) return true; load().journal.pop(); return false; },
    removeJournal(id) { load().journal = load().journal.filter((e) => e.id !== id); save(); }
  };
})();

/* Small JSON cache for lookups such as geocoding results. */
const Cache = {
  get(key) { try { return JSON.parse(localStorage.getItem('itinerarium-cache-' + key) || 'null'); } catch { return null; } },
  set(key, value) { try { localStorage.setItem('itinerarium-cache-' + key, JSON.stringify(value)); } catch { /* cache is optional */ } }
};

/* Shrinks a photo so a handful of them fit in browser storage. */
function readPhoto(file, maxSide = 1280) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
