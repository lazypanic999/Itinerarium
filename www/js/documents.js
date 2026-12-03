/* Bookings tab: flights, reservations and free-form notes. */
const Documents = (() => {
  function flightCard(f) {
    return `
      <li class="doc-card flight">
        <div class="fl-route"><strong>${escapeHtml(f.from || '—')}</strong>${icon('plane', 'small')}<strong>${escapeHtml(f.to || '—')}</strong></div>
        <div class="fl-times">${escapeHtml(f.dep || '')}${f.arr ? ' – ' + escapeHtml(f.arr) : ''}</div>
        <div class="doc-meta">${escapeHtml([f.airline, f.no, f.date && fmtDay(f.date, { day: 'numeric', month: 'long' })].filter(Boolean).join(', '))}</div>
        ${[f.gate && `${t('gate')}: ${f.gate}`, f.baggage && `${t('baggage')}: ${f.baggage}`, f.conf && `${t('confirmation')}: ${f.conf}`].filter(Boolean).map((s) => `<div class="doc-meta">${escapeHtml(s)}</div>`).join('')}
        <button class="icon-btn doc-del" data-del-flight="${f.id}" aria-label="${t('delete')}">${icon('trash')}</button>
      </li>`;
  }
  function stayCard(r) {
    const safeLink = /^https?:\/\//i.test(r.link || '') ? r.link : '';
    return `
      <li class="doc-card">
        <div class="doc-kind">${escapeHtml(t('resTypes')[r.type] || r.type)}</div>
        <strong class="doc-name">${escapeHtml(r.name)}</strong>
        <div class="doc-meta">${escapeHtml([r.date && fmtDay(r.date, { day: 'numeric', month: 'long' }), r.conf && `${t('confirmation')}: ${r.conf}`].filter(Boolean).join(', '))}</div>
        ${r.note ? `<div class="doc-meta">${escapeHtml(r.note)}</div>` : ''}
        ${safeLink ? `<a class="doc-link" href="${escapeHtml(safeLink)}" target="_blank" rel="noopener">${escapeHtml(safeLink.replace(/^https?:\/\//, '').slice(0, 40))}</a>` : ''}
        <button class="icon-btn doc-del" data-del-stay="${r.id}" aria-label="${t('delete')}">${icon('trash')}</button>
      </li>`;
  }

  function render(body, trip, save) {
    trip.flights.forEach((f) => { f.id = f.id || uid(); });
    trip.reservations.forEach((r) => { r.id = r.id || uid(); });
    body.innerHTML = `
      <section class="panel">
        <div class="panel-head"><h2>${t('flights')}</h2><button class="btn small" id="addFlight">${icon('plus')}<span>${t('addFlight')}</span></button></div>
        ${trip.flights.length ? `<ul class="doc-list">${trip.flights.map(flightCard).join('')}</ul>` : `<p class="empty">${t('noFlights')}</p>`}
      </section>
      <section class="panel">
        <div class="panel-head"><h2>${t('stays')}</h2><button class="btn small" id="addStay">${icon('plus')}<span>${t('addStay')}</span></button></div>
        ${trip.reservations.length ? `<ul class="doc-list">${trip.reservations.map(stayCard).join('')}</ul>` : `<p class="empty">${t('noStays')}</p>`}
      </section>
      <section class="panel">
        <div class="panel-head"><h2>${t('notes')}</h2></div>
        <textarea class="notes" id="tripNotes" placeholder="${escapeHtml(t('notesPlaceholder'))}">${escapeHtml(trip.notes)}</textarea>
      </section>`;

    const rerender = () => { save(); render(body, trip, save); };
    body.querySelector('#tripNotes').addEventListener('input', (e) => { trip.notes = e.target.value; save(); });
    body.querySelectorAll('[data-del-flight]').forEach((b) => b.addEventListener('click', () => { trip.flights = trip.flights.filter((f) => f.id !== b.dataset.delFlight); rerender(); }));
    body.querySelectorAll('[data-del-stay]').forEach((b) => b.addEventListener('click', () => { trip.reservations = trip.reservations.filter((r) => r.id !== b.dataset.delStay); rerender(); }));

    body.querySelector('#addFlight').addEventListener('click', () => Sheet.open({
      title: t('addFlight'),
      body: `<form class="form" id="f">
        <div class="row"><label class="field grow"><span>${t('from')}</span><input name="from" placeholder="IST" autocapitalize="characters"></label><label class="field grow"><span>${t('to')}</span><input name="to" placeholder="FCO" autocapitalize="characters"></label></div>
        <div class="row"><label class="field grow"><span>${t('date')}</span><input type="date" name="date" value="${trip.days[0]?.date || ''}"></label><label class="field"><span>${t('departs')}</span><input type="time" name="dep"></label><label class="field"><span>${t('arrives')}</span><input type="time" name="arr"></label></div>
        <div class="row"><label class="field grow"><span>${t('airline')}</span><input name="airline"></label><label class="field"><span>${t('flightNo')}</span><input name="no" placeholder="TK1861"></label></div>
        <div class="row"><label class="field grow"><span>${t('gate')}</span><input name="gate"></label><label class="field grow"><span>${t('baggage')}</span><input name="baggage" placeholder="23 kg"></label></div>
        <label class="field"><span>${t('confirmation')}</span><input name="conf" autocapitalize="characters"></label>
        <div class="form-actions"><button class="btn primary" type="submit">${t('save')}</button></div></form>`,
      render(sheet) {
        sheet.querySelector('#f').addEventListener('submit', (e) => {
          e.preventDefault();
          const v = Object.fromEntries(new FormData(e.target));
          if (!v.from && !v.to && !v.no) return;
          trip.flights.push({ id: uid(), ...v, from: v.from.toUpperCase(), to: v.to.toUpperCase() });
          Sheet.close(); rerender();
        });
      }
    }));

    body.querySelector('#addStay').addEventListener('click', () => Sheet.open({
      title: t('addStay'),
      body: `<form class="form" id="r">
        <div class="row"><label class="field"><span>${t('resType')}</span><select name="type">${Object.entries(t('resTypes')).map(([k, v]) => `<option value="${k}">${escapeHtml(v)}</option>`).join('')}</select></label><label class="field grow"><span>${t('resName')}</span><input name="name" required></label></div>
        <div class="row"><label class="field grow"><span>${t('date')}</span><input type="date" name="date" value="${trip.days[0]?.date || ''}"></label><label class="field grow"><span>${t('confirmation')}</span><input name="conf"></label></div>
        <label class="field"><span>${t('link')}</span><input name="link" type="url" placeholder="https://"></label>
        <label class="field"><span>${t('note')}</span><input name="note"></label>
        <div class="form-actions"><button class="btn primary" type="submit">${t('save')}</button></div></form>`,
      render(sheet) {
        sheet.querySelector('#r').addEventListener('submit', (e) => {
          e.preventDefault();
          const v = Object.fromEntries(new FormData(e.target));
          if (!v.name.trim()) return;
          trip.reservations.push({ id: uid(), ...v });
          Sheet.close(); rerender();
        });
      }
    }));
  }

  return { render };
})();
