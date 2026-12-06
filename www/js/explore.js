/* Explore tab: the city's must-see places with photos, badges and links to see them on social media. */
const Explore = (() => {
  const BADGE = {
    unesco: { tr: 'UNESCO Dünya Mirası', en: 'UNESCO World Heritage' },
    wonder: { tr: 'Dünyanın Yeni 7 Harikası', en: 'New 7 Wonders' }
  };
  let filter = 'all';
  let section = 'spots';
  let tierFilter = 0;

  function label(h) { return (APP_LANG === 'tr' && h[1]) || h[0].replace(/ \([^)]*\)$/, '').replace(/, .*$/, ''); }
  function query(h, place) { return `${label(h)} ${cityName(place)}`; }
  function tag(h) { return normalizeText(label(h)).replace(/[^a-z0-9]/g, ''); }

  function spotLinks(h, place) {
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
      <li class="spot${added ? ' added' : ''}" data-spot="${i}" style="--i:${i}">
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
        img.decoding = 'async';
        img.onload = () => { btn.innerHTML = ''; btn.appendChild(img); btn.classList.add('loaded'); };
        Offline.setImg(img, w.thumb);
      }).catch(() => {});
    });
  }

  function sectionTabs() {
    return `<div class="seg-tabs" role="tablist">
      ${[['spots', t('mustSeeTitle')], ['food', t('foodTitle')], ['exp', t('experiencesTitle')]].map(([k, l]) => `<button role="tab" data-sec="${k}" aria-selected="${section === k}" class="${section === k ? 'on' : ''}">${escapeHtml(l)}</button>`).join('')}
    </div>`;
  }

  function tierChips() {
    return `<div class="filter-row" role="toolbar">
      <button class="chip" data-tier="0" aria-pressed="${tierFilter === 0}">${t('filterAll')}</button>
      ${[1, 2, 3].map((k) => `<button class="chip" data-tier="${k}" aria-pressed="${tierFilter === k}"><b class="tier t${k}">${'€'.repeat(k)}</b>${escapeHtml(t('tiers')[k])}</button>`).join('')}
    </div>`;
  }

  function foodCard(f, i, city) {
    const [dishTr, dishEn, place, area, tier, tip] = f;
    return `<li class="guide-card" style="--i:${i}">
      <div class="gc-top"><span class="gc-dish">${escapeHtml(APP_LANG === 'en' ? dishEn : dishTr)}</span><span class="tier t${tier}" title="${escapeHtml(t('tiers')[tier])}">${'€'.repeat(tier)}</span></div>
      <div class="gc-place">${icon('yemek', 'small')}<strong>${escapeHtml(place)}</strong><span>${escapeHtml(area)}</span></div>
      ${APP_LANG === 'tr' && tip ? `<p class="gc-tip">${escapeHtml(tip)}</p>` : ''}
      <div class="gc-actions">
        <button class="btn small primary" data-add-food="${i}">${icon('plus')}<span>${t('addToPlan')}</span></button>
        <div class="social-row">${socialLinks(`${place} ${cityName(city)}`)}</div>
      </div>
    </li>`;
  }

  function expCard(x, i, city) {
    const [tr, en, tier, who] = x;
    const W = t('wizard');
    return `<li class="guide-card exp" style="--i:${i}">
      <div class="gc-top"><span class="gc-dish">${escapeHtml(APP_LANG === 'en' ? en : tr)}</span><span class="tier t${tier}">${'€'.repeat(tier)}</span></div>
      <div class="gc-who">${who.split('').map((k) => `<span class="who-chip">${W.whoGlyph[k]} ${escapeHtml(W.whoOpts[k][0])}</span>`).join('')}</div>
      <div class="gc-actions">
        <button class="btn small primary" data-add-exp="${i}">${icon('plus')}<span>${t('addToPlan')}</span></button>
        <div class="social-row">${socialLinks(`${en} ${city.name.en}`)}</div>
      </div>
    </li>`;
  }

  function render(body, trip) {
    const list = (trip.place.id && HIGHLIGHTS[trip.place.id]) || [];
    if (!list.length) {
      body.innerHTML = `<section class="panel"><p class="empty">${t('noHighlights')}</p>
        <div class="social-row">${socialLinks(cityName(trip.place))}</div></section>`;
      return;
    }
    const city = CITIES[trip.place.id];
    const head = `
      <section class="explore-head">
        <p class="eyebrow">${escapeHtml(t('exploreEyebrow')(cityName(trip.place)))}</p>
        <h2>${t('exploreTitle')}</h2>
        <p class="explore-sub">${section === 'food' ? t('foodSub') : t('exploreSub')}</p>
        <button class="btn small near-btn" id="exNear">${icon('gps')}<span>${t('nearMe')}</span></button>
      </section>
      ${sectionTabs()}`;

    if (section === 'food') {
      const foods = (FOOD[trip.place.id] || []).map((f, i) => [f, i]).filter(([f]) => !tierFilter || f[4] === tierFilter);
      body.innerHTML = head + tierChips() + `<ul class="guide-list">${foods.map(([f, i]) => foodCard(f, i, city)).join('')}</ul>`;
    } else if (section === 'exp') {
      const exps = (EXPERIENCES[trip.place.id] || []).map((x, i) => [x, i]).filter(([x]) => !tierFilter || x[2] === tierFilter);
      body.innerHTML = head + tierChips() + `<ul class="guide-list">${exps.map(([x, i]) => expCard(x, i, city)).join('')}</ul>`;
    } else {
      const cats = [...new Set(list.map((h) => h[2]))];
      const shown = list.map((h, i) => [h, i]).filter(([h]) => filter === 'all' || (filter === 'award' ? h[3].length : h[2] === filter));
      body.innerHTML = head + `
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
    body.querySelectorAll('[data-sec]').forEach((b) => b.addEventListener('click', () => { section = b.dataset.sec; render(body, trip); }));
    const nb = body.querySelector('#exNear');
    if (nb) nb.addEventListener('click', () => Nearby.open(trip));
    body.querySelectorAll('[data-tier]').forEach((b) => b.addEventListener('click', () => { tierFilter = Number(b.dataset.tier); render(body, trip); }));
    body.querySelectorAll('[data-add-food]').forEach((b) => b.addEventListener('click', () => {
      const [dishTr, dishEn, place, area, tier, tip] = FOOD[trip.place.id][Number(b.dataset.addFood)];
      addItem(body, trip, { title: place, cat: 'yemek', place: area, note: APP_LANG === 'en' ? `Order: ${dishEn}.` : `Mutlaka: ${dishTr}. ${tip}`, tier, kind: 'food', dish: APP_LANG === 'en' ? dishEn : dishTr }, '13:00');
    }));
    body.querySelectorAll('[data-add-exp]').forEach((b) => b.addEventListener('click', () => {
      const [tr, en, tier, , time, cat] = EXPERIENCES[trip.place.id][Number(b.dataset.addExp)];
      addItem(body, trip, { title: APP_LANG === 'en' ? en : tr, cat, place: cityName(city), note: t('expNote')(tier), tier, kind: 'experience' }, { m: '09:30', a: '15:00', s: '18:30', e: '21:30' }[time]);
    }));
  }

  function addToPlan(body, trip, h) {
    addItem(body, trip, { title: label(h), cat: h[2], place: cityName(trip.place), note: '' }, h[2] === 'yemek' ? '13:00' : h[2] === 'manzara' ? '18:00' : '10:00');
  }

  function addItem(body, trip, item, defaultTime) {
    Sheet.open({
      title: t('addToPlanTitle')(item.title),
      body: `
        <form class="form" id="addSpot">
          <fieldset class="field"><legend>${t('whichDay')}</legend>
            <div class="seg">${trip.days.map((d, i) => `<label class="seg-opt"><input type="radio" name="day" value="${i}" ${i === Trip.getActiveDay() ? 'checked' : ''}><span>${toRoman(i + 1)}</span><small>${escapeHtml(weekday(d.date))} ${parseDate(d.date).getDate()}</small></label>`).join('')}</div>
          </fieldset>
          <label class="field"><span>${t('time')}</span><input type="time" name="time" value="${defaultTime}"></label>
          <div class="form-actions"><button class="btn primary" type="submit">${icon('plus')}<span>${t('addToPlan')}</span></button></div>
        </form>`,
      render(sheet) {
        sheet.querySelector('#addSpot').addEventListener('submit', (e) => {
          e.preventDefault();
          const f = new FormData(e.target);
          const day = trip.days[Number(f.get('day'))];
          day.activities.push({ id: uid(), time: f.get('time') || defaultTime, done: false, photo: null, ...item });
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
        <div class="gallery" id="gallery"><div class="gallery-item"><span class="spot-fallback">${escapeHtml(label(h).slice(0, 1))}</span></div></div>
        <div class="gallery-dots" id="galleryDots"></div>
        <div class="spot-badges">${h[3].map((b) => `<span class="badge badge-${b}">${icon(b === 'wonder' ? 'star' : 'laurel', 'small')}${escapeHtml(BADGE[b][APP_LANG])}</span>`).join('')}</div>
        <p class="spot-extract" id="spotExtract">…</p>
        <div class="social-row">${spotLinks(h, trip.place)}</div>
        <button class="btn primary block" id="spotAdd">${icon('plus')}<span>${t('addToPlan')}</span></button>
        <p class="tool-note" id="spotSource"></p>`,
      async render(sheet) {
        sheet.querySelector('#spotAdd').addEventListener('click', () => addToPlan(body, trip, h));
        const ex = sheet.querySelector('#spotExtract');
        try {
          const w = await Wiki.info(h[0]);
          const gal = sheet.querySelector('#gallery');
          const first = w.thumb ? [w.thumb.replace(/\/\d+px-/, '/640px-')] : [];
          if (first.length) {
            gal.innerHTML = '<div class="gallery-item"><img alt=""></div>';
            const im = gal.querySelector('img');
            im.onerror = () => { im.onerror = null; Offline.setImg(im, w.thumb); };
            Offline.setImg(im, first[0]);
          }
          Wiki.media(h[0]).then((urls) => {
            const all = [...new Set([...first, ...urls])].slice(0, 8);
            if (all.length < 2) return;
            gal.innerHTML = all.map((u) => {
              const page = commonsPage(u);
              return `<div class="gallery-item">${page ? `<a href="${escapeHtml(page)}" target="_blank" rel="noopener" aria-label="${escapeHtml(t('photoCredit'))}">` : ''}<img src="${escapeHtml(u)}" alt="" decoding="async">${page ? '</a>' : ''}</div>`;
            }).join('');
            const dots = sheet.querySelector('#galleryDots');
            dots.innerHTML = all.map((_, i) => `<span class="${i ? '' : 'on'}"></span>`).join('');
            gal.addEventListener('scroll', () => {
              const i = Math.round(gal.scrollLeft / gal.clientWidth);
              dots.querySelectorAll('span').forEach((d, k) => d.classList.toggle('on', k === i));
            }, { passive: true });
          }).catch(() => {});
          let text = w.en, src = 'Wikipedia (EN)';
          if (APP_LANG === 'tr') { const tr = await Wiki.turkish(h[0]); if (tr) { text = tr; src = 'Vikipedi'; } }
          ex.textContent = text.extract ? text.extract.split(/(?<=\.)\s/).slice(0, 3).join(' ') : '';
          // Wikipedia text is CC BY-SA 4.0 and Commons photos carry their own licences: credit both.
          sheet.querySelector('#spotSource').innerHTML = (text.url ? `${t('sourceLabel')}: <a href="${escapeHtml(text.url)}" target="_blank" rel="noopener">${src}</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. ` : '') + escapeHtml(t('photoLicense'));
        } catch {
          ex.textContent = t('offlineInfo');
        }
      }
    });
  }

  // upload.wikimedia.org/.../commons/thumb/a/ab/Name.jpg/640px-Name.jpg -> the file's Commons page (author, licence).
  function commonsPage(url) {
    const m = String(url).match(/upload\.wikimedia\.org\/wikipedia\/(?:commons|[a-z]+)\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/?#]+)/);
    return m ? `https://commons.wikimedia.org/wiki/File:${m[1]}` : '';
  }

  // A small strip of photos for the city sheet on the home screen.
  function preview(container, cityId) {
    const list = (HIGHLIGHTS[cityId] || []).slice(0, 4);
    container.innerHTML = list.map((h) => `<figure class="mini-spot"><span class="spot-fallback">${escapeHtml(label(h).slice(0, 1))}</span><figcaption>${escapeHtml(label(h))}</figcaption></figure>`).join('');
    container.querySelectorAll('.mini-spot').forEach((fig, i) => {
      Wiki.info(list[i][0]).then((w) => {
        if (!w || !w.thumb) return;
        const img = new Image(); img.alt = '';
        img.onload = () => { const fb = fig.querySelector('.spot-fallback'); if (fb) fb.replaceWith(img); };
        Offline.setImg(img, w.thumb);
      }).catch(() => {});
    });
  }

  return { render, preview };
})();
