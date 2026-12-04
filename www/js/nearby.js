/* "Near me": the city's places and food spots sorted by walking distance from where you are. */
const Nearby = (() => {
  let filter = 'all';

  function walk(km) { const min = Math.round(km / 4.8 * 60); return min < 60 ? t('walkMin')(Math.max(1, min)) : t('walkHours')((min / 60).toFixed(1)); }

  async function candidates(trip) {
    const id = trip.place.id;
    const list = [];
    (HIGHLIGHTS[id] || []).forEach((h) => list.push({ kind: 'sight', title: (APP_LANG === 'tr' && h[1]) || h[0].replace(/ \([^)]*\)$/, '').replace(/, .*$/, ''), cat: h[2], badges: h[3], a: { title: (APP_LANG === 'tr' && h[1]) || h[0], place: '' } }));
    (FOOD[id] || []).forEach((f) => list.push({ kind: 'food', title: f[2], sub: APP_LANG === 'en' ? f[1] : f[0], cat: 'yemek', tier: f[4], a: { title: f[2], place: f[3] } }));
    trip.days.filter((d) => !d.activities.some((a) => /^(Günübirlik|Day trip)/i.test(a.title))).forEach((d) => d.activities.forEach((a) => {
      if (/^(Günübirlik|Day trip)|^(Öğle|Akşam) yemeği$|^(Lunch|Dinner)$/i.test(a.title)) return;
      if (!list.some((x) => normalizeText(x.title) === normalizeText(a.title))) list.push({ kind: 'plan', title: a.title, cat: a.cat, a });
    }));
    await Promise.all(list.map(async (x) => { x.pos = await Geo.locate(x.a, trip.place); }));
    return list.filter((x) => x.pos);
  }

  function rows(list, from) {
    return list
      .filter((x) => filter === 'all' || (filter === 'food' ? x.cat === 'yemek' : x.cat !== 'yemek'))
      .map((x) => ({ ...x, d: Geo.km(from, x.pos) }))
      .sort((a, b) => a.d - b.d)
      .slice(0, 15)
      .map((x, i) => `
        <li class="near-row cat-${x.cat}" style="--i:${i}">
          <span class="near-ic">${icon(x.cat, 'small')}</span>
          <span class="near-main"><strong>${escapeHtml(x.title)}</strong>${x.sub ? `<small>${escapeHtml(x.sub)}</small>` : ''}</span>
          <span class="near-dist"><b>${x.d < 1 ? Math.round(x.d * 1000) + ' m' : x.d.toFixed(1) + ' km'}</b><small>${escapeHtml(walk(x.d))}</small></span>
          <a class="icon-btn tiny" href="https://www.google.com/maps/dir/?api=1&destination=${x.pos.lat},${x.pos.lon}&travelmode=walking" target="_blank" rel="noopener" aria-label="${t('directions')}">${icon('route')}</a>
        </li>`).join('');
  }

  function open(trip) {
    Sheet.open({
      title: t('nearMe'),
      className: 'near-sheet',
      body: `<p class="sheet-sub" id="nearStatus">${t('locating')}</p>
        <div class="filter-row" role="toolbar">
          ${['all', 'sight', 'food'].map((k) => `<button class="chip" data-nf="${k}" aria-pressed="${filter === k}">${escapeHtml(t('nearFilters')[k])}</button>`).join('')}
        </div>
        <ul class="near-list" id="nearList"><li class="near-loading"><span></span><span></span><span></span></li></ul>`,
      async render(sheet) {
        const status = sheet.querySelector('#nearStatus');
        const listEl = sheet.querySelector('#nearList');
        let from = null;
        try {
          from = await Native.position();
          if (Geo.km(from, trip.place) > 60) { status.textContent = t('notInCity')(cityName(trip.place)); from = { lat: trip.place.lat, lon: trip.place.lon }; }
          else status.textContent = t('fromYou');
        } catch {
          status.textContent = t('noLocation');
          from = { lat: trip.place.lat, lon: trip.place.lon };
        }
        const list = await candidates(trip);
        const paint = () => { listEl.innerHTML = rows(list, from) || `<li class="empty">${t('mapOffline')}</li>`; };
        paint();
        sheet.querySelectorAll('[data-nf]').forEach((b) => b.addEventListener('click', () => {
          filter = b.dataset.nf;
          sheet.querySelectorAll('[data-nf]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
          paint();
        }));
      }
    });
  }

  return { open };
})();
