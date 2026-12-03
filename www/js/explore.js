/* Explore tab: the city's must-see places with photos, badges and links to see them on social media. */
const Explore = (() => {
  const BADGE = {
    unesco: { tr: 'UNESCO Dünya Mirası', en: 'UNESCO World Heritage' },
    wonder: { tr: 'Dünyanın Yeni 7 Harikası', en: 'New 7 Wonders' }
  };
  let filter = 'all';

  function label(h) { return (APP_LANG === 'tr' && h[1]) || h[0].replace(/ \([^)]*\)$/, '').replace(/, .*$/, ''); }
  function query(h, place) { return `${label(h)} ${cityName(place)}`; }
  function tag(h) { return normalizeText(label(h)).replace(/[^a-z0-9]/g, ''); }

  function socialLinks(h, place) {
    const q = encodeURIComponent(query(h, place));
    return `
      <a class="social" href="https://www.tiktok.com/search?q=${q}" target="_blank" rel="noopener">${icon('play')}<span>TikTok</span></a>
      <a class="social" href="https://www.instagram.com/explore/tags/${encodeURIComponent(tag(h))}/" target="_blank" rel="noopener">${icon('camera')}<span>Instagram</span></a>
      <a class="social" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">${icon('map')}<span>${APP_LANG === 'en' ? 'Maps' : 'Harita'}</span></a>`;
  }

  function inPlan(trip, h) {
    const name = normalizeText(label(h));
    return trip.days.some((d) => d.activities.some((a) => normalizeText(a.title).includes(name) || name.includes(normalizeText(a.title))));
  }

  function card(h, i, trip) {
    const added = inPlan(trip, h);
    return `
      <li class="spot${added ? ' added' : ''}" data-spot="${i}">
        <button class="spot-photo" data-open="${i}" aria-label="${escapeHtml(label(h))}"><span class="spot-fallback">${escapeHtml(label(h).slice(0, 1))}</span></button>
        <div class="spot-body">
          <div class="spot-badges">${h[3].map((b) => `<span class="badge badge-${b}">${icon(b === 'wonder' ? 'star' : 'laurel', 'small')}${escapeHtml(BADGE[b][APP_LANG])}</span>`).join('')}</div>
          <button class="spot-name" data-open="${i}">${escapeHtml(label(h))}</button>
          <span class="spot-cat cat-${h[2]}">${icon(h[2], 'small')}${escapeHtml(t('cats')[h[2]])}</span>
          <div class="spot-actions">
            <button class="btn small ${added ? 'ghost' : 'primary'}" data-add="${i}">${added ? icon('check') + `<span>${t('inPlan')}</span>` : icon('plus') + `<span>${t('addToPlan')}</span>`}</button>
            <a class="icon-btn tiny" href="https://www.tiktok.com/search?q=${encodeURIComponent(query(h, trip.place))}" target="_blank" rel="noopener" aria-label="TikTok">${icon('play')}</a>
            <a class="icon-btn tiny" href="https://www.instagram.com/explore/tags/${encodeURIComponent(tag(h))}/" target="_blank" rel="noopener" aria-label="Instagram">${icon('camera')}</a>
          </div>
        </div>
      </li>`;
  }

  function loadPhotos(root, list) {
    root.querySelectorAll('.spot').forEach((li) => {
      const h = list[Number(li.dataset.spot)];
      Wiki.info(h[0]).then((w) => {
        if (!w || !w.thumb) return;
        const btn = li.querySelector('.spot-photo');
        const img = new Image();
        img.alt = '';
        img.loading = 'lazy';
        img.onload = () => { btn.innerHTML = ''; btn.appendChild(img); btn.classList.add('loaded'); };
        img.src = w.thumb;
      }).catch(() => {});
    });
  }

  function render(body, trip) {
    const list = (trip.place.id && HIGHLIGHTS[trip.place.id]) || [];
    if (!list.length) {
      body.innerHTML = `<section class="panel"><p class="empty">${t('noHighlights')}</p>
        <div class="social-row">${socialLinks([cityName(trip.place), '', 'gezi', []], trip.place)}</div></section>`;
      return;
    }
    const cats = [...new Set(list.map((h) => h[2]))];
    const shown = list.map((h, i) => [h, i]).filter(([h]) => filter === 'all' || (filter === 'award' ? h[3].length : h[2] === filter));
    body.innerHTML = `
      <section class="explore-head">
        <p class="eyebrow">${escapeHtml(t('exploreEyebrow')(cityName(trip.place)))}</p>
        <h2>${t('exploreTitle')}</h2>
        <p class="explore-sub">${t('exploreSub')}</p>
      </section>
      <div class="filter-row" role="toolbar">
        <button class="chip" data-f="all" aria-pressed="${filter === 'all'}">${t('filterAll')}</button>
        ${list.some((h) => h[3].length) ? `<button class="chip" data-f="award" aria-pressed="${filter === 'award'}">${icon('laurel', 'small')}${t('filterAward')}</button>` : ''}
        ${cats.map((c) => `<button class="chip" data-f="${c}" aria-pressed="${filter === c}">${escapeHtml(t('cats')[c])}</button>`).join('')}
      </div>
      <ul class="spots">${shown.map(([h, i]) => card(h, i, trip)).join('')}</ul>
      <p class="tool-note">${t('exploreCredit')}</p>`;
    body.querySelectorAll('[data-f]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; render(body, trip); }));
    body.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openSpot(body, trip, list[Number(b.dataset.open)])));
    body.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => addToPlan(body, trip, list[Number(b.dataset.add)])));
    loadPhotos(body, list);
  }

  function addToPlan(body, trip, h) {
    Sheet.open({
      title: t('addToPlanTitle')(label(h)),
      body: `
        <form class="form" id="addSpot">
          <fieldset class="field"><legend>${t('whichDay')}</legend>
            <div class="seg">${trip.days.map((d, i) => `<label class="seg-opt"><input type="radio" name="day" value="${i}" ${i === Trip.getActiveDay() ? 'checked' : ''}><span>${toRoman(i + 1)}</span><small>${escapeHtml(weekday(d.date))} ${parseDate(d.date).getDate()}</small></label>`).join('')}</div>
          </fieldset>
          <label class="field"><span>${t('time')}</span><input type="time" name="time" value="${h[2] === 'yemek' ? '13:00' : h[2] === 'manzara' ? '18:00' : '10:00'}"></label>
          <div class="form-actions"><button class="btn primary" type="submit">${icon('plus')}<span>${t('addToPlan')}</span></button></div>
        </form>`,
      render(sheet) {
        sheet.querySelector('#addSpot').addEventListener('submit', (e) => {
          e.preventDefault();
          const f = new FormData(e.target);
          const day = trip.days[Number(f.get('day'))];
          day.activities.push({ id: uid(), time: f.get('time') || '10:00', title: label(h), cat: h[2], place: cityName(trip.place), note: '', done: false, photo: null });
          Store.touch(trip);
          Sheet.close();
          toast(t('addedToDay')(Number(f.get('day')) + 1));
          render(body, trip);
        });
      }
    });
  }

  function openSpot(body, trip, h) {
    Sheet.open({
      title: label(h),
      className: 'spot-sheet',
      body: `
        <div class="spot-hero"><span class="spot-fallback">${escapeHtml(label(h).slice(0, 1))}</span></div>
        <div class="spot-badges">${h[3].map((b) => `<span class="badge badge-${b}">${icon(b === 'wonder' ? 'star' : 'laurel', 'small')}${escapeHtml(BADGE[b][APP_LANG])}</span>`).join('')}</div>
        <p class="spot-extract" id="spotExtract">…</p>
        <div class="social-row">${socialLinks(h, trip.place)}</div>
        <button class="btn primary block" id="spotAdd">${icon('plus')}<span>${t('addToPlan')}</span></button>
        <p class="tool-note" id="spotSource"></p>`,
      async render(sheet) {
        sheet.querySelector('#spotAdd').addEventListener('click', () => addToPlan(body, trip, h));
        const ex = sheet.querySelector('#spotExtract');
        try {
          const w = await Wiki.info(h[0]);
          if (w.image || w.thumb) {
            const hero = sheet.querySelector('.spot-hero');
            hero.innerHTML = `<img src="${escapeHtml(w.image || w.thumb)}" alt="">`;
          }
          let text = w.en, src = 'Wikipedia (EN)';
          if (APP_LANG === 'tr') { const tr = await Wiki.turkish(h[0]); if (tr) { text = tr; src = 'Vikipedi'; } }
          ex.textContent = text.extract ? text.extract.split(/(?<=\.)\s/).slice(0, 3).join(' ') : '';
          sheet.querySelector('#spotSource').innerHTML = text.url ? `${t('sourceLabel')}: <a href="${escapeHtml(text.url)}" target="_blank" rel="noopener">${src}</a>` : '';
        } catch {
          ex.textContent = t('offlineInfo');
        }
      }
    });
  }

  // A small strip of photos for the city sheet on the home screen.
  function preview(container, cityId) {
    const list = (HIGHLIGHTS[cityId] || []).slice(0, 4);
    container.innerHTML = list.map((h) => `<figure class="mini-spot"><span class="spot-fallback">${escapeHtml(label(h).slice(0, 1))}</span><figcaption>${escapeHtml(label(h))}</figcaption></figure>`).join('');
    container.querySelectorAll('.mini-spot').forEach((fig, i) => {
      Wiki.info(list[i][0]).then((w) => {
        if (!w || !w.thumb) return;
        const img = new Image(); img.alt = '';
        img.onload = () => { fig.querySelector('.spot-fallback').replaceWith(img); };
        img.src = w.thumb;
      }).catch(() => {});
    });
  }

  return { render, preview };
})();
