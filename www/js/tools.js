/* Tools tab: weather for the trip dates and a currency converter preset to the local currency. */
const Tools = (() => {
  const CURRENCIES = ['TRY', 'EUR', 'USD', 'GBP', 'CHF', 'JPY', 'CNY', 'KRW', 'INR', 'AED', 'EGP', 'MAD', 'THB', 'SGD', 'HKD', 'IDR', 'VND',
    'AUD', 'NZD', 'CAD', 'MXN', 'BRL', 'ARS', 'PEN', 'ZAR', 'TZS', 'CZK', 'HUF', 'PLN', 'DKK', 'SEK', 'NOK', 'ISK', 'GEL', 'AZN'];

  // WMO weather codes grouped into a few drawable kinds.
  function kind(code) {
    if (code === 0) return 'clear';
    if (code <= 2) return 'partly';
    if (code === 3 || code === 45 || code === 48) return 'cloud';
    if (code >= 71 && code <= 77 || code === 85 || code === 86) return 'snow';
    if (code >= 95) return 'storm';
    return 'rain';
  }
  const WX = {
    clear: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    partly: '<circle cx="9" cy="8.5" r="3.5"/><path d="M8 19h9a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.5 1.5A2.8 2.8 0 0 0 8 19z"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.5 1.8A3.2 3.2 0 0 0 7 18z"/>',
    rain: '<path d="M7 14h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.5 1.8A3.2 3.2 0 0 0 7 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
    snow: '<path d="M7 14h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.5 1.8A3.2 3.2 0 0 0 7 14z"/><path d="M8 18h.01M12 20h.01M16 18h.01"/>',
    storm: '<path d="M7 14h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.5 1.8A3.2 3.2 0 0 0 7 14z"/><path d="m12 14-2 4h3l-2 4"/>'
  };
  function wxIcon(code) { const k = kind(code); return `<svg class="wx wx-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${WX[k]}</svg>`; }

  // MET Norway symbol codes grouped into the same drawable kinds.
  function metKind(sym) {
    const s = String(sym || '');
    if (/thunder/.test(s)) return 'storm';
    if (/snow|sleet/.test(s)) return 'snow';
    if (/rain|showers/.test(s)) return 'rain';
    if (/fog|cloudy$/.test(s) && !/partly/.test(s)) return 'cloud';
    if (/partly|fair/.test(s)) return 'partly';
    return 'clear';
  }

  // MET Norway (api.met.no): free for commercial use under CC BY 4.0. Forecast reaches about 9 days ahead.
  // The app asks MET directly; if that is refused, it goes through our own server, which sends the identifying
  // User-Agent MET asks for and caches responses.
  async function fetchMet(lat, lon) {
    const q = `lat=${(+lat).toFixed(3)}&lon=${(+lon).toFixed(3)}`;
    const urls = [`https://api.met.no/weatherapi/locationforecast/2.0/compact?${q}`];
    const base = (window.ITINERARIUM_API_URL || '').replace(/\/$/, '');
    if (base || location.protocol.startsWith('http')) urls.push(`${base}/api/weather?${q}`);
    let last;
    for (const u of urls) {
      try {
        const res = await fetch(u, { signal: AbortSignal.timeout(10000) });
        if (!res.ok) throw new Error(String(res.status));
        return await res.json();
      } catch (err) { last = err; }
    }
    throw last || new Error('weather');
  }
  // Hourly series to one row per local day: max/min temperature and the most common midday symbol.
  function dailyFromMet(json, tzOffsetMin) {
    const days = {};
    for (const p of (json.properties && json.properties.timeseries) || []) {
      const local = new Date(Date.parse(p.time) + tzOffsetMin * 60000);
      const key = local.toISOString().slice(0, 10), hour = local.getUTCHours();
      const d = days[key] || (days[key] = { max: -99, min: 99, sym: null, symHour: 99 });
      const t = p.data.instant.details.air_temperature;
      if (t != null) { d.max = Math.max(d.max, t); d.min = Math.min(d.min, t); }
      const next = p.data.next_6_hours || p.data.next_1_hours || p.data.next_12_hours;
      if (next && next.summary && Math.abs(hour - 12) < Math.abs(d.symHour - 12)) { d.sym = next.summary.symbol_code; d.symHour = hour; }
    }
    return days;
  }

  async function loadWeather(el, trip) {
    const start = trip.days[0].date, end = trip.days[trip.days.length - 1].date;
    const { lat, lon } = trip.place;
    const fromNow = daysBetween(todayStr(), start);
    const credit = t('weatherCredit');
    if (fromNow > 8) {
      el.innerHTML = `<p class="empty">${escapeHtml(t('weatherTooFar')(fromNow - 8))}</p><p class="tool-note">${escapeHtml(credit)}</p>`;
      return;
    }
    let days = null, fromCache = false;
    // Rough local offset from longitude is enough to group hours into days.
    const tz = Math.round(lon / 15) * 60;
    try {
      days = dailyFromMet(await fetchMet(lat, lon), tz);
      Cache.set('weather:' + trip.id, { days });
    } catch {
      const saved = Cache.get('weather:' + trip.id);
      if (saved && saved.days) { days = saved.days; fromCache = true; }
    }
    const rows = days ? trip.days.map((d) => [d.date, days[d.date]]).filter(([, v]) => v && v.max > -99) : [];
    if (!rows.length) { el.innerHTML = `<p class="empty">${t('weatherError')}</p>`; return; }
    el.innerHTML = `<ul class="wx-row">${rows.map(([date, v]) => {
      const k = metKind(v.sym);
      return `<li><span class="wx-day">${escapeHtml(weekday(date))} ${parseDate(date).getDate()}</span><svg class="wx wx-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${WX[k]}</svg><span class="wx-max">${Math.round(v.max)}°</span><span class="wx-min">${Math.round(v.min)}°</span></li>`;
    }).join('')}</ul><p class="tool-note">${escapeHtml(t('weatherForecast'))} ${escapeHtml(credit)}${fromCache ? ' ' + escapeHtml(t('savedCopy')) : ''}</p>`;
  }

  let rateCache = {};
  async function rate(from, to) {
    const key = from + to;
    if (rateCache[key]) return rateCache[key];
    try { return await fetchRate(from, to); } catch (err) {
      const saved = Cache.get('rate:' + key);
      if (saved) return { ...saved, saved: true };
      throw err;
    }
  }
  async function fetchRate(from, to) {
    const key = from + to;
    try {
      const res = await fetch(`https://api.frankfurter.dev/v2/rate/${from}/${to}`, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) throw new Error(String(res.status));
      const data = await res.json();
      if (typeof data.rate !== 'number') throw new Error('format');
      rateCache[key] = { rate: data.rate, date: data.date };
    } catch {
      const res = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`, { signal: AbortSignal.timeout(8000) });
      const data = await res.json();
      if (!data.rates || typeof data.rates[to] !== 'number') throw new Error('unsupported');
      rateCache[key] = { rate: data.rates[to], date: data.date };
    }
    Cache.set('rate:' + key, rateCache[key]);
    return rateCache[key];
  }

  // Stores weather and the main exchange rates for offline use.
  async function prefetch(trip) {
    const el = document.createElement('div');
    await loadWeather(el, trip);
    const cur = trip.place.cur || 'EUR';
    await Promise.all([['TRY', cur], [cur, 'TRY'], ['EUR', cur], ['USD', cur]].filter(([a, b]) => a !== b).map(([a, b]) => fetchRate(a, b).catch(() => null)));
  }

  function render(body, trip) {
    const local = trip.place.cur || 'EUR';
    const list = CURRENCIES.includes(local) ? CURRENCIES : [local, ...CURRENCIES];
    let from = local === 'TRY' ? 'EUR' : 'TRY';
    let to = local === 'TRY' ? 'TRY' : local;
    const opts = (sel) => list.map((c) => `<option ${c === sel ? 'selected' : ''}>${c}</option>`).join('');
    body.innerHTML = `
      <section class="panel">
        <div class="panel-head"><h2>${t('weather')}</h2></div>
        <div id="weather"><p class="empty">…</p></div>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>${t('currency')}</h2></div>
        <div class="fx">
          <label class="field fx-amount"><span>${t('amount')}</span><input id="fxAmount" type="number" inputmode="decimal" value="100" min="0"></label>
          <div class="fx-pair">
            <select id="fxFrom" aria-label="From">${opts(from)}</select>
            <button class="icon-btn" id="fxSwap" aria-label="${t('swap')}">${icon('swap')}</button>
            <select id="fxTo" aria-label="To">${opts(to)}</select>
          </div>
          <output class="fx-result" id="fxResult"></output>
          <p class="tool-note" id="fxNote"></p>
        </div>
      </section>`;
    loadWeather(body.querySelector('#weather'), trip);

    const amount = body.querySelector('#fxAmount'), fromSel = body.querySelector('#fxFrom'), toSel = body.querySelector('#fxTo');
    const out = body.querySelector('#fxResult'), note = body.querySelector('#fxNote');
    let seq = 0;
    const update = async () => {
      const my = ++seq;
      const a = Number(amount.value) || 0, f = fromSel.value, tt = toSel.value;
      if (f === tt) { out.textContent = `${a.toLocaleString(locale())} ${tt}`; note.textContent = ''; return; }
      out.textContent = '…';
      try {
        const r = await rate(f, tt);
        if (my !== seq) return;
        const v = a * r.rate;
        out.textContent = `${a.toLocaleString(locale())} ${f} = ${v.toLocaleString(locale(), { maximumFractionDigits: v < 10 ? 4 : 2 })} ${tt}`;
        note.textContent = t('rateNote')(fmtDay(r.date, { day: 'numeric', month: 'long', year: 'numeric' }));
      } catch {
        if (my !== seq) return;
        out.textContent = '';
        note.textContent = t('rateError');
      }
    };
    amount.addEventListener('input', update);
    fromSel.addEventListener('change', update);
    toSel.addEventListener('change', update);
    body.querySelector('#fxSwap').addEventListener('click', () => { const x = fromSel.value; fromSel.value = toSel.value; toSel.value = x; update(); });
    update();
  }

  return { render, prefetch, rate };
})();
