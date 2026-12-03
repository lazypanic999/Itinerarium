/* ---------------- SEYAHATNAME (travel journal) ---------------- */
const JOURNAL_KEY = 'itinerarium-journal';
function loadJournal(){
  try{
    const raw = localStorage.getItem(JOURNAL_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){ return []; }
}
function saveJournal(entries){
  try{ localStorage.setItem(JOURNAL_KEY, JSON.stringify(entries)); }catch(e){}
}
let journalPendingPhoto = null;
let journalPendingRating = 0;

function renderJournal(){
  const grid = document.getElementById('journalGrid');
  if(!grid) return;
  const entries = loadJournal().sort((a,b)=> (b.date||'').localeCompare(a.date||'') || b.createdAt-a.createdAt);
  if(!entries.length){
    grid.innerHTML = `<p class="empty-note">${t('noJournal')}</p>`;
    return;
  }
  grid.innerHTML = entries.map(e=>`
    <div class="journal-card" data-journal-id="${e.id}">
      ${e.photo
        ? `<img class="journal-poster" src="${e.photo}" alt="${escapeHtml(e.place)}">`
        : `<div class="journal-poster no-photo">${escapeHtml(e.place)}</div>`}
      <div class="jc-title">${escapeHtml(e.place)}</div>
      <div class="journal-stars">${'★'.repeat(e.rating||0)}${'☆'.repeat(5-(e.rating||0))}</div>
      <div class="jc-meta">${e.date||''}</div>
    </div>`).join('');
  grid.querySelectorAll('[data-journal-id]').forEach(card=>{
    card.addEventListener('click', ()=> openJournalDetail(card.getAttribute('data-journal-id')));
  });
}

function openJournalDetail(id){
  const entries = loadJournal();
  const e = entries.find(x=>x.id===id);
  if(!e) return;
  const body = document.getElementById('journalDetailBody');
  body.innerHTML = `
    ${e.photo ? `<img src="${e.photo}" alt="${escapeHtml(e.place)}">` : ''}
    <h3 class="jd-place">${escapeHtml(e.place)}</h3>
    <div class="jd-meta">${e.date||''} · <span class="journal-stars">${'★'.repeat(e.rating||0)}${'☆'.repeat(5-(e.rating||0))}</span></div>
    <div class="jd-review">${escapeHtml(e.review||'')}</div>
    <div class="form-actions">
      <button class="btn ghost small" id="journalDetailClose">${t('cancel')}</button>
      <button class="btn ghost small" id="journalDetailDelete">${t('deleteTitle')}</button>
    </div>
  `;
  document.getElementById('journalDetailOverlay').classList.add('open');
  document.getElementById('journalDetailClose').addEventListener('click', ()=>{
    document.getElementById('journalDetailOverlay').classList.remove('open');
  });
  document.getElementById('journalDetailDelete').addEventListener('click', ()=>{
    const remaining = loadJournal().filter(x=>x.id!==id);
    saveJournal(remaining);
    document.getElementById('journalDetailOverlay').classList.remove('open');
    renderJournal();
  });
}

document.getElementById('journalAddToggle').addEventListener('click', ()=>{
  journalPendingPhoto = null;
  journalPendingRating = 0;
  document.getElementById('j-place').value = '';
  document.getElementById('j-date').value = toDateStr(new Date());
  document.getElementById('j-review').value = '';
  document.getElementById('j-photo').value = '';
  document.getElementById('j-photo-thumb').style.display = 'none';
  document.getElementById('j-photo-clear').style.display = 'none';
  document.querySelectorAll('#jStarPicker span').forEach(s=>s.classList.remove('filled'));
  document.getElementById('journalAddForm').classList.add('open');
});
document.getElementById('journalCancel').addEventListener('click', ()=>{
  document.getElementById('journalAddForm').classList.remove('open');
});
document.getElementById('journalConfirm').addEventListener('click', ()=>{
  const place = document.getElementById('j-place').value.trim();
  if(!place){ document.getElementById('j-place').focus(); return; }
  const entry = {
    id: uid(),
    place,
    date: document.getElementById('j-date').value || toDateStr(new Date()),
    rating: journalPendingRating,
    review: document.getElementById('j-review').value.trim(),
    photo: journalPendingPhoto,
    createdAt: Date.now()
  };
  const entries = loadJournal();
  entries.push(entry);
  saveJournal(entries);
  document.getElementById('journalAddForm').classList.remove('open');
  renderJournal();
});
document.querySelectorAll('#jStarPicker span').forEach(starEl=>{
  starEl.addEventListener('click', ()=>{
    journalPendingRating = parseInt(starEl.getAttribute('data-star'), 10);
    document.querySelectorAll('#jStarPicker span').forEach(s=>{
      s.classList.toggle('filled', parseInt(s.getAttribute('data-star'),10) <= journalPendingRating);
    });
  });
});
document.getElementById('j-photo').addEventListener('change', (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = (ev)=>{
    journalPendingPhoto = ev.target.result;
    const thumb = document.getElementById('j-photo-thumb');
    thumb.src = journalPendingPhoto;
    thumb.style.display = 'block';
    document.getElementById('j-photo-clear').style.display = 'inline-block';
  };
  reader.readAsDataURL(file);
});
document.getElementById('j-photo-clear').addEventListener('click', ()=>{
  journalPendingPhoto = null;
  document.getElementById('j-photo').value = '';
  document.getElementById('j-photo-thumb').style.display = 'none';
  document.getElementById('j-photo-clear').style.display = 'none';
});
