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

  async function loadWeather(el, trip) {
    const start = trip.days[0].date, end = trip.days[trip.days.length - 1].date;
    const { lat, lon } = trip.place;
    const until = daysBetween(todayStr(), end);
    const fromNow = daysBetween(todayStr(), start);
    let url, note;
    if (fromNow >= -1 && until <= 15) {
      url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_probability_max&timezone=auto&start_date=${start}&end_date=${end}`;
      note = t('weatherForecast');
    } else {
      // Too far ahead (or in the past): show the same calendar days of last year.
      const shift = (s) => { const d = parseDate(s); d.setFullYear(d.getFullYear() - (fromNow > 0 ? 1 : 0)); return toDateStr(d); };
      const s = fromNow > 0 ? shift(start) : start, e = fromNow > 0 ? shift(end) : end;
      url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_sum&timezone=auto&start_date=${s}&end_date=${e}`;
      note = fromNow > 0 ? t('weatherLastYear') : 'Open-Meteo.';
    }
    let data = null, fromCache = false;
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
      data = await res.json();
      if (!data.daily || !data.daily.time || !data.daily.time.length) throw new Error('empty');
      Cache.set('weather:' + trip.id, { data, note });
    } catch {
      const saved = Cache.get('weather:' + trip.id);
      if (saved) { data = saved.data; note = saved.note; fromCache = true; }
    }
    try {
      if (!data) throw new Error('none');
      el.innerHTML = `<ul class="wx-row">${data.daily.time.map((_, i) => {
        const date = trip.days[i] ? trip.days[i].date : data.daily.time[i];
        const max = data.daily.temperature_2m_max[i], min = data.daily.temperature_2m_min[i];
        if (max == null) return '';
        return `<li><span class="wx-day">${escapeHtml(weekday(date))} ${parseDate(date).getDate()}</span>${wxIcon(data.daily.weathercode[i])}<span class="wx-max">${Math.round(max)}°</span><span class="wx-min">${Math.round(min)}°</span></li>`;
      }).join('')}</ul><p class="tool-note">${escapeHtml(note)}${fromCache ? ' ' + escapeHtml(t('savedCopy')) : ''}</p>`;
    } catch {
      el.innerHTML = `<p class="empty">${t('weatherError')}</p>`;
    }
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
