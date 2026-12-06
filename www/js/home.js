/* Home: world map, place search, the user's plans and starter routes. */
const Home = (() => {
  let map = null;
  let region = 'all';
  let searchTimer = null;
  let searchSeq = 0;

  const CURRENCY_BY_CC = Object.values(CITIES).reduce((acc, c) => { acc[c.cc] = c.cur; return acc; }, {
    us: 'USD', ca: 'CAD', gb: 'GBP', ch: 'CHF', jp: 'JPY', cn: 'CNY', in: 'INR', au: 'AUD', nz: 'NZD', br: 'BRL', mx: 'MXN',
    za: 'ZAR', kr: 'KRW', se: 'SEK', no: 'NOK', dk: 'DKK', pl: 'PLN', cz: 'CZK', hu: 'HUF', ro: 'RON', bg: 'BGN', il: 'ILS',
    th: 'THB', sg: 'SGD', my: 'MYR', ph: 'PHP', id: 'IDR', is: 'ISK', hk: 'HKD', ae: 'AED', sa: 'SAR', qa: 'QAR', eg: 'EGP',
    ma: 'MAD', tn: 'TND', jo: 'JOD', ge: 'GEL', az: 'AZN', ru: 'RUB', ua: 'UAH', ar: 'ARS', cl: 'CLP', co: 'COP', pe: 'PEN',
    vn: 'VND', kz: 'KZT', rs: 'RSD', ba: 'BAM', al: 'ALL', mk: 'MKD', tr: 'TRY', tz: 'TZS', ke: 'KES', lk: 'LKR', np: 'NPR'
  });
  const EURO = ['at', 'be', 'hr', 'cy', 'ee', 'fi', 'fr', 'de', 'gr', 'ie', 'it', 'lv', 'lt', 'lu', 'mt', 'nl', 'pt', 'sk', 'si', 'es', 'mc', 'me', 'ad', 'sm', 'va', 'xk'];
  function currencyFor(cc) { return EURO.includes(cc) ? 'EUR' : (CURRENCY_BY_CC[cc] || 'USD'); }

  function tripDots() {
    return Store.trips().map((tr) => ({ id: 'trip:' + tr.id, lat: tr.place.lat, lon: tr.place.lon, kind: 'trip', label: cityName(tr.place) }));
  }
  function cityDots() {
    const planned = new Set(Store.trips().map((tr) => tr.place.id).filter(Boolean));
    return Object.entries(CITIES).filter(([id]) => !planned.has(id)).map(([id, c]) => ({ id: 'city:' + id, lat: c.lat, lon: c.lon, kind: 'curated', label: cityName(c) }));
  }
  function countryStates() {
    const states = {};
    Object.values(CITIES).forEach((c) => { states[c.iso3] = 'cities'; });
    Store.trips().forEach((tr) => { if (tr.place.iso3) states[tr.place.iso3] = 'planned'; });
    return states;
  }

  function countdown(trip) {
    const start = trip.days[0]?.date, end = trip.days[trip.days.length - 1]?.date;
    if (!start) return '';
    const today = todayStr();
    const until = daysBetween(today, start);
    if (until > 0) return t('countdownFuture')(until);
    if (until === 0) return t('countdownToday');
    if (daysBetween(today, end) >= 0) return t('countdownOngoing')(daysBetween(start, today) + 1);
    return t('countdownPast');
  }

  function tripRow(trip) {
    const acts = trip.days.flatMap((d) => d.activities);
    const done = acts.filter((a) => a.done).length;
    const start = trip.days[0]?.date, end = trip.days[trip.days.length - 1]?.date;
    const pct = acts.length ? Math.round(done / acts.length * 100) : 0;
    return `
      <li>
        <a class="trip-row" href="#/trip/${trip.id}" style="--gold:${(CITY_ACCENTS[trip.place.id] || [])[0] || 'var(--gold)'}">
          ${cityArt(trip.place) ? `<span class="trip-art" aria-hidden="true">${cityArt(trip.place)}</span>` : ''}
          <span class="trip-when">${escapeHtml(countdown(trip))}${Sync.isShared(trip) ? `<span class="shared-chip">${icon('users', 'small')}${trip.cloud.members.length}</span>` : ''}</span>
          <span class="trip-city">${escapeHtml(cityName(trip.place))}</span>
          <span class="trip-meta">${escapeHtml(countryName(trip.place.cc, trip.place.country))}, ${start ? escapeHtml(fmtRange(start, end)) : ''}</span>
          <span class="trip-progress" aria-label="${escapeHtml(t('progress')(done, acts.length))}"><span style="width:${pct}%"></span></span>
        </a>
      </li>`;
  }

  function cityItem(id) {
    const c = CITIES[id];
    const trip = Store.tripForPlace(id);
    return `
      <li>
        <button class="city-row${trip ? ' is-planned' : ''}" data-city="${id}">
          <span class="city-name">${escapeHtml(cityName(c))}</span>
          <span class="city-country">${escapeHtml(countryName(c.cc))}</span>
          <span class="city-days">${escapeHtml(t('daysCount')(c.plan.length))}</span>
        </button>
      </li>`;
  }

  function renderCityList(root) {
    const ids = Object.keys(CITIES)
      .filter((id) => region === 'all' || CITIES[id].region === region)
      .sort((a, b) => cityName(CITIES[a]).localeCompare(cityName(CITIES[b]), locale()));
    root.querySelector('#cityList').innerHTML = ids.map(cityItem).join('');
    root.querySelectorAll('.region-tabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.region === region)));
    root.querySelectorAll('[data-city]').forEach((b) => b.addEventListener('click', () => {
      openCity(b.dataset.city);
      root.querySelector('#worldMap').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
  }

  function render() {
    const app = document.getElementById('app');
    const trips = Store.trips();
    const countries = new Set(trips.map((tr) => tr.place.cc)).size;
    applyPlaceTheme(null);
    app.className = 'screen home';
    app.innerHTML = `
      <header class="topbar">
        <span class="wordmark" lang="en">Itinerarium</span>
        <div class="topbar-actions">${prefsButtons()}</div>
      </header>
      <div class="home-grid">
        <section class="map-stage" aria-label="${t('mapHint')}">
          <div class="search" role="search">
            <label class="search-box">
              ${icon('search')}
              <input id="placeSearch" type="search" autocomplete="off" enterkeyhint="search" placeholder="${escapeHtml(t('searchPlaceholder'))}" aria-label="${escapeHtml(t('searchPlaceholder'))}">
            </label>
            <div class="search-results" id="searchResults" hidden></div>
          </div>
          <div id="worldMap" class="world-wrap"></div>
          <div class="map-controls">
            <button class="icon-btn raised" id="zoomIn" aria-label="+">${icon('plus')}</button>
            <button class="icon-btn raised" id="zoomOut" aria-label="−"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 12h14"/></svg></button>
          </div>
          <button class="chip raised random" id="randomCity">${icon('shuffle')}<span>${t('randomCity')}</span></button>
        </section>
        <section class="home-body">
          ${hintOnce('home') ? `<p class="hint" id="homeHint">${icon('info', 'small')}<span>${t('hintHome')}</span><button class="icon-btn tiny-x" aria-label="${t('close')}">${icon('close', 'small')}</button></p>` : ''}
          <p class="stats">${trips.length ? escapeHtml(t('stats')(trips.length, countries)) : escapeHtml(t('statsNone'))}</p>
          ${trips.length ? `<h2 class="section-title">${t('yourTrips')}</h2><ul class="trip-list">${trips.map(tripRow).join('')}</ul>` : ''}
          ${Auth.configured() ? `<button class="chip join-chip" id="joinBtn">${icon('users', 'small')}<span>${t('share').join}</span></button>` : ''}
          <h2 class="section-title">${t('readyRoutes')}</h2>
          <div class="region-tabs" role="toolbar">
            ${Object.entries(t('regions')).map(([k, v]) => `<button class="chip" data-region="${k}" aria-pressed="${k === region}">${escapeHtml(v)}</button>`).join('')}
          </div>
          <ul class="city-list" id="cityList"></ul>
          <p class="credits">${t('credits')}</p>
        </section>
      </div>`;
    bindPrefs(app);
    const jc = app.querySelector('#joinBtn');
    if (jc) jc.addEventListener('click', () => Sync.openJoin());
    const hh = app.querySelector('#homeHint');
    if (hh) hh.querySelector('button').addEventListener('click', () => { hh.remove(); hintDone('home'); });

    if (map) map.destroy();
    map = createWorldMap(app.querySelector('#worldMap'), {
      onDot(id) {
        hintDone('home');
        const [kind, key] = id.split(':');
        if (kind === 'trip') Router.go('trip/' + key); else openCity(key);
      },
      onCountry(iso, name) { hintDone('home'); openCountry(iso, name); }
    });
    map.setCountries(countryStates());
    map.setDots([...cityDots(), ...tripDots()]);

    app.querySelector('#zoomIn').addEventListener('click', () => map.zoomIn());
    app.querySelector('#zoomOut').addEventListener('click', () => map.zoomOut());
    app.querySelector('#randomCity').addEventListener('click', () => {
      const ids = Object.keys(CITIES);
      openCity(ids[Math.floor(Math.random() * ids.length)]);
    });
    app.querySelectorAll('.region-tabs button').forEach((b) => b.addEventListener('click', () => { region = b.dataset.region; renderCityList(app); }));
    renderCityList(app);
    bindSearch(app);
  }

  /* ---------- sheets ---------- */
  function openCity(id) {
    const c = CITIES[id];
    if (!c) return;
    map && map.flyTo(c.lat, c.lon, 60, 0.3);
    map && map.highlightCountry(c.iso3);
    const trip = Store.tripForPlace(id);
    const preview = c.plan.slice(0, 3).map((day, i) => `
      <li><span class="pv-day">${escapeHtml(t('dayN')(toRoman(i + 1)))}</span><span>${day.map((a) => escapeHtml(a.title)).join(', ')}</span></li>`).join('');
    applyPlaceTheme(Store.placeFromCity(id));
    Sheet.open({
      title: cityName(c),
      className: 'place-sheet',
      body: `
        <p class="sheet-sub">${escapeHtml(countryName(c.cc))}</p>
        <div class="sheet-art" aria-hidden="true">${cityScene(Store.placeFromCity(id))}</div>
        <p class="sheet-label">${t('mustSee')}</p>
        <div class="mini-spots" id="miniSpots"></div>
        <p>${escapeHtml(t('starterPlan')(c.plan.length))}</p>
        <ol class="plan-preview">${preview}</ol>
        ${trip ? `<button class="btn primary block" id="planCity">${t('openPlan')}</button>`
          : `<button class="btn primary block" id="personalPlan">${icon('spark')}<span>${t('personalPlan')}</span></button>
             <button class="btn block" id="planCity">${t('starterStart')}</button>`}`,
      onClose: () => { map && map.highlightCountry(null); if (!location.hash.startsWith('#/trip')) applyPlaceTheme(null); },
      render(body) {
        Explore.preview(body.querySelector('#miniSpots'), id);
        drawArt(body.querySelector('.sheet-art .scene-art svg'));
        const personal = body.querySelector('#personalPlan');
        if (personal) personal.addEventListener('click', () => Premium.guardNewTrip(() => {
          Planner.open(id, Profile.style(), (prefs) => {
            const tr = Store.createTrip(Store.placeFromCity(id), Planner.generate(id, prefs, prefs.days), prefs);
            Router.go('trip/' + tr.id);
            setTimeout(() => { toast(t('planReady')); Trip.optimizeRoute(false); }, 400);
          });
        }));
        body.querySelector('#planCity').addEventListener('click', () => {
          const go = () => { const tr = trip || Store.createTrip(Store.placeFromCity(id), c.plan); Sheet.close(); Router.go('trip/' + tr.id); };
          trip ? go() : Premium.guardNewTrip(go);
        });
      }
    });
  }

  function openCustomPlace(place) {
    map && map.flyTo(place.lat, place.lon, 60, 0.3);
    const existing = Store.tripForPlace(place.id);
    Sheet.open({
      title: cityName(place),
      className: 'place-sheet',
      body: `
        <p class="sheet-sub">${escapeHtml([place.region, countryName(place.cc, place.country)].filter(Boolean).join(', '))}</p>
        <p>${escapeHtml(t('noStarterPlan'))}</p>
        <button class="btn primary block" id="planPlace">${existing ? t('openPlan') : t('planThisCity')}</button>`,
      render(body) {
        body.querySelector('#planPlace').addEventListener('click', () => {
          const go = () => {
            const { region: _r, country: _c, ...stored } = place;
            const tr = existing || Store.createTrip({ ...stored, country: place.country }, null);
            Sheet.close();
            Router.go('trip/' + tr.id);
          };
          existing ? go() : Premium.guardNewTrip(go);
        });
      }
    });
  }

  function openCountry(iso, englishName) {
    const ids = Object.keys(CITIES).filter((id) => CITIES[id].iso3 === iso);
    const name = ids.length ? countryName(CITIES[ids[0]].cc) : englishName;
    map && map.fitCountry(iso);
    map && map.highlightCountry(iso);
    Sheet.open({
      title: name,
      className: 'place-sheet',
      body: ids.length
        ? `<ul class="city-list compact">${ids.map(cityItem).join('')}</ul>`
        : `<p>${escapeHtml(t('countryNoCities'))}</p><button class="btn block" id="searchCountry">${icon('search')}<span>${escapeHtml(t('searchInCountry')(name))}</span></button>`,
      onClose: () => map && map.highlightCountry(null),
      render(body) {
        body.querySelectorAll('[data-city]').forEach((b) => b.addEventListener('click', () => openCity(b.dataset.city)));
        const s = body.querySelector('#searchCountry');
        if (s) s.addEventListener('click', () => {
          Sheet.close();
          const input = document.getElementById('placeSearch');
          input.value = '';
          input.placeholder = `${name}…`;
          input.focus();
        });
      }
    });
  }

  /* ---------- search ---------- */
  function bindSearch(root) {
    const input = root.querySelector('#placeSearch');
    const box = root.querySelector('#searchResults');
    const hide = () => { box.hidden = true; box.innerHTML = ''; };

    input.addEventListener('input', () => {
      clearTimeout(searchTimer);
      const q = input.value.trim();
      if (!q) { hide(); return; }
      const nq = normalizeText(q);
      const local = Object.keys(CITIES).filter((id) => {
        const c = CITIES[id];
        return [c.name.tr, c.name.en, countryName(c.cc)].some((s) => normalizeText(s).includes(nq));
      }).slice(0, 6);
      renderResults(box, local, null);
      if (q.length >= 2) searchTimer = setTimeout(() => searchWorld(q, box, local), 350);
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { input.value = ''; hide(); }
      if (e.key === 'Enter') { const first = box.querySelector('button'); if (first) first.click(); }
    });
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.search')) hide(); }, { once: false });
  }

  function renderResults(box, localIds, world) {
    let html = '';
    if (localIds.length) {
      html += `<p class="results-head">${t('searchCurated')}</p>` + localIds.map((id) => `
        <button class="result" data-city="${id}"><span>${escapeHtml(cityName(CITIES[id]))}</span><small>${escapeHtml(countryName(CITIES[id].cc))}</small></button>`).join('');
    }
    if (world === 'offline') html += `<p class="results-note">${t('searchOffline')}</p>`;
    else if (world && world.length) {
      html += `<p class="results-head">${t('searchWorld')}</p>` + world.map((p, i) => `
        <button class="result" data-geo="${i}"><span>${escapeHtml(p.name)}</span><small>${escapeHtml([p.admin1, countryName(p.country_code && p.country_code.toLowerCase(), p.country)].filter(Boolean).join(', '))}</small></button>`).join('');
    } else if (world && !localIds.length) html += `<p class="results-note">${t('searchEmpty')}</p>`;
    box.innerHTML = html;
    box.hidden = !html;
    box.querySelectorAll('[data-city]').forEach((b) => b.addEventListener('click', () => { box.hidden = true; document.getElementById('placeSearch').blur(); openCity(b.dataset.city); }));
    box.querySelectorAll('[data-geo]').forEach((b) => b.addEventListener('click', () => {
      const p = world[Number(b.dataset.geo)];
      const cc = (p.country_code || '').toLowerCase();
      box.hidden = true;
      document.getElementById('placeSearch').blur();
      const iso3 = (WORLD_SHAPES.find((s) => normalizeText(s[1]) === normalizeText(p.country)) || [])[0] || null;
      openCustomPlace({ id: 'geo-' + p.id, name: { tr: p.name, en: p.name }, cc, iso3, cur: currencyFor(cc), lat: p.latitude, lon: p.longitude, country: p.country, region: p.admin1 });
    }));
  }

  // Place search through Photon (komoot, OpenStreetMap data), used lightly and with a debounce.
  async function searchWorld(q, box, localIds) {
    const seq = ++searchSeq;
    try {
      const lang = APP_LANG === 'tr' ? 'default' : 'en';
      const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8&lang=${lang}&layer=city&layer=state&layer=country`, { signal: AbortSignal.timeout(8000) });
      const data = await res.json();
      if (seq !== searchSeq) return;
      const curatedNames = new Set(localIds.map((id) => normalizeText(CITIES[id].name.en)));
      const results = (data.features || [])
        .filter((f) => f.properties && f.properties.type !== 'country' && f.geometry)
        .map((f) => ({
          id: `${f.properties.osm_type || 'X'}${f.properties.osm_id}`,
          name: f.properties.name,
          latitude: f.geometry.coordinates[1], longitude: f.geometry.coordinates[0],
          country: f.properties.country || '', country_code: (f.properties.countrycode || '').toUpperCase(),
          admin1: f.properties.state || ''
        }))
        .filter((p, i, arr) => p.name && !curatedNames.has(normalizeText(p.name)) && arr.findIndex((o) => o.name === p.name && o.country === p.country) === i);
      renderResults(box, localIds, results);
    } catch {
      if (seq === searchSeq) renderResults(box, localIds, 'offline');
    }
  }

  return { render, currencyFor };
})();
