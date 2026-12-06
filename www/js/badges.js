/* Achievement badges, worked out from the trips, journal and spending on this device (plus shared trips).
   Earned dates live in the profile, so they follow a signed-in user to a new phone. */
const Badges = (() => {
  const CONTINENT = {};
  Object.entries({
    europe: 'al ad at by be ba bg hr cy cz dk ee fi fr de gr hu is ie it xk lv li lt lu mt md mc me nl mk no pl pt ro ru sm rs sk si es se ch ua gb va fo gi gg im je ax tr',
    asia: 'af am az bh bd bt bn kh cn ge hk in id ir iq il jp jo kz kw kg la lb mo my mv mn mm np kp om pk ps ph qa sa sg kr lk sy tw tj th tl tm ae uz vn ye tr',
    africa: 'dz ao bj bw bf bi cv cm cf td km cg cd ci dj eg gq er sz et ga gm gh gn gw ke ls lr ly mg mw ml mr mu ma mz na ne ng rw st sn sc sl so za ss sd tz tg tn ug zm zw re yt eh',
    namerica: 'ag bs bb bz ca cr cu dm do sv gd gt ht hn jm mx ni pa kn lc vc tt us pr gl bm aw cw',
    samerica: 'ar bo br cl co ec gy py pe sr uy ve gf fk',
    oceania: 'au fj ki mh fm nr nz pw pg ws sb to tv vu pf nc gu'
  }).forEach(([cont, list]) => list.split(' ').forEach((cc) => { (CONTINENT[cc] = CONTINENT[cc] || []).push(cont); }));

  const COUNTERS_KEY = 'itinerarium-counters';
  function counters() { try { return JSON.parse(localStorage.getItem(COUNTERS_KEY) || '{}'); } catch { return {}; } }
  function bump(name) {
    const c = counters();
    c[name] = (c[name] || 0) + 1;
    try { localStorage.setItem(COUNTERS_KEY, JSON.stringify(c)); } catch { /* optional */ }
    schedule();
  }

  // Numbers the badges and the profile's history section are built from.
  function stats() {
    const trips = Store.trips();
    const cities = new Set(), countries = new Set(), continents = new Set();
    let days = 0, acts = 0, done = 0, food = 0, museum = 0, early = false, night = false, longest = 0, shortTrip = false, offline = false, team = false, expenses = 0;
    for (const tr of trips) {
      const key = tr.place.id || `${tr.place.lat.toFixed(1)},${tr.place.lon.toFixed(1)}`;
      cities.add(key);
      const cc = (tr.place.cc || '').toLowerCase();
      if (cc) { countries.add(cc); (CONTINENT[cc] || []).forEach((c) => continents.add(c)); }
      days += tr.days.length;
      longest = Math.max(longest, tr.days.length);
      if (tr.days.length >= 2 && tr.days.length <= 3) shortTrip = true;
      if (tr.offlineAt) offline = true;
      if (tr.cloud && tr.cloud.members && tr.cloud.members.length > 1) team = true;
      expenses += (tr.expenses || []).length;
      for (const d of tr.days) for (const a of d.activities) {
        acts++;
        if (a.done) done++;
        if (a.cat === 'yemek') food++;
        if (a.cat === 'muze') museum++;
        const h = parseInt(String(a.time || '').slice(0, 2), 10);
        if (!Number.isNaN(h)) { if (h < 8) early = true; if (h >= 22) night = true; }
      }
    }
    return {
      trips: trips.length, cities: cities.size, countries: countries.size, continents: continents.size, days,
      acts, done, food, museum, early, night, longest, shortTrip, offline, team, expenses,
      homeland: countries.has('tr'), journal: (Store.load().journal || []).length, phrases: counters().phrases || 0,
      places: trips.map((tr) => tr.place), countryCodes: [...countries]
    };
  }

  // [id, icon, progress(stats) -> [have, need]]
  const LIST = [
    ['first', 'star', (s) => [s.trips, 1]],
    ['explorer', 'compass', (s) => [s.cities, 3]],
    ['cityHunter', 'pin', (s) => [s.cities, 10]],
    ['border', 'flag', (s) => [s.countries, 3]],
    ['passport', 'passport', (s) => [s.countries, 10]],
    ['continents', 'globe', (s) => [s.continents, 3]],
    ['homeland', 'crescent', (s) => [+s.homeland, 1]],
    ['longRoad', 'route', (s) => [s.longest, 7]],
    ['weekend', 'bed', (s) => [+s.shortTrip, 1]],
    ['planner', 'plan', (s) => [s.acts, 30]],
    ['doer', 'check', (s) => [s.done, 25]],
    ['foodie', 'yemek', (s) => [s.food, 10]],
    ['museum', 'muze', (s) => [s.museum, 10]],
    ['early', 'sunrise', (s) => [+s.early, 1]],
    ['nightOwl', 'moon', (s) => [+s.night, 1]],
    ['journal', 'memories', (s) => [s.journal, 5]],
    ['accountant', 'wallet', (s) => [s.expenses, 10]],
    ['polyglot', 'speech', (s) => [s.phrases, 10]],
    ['offline', 'offline', (s) => [+s.offline, 1]],
    ['team', 'users', (s) => [+s.team, 1]]
  ];

  // Adds any newly reached badges to the profile and announces the first of them.
  function check(quiet) {
    if (typeof Profile === 'undefined') return [];
    const s = stats();
    const earned = { ...(Profile.get().badges || {}) };
    const fresh = [];
    for (const [id, , progress] of LIST) {
      const [have, need] = progress(s);
      if (have >= need && !earned[id]) { earned[id] = todayStr(); fresh.push(id); }
    }
    if (fresh.length) {
      Profile.set({ badges: earned, stats: { cities: s.cities, countries: s.countries, continents: s.continents, days: s.days } });
      if (!quiet) toast(t('profile').newBadge(t('badges')[fresh[0]][0]));
    }
    return fresh;
  }
  let timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(() => check(false), 600); }
  window.addEventListener('itinerarium:saved', schedule);

  function medal(id, ic, earnedOn, progress) {
    const [name, how] = t('badges')[id];
    const [have, need] = progress;
    const pct = Math.min(100, Math.round((Math.min(have, need) / need) * 100));
    return `
      <li class="medal${earnedOn ? ' earned' : ''}" title="${escapeHtml(how)}">
        <span class="medal-disc" style="--p:${pct}">${icon(ic)}</span>
        <strong>${escapeHtml(name)}</strong>
        <small>${escapeHtml(earnedOn ? fmtDay(earnedOn, { day: 'numeric', month: 'short', year: 'numeric' }) : how)}</small>
        ${!earnedOn && need > 1 ? `<small class="medal-progress">${Math.min(have, need)}/${need}</small>` : ''}
      </li>`;
  }
  function grid() {
    const s = stats();
    const earned = (typeof Profile !== 'undefined' && Profile.get().badges) || {};
    const items = LIST.map(([id, ic, progress]) => ({ id, html: medal(id, ic, earned[id], progress(s)), on: !!earned[id] }));
    items.sort((a, b) => b.on - a.on);
    return { count: items.filter((i) => i.on).length, total: LIST.length, html: `<ul class="medals">${items.map((i) => i.html).join('')}</ul>` };
  }

  return { stats, check, bump, grid, LIST, continentsOf: (cc) => CONTINENT[(cc || '').toLowerCase()] || [] };
})();
