/* ---------------- ARCHIVE (past plans) ---------------- */
function renderArchive(){
  const grid = document.getElementById('archiveGrid');
  if(!grid) return;
  const store = loadStore();
  const ids = Object.keys(store.trips||{});
  if(!ids.length){
    grid.innerHTML = `<p class="empty-note">${t('noTrips')}</p>`;
    return;
  }
  grid.innerHTML = ids.map(id=>{
    const dest = DESTINATIONS[id];
    if(!dest) return '';
    const trip = store.trips[id];
    const days = trip.days || [];
    const total = days.reduce((s,d)=>s+(d.activities?d.activities.length:0),0);
    const range = days.length ? `${fmtDate(new Date(days[0].date+'T00:00:00'))} – ${fmtDate(new Date(days[days.length-1].date+'T00:00:00'))}` : '';
    const isCurrent = id === state.destination;
    return `
    <div class="archive-card ${isCurrent?'current':''}">
      ${isCurrent ? `<span class="ac-badge">${t('currentTrip')}</span>` : ''}
      <div class="ac-eyebrow">${escapeHtml(dest.eyebrowCountry||dest.country)}</div>
      <h4>${escapeHtml(dest.city)}</h4>
      <div class="ac-meta">${escapeHtml(trip.subtitle||'')}<br>${days.length} ${APP_LANG==='en'?'days':'gün'} · ${total} ${APP_LANG==='en'?'activities':'aktivite'}${range?'<br>'+range:''}</div>
      <div class="ac-actions">
        <button class="btn primary small" data-open-trip="${id}">${t('openTrip')}</button>
        ${!isCurrent ? `<button class="btn ghost small" data-del-trip="${id}">${t('deleteTrip')}</button>` : ''}
      </div>
    </div>`;
  }).join('');

  grid.querySelectorAll('[data-open-trip]').forEach(b=>{
    b.addEventListener('click', ()=>{
      const id = b.getAttribute('data-open-trip');
      saveStore();
      applyDestination(id);
      document.querySelectorAll('.subnav button').forEach(bb=>bb.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('active'));
      document.getElementById('tabBtn-plan').classList.add('active');
      document.getElementById('tab-plan').classList.add('active');
    });
  });
  grid.querySelectorAll('[data-del-trip]').forEach(b=>{
    b.addEventListener('click', ()=>{
      const id = b.getAttribute('data-del-trip');
      const s = loadStore();
      delete s.trips[id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
      renderArchive();
    });
  });
}
