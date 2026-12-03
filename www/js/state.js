/* ---------------- STATE ---------------- */
let state = { destination:'roma', subtitle:'', days: [], flights:[], reservations:[], notes:'' };
let activeDay = 0;

// Yeni sürüm anahtarı: Tüm kullanıcıların eski boş planlarını sıfırlamak için
const STORAGE_KEY = 'itinerarium-world-v2';

function toDateStr(d){
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,'0');
  const day = String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}

function defaultStart(){
  const d = new Date(); d.setDate(d.getDate()+21);
  return toDateStr(d);
}

function buildDays(startStr, count, preserve){
  const start = new Date(startStr+'T00:00:00');
  const newDays = [];
  for(let i=0;i<count;i++){
    const d = new Date(start); d.setDate(d.getDate()+i);
    const old = preserve && preserve[i] ? preserve[i].activities : [];
    newDays.push({ date:toDateStr(d), activities: old });
  }
  return newDays;
}

function loadStore(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return { selected:'roma', trips:{} };
    const parsed = JSON.parse(raw);
    if(!parsed.trips) parsed.trips = {};
    return parsed;
  }catch(e){ return { selected:'roma', trips:{} }; }
}

function saveStore(){
  try{
    const store = loadStore();
    store.selected = state.destination;
    store.trips[state.destination] = { subtitle: state.subtitle, days: state.days, flights: state.flights, reservations: state.reservations, notes: state.notes };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }catch(e){ }
}

function makeDefaultTrip(destId){
  const dest = DESTINATIONS[destId];
  const days = buildDays(defaultStart(), 5, null);
  if(dest.samples){
    dest.samples.forEach((acts, i)=>{
      if(days[i]) days[i].activities = acts.map(a=>({ id:uid(), ...a, photo:null }));
    });
  }
  return { subtitle: dest.defaultSubtitle, days, flights:[], reservations:[], notes:'' };
}

function applyDestination(destId, opts){
  opts = opts || {};
  const store = loadStore();
  const dest = DESTINATIONS[destId];
  state.destination = destId;

  document.documentElement.style.setProperty('--gold', dest.accent);
  document.documentElement.style.setProperty('--gold-soft', dest.accentSoft);
  document.getElementById('eyebrow').textContent = 'ITINERARIUM · ' + dest.eyebrowCountry;
  document.getElementById('cityTitle').textContent = dest.city;
  document.getElementById('heroSvgWrap').innerHTML = dest.hero;
  document.getElementById('countrySelect').value = dest.countryId;
  populateCitySelect(dest.countryId, destId);

  const saved = store.trips[destId];
  const trip = saved || makeDefaultTrip(destId);
  state.subtitle = trip.subtitle;
  state.days = trip.days;
  state.flights = trip.flights || [];
  state.reservations = trip.reservations || [];
  state.notes = trip.notes || '';
  document.getElementById('tripSubtitle').value = trip.subtitle;
  document.getElementById('startDate').value = trip.days[0] ? trip.days[0].date : defaultStart();
  document.getElementById('dayCount').value = trip.days.length || 5;
  document.getElementById('tripNotes').value = state.notes;
  activeDay = 0;
  renderAll();
  if(window._leafletMap) initOrUpdateMap();
}

function getCountries(){
  const list = [];
  const seen = {};
  Object.keys(DESTINATIONS).forEach(id=>{
    const d = DESTINATIONS[id];
    if(!seen[d.countryId]){
      seen[d.countryId] = true;
      list.push({ id: d.countryId, name: d.country });
    }
  });
  return list;
}

function populateCountrySelect(){
  const sel = document.getElementById('countrySelect');
  sel.innerHTML = getCountries().map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
  sel.addEventListener('change', ()=>{
    const countryId = sel.value;
    const firstCity = Object.keys(DESTINATIONS).find(id=>DESTINATIONS[id].countryId===countryId);
    saveStore();
    applyDestination(firstCity);
  });
}

function populateCitySelect(countryId, selectedCityId){
  const sel = document.getElementById('citySelect');
  const cityIds = Object.keys(DESTINATIONS).filter(id=>DESTINATIONS[id].countryId===countryId);
  sel.innerHTML = cityIds.map(id=>`<option value="${id}">${DESTINATIONS[id].city}</option>`).join('');
  sel.value = selectedCityId;
}

document.getElementById('citySelect').addEventListener('change', ()=>{
  saveStore();
  applyDestination(document.getElementById('citySelect').value);
});

function init(){
  applyTheme(APP_THEME);
  applyI18n();
  populateCountrySelect();
  const store = loadStore();
  const startId = DESTINATIONS[store.selected] ? store.selected : 'roma';
  applyDestination(startId);
}
