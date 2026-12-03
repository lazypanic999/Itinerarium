/* ---------------- CITY COORDINATES (for weather + map) ---------------- */
const CITY_GEO = {
  roma:{lat:41.9028,lon:12.4964}, milano:{lat:45.4642,lon:9.1900}, napoli:{lat:40.8518,lon:14.2681},
  paris:{lat:48.8566,lon:2.3522}, monako:{lat:43.7384,lon:7.4246}, strazburg:{lat:48.5734,lon:7.7521},
  tokyo:{lat:35.6762,lon:139.6503}, osaka:{lat:34.6937,lon:135.5023},
  istanbul:{lat:41.0082,lon:28.9784}, barcelona:{lat:41.3874,lon:2.1686}, londra:{lat:51.5072,lon:-0.1276},
  kahire:{lat:30.0444,lon:31.2357}, luksor:{lat:25.6872,lon:32.6396},
  atina:{lat:37.9838,lon:23.7275}, santorini:{lat:36.3932,lon:25.4615},
  amsterdam:{lat:52.3676,lon:4.9041}, zaanseschans:{lat:52.4739,lon:4.8172},
  berlin:{lat:52.5200,lon:13.4050}, marakes:{lat:31.6295,lon:-7.9811}, agra:{lat:27.1767,lon:78.0081}
};

/* ---------------- MAP ---------------- */
function initOrUpdateMap(){
  const geo = CITY_GEO[state.destination];
  if(!geo || typeof L === 'undefined') return;
  if(!window._leafletMap){
    window._leafletMap = L.map('mapBox').setView([geo.lat, geo.lon], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(window._leafletMap);
    window._leafletMarker = L.marker([geo.lat, geo.lon]).addTo(window._leafletMap);
    setTimeout(()=>window._leafletMap.invalidateSize(), 150);
  } else {
    window._leafletMap.setView([geo.lat, geo.lon], 12);
    window._leafletMarker.setLatLng([geo.lat, geo.lon]);
    setTimeout(()=>window._leafletMap.invalidateSize(), 100);
  }
}
