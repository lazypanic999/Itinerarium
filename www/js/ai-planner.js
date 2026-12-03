/* ---------------- AI GEZI PLANI ---------------- */
document.getElementById('aiPlanBtn').addEventListener('click', ()=>{
  const dest = DESTINATIONS[state.destination];
  document.getElementById('aiModalHint').textContent = t('aiHint')(dest.city, state.days.length);
  document.getElementById('aiStatus').textContent = '';
  document.getElementById('aiStatus').className = 'ai-status';
  document.getElementById('aiModalOverlay').classList.add('open');
});
document.getElementById('aiCancelBtn').addEventListener('click', ()=>{
  document.getElementById('aiModalOverlay').classList.remove('open');
});

async function generateAIPlan(){
  const statusEl = document.getElementById('aiStatus');
  const btn = document.getElementById('aiGenerateBtn');
  const dest = DESTINATIONS[state.destination];

  statusEl.className = 'ai-status';
  statusEl.textContent = t('aiPreparing');
  btn.disabled = true;

  try{
    const response = await fetch(`${apiBaseUrl()}/api/ai-itinerary`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        destination: `${dest.city}, ${dest.country}`,
        startDate: document.getElementById('startDate').value,
        dayCount: state.days.length,
        budget: document.getElementById('ai-budget').value,
        tripType: document.getElementById('ai-type').value,
        interests: document.getElementById('ai-interests').value,
        food: document.getElementById('ai-food').value,
        walkingLimit: document.getElementById('ai-walk').value,
        pace: document.getElementById('ai-pace').value,
        startLocation: document.getElementById('ai-start-location').value,
        language: APP_LANG
      })
    });
    if(!response.ok){
      const error = await response.json().catch(()=>({}));
      if(response.status===404 || response.status===405) throw new Error(APP_LANG==='en' ? 'The AI planner is not connected in this version. You can still build your plan by hand.' : 'AI planlayıcı bu sürümde bağlı değil. Planını elle oluşturmaya devam edebilirsin.');
      throw new Error(error.error || (APP_LANG==='en' ? 'Could not create the itinerary.' : 'Rota oluşturulamadı.'));
    }
    const data = await response.json();
    if(!Array.isArray(data.days)) throw new Error(APP_LANG==='en' ? 'Unexpected format' : 'Beklenmeyen format');

    data.days.forEach((day, i)=>{
      if(!state.days[i]) return;
      state.days[i].activities = day.activities.map(a=>({
        id: uid(),
        time: a.time || '10:00',
        title: a.title || (APP_LANG==='en' ? 'Activity' : 'Aktivite'),
        cat: CATS[a.category] ? a.category : 'gezi',
        place: a.place?.name || '',
        note: a.note || '',
        photo: null
      }));
    });

    statusEl.textContent = t('aiReady');
    renderAll();
    setTimeout(()=>{ document.getElementById('aiModalOverlay').classList.remove('open'); }, 700);
  }catch(err){
    statusEl.className = 'ai-status error';
    const offline = err instanceof TypeError;
    statusEl.textContent = offline
      ? (APP_LANG==='en' ? 'The AI planner could not be reached. You can still build your plan by hand.' : 'AI planlayıcıya ulaşılamadı. Planını elle oluşturmaya devam edebilirsin.')
      : t('aiError')(err.message);
  }
  btn.disabled = false;
}
document.getElementById('aiGenerateBtn').addEventListener('click', generateAIPlan);

/* Hide the AI button when no backend with a configured key is reachable (e.g. opened as a static file). */
function apiBaseUrl(){
  return (window.ITINERARIUM_API_URL || '').replace(/\/$/, '');
}
(async function detectAIPlanner(){
  const btn = document.getElementById('aiPlanBtn');
  const base = apiBaseUrl();
  if(!base && location.protocol === 'file:'){ btn.hidden = true; return; }
  try{
    const response = await fetch(`${base}/api/health`, { signal: AbortSignal.timeout(5000) });
    const health = response.ok ? await response.json() : null;
    btn.hidden = !(health && health.ai);
  }catch(e){
    btn.hidden = true;
  }
})();
