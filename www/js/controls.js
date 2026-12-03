/* ---------------- CONTROLS ---------------- */
document.getElementById('buildBtn').addEventListener('click', ()=>{
  const start = document.getElementById('startDate').value || defaultStart();
  const count = Math.max(1, Math.min(14, parseInt(document.getElementById('dayCount').value)||1));
  state.days = buildDays(start, count, state.days);
  if(activeDay >= state.days.length) activeDay = 0;
  renderAll();
  saveStore();
});

document.getElementById('printBtn').addEventListener('click', ()=>{
  let printDiv = document.getElementById('printArea');
  if(!printDiv){
    printDiv = document.createElement('div');
    printDiv.id = 'printArea';
    document.body.appendChild(printDiv);
  }
  
  const cityTitle = document.getElementById('cityTitle').textContent;
  const subtitle = document.getElementById('tripSubtitle').value;

  let html = `
    <div>
      <h1>${escapeHtml(cityTitle)} ${t('printTitleSuffix')}</h1>
      <h3>${escapeHtml(subtitle)}</h3>
    </div>
  `;

  state.days.forEach((day, i) => {
    const d = new Date(day.date+'T00:00:00');
    const sorted = [...day.activities].sort((a,b)=> a.time.localeCompare(b.time));

    html += `<div class="print-day">
               <h2>${t('dayHead')(toRoman(i+1), fmtDate(d))}</h2>`;

    if(sorted.length === 0){
       html += `<p class="print-empty">${t('printEmpty')}</p>`;
    } else {
       sorted.forEach(a => {
         const catLbl = catLabel(a.cat);
         html += `
           <div class="print-item">
             <div>
               <strong>${a.time}</strong>
               <span class="print-title">${escapeHtml(a.title)}</span>
             </div>
             <div class="print-meta">
               ${catLbl} ${a.place ? `&nbsp;·&nbsp; ${escapeHtml(a.place)}` : ''}
             </div>
             ${a.note ? `<div class="print-note">${escapeHtml(a.note)}</div>` : ''}
           </div>
         `;
       });
    }
    html += `</div>`;
  });

  printDiv.innerHTML = html;
  window.print();
});

document.getElementById('exportBtn').addEventListener('click', ()=>{
  const subtitle = document.getElementById('tripSubtitle').value;
  const data = JSON.stringify({ destination: state.destination, subtitle, days: state.days }, null, 2);
  const blob = new Blob([data], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `${state.destination}-${t('fileSuffixJson')}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('importBtn').addEventListener('click', ()=>{
  document.getElementById('fileInput').click();
});
document.getElementById('fileInput').addEventListener('change', (e)=>{
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = (ev)=>{
    try{
      const data = JSON.parse(ev.target.result);
      if(data.days){
        const destId = DESTINATIONS[data.destination] ? data.destination : state.destination;
        state.destination = destId;
        state.days = data.days;
        state.subtitle = data.subtitle || DESTINATIONS[destId].defaultSubtitle;
        activeDay = 0;
        applyDestination(destId, {skipLoad:true});
        state.days = data.days;
        state.subtitle = data.subtitle || state.subtitle;
        document.getElementById('tripSubtitle').value = state.subtitle;
        if(state.days[0]) document.getElementById('startDate').value = state.days[0].date;
        document.getElementById('dayCount').value = state.days.length;
        renderAll();
      }
    }catch(err){ alert(t('importError')); }
  };
  reader.readAsText(file);
  e.target.value = '';
});
