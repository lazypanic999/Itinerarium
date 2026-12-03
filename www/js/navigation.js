/* ---------------- LANDING / TAB NAVIGATION ---------------- */
document.getElementById('enterAppBtn').addEventListener('click', ()=>{
  document.getElementById('landingScreen').style.display = 'none';
  document.getElementById('plannerScreen').style.display = 'block';
});
document.getElementById('homeLink').addEventListener('click', ()=>{
  document.getElementById('plannerScreen').style.display = 'none';
  document.getElementById('landingScreen').style.display = 'flex';
});

document.querySelectorAll('.subnav button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.subnav button').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-'+btn.dataset.tab).classList.add('active');
    if(btn.dataset.tab === 'tools'){
      loadWeather();
      initOrUpdateMap();
    }
    if(btn.dataset.tab === 'archive') renderArchive();
    if(btn.dataset.tab === 'journal') renderJournal();
  });
});
