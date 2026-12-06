/* Handbook tab: quick facts and tricks, a phrasebook in the local language, weather and money, bookings. */
const Handbook = (() => {
  let section = 'guide';

  function facts(trip) { return COUNTRY_FACTS[trip.place.cc] || null; }

  function canSpeak(bcp) {
    if (!('speechSynthesis' in window)) return false;
    const voices = speechSynthesis.getVoices();
    return !voices.length || voices.some((v) => v.lang && v.lang.toLowerCase().startsWith(bcp.slice(0, 2).toLowerCase()));
  }
  function speak(text, bcp) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = bcp;
      u.rate = 0.85;
      const v = speechSynthesis.getVoices().find((x) => x.lang && x.lang.toLowerCase().startsWith(bcp.toLowerCase()));
      if (v) u.voice = v;
      speechSynthesis.speak(u);
    } catch { /* speech is optional */ }
  }

  function tabs() {
    const H = t('handbook');
    return `<div class="seg-tabs four" role="tablist">${['guide', 'phrases', 'money', 'tickets'].map((k) => `<button role="tab" data-hb="${k}" class="${section === k ? 'on' : ''}" aria-selected="${section === k}">${escapeHtml(H.tabs[k])}</button>`).join('')}</div>`;
  }

  function guide(trip, f) {
    const H = t('handbook');
    if (!f) return `<p class="empty">${H.noFacts}</p>`;
    const water = H.water[f.water];
    const cards = [
      ['sos', H.sos, f.sos, 'danger'],
      ['plug', H.plug, f.plug, ''],
      ['water', H.waterTitle, water, f.water === 1 ? 'ok' : f.water === 0 ? 'danger' : 'warn'],
      ['drive', H.drive, f.drive === 'L' ? H.left : H.right, f.drive === 'L' ? 'warn' : ''],
      ['money', H.currency, trip.place.cur || '', ''],
      ['lang', H.language, APP_LANG === 'en' ? PHRASES[f.lang].en : PHRASES[f.lang].name, '']
    ];
    return `
      ${visaCard(trip)}
      <div class="fact-grid">${cards.map(([k, label, value, tone], i) => `
        <div class="fact ${tone}" style="--i:${i}">
          ${factIcon(k)}
          <span class="fact-label">${escapeHtml(label)}</span>
          <strong class="fact-value">${escapeHtml(value)}</strong>
        </div>`).join('')}
      </div>
      <section class="panel">
        <div class="panel-head"><h2>${H.tipTitle}</h2></div>
        <p class="tip-text">${escapeHtml(f.tip[APP_LANG] || f.tip.tr)}</p>
      </section>
      <section class="panel">
        <div class="panel-head"><h2>${H.tricksTitle}</h2></div>
        <ol class="tricks">${(f.tricks[APP_LANG] || f.tricks.tr).map((x, i) => `<li style="--i:${i}"><span class="trick-n">${i + 1}</span><span>${escapeHtml(x)}</span></li>`).join('')}</ol>
      </section>`;
  }

  function visaCard(trip) {
    const v = visaInfo(trip.place.cc);
    if (!v || v.kind === 'home') return '';
    const V = t('visa');
    const note = v.note ? (v.note[APP_LANG] || v.note.tr) : '';
    const [y, m] = VISA_CHECKED.split('-');
    return `<section class="panel visa-card visa-${v.kind}">
      <div class="visa-head">${icon('passport')}<div><span class="fact-label">${escapeHtml(V.title)}</span>
        <strong>${escapeHtml(V.kinds[v.kind])}${v.days ? ` <small>${escapeHtml(V.days(v.days))}</small>` : ''}</strong></div></div>
      ${note ? `<p class="tip-text">${escapeHtml(note)}</p>` : ''}
      <p class="tool-note">${escapeHtml(V.checked(new Date(Number(y), Number(m) - 1, 1).toLocaleDateString(locale(), { month: 'long', year: 'numeric' })))}
        <a href="${escapeHtml(v.src)}" target="_blank" rel="noopener">${escapeHtml(V.source)}</a></p>
    </section>`;
  }

  function factIcon(k) {
    const P = {
      sos: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
      plug: '<path d="M8 3v5M16 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
      water: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
      drive: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M12 3.5V10M4 14l6-1.5M20 14l-6-1.5"/>',
      money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>',
      lang: '<path d="M4 5h9M8.5 3v2M11 5c-1 4-3.5 7-7 9M6.5 9c1.5 2.5 3.5 4 6 5M13 21l4-10 4 10M14.5 17.5h5"/>'
    };
    return `<svg class="ic fact-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;
  }

  function phrases(trip, f) {
    const H = t('handbook');
    if (!f) return `<p class="empty">${H.noFacts}</p>`;
    const lang = PHRASES[f.lang];
    if (f.lang === 'tr' && APP_LANG === 'tr') return `<p class="empty">${H.sameLanguage}</p>`;
    const labels = PHRASE_LABELS[APP_LANG];
    return `
      <p class="explore-sub left">${escapeHtml(H.phraseHint(APP_LANG === 'en' ? lang.en : lang.name))}</p>
      <ul class="phrases">${PHRASE_KEYS.map((k, i) => `
        <li style="--i:${i}"><button class="phrase${!Premium.isPro() && i >= Premium.FREE_PHRASES ? ' locked' : ''}" data-ph="${i}">${!Premium.isPro() && i >= Premium.FREE_PHRASES ? `<span class="ph-lock">${icon('lock', 'small')}</span>` : ''}
          <span class="ph-mean">${escapeHtml(labels[k])}</span>
          <span class="ph-local" lang="${lang.bcp}">${escapeHtml(lang.rows[i][0])}</span>
          <span class="ph-say">${escapeHtml(lang.rows[i][1])}</span>
        </button></li>`).join('')}</ul>`;
  }

  function showPhrase(f, i) {
    if (!Premium.isPro() && i >= Premium.FREE_PHRASES) { Premium.open('phrases'); return; }
    Badges.bump('phrases');
    const lang = PHRASES[f.lang];
    const [local, say] = lang.rows[i];
    const label = PHRASE_LABELS[APP_LANG][PHRASE_KEYS[i]];
    const speakable = canSpeak(lang.bcp);
    Sheet.open({
      title: label,
      className: 'phrase-sheet',
      body: `
        <p class="ph-big" lang="${lang.bcp}">${escapeHtml(local)}</p>
        <p class="ph-big-say">${escapeHtml(say)}</p>
        <p class="tool-note">${escapeHtml(t('handbook').showHint)}</p>
        <div class="form-actions">
          ${speakable ? `<button class="btn primary" id="phSpeak">${icon('play')}<span>${t('handbook').listen}</span></button>` : ''}
          <button class="btn" id="phNext">${t('handbook').next}</button>
        </div>`,
      render(sheet) {
        const sp = sheet.querySelector('#phSpeak');
        if (sp) { sp.addEventListener('click', () => speak(local, lang.bcp)); speak(local, lang.bcp); }
        sheet.querySelector('#phNext').addEventListener('click', () => showPhrase(f, (i + 1) % PHRASE_KEYS.length));
      }
    });
  }

  function render(body, trip, save) {
    const f = facts(trip);
    body.innerHTML = `
      <section class="explore-head">
        <p class="eyebrow">${escapeHtml(countryName(trip.place.cc, trip.place.country))}</p>
        <h2>${t('handbook').title}</h2>
      </section>
      ${tabs()}
      <div id="hbBody"></div>`;
    const inner = body.querySelector('#hbBody');
    if (section === 'guide') inner.innerHTML = guide(trip, f);
    if (section === 'phrases') {
      inner.innerHTML = phrases(trip, f);
      inner.querySelectorAll('[data-ph]').forEach((b) => b.addEventListener('click', () => showPhrase(f, Number(b.dataset.ph))));
    }
    if (section === 'money') {
      inner.innerHTML = '<div id="expBox"></div><div id="toolsBox"></div>';
      Expenses.render(inner.querySelector('#expBox'), trip);
      Tools.render(inner.querySelector('#toolsBox'), trip);
    }
    if (section === 'tickets') Documents.render(inner, trip, save);
    body.querySelectorAll('[data-hb]').forEach((b) => b.addEventListener('click', () => { section = b.dataset.hb; render(body, trip, save); }));
  }

  if ('speechSynthesis' in window) speechSynthesis.getVoices();
  return { render };
})();
