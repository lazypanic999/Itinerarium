/* Memories tab: photos, ratings and short reviews of places from this trip. */
const Memories = (() => {
  function stars(n) {
    return `<span class="stars" aria-label="${n}/5">${[1, 2, 3, 4, 5].map((i) => icon('star', i <= n ? 'on' : 'off')).join('')}</span>`;
  }

  function render(body, trip) {
    const entries = Store.journal(trip.id);
    body.innerHTML = `
      <section class="panel">
        <div class="panel-head"><h2>${t('memories')}</h2><button class="btn small" id="addMemory">${icon('plus')}<span>${t('addMemory')}</span></button></div>
        ${entries.length ? `<ul class="memory-grid">${entries.map((e) => `
          <li><button class="memory" data-mem="${e.id}">
            ${e.photo ? `<img src="${e.photo}" alt="">` : `<span class="memory-blank">${escapeHtml((e.place || '?').slice(0, 1))}</span>`}
            <span class="memory-place">${escapeHtml(e.place)}</span>
            ${stars(e.rating || 0)}
          </button></li>`).join('')}</ul>` : `<p class="empty">${t('noMemories')}</p>`}
      </section>`;
    body.querySelector('#addMemory').addEventListener('click', () => openForm(body, trip));
    body.querySelectorAll('[data-mem]').forEach((b) => b.addEventListener('click', () => openEntry(body, trip, entries.find((e) => e.id === b.dataset.mem))));
  }

  function openEntry(body, trip, e) {
    Sheet.open({
      title: e.place,
      body: `
        ${e.photo ? `<img class="memory-full" src="${e.photo}" alt="">` : ''}
        <p class="sheet-sub">${e.date ? escapeHtml(fmtDay(e.date, { day: 'numeric', month: 'long', year: 'numeric' })) : ''}</p>
        ${stars(e.rating || 0)}
        ${e.review ? `<p class="memory-review">${escapeHtml(e.review)}</p>` : ''}
        <div class="form-actions"><button class="btn danger ghost" id="memDel">${icon('trash')}<span>${t('delete')}</span></button></div>`,
      render(sheet) {
        sheet.querySelector('#memDel').addEventListener('click', () => { Store.removeJournal(e.id); Sheet.close(); render(body, trip); });
      }
    });
  }

  function openForm(body, trip) {
    let photo = null, rating = 0;
    const day = trip.days[Trip.getActiveDay()] || trip.days[0];
    Sheet.open({
      title: t('addMemory'),
      body: `
        <form class="form" id="memForm">
          <div class="field photo-field">
            <img id="memPreview" alt="" hidden>
            <label class="btn small">${icon('memories')}<span>${t('addPhoto')}</span><input type="file" accept="image/*" id="memPhoto" hidden></label>
          </div>
          <div class="row">
            <label class="field grow"><span>${t('place')}</span><input name="place" required></label>
            <label class="field"><span>${t('date')}</span><input type="date" name="date" value="${day ? day.date : todayStr()}"></label>
          </div>
          <fieldset class="field"><legend>${t('rating')}</legend><div class="star-pick" id="starPick">${[1, 2, 3, 4, 5].map((i) => `<button type="button" data-star="${i}" aria-label="${i}/5">${icon('star')}</button>`).join('')}</div></fieldset>
          <label class="field"><span>${t('review')}</span><textarea name="review" rows="3" placeholder="${escapeHtml(t('reviewPlaceholder'))}"></textarea></label>
          <div class="form-actions"><button class="btn primary" type="submit">${t('save')}</button></div>
        </form>`,
      render(sheet) {
        sheet.querySelector('#memPhoto').addEventListener('change', async (e) => {
          const f = e.target.files[0]; if (!f) return;
          photo = await readPhoto(f, 1280);
          const p = sheet.querySelector('#memPreview'); p.src = photo; p.hidden = false;
        });
        sheet.querySelectorAll('[data-star]').forEach((b) => b.addEventListener('click', () => {
          rating = Number(b.dataset.star);
          sheet.querySelectorAll('[data-star]').forEach((x) => x.classList.toggle('on', Number(x.dataset.star) <= rating));
        }));
        sheet.querySelector('#memForm').addEventListener('submit', (e) => {
          e.preventDefault();
          const f = new FormData(e.target);
          const place = String(f.get('place')).trim();
          if (!place) return;
          if (Store.addJournal({ id: uid(), tripId: trip.id, place, date: f.get('date'), rating, review: String(f.get('review')).trim(), photo, createdAt: Date.now() })) {
            Sheet.close(); render(body, trip);
          }
        });
      }
    });
  }

  return { render };
})();
