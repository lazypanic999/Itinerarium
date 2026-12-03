/* ---------------- WEATHER ---------------- */
const WEATHER_ICONS = {0:'☀️',1:'🌤️',2:'⛅',3:'☁️',45:'🌫️',48:'🌫️',51:'🌦️',61:'🌧️',63:'🌧️',65:'🌧️',71:'🌨️',73:'🌨️',75:'❄️',80:'🌦️',95:'⛈️'};
function weatherIcon(code){
  if(WEATHER_ICONS[code]) return WEATHER_ICONS[code];
  if(code>=51 && code<=67) return '🌧️';
  if(code>=71 && code<=77) return '🌨️';
  if(code>=80 && code<=82) return '🌦️';
  if(code>=95) return '⛈️';
  return '⛅';
}
async function loadWeather(){
  const row = document.getElementById('weatherRow');
  const note = document.getElementById('weatherNote');
  const geo = CITY_GEO[state.destination];
  if(!geo || !state.days.length){ row.innerHTML = `<p class="empty-note">${t('weatherNotFound')}</p>`; return; }
  row.innerHTML = `<p class="empty-note">${t('weatherLoading')}</p>`;
  const start = state.days[0].date;
  const end = state.days[state.days.length-1].date;
  try{
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${geo.lat}&longitude=${geo.lon}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&start_date=${start}&end_date=${end}`);
    const data = await res.json();
    if(!data.daily || !data.daily.time.length){
      row.innerHTML = `<p class="empty-note">${t('weatherNoData')}</p>`;
      note.textContent = '';
      return;
    }
    row.innerHTML = data.daily.time.map((t2,i)=>{
      const d = new Date(t2+'T00:00:00');
      return `<div class="weather-day">
        <div class="wd-date">${fmtDate(d)}</div>
        <div class="wd-ico">${weatherIcon(data.daily.weathercode[i])}</div>
        <div class="wd-temp">${Math.round(data.daily.temperature_2m_min[i])}° / ${Math.round(data.daily.temperature_2m_max[i])}°</div>
      </div>`;
    }).join('');
    note.textContent = t('weatherNote');
  }catch(e){
    row.innerHTML = `<p class="empty-note">${t('weatherError')}</p>`;
  }
}
