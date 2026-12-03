/* ---------------- FLIGHTS ---------------- */
function renderFlights(){
  const list = document.getElementById('flightsList');
  if(!list) return;
  if(!state.flights.length){
    list.innerHTML = `<p class="empty-note">${t('emptyFlights')}</p>`;
    return;
  }
  list.innerHTML = state.flights.map(f=>`
    <div class="doc-card">
      <div>
        <h4>${escapeHtml(f.airline||t('hdrFlights'))} ${f.no ? '· '+escapeHtml(f.no) : ''}</h4>
        <div class="doc-meta">
          <b>${f.date||''}</b> · ${f.dep||'--:--'} → ${f.arr||'--:--'}<br>
          ${escapeHtml(f.from||'')} → ${escapeHtml(f.to||'')} ${f.gate ? '· '+escapeHtml(f.gate) : ''}<br>
          ${f.baggage ? t('pdfBagLabel')+': '+escapeHtml(f.baggage)+' · ' : ''}${f.conf ? t('pdfCodeLabel')+': '+escapeHtml(f.conf) : ''}
        </div>
      </div>
      <button class="icon-btn del" data-del-flight="${f.id}" title="${t('delTitle')}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>
      </button>
    </div>`).join('');
  list.querySelectorAll('[data-del-flight]').forEach(b=>{
    b.addEventListener('click', ()=>{
      state.flights = state.flights.filter(f=>f.id!==b.getAttribute('data-del-flight'));
      renderFlights(); saveStore();
    });
  });
}

document.getElementById('flightAddToggle').addEventListener('click', ()=>{
  document.getElementById('flightAddForm').classList.add('open');
  document.getElementById('flightAddToggle').style.display='none';
});
document.getElementById('flightCancel').addEventListener('click', ()=>{
  document.getElementById('flightAddForm').classList.remove('open');
  document.getElementById('flightAddToggle').style.display='block';
});
document.getElementById('flightConfirm').addEventListener('click', ()=>{
  const airline = document.getElementById('fl-airline').value.trim();
  if(!airline){ document.getElementById('fl-airline').focus(); return; }
  state.flights.push({
    id: uid(),
    airline,
    no: document.getElementById('fl-no').value.trim(),
    date: document.getElementById('fl-date').value,
    dep: document.getElementById('fl-dep').value,
    arr: document.getElementById('fl-arr').value,
    from: document.getElementById('fl-from').value.trim(),
    to: document.getElementById('fl-to').value.trim(),
    gate: document.getElementById('fl-gate').value.trim(),
    baggage: document.getElementById('fl-baggage').value.trim(),
    conf: document.getElementById('fl-conf').value.trim()
  });
  ['fl-airline','fl-no','fl-date','fl-dep','fl-arr','fl-from','fl-to','fl-gate','fl-baggage','fl-conf'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('flightAddForm').classList.remove('open');
  document.getElementById('flightAddToggle').style.display='block';
  renderFlights(); saveStore();
});

/* ---------------- RESERVATIONS ---------------- */
function renderReservations(){
  const list = document.getElementById('reservationsList');
  if(!list) return;
  if(!state.reservations.length){
    list.innerHTML = `<p class="empty-note">${t('emptyRes')}</p>`;
    return;
  }
  const RES_LABELS = I18N[APP_LANG].resTypes;
  list.innerHTML = state.reservations.map(r=>`
    <div class="doc-card">
      <div>
        <h4>${escapeHtml(r.name||t('hdrRes'))} <span style="color:var(--gold);font-size:11px;">· ${RES_LABELS[r.type]||r.type}</span></h4>
        <div class="doc-meta">
          ${r.date ? '<b>'+r.date+'</b> · ' : ''}${r.conf ? t('pdfCodeLabel')+': '+escapeHtml(r.conf) : ''}<br>
          ${r.link ? escapeHtml(r.link)+'<br>' : ''}${escapeHtml(r.note||'')}
        </div>
      </div>
      <button class="icon-btn del" data-del-res="${r.id}" title="${t('delTitle')}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>
      </button>
    </div>`).join('');
  list.querySelectorAll('[data-del-res]').forEach(b=>{
    b.addEventListener('click', ()=>{
      state.reservations = state.reservations.filter(r=>r.id!==b.getAttribute('data-del-res'));
      renderReservations(); saveStore();
    });
  });
}

document.getElementById('resAddToggle').addEventListener('click', ()=>{
  document.getElementById('resAddForm').classList.add('open');
  document.getElementById('resAddToggle').style.display='none';
});
document.getElementById('resCancel').addEventListener('click', ()=>{
  document.getElementById('resAddForm').classList.remove('open');
  document.getElementById('resAddToggle').style.display='block';
});
document.getElementById('resConfirm').addEventListener('click', ()=>{
  const name = document.getElementById('res-name').value.trim();
  if(!name){ document.getElementById('res-name').focus(); return; }
  state.reservations.push({
    id: uid(),
    type: document.getElementById('res-type').value,
    name,
    date: document.getElementById('res-date').value,
    conf: document.getElementById('res-conf').value.trim(),
    link: document.getElementById('res-link').value.trim(),
    note: document.getElementById('res-note').value.trim()
  });
  ['res-name','res-date','res-conf','res-link','res-note'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('resAddForm').classList.remove('open');
  document.getElementById('resAddToggle').style.display='block';
  renderReservations(); saveStore();
});

document.getElementById('tripNotes').addEventListener('input', ()=>{
  state.notes = document.getElementById('tripNotes').value;
  saveStore();
});
