/* Trip screen: header, day strip, activity timeline and the bottom tab bar. */
const Trip = (() => {
  let trip = null;
  let tab = 'plan';
  let myDay = false; // shared trips: hide activities I am skipping
  let activeDay = 0;
  const TABS = ['plan', 'explore', 'map', 'info', 'memories'];
  const TAB_ICONS = { plan: 'plan', explore: 'compass', map: 'map', info: 'book', memories: 'memories' };

  function current() { return trip; }
  function save() { return Store.touch(trip); }

  function defaultDay() {
    const i = trip.days.findIndex((d) => d.date === todayStr());
    return i >= 0 ? i : 0;
  }

  function render(id, tabName) {
    const found = Store.trip(id);
    if (!found) { Router.go('', true); return; }
    const isNewTrip = !trip || trip.id !== found.id;
    trip = found;
    if (isNewTrip) activeDay = defaultDay();
    if (activeDay >= trip.days.length) activeDay = 0;
    tab = TABS.includes(tabName) ? tabName : 'plan';
    Store.load().lastTripId = trip.id;

    const app = document.getElementById('app');
    const start = trip.days[0]?.date, end = trip.days[trip.days.length - 1]?.date;
    applyPlaceTheme(trip.place);
    app.className = 'screen trip tab-' + tab;
    app.innerHTML = `
      <header class="topbar">
        <a class="back" href="#/">${icon('back')}<span>${t('back')}</span></a>
        <div class="topbar-actions">
          ${prefsButtons()}
          <button class="icon-btn" id="tripMenu" aria-label="${t('menu')}">${icon('more')}</button>
        </div>
      </header>
      <section class="trip-head">
        <p class="eyebrow">${escapeHtml(countryName(trip.place.cc, trip.place.country))}</p>
        <h1>${escapeHtml(cityName(trip.place))}</h1>
        ${cityArt(trip.place) ? `<div class="hero-art" aria-hidden="true">${cityScene(trip.place)}</div>` : '<div class="hero-band" aria-hidden="true"></div>'}
        <input class="trip-title" id="tripTitle" value="${escapeHtml(trip.title)}" placeholder="${escapeHtml(t('tripNamePh'))}" aria-label="${escapeHtml(t('tripNameLabel'))}">
        <button class="date-line" id="editDates">
          <span class="date-range">${start ? escapeHtml(fmtRange(start, end)) : ''}</span>
          <span>${escapeHtml(t('daysCount')(trip.days.length))}</span>
          ${icon('edit', 'small')}
        </button>
        ${trip.prefs ? `<p class="prefs-line">${escapeHtml(Planner.summary(trip.prefs))}</p>` : ''}
        ${Sync.strip(trip)}
      </section>
      <div class="tab-body" id="tabBody"></div>
      <nav class="tabbar" aria-label="Sekmeler">
        ${TABS.map((k) => `<a href="#/trip/${trip.id}/${k}" class="${k === tab ? 'active' : ''}" ${k === tab ? 'aria-current="page"' : ''}>${icon(TAB_ICONS[k])}<span>${t('tabs')[k]}</span></a>`).join('')}
      </nav>`;
    bindPrefs(app);
    app.querySelector('#tripTitle').addEventListener('change', (e) => { trip.title = e.target.value.trim(); save(); });
    app.querySelector('#editDates').addEventListener('click', openDates);
    app.querySelector('#tripMenu').addEventListener('click', openMenu);
    const ms = app.querySelector('#membersStrip');
    if (ms) ms.addEventListener('click', () => Router.go(`trip/${trip.id}/team`));
    Sync.viewing(trip);

    if (isNewTrip) {
      app.classList.add('enter');
      drawArt(app.querySelector('.hero-art .scene-art svg'));
      setTimeout(() => app.classList.remove('enter'), 1400);
    }
    const body = app.querySelector('#tabBody');
    if (tab === 'plan') renderPlan(body);
    if (tab === 'map') TripMap.render(body, trip, activeDay, (d) => { activeDay = d; });
    if (tab === 'explore') Explore.render(body, trip);
    if (tab === 'info') Handbook.render(body, trip, save);
    if (tab === 'memories') Memories.render(body, trip);
    window.scrollTo(0, 0);
  }

  /* ---------- plan tab ---------- */
  function dayStrip() {
    return `<div class="day-strip" role="tablist">${trip.days.map((d, i) => {
      const count = d.activities.length;
      const done = count && d.activities.every((a) => a.done);
      return `<button role="tab" class="ticket${i === activeDay ? ' active' : ''}${done ? ' complete' : ''}" data-day="${i}" aria-selected="${i === activeDay}" style="--i:${i}">
        <span class="t-count">${count || ''}</span>
        <span class="t-roman">${toRoman(i + 1)}</span>
        <span class="t-date">${escapeHtml(weekday(d.date))} ${parseDate(d.date).getDate()}</span>
      </button>`;
    }).join('')}</div>`;
  }
  function bindDayStrip(root, onPick) {
    root.querySelectorAll('[data-day]').forEach((b) => b.addEventListener('click', () => { activeDay = Number(b.dataset.day); onPick(); }));
    const active = root.querySelector('.ticket.active');
    if (active && active.offsetLeft > root.querySelector('.day-strip').clientWidth - active.offsetWidth) active.scrollIntoView({ inline: 'center', block: 'nearest' });
  }

  function renderPlan(body) {
    const day = trip.days[activeDay];
    const isShared = Sync.isShared(trip);
    const acts = [...day.activities].sort((a, b) => a.time.localeCompare(b.time))
      .filter((a) => !(isShared && myDay) || Team.isGoing(trip, a.id, Team.me()));
    const dayPolls = isShared ? Team.pollsForDay(trip, day.date) : [];
    // On a trip day, the first unfinished activity still ahead of the clock is "up next".
    let nextId = null;
    if (day.date === todayStr()) {
      const now = new Date();
      const hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      const next = acts.find((a) => !a.done && a.time >= hm) || acts.find((a) => !a.done);
      nextId = next ? next.id : null;
    }
    body.innerHTML = `
      ${dayStrip()}
      <div class="day-title">
        <h2>${escapeHtml(t('dayN')(toRoman(activeDay + 1)))}</h2>
        <span>${escapeHtml(fmtDay(day.date, { weekday: 'long', day: 'numeric', month: 'long' }))}</span>
      </div>
      ${isShared ? `<div class="team-bar"><a class="chip" href="#/trip/${trip.id}/team">${icon('users', 'small')}<span>${t('team').open}</span></a><button class="chip" id="myDay" aria-pressed="${myDay}" title="${escapeHtml(t('team').myDayHint)}">${icon('user', 'small')}<span>${t('team').myDay}</span></button><button class="chip" id="dayPoll">${icon('speech', 'small')}<span>${t('team').pollOnDay}</span></button></div>` : ''}
      ${dayPolls.map((p) => Team.pollCard(trip, p)).join('')}
      ${hintOnce('plan') ? `<p class="hint" id="planHint">${icon('info', 'small')}<span>${t('hintPlan')}</span><button class="icon-btn tiny-x" aria-label="${t('close')}">${icon('close', 'small')}</button></p>` : ''}
      ${acts.length ? `<ol class="timeline">${acts.map((a, i) => activityItem(a, i, nextId)).join('')}</ol>` : `<p class="empty">${t('emptyDay')}</p>`}
      <div class="plan-actions">
        <button class="btn primary" id="addActivity">${icon('plus')}<span>${t('addActivity')}</span></button>
        <button class="btn" id="optimize">${icon('route')}<span>${t('optimizeRoute')}</span></button>
        <button class="btn" id="nearMe">${icon('pin')}<span>${t('nearMe')}</span></button>
        ${Planner.hasGuide(trip.place.id) ? `<button class="btn" id="personalize">${icon('spark')}<span>${t('personalize')}</span></button>` : ''}
        <button class="btn" id="aiFill" hidden>${icon('spark')}<span>${t('fillWithAI')}</span></button>
      </div>`;
    bindDayStrip(body, () => renderPlan(body));
    if (isShared) {
      body.querySelector('#myDay').addEventListener('click', () => { myDay = !myDay; renderPlan(body); });
      body.querySelector('#dayPoll').addEventListener('click', () => Team.openNewPoll(trip, day.date, () => renderPlan(body)));
      Team.bindPolls(body, trip, () => renderPlan(body));
    }
    const hint = body.querySelector('#planHint');
    if (hint) hint.querySelector('button').addEventListener('click', () => { hint.remove(); hintDone('plan'); });
    bindSwipe(body.querySelector('.timeline') || body.querySelector('.empty'), (dir) => {
      const nd = activeDay + dir;
      if (nd < 0 || nd >= trip.days.length) return;
      activeDay = nd;
      body.classList.remove('swipe-l', 'swipe-r'); void body.offsetWidth;
      body.classList.add(dir > 0 ? 'swipe-l' : 'swipe-r');
      renderPlan(body);
      hintDone('plan');
    });
    body.querySelector('#addActivity').addEventListener('click', () => openActivity(null));
    body.querySelector('#optimize').addEventListener('click', () => optimizeRoute(true));
    body.querySelector('#nearMe').addEventListener('click', () => Nearby.open(trip));
    const pers = body.querySelector('#personalize');
    if (pers) pers.addEventListener('click', () => {
      Planner.open(trip.place.id, trip.prefs, (prefs) => {
        const hasActs = trip.days.some((d) => d.activities.length);
        if (hasActs && !confirm(t('confirmReplace'))) return;
        const start = trip.days[0]?.date || addDays(todayStr(), 21);
        const plan = Planner.generate(trip.place.id, prefs, prefs.days);
        trip.days = plan.map((acts, i) => ({ date: addDays(start, i), activities: acts }));
        trip.prefs = prefs;
        activeDay = 0;
        save();
        render(trip.id, 'plan');
        toast(t('planReady'));
        optimizeRoute(false);
      });
    });
    const ai = body.querySelector('#aiFill');
    AIPlanner.available().then((ok) => { ai.hidden = !ok; });
    ai.addEventListener('click', () => AIPlanner.open(trip, () => { save(); renderPlan(body); }));
    body.querySelectorAll('[data-toggle]').forEach((b) => b.addEventListener('click', (e) => {
      e.stopPropagation();
      const a = day.activities.find((x) => x.id === b.dataset.toggle);
      a.done = !a.done;
      save();
      const li = b.closest('li');
      li.classList.toggle('done', a.done);
      if (a.done) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
      b.setAttribute('aria-pressed', String(a.done));
      b.setAttribute('aria-label', a.done ? t('markUndone') : t('markDone'));
      body.querySelector(`.ticket[data-day="${activeDay}"]`).classList.toggle('complete', day.activities.every((x) => x.done));
    }));
    body.querySelectorAll('[data-open]').forEach((el) => el.addEventListener('click', () => openActivity(el.dataset.open)));
  }

  function activityItem(a, i, nextId) {
    const cat = CATEGORY_KEYS.includes(a.cat) ? a.cat : 'gezi';
    return `
      <li class="act cat-${cat}${a.done ? ' done' : ''}${a.id === nextId ? ' next' : ''}" style="--i:${i || 0}">
        ${a.id === nextId ? `<span class="next-tag">${t('upNext')}</span>` : ''}
        <button class="act-check" data-toggle="${a.id}" aria-pressed="${!!a.done}" aria-label="${a.done ? t('markUndone') : t('markDone')}">${icon('check')}</button>
        <button class="act-main" data-open="${a.id}">
          <span class="act-time">${escapeHtml(a.time)}</span>
          <span class="act-title">${escapeHtml(a.title)}</span>
          <span class="act-meta">${icon(cat, 'small')}<span>${escapeHtml(t('cats')[cat])}${a.place ? ', ' + escapeHtml(a.place) : ''}</span>${a.tier ? `<span class="tier t${a.tier}">${'€'.repeat(a.tier)}</span>` : ''}</span>
          ${a.note ? `<span class="act-note">${escapeHtml(a.note)}</span>` : ''}
          ${Sync.byline(trip, a)}${Team.badges(trip, a)}
          ${a.photo ? `<img class="act-photo" src="${a.photo}" alt="">` : ''}
        </button>
      </li>`;
  }

  function openActivity(id) {
    const day = trip.days[activeDay];
    const a = id ? day.activities.find((x) => x.id === id) : null;
    let photo = a ? a.photo : null;
    Sheet.open({
      title: a ? t('editActivity') : t('newActivity'),
      body: `
        <form class="form" id="actForm">
          <label class="field"><span>${t('title')}</span><input name="title" required value="${escapeHtml(a ? a.title : '')}" placeholder="${escapeHtml(t('titlePlaceholder'))}"></label>
          <div class="row">
            <label class="field"><span>${t('time')}</span><input name="time" type="time" value="${escapeHtml(a ? a.time : '10:00')}"></label>
            <label class="field grow"><span>${t('place')}</span><input name="place" value="${escapeHtml(a ? a.place : '')}" placeholder="${escapeHtml(t('placePlaceholder'))}"></label>
          </div>
          <fieldset class="field"><legend>${t('category')}</legend>
            <div class="seg">${CATEGORY_KEYS.map((k) => `<label class="seg-opt cat-${k}"><input type="radio" name="cat" value="${k}" ${(a ? a.cat : 'gezi') === k ? 'checked' : ''}>${icon(k, 'small')}<span>${t('cats')[k]}</span></label>`).join('')}</div>
          </fieldset>
          <label class="field"><span>${t('note')}</span><input name="note" value="${escapeHtml(a ? a.note : '')}" placeholder="${escapeHtml(t('notePlaceholder'))}"></label>
          <div class="field photo-field">
            <img id="photoPreview" alt="" ${photo ? `src="${photo}"` : 'hidden'}>
            <label class="btn small">${icon('memories')}<span>${t('addPhoto')}</span><input type="file" accept="image/*" id="photoInput" hidden></label>
            <button type="button" class="btn small ghost" id="photoRemove" ${photo ? '' : 'hidden'}>${t('removePhoto')}</button>
          </div>
          ${a ? `<div class="social-row">${socialLinks(`${a.kind === 'food' ? a.title : a.title} ${cityName(trip.place)}`)}</div>` : ''}
          ${Team.activitySection(trip, a)}
          <div class="form-actions">
            ${a ? `<button type="button" class="btn danger ghost" id="actDelete">${icon('trash')}<span>${t('delete')}</span></button>` : ''}
            <button type="submit" class="btn primary">${t('save')}</button>
          </div>
        </form>`,
      render(sheet) {
        const form = sheet.querySelector('#actForm');
        if (a) Team.bindActivitySection(sheet, trip, a, () => { if (tab === 'plan') renderPlan(document.getElementById('tabBody')); });
        const preview = sheet.querySelector('#photoPreview');
        const remove = sheet.querySelector('#photoRemove');
        sheet.querySelector('#photoInput').addEventListener('change', async (e) => {
          const file = e.target.files[0];
          if (!file) return;
          photo = await readPhoto(file, 1024);
          preview.src = photo; preview.hidden = false; remove.hidden = false;
        });
        remove.addEventListener('click', () => { photo = null; preview.hidden = true; remove.hidden = true; });
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const f = new FormData(form);
          const values = { title: String(f.get('title')).trim(), time: f.get('time') || '10:00', place: String(f.get('place')).trim(), note: String(f.get('note')).trim(), cat: f.get('cat') || 'gezi', photo };
          if (!values.title) return;
          if (a) Object.assign(a, values); else day.activities.push({ id: uid(), done: false, ...values });
          save();
          Sheet.close();
          render(trip.id, 'plan');
        });
        const del = sheet.querySelector('#actDelete');
        if (del) del.addEventListener('click', () => {
          day.activities = day.activities.filter((x) => x.id !== a.id);
          save();
          Sheet.close();
          render(trip.id, 'plan');
        });
      }
    });
  }

  // Regroups the plan by area. `loud` shows progress and a result even when nothing moved.
  async function optimizeRoute(loud) {
    const tr = trip;
    if (loud) toast(t('optimizing'));
    try {
      const moved = await Route.optimize(tr, (n, total) => { if (loud && n % 5 === 0) toast(t('optimizingN')(n, total)); });
      if (trip !== tr) return;
      if (moved) { save(); if (location.hash.includes(tr.id)) render(tr.id, tab); toast(t('optimized')); }
      else if (loud) toast(t('optimizeNone'));
    } catch {
      if (loud) toast(t('mapOffline'));
    }
  }

  /* ---------- dates & menu ---------- */
  function openDates() {
    Sheet.open({
      title: t('dates'),
      body: `
        <form class="form" id="dateForm">
          <div class="row">
            <label class="field grow"><span>${t('startDate')}</span><input type="date" name="start" value="${trip.days[0]?.date || addDays(todayStr(), 21)}" required></label>
            <label class="field"><span>${t('dayCount')}</span><input type="number" name="count" min="1" max="21" value="${trip.days.length}" required></label>
          </div>
          <div class="form-actions"><button class="btn primary" type="submit">${t('save')}</button></div>
        </form>`,
      render(sheet) {
        sheet.querySelector('#dateForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const f = new FormData(e.target);
          const start = f.get('start');
          const count = Math.max(1, Math.min(21, parseInt(f.get('count'), 10) || 1));
          const oldCount = trip.days.length;
          trip.days = Array.from({ length: count }, (_, i) => ({ date: addDays(start, i), activities: trip.days[i] ? trip.days[i].activities : [] }));
          // New days are filled with what the city still has to offer, skipping anything already planned.
          if (count > oldCount && Planner.hasGuide(trip.place.id)) {
            const existing = trip.days.flatMap((d) => d.activities.map((a) => a.title));
            const extra = Planner.generate(trip.place.id, { ...Planner.defaults, ...(trip.prefs || {}) }, count - oldCount, existing);
            extra.forEach((acts, k) => { trip.days[oldCount + k].activities = acts; });
          }
          save();
          Sheet.close();
          render(trip.id, tab);
        });
      }
    });
  }

  function openMenu() {
    const leaving = Sync.isShared(trip);
    Sheet.open({
      title: cityName(trip.place),
      body: `
        <div class="menu-list">
          <button class="menu-item" data-m="offline">${icon('offline')}<span>${t('downloadTrip')}${trip.offlineAt ? ' ✓' : ''}</span>${Premium.isPro() ? '' : `<span class="pro-chip">PRO</span>`}</button>
          <button class="menu-item" data-m="team">${icon('users')}<span>${t('team').open}</span></button>
          <button class="menu-item" data-m="together">${icon('users')}<span>${t('share').together}</span>${Sync.isShared(trip) ? `<span class="menu-state">${trip.cloud.members.length}</span>` : ''}</button>
          <button class="menu-item" data-m="summary">${icon('camera')}<span>${t('shareSummary')}</span></button>
          <button class="menu-item" data-m="remind">${icon('bell')}<span>${t('reminders')}</span>${Premium.isPro() ? '' : `<span class="pro-chip">PRO</span>`}<span class="menu-state">${trip.reminders ? '●' : '○'}</span></button>
          <button class="menu-item" data-m="pdf">${icon('download')}<span>${t('exportPdf')}</span></button>
          <button class="menu-item" data-m="json">${icon('download')}<span>${t('exportJson')}</span></button>
          <button class="menu-item" data-m="import">${icon('upload')}<span>${t('importJson')}</span></button>
          <button class="menu-item danger" data-m="delete">${icon(leaving ? 'logout' : 'trash')}<span>${leaving ? t('share').leave : t('deleteTrip')}</span></button>
        </div>`,
      render(sheet) {
        sheet.querySelector('[data-m="offline"]').addEventListener('click', () => { Sheet.close(); Premium.gate('offline', () => Offline.open(trip)); });
        sheet.querySelector('[data-m="together"]').addEventListener('click', () => { Sheet.close(); Sync.share(trip); });
        sheet.querySelector('[data-m="team"]').addEventListener('click', () => { Sheet.close(); Router.go(`trip/${trip.id}/team`); });
        sheet.querySelector('[data-m="summary"]').addEventListener('click', () => { Sheet.close(); Summary.open(trip); });
        sheet.querySelector('[data-m="remind"]').addEventListener('click', async () => {
          Sheet.close();
          if (!trip.reminders && !Premium.isPro()) { Premium.open('reminders'); return; }
          if (!Native.isApp()) { toast(t('remindersWeb')); return; }
          if (trip.reminders) {
            await Native.cancelReminders(trip).catch(() => null);
            trip.reminders = false; Store.touch(trip); toast(t('remindersOff'));
          } else {
            const res = await Native.scheduleReminders(trip).catch(() => ({ ok: false })); const ok = res && res.ok;
            trip.reminders = !!ok; Store.touch(trip); toast(ok ? t('remindersOn') : t('remindersDenied'));
          }
        });
        sheet.querySelector('[data-m="pdf"]').addEventListener('click', () => { Sheet.close(); exportPdf(trip); });
        sheet.querySelector('[data-m="json"]').addEventListener('click', () => {
          const { cloud, ...plain } = trip;
          const data = { app: 'itinerarium', version: 3, trip: { ...plain, days: trip.days.map((d) => ({ ...d, activities: d.activities.map(({ photo, by, ...rest }) => rest) })) } };
          Native.saveFile(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), `${slug(cityName(trip.place))}-${t('fileSuffix')}.json`, cityName(trip.place));
          Sheet.close();
        });
        sheet.querySelector('[data-m="import"]').addEventListener('click', () => { Sheet.close(); Premium.guardNewTrip(importPlan); });
        sheet.querySelector('[data-m="delete"]').addEventListener('click', () => {
          if (!confirm((leaving ? t('share').confirmLeave : t('confirmDeleteTrip'))(cityName(trip.place)))) return;
          Store.removeTrip(trip.id);
          Sheet.close();
          trip = null;
          Router.go('');
        });
      }
    });
  }

  return { render, optimizeRoute, current, dayStrip: (pick) => dayStrip(pick), bindDayStrip, getActiveDay: () => activeDay };
})();

/* Opens a plan file saved by this or the previous version and adds it as a new trip. */
function importPlan() {
  const input = document.getElementById('fileInput');
  input.onchange = () => {
    const file = input.files[0];
    input.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        let trip;
        if (data.app === 'itinerarium' && data.trip && Array.isArray(data.trip.days)) {
          const { cloud, ...plain } = data.trip;
          trip = { ...plain, id: uid(), createdAt: Date.now() };
          trip.days.forEach((d) => d.activities.forEach((a) => { delete a.by; }));
        } else if (Array.isArray(data.days) && CITIES[data.destination]) {
          trip = Store.createTrip(Store.placeFromCity(data.destination), null);
          trip.title = data.subtitle || '';
          trip.days = data.days.map((d) => ({ date: d.date, activities: (d.activities || []).map((a) => ({ done: false, ...a, id: a.id || uid() })) }));
        } else throw new Error('format');
        trip.days.forEach((d) => d.activities.forEach((a) => { a.id = a.id || uid(); a.cat = CATEGORY_KEYS.includes(a.cat) ? a.cat : 'gezi'; }));
        trip.flights = trip.flights || []; trip.reservations = trip.reservations || []; trip.notes = trip.notes || '';
        Store.touch(trip);
        Router.go('trip/' + trip.id);
      } catch {
        toast(t('importError'));
      }
    };
    reader.readAsText(file);
  };
  input.click();
}
