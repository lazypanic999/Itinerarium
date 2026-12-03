/* ---------------- RENDER ---------------- */
function renderAll(){
  renderDaysRow();
  renderDayPanel();
  renderStats();
  renderFlights();
  renderReservations();
  saveStore();
}

function renderDaysRow(){
  const row = document.getElementById('daysRow');
  row.innerHTML = '';
  state.days.forEach((day, idx)=>{
    const d = new Date(day.date+'T00:00:00');
    const el = document.createElement('div');
    el.className = 'ticket' + (idx===activeDay ? ' active' : '');
    el.innerHTML = `
      <span class="count">${day.activities.length || ''}</span>
      <span class="roman">${toRoman(idx+1)}</span>
      <span class="date">${fmtDate(d)}</span>
    `;
    el.addEventListener('click', ()=>{ activeDay = idx; renderAll(); });
    row.appendChild(el);
  });
}

function renderDayPanel(){
  const panel = document.getElementById('dayPanel');
  const day = state.days[activeDay];
  if(!day){ panel.innerHTML = `<p class="empty-note">${t('emptyDayFirst')}</p>`; return; }
  const d = new Date(day.date+'T00:00:00');
  const sorted = [...day.activities].sort((a,b)=> a.time.localeCompare(b.time));

  let itemsHtml = '';
  if(sorted.length===0){
    itemsHtml = `<p class="empty-note">${t('emptyDay')}</p>`;
  } else {
    itemsHtml = sorted.map(a=>{
      const cat = CATS[a.cat] || CATS.gezi;
      return `
      <div class="item" style="--cat-color:${cat.color}">
        <div class="time">${a.time}</div>
        <div class="body">
          <h3>${escapeHtml(a.title)}</h3>
          <div class="meta">
            <span class="tag">${ICONS[a.cat]||''} ${catLabel(a.cat)}</span>
            ${a.place ? `<span>· ${escapeHtml(a.place)}</span>` : ''}
          </div>
          ${a.note ? `<div class="note">${escapeHtml(a.note)}</div>` : ''}
          ${a.photo ? `<div class="photo" data-photo="${a.photo}"><img src="${a.photo}" alt="${escapeHtml(a.title)}"></div>` : ''}
        </div>
        <div class="actions">
          <button class="icon-btn edit" title="${t('editTitle')}" data-edit="${a.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </button>
          <button class="icon-btn del" title="${t('delTitle')}" data-del="${a.id}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>
          </button>
        </div>
      </div>`;
    }).join('');
  }

  const weekdays = APP_LANG==='en' ? EN_DAYS : TR_DAYS;
  panel.innerHTML = `
    <div class="day-head">
      <h2>${t('dayHead')(toRoman(activeDay+1), fmtDate(d))}</h2>
      <span class="weekday">${weekdays[d.getDay()]}</span>
    </div>
    <div class="timeline">${itemsHtml}</div>
    <button class="add-toggle" id="addToggle">${t('addActivity')}</button>
    <div class="add-form" id="addForm">
      <div class="add-form-head" id="addFormHead" style="font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:var(--gold);margin-bottom:14px;">${t('newActivity')}</div>
      <div class="add-grid">
        <div class="field"><label>${t('lblTime')}</label><input type="time" id="f-time" value="10:00"></div>
        <div class="field"><label>${t('lblTitle')}</label><input type="text" id="f-title" placeholder="${t('ph_placeAct')}"></div>
        <div class="field"><label>${t('lblCategory')}</label>
          <select id="f-cat">
            ${Object.entries(CATS).map(([k,v])=>`<option value="${k}">${catLabel(k)}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="add-grid2">
        <div class="field"><label>${t('lblPlace')}</label><input type="text" id="f-place" placeholder="ör. Piazza della Rotonda"></div>
        <div class="field"><label>${t('lblNote')}</label><input type="text" id="f-note" placeholder="${t('ph_note')}"></div>
      </div>
      <div class="field" style="margin-bottom:14px;">
        <label>${t('lblPhoto')}</label>
        <div class="photo-upload">
          <label class="pick" for="f-photo">${t('pickPhoto')}</label>
          <input type="file" id="f-photo" accept="image/*">
          <img class="thumb" id="f-photo-thumb">
          <button class="btn ghost small" id="f-photo-clear" style="display:none;">${t('removePhoto')}</button>
        </div>
      </div>
      <div class="form-actions">
        <button class="btn ghost small" id="cancelAdd">${t('cancel')}</button>
        <button class="btn primary small" id="confirmAdd">${t('add')}</button>
      </div>
    </div>
  `;

  document.getElementById('addToggle').addEventListener('click', ()=>{
    editingId = null;
    resetForm();
    document.getElementById('addForm').classList.add('open');
    document.getElementById('addToggle').style.display='none';
  });
  document.getElementById('cancelAdd').addEventListener('click', ()=>{
    editingId = null;
    document.getElementById('addForm').classList.remove('open');
    document.getElementById('addToggle').style.display='block';
  });
  document.getElementById('confirmAdd').addEventListener('click', addActivity);

  panel.querySelectorAll('[data-edit]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.getAttribute('data-edit');
      const a = day.activities.find(x=>x.id===id);
      if(!a) return;
      editingId = id;
      document.getElementById('addFormHead').textContent = t('editActivity');
      document.getElementById('confirmAdd').textContent = t('save');
      document.getElementById('f-time').value = a.time;
      document.getElementById('f-title').value = a.title;
      document.getElementById('f-cat').value = a.cat;
      document.getElementById('f-place').value = a.place || '';
      document.getElementById('f-note').value = a.note || '';
      pendingPhoto = a.photo || null;
      const thumb = document.getElementById('f-photo-thumb');
      const clearBtn = document.getElementById('f-photo-clear');
      if(pendingPhoto){
        thumb.src = pendingPhoto;
        thumb.style.display = 'block';
        clearBtn.style.display = 'inline-block';
      }
      document.getElementById('addForm').classList.add('open');
      document.getElementById('addToggle').style.display='none';
      document.getElementById('addForm').scrollIntoView({behavior:'smooth', block:'nearest'});
    });
  });

  pendingPhoto = null;
  const photoInput = document.getElementById('f-photo');
  const photoThumb = document.getElementById('f-photo-thumb');
  const photoClear = document.getElementById('f-photo-clear');
  photoInput.addEventListener('change', (e)=>{
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev)=>{
      pendingPhoto = ev.target.result;
      photoThumb.src = pendingPhoto;
      photoThumb.style.display = 'block';
      photoClear.style.display = 'inline-block';
    };
    reader.readAsDataURL(file);
  });
  photoClear.addEventListener('click', ()=>{
    pendingPhoto = null;
    photoInput.value = '';
    photoThumb.style.display = 'none';
    photoClear.style.display = 'none';
  });

  panel.querySelectorAll('[data-del]').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.getAttribute('data-del');
      day.activities = day.activities.filter(a=>a.id!==id);
      renderAll();
    });
  });

  panel.querySelectorAll('[data-photo]').forEach(el=>{
    el.addEventListener('click', ()=>{
      openLightbox(el.getAttribute('data-photo'));
    });
  });
}

let pendingPhoto = null;
let editingId = null;

function resetForm(){
  document.getElementById('addFormHead').textContent = t('newActivity');
  document.getElementById('confirmAdd').textContent = t('add');
  document.getElementById('f-time').value = '10:00';
  document.getElementById('f-title').value = '';
  document.getElementById('f-cat').value = 'gezi';
  document.getElementById('f-place').value = '';
  document.getElementById('f-note').value = '';
  pendingPhoto = null;
  document.getElementById('f-photo').value = '';
  document.getElementById('f-photo-thumb').style.display = 'none';
  document.getElementById('f-photo-clear').style.display = 'none';
}

function addActivity(){
  const time = document.getElementById('f-time').value || '00:00';
  const title = document.getElementById('f-title').value.trim();
  const cat = document.getElementById('f-cat').value;
  const place = document.getElementById('f-place').value.trim();
  const note = document.getElementById('f-note').value.trim();
  if(!title){ document.getElementById('f-title').focus(); return; }

  if(editingId){
    const day = state.days[activeDay];
    const a = day.activities.find(x=>x.id===editingId);
    if(a){
      a.time = time; a.title = title; a.cat = cat; a.place = place; a.note = note; a.photo = pendingPhoto;
    }
    editingId = null;
  } else {
    state.days[activeDay].activities.push({ id:uid(), time, title, cat, place, note, photo:pendingPhoto });
  }
  pendingPhoto = null;
  renderAll();
}

function openLightbox(src){
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = src;
  lb.classList.add('open');
}
document.getElementById('lightbox').addEventListener('click', ()=>{
  document.getElementById('lightbox').classList.remove('open');
});

function renderStats(){
  const total = state.days.reduce((s,d)=>s+d.activities.length,0);
  document.getElementById('statLine').textContent = t('statLine')(state.days.length, total);
}

function escapeHtml(str){
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
