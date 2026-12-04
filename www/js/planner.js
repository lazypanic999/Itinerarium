/* Personal plan wizard and generator.
   The wizard asks who is travelling, the budget, the pace and interests; the generator then builds
   each day from the city's must-see places, food guide and experiences without repeating anything. */
const Planner = (() => {
  const WHO = ['c', 'f', 'r', 's'];
  const INTERESTS = ['history', 'art', 'food', 'views', 'walks', 'night'];
  const DEFAULTS = { who: 'c', budget: 2, pace: 'medium', days: 4, interests: ['history', 'food', 'views'] };

  const SLOTS = {
    slow: ['m', 'lunch', 'a', 'dinner'],
    medium: ['m', 'm2', 'lunch', 'a', 's', 'dinner'],
    fast: ['m', 'm2', 'lunch', 'a', 'a2', 's', 'dinner', 'e']
  };
  const TIMES = {
    slow: { m: '10:00', lunch: '13:00', a: '15:30', dinner: '19:30' },
    medium: { m: '09:30', m2: '11:30', lunch: '13:30', a: '15:30', s: '18:00', dinner: '20:00' },
    fast: { m: '08:30', m2: '10:30', lunch: '12:30', a: '14:30', a2: '16:30', s: '18:30', dinner: '20:00', e: '22:00' }
  };

  const SNACK = /gelato|ice cream|macaron|chocolate|churros|pastel|nata|baklava|delight|coffee|caf[eé]|\btea\b|waffle|croissant|pastr|cake|bun|egg tart|kugelhopf|sfogliatella|loukoumades|cheesecake|panettone|bagel|petha|stroopwafel|trdeln|l[aá]ngos|fika|franzbr|a[cç]a[ií]|obwarzanek|simit|sweets|dessert|matcha|mango sticky|beignet|boyoz|supplì|pizza slice|hot dog|fries|frites/i;
  const isSnack = (f) => SNACK.test(f[1]);
  // Significant words, so "Kolezyum & Forum Romano" is recognised as already covered by "Kolezyum".
  const words = (s) => normalizeText(s).split(/[^a-z0-9]+/).filter((w) => w.length >= 5);

  function hasGuide(placeId) { return !!(placeId && FOOD[placeId] && HIGHLIGHTS[placeId]); }

  function sightScore(h, prefs, i) {
    const [, , cat, badges] = h;
    const it = prefs.interests;
    let s = 0;
    if (cat === 'muze') s += (it.includes('history') ? 2 : 0) + (it.includes('art') ? 2 : 0);
    if (cat === 'manzara') s += it.includes('views') ? 3 : 1;
    if (cat === 'gezi') s += it.includes('walks') ? 2 : 1;
    if (cat === 'yemek') s += it.includes('food') ? 2 : 0;
    s += badges.includes('wonder') ? 3 : badges.includes('unesco') ? 1.5 : 0;
    if (prefs.who === 'f' && cat === 'muze' && !badges.length) s -= 0.5;
    return s - i * 0.15; // keep the list's own order as a tie-breaker
  }

  function expScore(x, prefs) {
    const [, , tier, who, time, cat] = x;
    if (!who.includes(prefs.who) || tier > prefs.budget) return -Infinity;
    const it = prefs.interests;
    let s = 1 + (tier === prefs.budget ? 1 : 0);
    if (time === 'e' && it.includes('night')) s += 2;
    if (cat === 'yemek' && it.includes('food')) s += 1.5;
    if (cat === 'manzara' && it.includes('views')) s += 1.5;
    if (cat === 'muze' && (it.includes('history') || it.includes('art'))) s += 1;
    return s;
  }

  function foodScore(f, prefs, meal) {
    const tier = f[4];
    if (tier > prefs.budget) return -Infinity;
    let s = 3 - Math.abs(prefs.budget - tier);
    if (meal === 'lunch' && tier === 1) s += 1;
    if (meal === 'dinner' && tier === prefs.budget) s += 1.5;
    if (prefs.interests.includes('food')) s += tier === 3 ? 0.5 : 0;
    return s;
  }

  function label(h) { return (APP_LANG === 'tr' && h[1]) || h[0].replace(/ \([^)]*\)$/, '').replace(/, .*$/, ''); }

  // Builds a list of days. Each pool item is used once; when a pool runs dry the starter plan fills in.
  function generate(placeId, prefs, dayCount, exclude = []) {
    const city = CITIES[placeId];
    const sights = (HIGHLIGHTS[placeId] || []).map((h, i) => ({ h, score: sightScore(h, prefs, i) })).sort((a, b) => b.score - a.score);
    const exps = (EXPERIENCES[placeId] || []).map((x) => ({ x, score: expScore(x, prefs) })).filter((e) => e.score > -Infinity).sort((a, b) => b.score - a.score);
    const foods = (FOOD[placeId] || []).slice();
    const starter = city.plan.flat().filter((a) => a.cat !== 'yemek');
    const usedFood = new Set();
    const usedSight = new Set();
    const usedExp = new Set();
    const usedStarter = new Set();

    const usedWords = new Set();
    const remember = (...names) => names.forEach((n) => words(n).forEach((w) => usedWords.add(w)));
    const covered = (title) => words(title).some((w) => usedWords.has(w));
    const [hoodsRaw, tripsRaw] = EXTRAS[placeId] || [[], []];
    const short = (n) => n.replace(/ \([^)]*\)$/, '').replace(/, .*$/, '');
    const hoods = hoodsRaw.map(short);
    const dayTrips = tripsRaw.map(short);
    let hoodIdx = 0, tripIdx = 0;

    // Things already in the plan (when extending it) are not suggested again.
    if (exclude.length) {
      remember(...exclude);
      sights.forEach((x) => { if (covered(x.h[0]) || covered(x.h[1] || '')) usedSight.add(x); });
      foods.forEach((f) => { if (covered(f[2])) usedFood.add(f); });
      exps.forEach((e) => { if (covered(e.x[0]) || covered(e.x[1])) usedExp.add(e); });
    }
    const takeHood = () => {
      while (hoodIdx < hoods.length) {
        const n = hoods[hoodIdx++];
        if (covered(n)) continue;
        remember(n);
        return { title: t('hoodWalk')(n), cat: 'gezi', place: n, note: t('hoodNote') };
      }
      return null;
    };
    const takeSight = (pred) => {
      const pick = sights.find((s) => !usedSight.has(s) && (!pred || pred(s.h)));
      if (pick) {
        usedSight.add(pick);
        remember(pick.h[0], pick.h[1]);
        return { title: label(pick.h), cat: pick.h[2], place: cityName(city), note: pick.h[3].includes('wonder') ? t('noteWonder') : pick.h[3].includes('unesco') ? t('noteUnesco') : '' };
      }
      const st = starter.find((a) => !usedStarter.has(a) && !covered(a.title) && (!pred || pred([a.title, '', a.cat, []])));
      if (st) {
        usedStarter.add(st);
        remember(st.title);
        return { title: st.title, cat: st.cat, place: st.place, note: st.note || '' };
      }
      return pred && pred(['', '', 'manzara', []]) && !pred(['', '', 'gezi', []]) ? null : (takeHood() || takeExp('any'));
    };
    const takeExp = (time) => {
      const pick = exps.find((e) => !usedExp.has(e) && (time === 'any' || e.x[4] === time));
      if (!pick) return null;
      usedExp.add(pick);
      const [tr, en, tier, , , cat] = pick.x;
      return { title: APP_LANG === 'en' ? en : tr, cat, place: cityName(city), note: t('expNote')(tier), tier, kind: 'experience' };
    };
    const takeFood = (meal) => {
      const fits = (f) => (meal === 'snack' ? isSnack(f) : !isSnack(f));
      const ranked = foods.map((f) => ({ f, s: foodScore(f, prefs, meal === 'snack' ? 'lunch' : meal) })).filter((x) => x.s > -Infinity && !usedFood.has(x.f) && fits(x.f)).sort((a, b) => b.s - a.s);
      if (!ranked.length && meal === 'snack') return null;
      const pick = ranked[0];
      if (!pick) return { title: t(meal === 'lunch' ? 'genericLunch' : 'genericDinner'), cat: 'yemek', place: cityName(city), note: t('genericNote') };
      usedFood.add(pick.f);
      const [dishTr, dishEn, place, area, tier, tip] = pick.f;
      return {
        title: place, cat: 'yemek', place: area,
        note: APP_LANG === 'en' ? `Order: ${dishEn}. ${'€'.repeat(tier)}` : `Mutlaka: ${dishTr}. ${tip}`,
        tier, kind: 'food', dish: APP_LANG === 'en' ? dishEn : dishTr
      };
    };

    const slots = SLOTS[prefs.pace] || SLOTS.medium;
    const times = TIMES[prefs.pace] || TIMES.medium;
    const days = [];
    for (let d = 0; d < dayCount; d++) {
      const acts = [];
      const push = (time, a) => { if (a) acts.push({ id: uid(), time, done: false, photo: null, ...a }); };
      // From day 4 on, every fourth day is a day trip out of the city while there are trips left.
      const poolsEmpty = !sights.some((x) => !usedSight.has(x)) && !starter.some((a) => !usedStarter.has(a) && !covered(a.title)) && hoodIdx >= hoods.length;
      if (((d >= 3 && (d - 3) % 4 === 0) || poolsEmpty) && tripIdx < dayTrips.length && !covered(dayTrips[tripIdx])) {
        const where = dayTrips[tripIdx++];
        remember(where);
        push('08:30', { title: t('dayTrip')(where), cat: 'ulasim', place: where, note: t('dayTripNote') });
        push('13:00', { title: t('lunchIn')(where), cat: 'yemek', place: where, note: t('genericNote') });
        push('16:00', { title: t('exploreIn')(where), cat: 'gezi', place: where, note: '' });
        push(times.dinner || '20:00', takeFood('dinner'));
        days.push(acts);
        continue;
      }
      for (const slot of slots) {
        let a = null;
        if (slot === 'lunch' || slot === 'dinner') a = takeFood(slot);
        else if (slot === 'm') a = (d > 0 && d % 2 === 0 && takeExp('m')) || takeSight((h) => h[2] !== 'yemek') || { title: t('freeMorning'), cat: 'gezi', place: cityName(city), note: t('freeNote') };
        else if (slot === 'm2') a = takeSight((h) => h[2] !== 'yemek');
        else if (slot === 'a2' && prefs.interests.includes('food')) a = takeFood('snack') || takeSight() || takeExp('a');
        else if (slot === 'a' || slot === 'a2') a = (slot === 'a' && d % 2 === 1 && takeExp('a')) || takeSight() || takeExp('a');
        else if (slot === 's') a = takeExp('s') || takeSight((h) => h[2] === 'manzara') || null;
        else if (slot === 'e') a = prefs.who === 'f' ? null : takeExp('e');
        push(times[slot], a);
      }
      // A sweet stop in the afternoon for food lovers on a medium pace.
      if (prefs.pace === 'medium' && prefs.interests.includes('food')) {
        const snack = takeFood('snack');
        if (snack) acts.push({ id: uid(), time: '17:00', done: false, photo: null, ...snack });
      }
      // Nights out for couples and friends on medium pace too, every other day.
      if (prefs.pace === 'medium' && prefs.who !== 'f' && d % 2 === 1) {
        const night = takeExp('e');
        if (night) acts.push({ id: uid(), time: '22:00', done: false, photo: null, ...night });
      }
      days.push(acts);
    }
    return days;
  }

  /* ---------- wizard ---------- */
  function optionCard(name, value, selected, iconName, title, sub, type = 'radio') {
    return `<label class="opt-card${selected ? ' on' : ''}">
      <input type="${type}" name="${name}" value="${value}" ${selected ? 'checked' : ''}>
      <span class="opt-ic">${iconName}</span>
      <span class="opt-title">${escapeHtml(title)}</span>
      ${sub ? `<span class="opt-sub">${escapeHtml(sub)}</span>` : ''}
    </label>`;
  }

  // onDone(prefs) is called when the user confirms.
  function open(placeId, initial, onDone) {
    const prefs = { ...DEFAULTS, ...(initial || {}), interests: [...((initial && initial.interests) || DEFAULTS.interests)] };
    let step = 0;
    const W = t('wizard');
    const steps = [
      () => `<p class="wz-q">${W.who}</p><div class="opt-grid">${WHO.map((k) => optionCard('who', k, prefs.who === k, `<span class="opt-glyph">${W.whoGlyph[k]}</span>`, W.whoOpts[k][0], W.whoOpts[k][1])).join('')}</div>`,
      () => `<p class="wz-q">${W.budget}</p><div class="opt-grid one">${[1, 2, 3].map((k) => optionCard('budget', k, prefs.budget === k, `<span class="opt-glyph money">${'€'.repeat(k)}</span>`, W.budgetOpts[k][0], W.budgetOpts[k][1])).join('')}</div>`,
      () => `<p class="wz-q">${W.pace}</p><div class="opt-grid one">${['slow', 'medium', 'fast'].map((k) => optionCard('pace', k, prefs.pace === k, `<span class="opt-glyph">${{ slow: '4', medium: '6', fast: '8' }[k]}</span>`, W.paceOpts[k][0], W.paceOpts[k][1])).join('')}</div>
        <div class="wz-days"><span>${W.days}</span><div class="stepper"><button type="button" data-step="-1" aria-label="-">−</button><output name="daysOut">${prefs.days}</output><input type="hidden" name="days" value="${prefs.days}"><button type="button" data-step="1" aria-label="+">+</button></div></div>`,
      () => `<p class="wz-q">${W.interests}</p><div class="opt-grid">${INTERESTS.map((k) => optionCard('interests', k, prefs.interests.includes(k), icon(W.interestIcons[k]), W.interestOpts[k], '', 'checkbox')).join('')}</div>`
    ];

    function paint(body, dir) {
      const last = step === steps.length - 1;
      body.innerHTML = `
        <div class="wz-progress" aria-hidden="true">${steps.map((_, i) => `<span class="${i <= step ? 'on' : ''}"></span>`).join('')}</div>
        <form class="wz-step ${dir || ''}" id="wzForm">${steps[step]()}
          <div class="form-actions wz-actions">
            ${step > 0 ? `<button type="button" class="btn ghost" id="wzBack">${icon('back')}<span>${W.back}</span></button>` : ''}
            <button type="submit" class="btn primary">${last ? icon('spark') + `<span>${W.build}</span>` : `<span>${W.next}</span>`}</button>
          </div>
        </form>`;
      const form = body.querySelector('#wzForm');
      form.querySelectorAll('input').forEach((inp) => inp.addEventListener('change', () => {
        form.querySelectorAll('.opt-card').forEach((c) => c.classList.toggle('on', c.querySelector('input').checked));
      }));
      form.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => {
        prefs.days = Math.max(1, Math.min(14, prefs.days + Number(b.dataset.step)));
        form.querySelector('[name="days"]').value = prefs.days;
        form.querySelector('output').textContent = prefs.days;
      }));
      const back = body.querySelector('#wzBack');
      if (back) back.addEventListener('click', () => { read(form); step--; paint(body, 'from-left'); });
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        read(form);
        if (step < steps.length - 1) { step++; paint(body, 'from-right'); return; }
        building(body);
      });
    }
    function read(form) {
      const f = new FormData(form);
      if (f.has('who')) prefs.who = f.get('who');
      if (f.has('budget')) prefs.budget = Number(f.get('budget'));
      if (f.has('pace')) prefs.pace = f.get('pace');
      if (f.has('days')) prefs.days = Number(f.get('days')) || prefs.days;
      if (form.querySelector('[name="interests"]')) prefs.interests = f.getAll('interests');
    }
    function building(body) {
      body.innerHTML = `<div class="wz-building">
        <svg viewBox="0 0 300 60" class="wz-route" aria-hidden="true"><path d="M10 45 C60 5 100 55 150 30 S240 10 290 25"/>${[10, 80, 150, 220, 290].map((x, i) => `<circle cx="${x}" cy="${[45, 26, 30, 17, 25][i]}" r="4" style="--i:${i}"/>`).join('')}</svg>
        <p>${escapeHtml(W.building(cityName(CITIES[placeId])))}</p></div>`;
      setTimeout(() => { Sheet.close(); onDone({ ...prefs }); }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 1300);
    }

    Sheet.open({
      title: W.title, className: 'wizard-sheet', body: '', render: (body) => paint(body),
      onClose: () => { if (!location.hash.startsWith('#/trip')) applyPlaceTheme(null); }
    });
    applyPlaceTheme(Store.placeFromCity(placeId));
  }

  function summary(prefs) {
    if (!prefs) return '';
    const W = t('wizard');
    return `${W.whoOpts[prefs.who][0]}, ${W.budgetOpts[prefs.budget][0].toLocaleLowerCase(locale())}, ${W.paceOpts[prefs.pace][0].toLocaleLowerCase(locale())}`;
  }

  return { open, generate, hasGuide, summary, defaults: DEFAULTS };
})();
