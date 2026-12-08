/* Planning together: polls, a to-do list, picking dates, settling up, comments, who is going and the
   activity feed. Everything is stored as entries on the trip (trip.team.entries) and synced row by row
   by sync.js, so it works offline and two people writing at once never overwrite each other. */
const Team = (() => {
  const me = () => (Sync.user() && Sync.user().id) || 'me';
  const T = () => t('team');

  /* ---------- entries ---------- */
  function store(trip) {
    trip.team = trip.team || {};
    trip.team.entries = trip.team.entries || {};
    return trip.team.entries;
  }
  function list(trip, kind) {
    return Object.entries(store(trip)).filter(([, e]) => e.kind === kind).map(([id, e]) => ({ ...e.data, id, by: e.by, at: e.at || 0 }))
      .sort((a, b) => (a.created || a.at) - (b.created || b.at));
  }
  function put(trip, kind, id, data) {
    const prev = store(trip)[id];
    store(trip)[id] = { kind, data, by: prev ? prev.by : me(), at: Date.now() };
    Store.touch(trip);
  }
  function remove(trip, id) {
    delete store(trip)[id];
    Store.touch(trip);
  }

  function members(trip) {
    const ms = Sync.members(trip);
    if (ms.length) return ms;
    const p = Profile.me();
    return [{ ...p, id: me() }];
  }
  function member(trip, uid) {
    return members(trip).find((m) => m.id === uid) || { id: uid, name: T().someone, color: Profile.COLORS[0], avatar: '' };
  }
  const nameOf = (trip, uid) => (uid === me() ? T().you : member(trip, uid).name);
  const shared = (trip) => Sync.isShared(trip);

  /* ---------- attendance: everyone is going unless they say otherwise ---------- */
  function isGoing(trip, actId, uid) {
    const e = store(trip)[`att:${actId}:${uid}`];
    return !(e && e.data && e.data.going === false);
  }
  function setGoing(trip, actId, going) {
    const id = `att:${actId}:${me()}`;
    if (going) { if (store(trip)[id]) remove(trip, id); } else put(trip, 'att', id, { act: actId, going: false });
  }
  function goingCount(trip, actId) {
    const ms = members(trip);
    return [ms.filter((m) => isGoing(trip, actId, m.id)).length, ms.length];
  }

  /* ---------- comments ---------- */
  function comments(trip, actId) { return list(trip, 'comment').filter((c) => c.act === actId); }
  function addComment(trip, actId, text) {
    const id = uid();
    put(trip, 'comment', id, { act: actId, text: text.slice(0, 500), created: Date.now() });
  }

  // Badges under an activity in the plan: comment count and, when someone skips it, how many are going.
  function badges(trip, a) {
    if (!shared(trip)) return '';
    const n = comments(trip, a.id).length;
    const [g, all] = goingCount(trip, a.id);
    if (!n && g === all) return '';
    return `<span class="act-team">${n ? `<span>${icon('speech', 'small')}${n}</span>` : ''}${g < all ? `<span>${icon('users', 'small')}${T().goingCount(g, all)}</span>` : ''}</span>`;
  }

  // The part of the activity sheet that belongs to the group: who is going and the comments.
  function activitySection(trip, a) {
    if (!shared(trip) || !a) return '';
    const ms = members(trip);
    const cs = comments(trip, a.id);
    return `
      <section class="act-group">
        <h3 class="pf-label">${T().going}</h3>
        <ul class="going-list">${ms.map((m) => `<li class="${isGoing(trip, a.id, m.id) ? '' : 'off'}">${Profile.avatar(m, 26)}<span>${escapeHtml(m.id === me() ? T().you : m.name)}${isGoing(trip, a.id, m.id) ? '' : ` <small>${T().notGoing}</small>`}</span></li>`).join('')}</ul>
        <label class="switch-row"><input type="checkbox" id="imGoing" ${isGoing(trip, a.id, me()) ? 'checked' : ''}><span>${T().imGoing}</span></label>
        <h3 class="pf-label">${T().comments}</h3>
        <ul class="comment-list" id="commentList">${cs.length ? cs.map((c) => commentHtml(trip, c)).join('') : `<li class="empty">${T().noComments}</li>`}</ul>
        <div class="comment-form"><input id="commentText" maxlength="500" placeholder="${escapeHtml(T().commentPh)}"><button type="button" class="btn small primary" id="commentSend">${T().send}</button></div>
      </section>`;
  }
  function commentHtml(trip, c) {
    const m = member(trip, c.by);
    return `<li>${Profile.avatar(m, 24)}<div><strong>${escapeHtml(nameOf(trip, c.by))}</strong> <small>${escapeHtml(ago(c.created || c.at))}</small><p>${escapeHtml(c.text)}</p></div>
      ${c.by === me() ? `<button type="button" class="icon-btn tiny-x" data-del-comment="${c.id}" aria-label="${t('delete')}">${icon('close', 'small')}</button>` : ''}</li>`;
  }
  function bindActivitySection(sheet, trip, a, onChange) {
    const box = sheet.querySelector('.act-group');
    if (!box) return;
    const redraw = () => {
      const cs = comments(trip, a.id);
      box.querySelector('#commentList').innerHTML = cs.length ? cs.map((c) => commentHtml(trip, c)).join('') : `<li class="empty">${T().noComments}</li>`;
      bindDeletes();
    };
    const bindDeletes = () => box.querySelectorAll('[data-del-comment]').forEach((b) => b.addEventListener('click', () => { remove(trip, b.dataset.delComment); redraw(); }));
    bindDeletes();
    box.querySelector('#imGoing').addEventListener('change', (e) => {
      setGoing(trip, a.id, e.target.checked);
      box.querySelector('.going-list').innerHTML = members(trip).map((m) => `<li class="${isGoing(trip, a.id, m.id) ? '' : 'off'}">${Profile.avatar(m, 26)}<span>${escapeHtml(m.id === me() ? T().you : m.name)}${isGoing(trip, a.id, m.id) ? '' : ` <small>${T().notGoing}</small>`}</span></li>`).join('');
      onChange && onChange();
    });
    const input = box.querySelector('#commentText');
    const send = () => { const v = input.value.trim(); if (!v) return; addComment(trip, a.id, v); input.value = ''; redraw(); };
    box.querySelector('#commentSend').addEventListener('click', send);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
  }

  /* ---------- polls ---------- */
  function votes(trip, pollId) {
    const out = {};
    list(trip, 'vote').filter((v) => v.poll === pollId).forEach((v) => { const who = v.id.slice(-36); (out[v.option] = out[v.option] || []).push(who.length === 36 ? who : v.by); });
    return out;
  }
  function myVote(trip, pollId) { const e = store(trip)[`vote:${pollId}:${me()}`]; return e ? e.data.option : null; }
  function vote(trip, pollId, option) { put(trip, 'vote', `vote:${pollId}:${me()}`, { poll: pollId, option }); }
  function closePoll(trip, poll) {
    const v = votes(trip, poll.id);
    const best = [...poll.options].sort((a, b) => ((v[b.id] || []).length - (v[a.id] || []).length))[0];
    if (best && poll.day) {
      const day = trip.days.find((d) => d.date === poll.day);
      if (day) day.activities.push({ id: uid(), time: poll.time || '19:00', title: best.title, cat: poll.cat || 'gezi', place: '', note: T().fromPoll, done: false });
    }
    const { id, by, at, ...data } = poll;
    put(trip, 'poll', poll.id, { ...data, closed: true, winner: best ? best.id : null, winnerTitle: best ? best.title : '' });
  }
  function pollsForDay(trip, date) { return list(trip, 'poll').filter((p) => !p.closed && p.day === date); }

  function pollCard(trip, p) {
    const v = votes(trip, p.id);
    const total = Object.values(v).reduce((s, x) => s + x.length, 0);
    const mine = myVote(trip, p.id);
    const day = p.day ? trip.days.findIndex((d) => d.date === p.day) : -1;
    return `
      <article class="poll${p.closed ? ' closed' : ''}" data-poll="${p.id}">
        <header><strong>${escapeHtml(p.q)}</strong><small>${day >= 0 ? escapeHtml(t('dayN')(toRoman(day + 1))) + (p.time ? ', ' + escapeHtml(p.time) : '') : ''}${p.closed ? ` · ${T().closed}` : ''}</small></header>
        <ul>${p.options.map((o) => {
          const who = v[o.id] || [];
          const pct = total ? Math.round(who.length / total * 100) : 0;
          const win = p.closed && p.winner === o.id;
          return `<li class="${mine === o.id ? 'mine' : ''}${win ? ' win' : ''}">
            <button class="poll-opt" data-vote="${o.id}" ${p.closed ? 'disabled' : ''} aria-pressed="${mine === o.id}">
              <span class="poll-bar" style="transform:scaleX(${(pct / 100).toFixed(3)})"></span>
              <span class="poll-title">${win ? icon('crown', 'small') : ''}${escapeHtml(o.title)}</span>
              <span class="poll-who">${who.slice(0, 4).map((u) => Profile.avatar(member(trip, u), 18)).join('')}<small>${T().votes(who.length)}</small></span>
            </button></li>`;
        }).join('')}</ul>
        ${p.closed ? (p.winnerTitle ? `<p class="poll-result">${escapeHtml(T().winner(p.winnerTitle))}</p>` : '') : `<button class="text-btn small" data-close-poll="${p.id}">${p.day ? T().closeAdd : T().closePoll}</button>`}
      </article>`;
  }
  function bindPolls(root, trip, redraw) {
    root.querySelectorAll('[data-poll]').forEach((card) => {
      const p = list(trip, 'poll').find((x) => x.id === card.dataset.poll);
      if (!p) return;
      card.querySelectorAll('[data-vote]').forEach((b) => b.addEventListener('click', () => { vote(trip, p.id, b.dataset.vote); redraw(); }));
      const c = card.querySelector('[data-close-poll]');
      if (c) c.addEventListener('click', () => { closePoll(trip, p); toast(T().winner(list(trip, 'poll').find((x) => x.id === p.id).winnerTitle || '')); redraw(); });
    });
  }
  function openNewPoll(trip, presetDay, after) {
    const D = T();
    Sheet.open({
      title: D.newPoll,
      body: `
        <form class="form" id="pollForm">
          <label class="field"><span>${D.pollQ}</span><input name="q" required maxlength="120" placeholder="${escapeHtml(D.pollQPh)}"></label>
          <fieldset class="field"><legend>${D.pollOptions}</legend><div id="pollOpts">
            ${[1, 2, 3].map((n) => `<input class="poll-input" name="opt" maxlength="80" placeholder="${escapeHtml(D.pollOptionPh(n))}" ${n <= 2 ? 'required' : ''}>`).join('')}
          </div><button type="button" class="text-btn small" id="moreOpt">${icon('plus', 'small')} ${D.addOption}</button></fieldset>
          <div class="row">
            <label class="field grow"><span>${D.pollDay}</span><select name="day"><option value="">${D.pollNoDay}</option>${trip.days.map((d, i) => `<option value="${d.date}" ${d.date === presetDay ? 'selected' : ''}>${escapeHtml(t('dayN')(toRoman(i + 1)))}, ${escapeHtml(fmtDay(d.date))}</option>`).join('')}</select></label>
            <label class="field"><span>${D.pollTime}</span><input type="time" name="time" value="19:00"></label>
          </div>
          <div class="form-actions"><button class="btn primary" type="submit">${D.newPoll}</button></div>
        </form>`,
      render(sheet) {
        const box = sheet.querySelector('#pollOpts');
        sheet.querySelector('#moreOpt').addEventListener('click', () => {
          const n = box.querySelectorAll('input').length + 1;
          if (n > 8) return;
          box.insertAdjacentHTML('beforeend', `<input class="poll-input" name="opt" maxlength="80" placeholder="${escapeHtml(D.pollOptionPh(n))}">`);
          box.lastElementChild.focus();
        });
        sheet.querySelector('#pollForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const f = new FormData(e.target);
          const options = f.getAll('opt').map((x) => String(x).trim()).filter(Boolean).map((title) => ({ id: uid(), title }));
          if (options.length < 2) return;
          put(trip, 'poll', uid(), { q: String(f.get('q')).trim(), options, day: f.get('day') || '', time: f.get('time') || '', closed: false, created: Date.now() });
          Sheet.close();
          after && after();
        });
      }
    });
  }

  /* ---------- to-do list ---------- */
  function tasksHtml(trip) {
    const ts = list(trip, 'task');
    return `
      ${ts.length ? `<ul class="task-list">${ts.map((x) => `
        <li class="${x.done ? 'done' : ''}">
          <button class="act-check" data-task-done="${x.id}" aria-pressed="${!!x.done}">${icon('check')}</button>
          <span class="task-text">${escapeHtml(x.text)}</span>
          <button class="task-who" data-task-who="${x.id}" title="${escapeHtml(x.who ? nameOf(trip, x.who) : T().taskNobody)}">${x.who ? Profile.avatar(member(trip, x.who), 24) : `<span class="claim">${T().taskClaim}</span>`}</button>
          <button class="icon-btn tiny-x" data-task-del="${x.id}" aria-label="${t('delete')}">${icon('close', 'small')}</button>
        </li>`).join('')}</ul>` : `<p class="empty">${T().noTasks}</p>`}
      <form class="comment-form" id="taskForm"><input name="text" maxlength="120" placeholder="${escapeHtml(T().taskPh)}"><button class="btn small primary">${T().taskAdd}</button></form>`;
  }
  function bindTasks(root, trip, redraw) {
    const find = (id) => list(trip, 'task').find((x) => x.id === id);
    const save = (x, patch) => { const { id, by, at, ...data } = x; put(trip, 'task', id, { ...data, ...patch }); redraw(); };
    root.querySelectorAll('[data-task-done]').forEach((b) => b.addEventListener('click', () => { const x = find(b.dataset.taskDone); save(x, { done: !x.done }); }));
    root.querySelectorAll('[data-task-who]').forEach((b) => b.addEventListener('click', () => {
      // Tapping cycles: nobody → me → everyone else in turn → nobody.
      const x = find(b.dataset.taskWho);
      const order = [null, me(), ...members(trip).map((m) => m.id).filter((id) => id !== me())];
      save(x, { who: order[(order.indexOf(x.who || null) + 1) % order.length] });
    }));
    root.querySelectorAll('[data-task-del]').forEach((b) => b.addEventListener('click', () => { remove(trip, b.dataset.taskDel); redraw(); }));
    root.querySelector('#taskForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = String(new FormData(e.target).get('text')).trim();
      if (!v) return;
      put(trip, 'task', uid(), { text: v, who: null, done: false, created: Date.now() });
      redraw();
    });
  }

  /* ---------- picking dates ---------- */
  function availability(trip) {
    const out = {};
    list(trip, 'avail').forEach((a) => { const who = a.id.slice(-36); out[who.length === 36 ? who : a.by] = new Set(a.days || []); });
    if (!out[me()] && store(trip)[`avail:${me()}`]) out[me()] = new Set(store(trip)[`avail:${me()}`].data.days || []);
    return out;
  }
  function toggleDay(trip, date) {
    const id = `avail:${me()}`;
    const days = new Set((store(trip)[id] && store(trip)[id].data.days) || []);
    days.has(date) ? days.delete(date) : days.add(date);
    put(trip, 'avail', id, { days: [...days].sort() });
  }
  // The stretch of the trip's length where the most people are free every day (ties: earliest).
  function bestRange(trip, avail, start, span) {
    const n = trip.days.length;
    const people = Object.values(avail).filter((s) => s.size);
    if (!people.length) return null;
    let best = null;
    for (let i = 0; i <= span - n; i++) {
      const days = Array.from({ length: n }, (_, k) => addDays(start, i + k));
      const fits = people.filter((s) => days.every((d) => s.has(d))).length;
      const partial = people.reduce((sum, s) => sum + days.filter((d) => s.has(d)).length, 0);
      if (!best || fits > best.fits || (fits === best.fits && partial > best.partial)) best = { start: days[0], end: days[n - 1], fits, partial, of: members(trip).length };
    }
    return best && best.partial ? best : null;
  }
  function datesHtml(trip) {
    const avail = availability(trip);
    const mine = avail[me()] || new Set();
    const start = (() => { const s = addDays(todayStr(), 1); const d = new Date(s + 'T00:00:00'); const back = (d.getDay() + 6) % 7; return addDays(s, -back); })();
    const span = 9 * 7;
    const count = {};
    Object.values(avail).forEach((s) => s.forEach((d) => { count[d] = (count[d] || 0) + 1; }));
    const total = members(trip).length;
    const best = bestRange(trip, avail, addDays(todayStr(), 1), span - 7);
    const tripDays = new Set(trip.days.map((d) => d.date));
    const weekdays = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(locale(), { weekday: 'narrow' }));
    const cells = Array.from({ length: span }, (_, i) => {
      const d = addDays(start, i);
      const past = d <= todayStr();
      const c = count[d] || 0;
      const inBest = best && d >= best.start && d <= best.end;
      return `<button class="cal-day${mine.has(d) ? ' mine' : ''}${inBest ? ' best' : ''}${tripDays.has(d) ? ' trip' : ''}" data-avail="${d}" ${past ? 'disabled' : ''} style="--heat:${total ? (c / total).toFixed(2) : 0}" aria-pressed="${mine.has(d)}" aria-label="${escapeHtml(fmtDay(d))}">
        <span>${Number(d.slice(8))}</span>${c ? `<small>${c}</small>` : ''}</button>`;
    }).join('');
    return `
      <p class="tool-note">${escapeHtml(T().datesInfo(trip.days.length))}</p>
      <div class="cal">${weekdays.map((w) => `<span class="cal-wd">${escapeHtml(w)}</span>`).join('')}${cells}</div>
      ${best ? `<div class="best-range"><span class="fact-label">${T().datesBest}</span><strong>${escapeHtml(fmtDay(best.start, { day: 'numeric', month: 'short' }))} – ${escapeHtml(fmtDay(best.end, { day: 'numeric', month: 'short' }))}</strong><small>${escapeHtml(T().datesFits(best.fits, best.of))}</small>
        ${best.start !== trip.days[0].date ? `<button class="btn small primary" id="applyDates" data-start="${best.start}">${T().datesApply}</button>` : ''}</div>` : `<p class="empty">${T().datesNone}</p>`}`;
  }
  function bindDates(root, trip, redraw) {
    root.querySelectorAll('[data-avail]').forEach((b) => b.addEventListener('click', () => { toggleDay(trip, b.dataset.avail); redraw(); }));
    const ap = root.querySelector('#applyDates');
    if (ap) ap.addEventListener('click', () => {
      const start = ap.dataset.start;
      const shift = (d0, d1) => Math.round((new Date(d1 + 'T00:00:00') - new Date(d0 + 'T00:00:00')) / 864e5);
      const by = shift(trip.days[0].date, start);
      trip.days = trip.days.map((d, i) => ({ ...d, date: addDays(start, i) }));
      (trip.expenses || []).forEach((x) => { if (x.date) x.date = addDays(x.date, by); });
      Store.touch(trip);
      toast(T().datesApplied);
      redraw();
    });
  }

  /* ---------- settling up ---------- */
  // Net position of each member in the home currency: what they paid minus their share.
  function balances(trip) {
    const ms = members(trip);
    const net = Object.fromEntries(ms.map((m) => [m.id, 0]));
    for (const x of trip.expenses || []) {
      if (x.home == null) continue;
      const payer = x.payer || x.by || me();
      const split = (x.split && x.split.length ? x.split : ms.map((m) => m.id)).filter((id) => id in net);
      if (!split.length || !(payer in net)) continue;
      net[payer] += x.home;
      split.forEach((id) => { net[id] -= x.home / split.length; });
    }
    return net;
  }
  // Fewest transfers: repeatedly settle the largest debtor against the largest creditor.
  function transfers(net) {
    const debt = Object.entries(net).filter(([, v]) => v < -0.5).map(([id, v]) => ({ id, v: -v })).sort((a, b) => b.v - a.v);
    const cred = Object.entries(net).filter(([, v]) => v > 0.5).map(([id, v]) => ({ id, v })).sort((a, b) => b.v - a.v);
    const out = [];
    while (debt.length && cred.length) {
      const d = debt[0], c = cred[0];
      const amt = Math.min(d.v, c.v);
      out.push({ from: d.id, to: c.id, amount: amt });
      d.v -= amt; c.v -= amt;
      if (d.v < 0.5) debt.shift();
      if (c.v < 0.5) cred.shift();
      debt.sort((a, b) => b.v - a.v); cred.sort((a, b) => b.v - a.v);
    }
    return out;
  }
  function settleHtml(trip) {
    const has = (trip.expenses || []).some((x) => x.home != null);
    if (!has) return `<p class="empty">${T().settleNone}</p>`;
    const net = balances(trip);
    const tr = transfers(net);
    const fmt = (n) => `${Math.round(n).toLocaleString(locale())} TRY`;
    return `
      <ul class="balance-list">${members(trip).map((m) => { const v = net[m.id] || 0; return `<li>${Profile.avatar(m, 26)}<span>${escapeHtml(m.id === me() ? T().you : m.name)}</span><strong class="${v > 0.5 ? 'up' : v < -0.5 ? 'down' : ''}">${v > 0.5 ? '+' : ''}${fmt(v)}</strong></li>`; }).join('')}</ul>
      ${tr.length ? `<ul class="transfer-list">${tr.map((x) => `<li>${Profile.avatar(member(trip, x.from), 22)}<span>${escapeHtml(T().pays(nameOf(trip, x.from), nameOf(trip, x.to)))}</span>${Profile.avatar(member(trip, x.to), 22)}<strong>${fmt(x.amount)}</strong></li>`).join('')}</ul>` : `<p class="tool-note">${T().settled}</p>`}
      <a class="text-btn small" href="#/trip/${trip.id}/info">${T().toExpenses}</a>`;
  }

  /* ---------- feed ---------- */
  function ago(ts) {
    const A = T().ago;
    const s = Math.max(0, (Date.now() - ts) / 1000);
    if (s < 60) return A.now;
    if (s < 3600) return A.m(Math.round(s / 60));
    if (s < 86400) return A.h(Math.round(s / 3600));
    return A.d(Math.round(s / 86400));
  }
  function feedLine(trip, ev) {
    const fn = T().ev[ev.kind];
    if (!fn) return '';
    const who = ev.actor ? member(trip, ev.actor).name : T().someone; // the feed always uses names: it reads like a log
    return `<li>${Profile.avatar(member(trip, ev.actor), 24)}<span>${escapeHtml(fn(who, ev.info || {}))}</span><small>${escapeHtml(ago(Date.parse(ev.created_at)))}</small></li>`;
  }
  async function loadFeed(box, trip) {
    if (!box) return;
    try {
      const evs = await Sync.events(trip, 40);
      const lines = evs.map((e) => feedLine(trip, e)).filter(Boolean);
      box.innerHTML = lines.length ? `<ul class="feed">${lines.slice(0, 6).join('')}</ul>${lines.length > 6 ? `<button class="text-btn small feed-more">${T().showMore}</button>` : ''}` : `<p class="empty">${T().feedEmpty}</p>`;
      const more = box.querySelector('.feed-more');
      if (more) more.addEventListener('click', () => { box.querySelector('.feed').innerHTML = lines.join(''); more.remove(); });
    } catch {
      box.innerHTML = `<p class="empty">${T().feedOffline}</p>`;
    }
  }

  /* ---------- the team screen ---------- */
  let current = null;
  function render(id) {
    const trip = Store.trip(id);
    if (!trip) { Router.go('', true); return; }
    current = trip.id;
    applyPlaceTheme(trip.place);
    Sync.viewing(trip);
    const D = T();
    const app = document.getElementById('app');
    app.className = 'screen team';
    const isShared = shared(trip);
    const polls = list(trip, 'poll');
    app.innerHTML = `
      <header class="topbar">
        <a class="back" href="#/trip/${trip.id}">${icon('back')}<span>${escapeHtml(cityName(trip.place))}</span></a>
        <div class="topbar-actions">${prefsButtons()}</div>
      </header>
      <section class="team-head">
        <h1>${D.title}</h1>
        <div class="team-members">${members(trip).map((m) => Profile.avatar(m, 34)).join('')}<button class="btn small" id="teamInvite">${icon('users', 'small')}<span>${D.invite}</span></button></div>
        ${isShared ? '' : `<div class="team-solo"><strong>${D.soloTitle}</strong><p>${D.soloInfo}</p></div>`}
      </section>
      ${isShared ? `<section class="pf-section"><h2 class="section-title">${D.feed}</h2><div id="feedBox"><p class="near-loading">…</p></div></section>` : ''}
      ${isShared ? `<section class="pf-section"><div class="panel-head"><h2 class="section-title">${D.polls}</h2><button class="btn small primary" id="newPoll">${icon('plus', 'small')}<span>${D.newPoll}</span></button></div>
        ${polls.length ? [...polls].sort((a, b) => a.closed - b.closed).map((p) => pollCard(trip, p)).join('') : `<p class="empty">${D.noPolls}</p>`}</section>` : ''}
      ${isShared ? `<section class="pf-section"><h2 class="section-title">${D.settle}</h2>${settleHtml(trip)}</section>` : ''}
      <section class="pf-section"><h2 class="section-title">${D.tasks}</h2><div id="taskBox">${tasksHtml(trip)}</div></section>
      ${isShared ? `<section class="pf-section"><h2 class="section-title">${D.dates}</h2><div id="dateBox">${datesHtml(trip)}</div></section>` : ''}`;
    bindPrefs(app);
    const redraw = () => { const y = window.scrollY; render(trip.id); window.scrollTo(0, y); };
    app.querySelector('#teamInvite').addEventListener('click', () => Sync.share(trip));
    const np = app.querySelector('#newPoll');
    if (np) np.addEventListener('click', () => openNewPoll(trip, '', redraw));
    bindPolls(app, trip, redraw);
    bindTasks(app.querySelector('#taskBox'), trip, redraw);
    const db = app.querySelector('#dateBox');
    if (db) bindDates(db, trip, redraw);
    loadFeed(app.querySelector('#feedBox'), trip);
  }
  window.addEventListener('itinerarium:feed', (e) => {
    if (current === e.detail && location.hash.startsWith(`#/trip/${current}/team`)) loadFeed(document.getElementById('feedBox'), Store.trip(current));
  });
  window.addEventListener('hashchange', () => { if (!location.hash.includes('/team')) current = null; });

  return {
    render, list, put, remove, me, members, member, nameOf, isGoing, setGoing, goingCount, comments, badges,
    activitySection, bindActivitySection, pollsForDay, pollCard, bindPolls, openNewPoll, balances, transfers, settleHtml
  };
})();
