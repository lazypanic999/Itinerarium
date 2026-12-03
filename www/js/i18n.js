/* ---------------- THEME & LANGUAGE ---------------- */
let APP_LANG = localStorage.getItem('itinerarium-lang') || 'tr';
let APP_THEME = localStorage.getItem('itinerarium-theme') || 'dark';

const I18N = {
  tr:{
    themeDark:'Koyu', themeLight:'Açık', langCode:'TR',
    landingTitle:'Gezini planlamanın<br>basit ve keyifli<br>bir yolu',
    landingSub:'Şehrini seç, günlerini oluştur. İstersen AI\'dan bir başlangıç noktası iste; uçuşların, rezervasyonların ve notların hep aynı yerde dursun.',
    landingCta:'Planlamaya Başla →',
    lf1:'AI ile saniyeler içinde tam rota', lf2:'Uçuş ve rezervasyonlarını sakla',
    lf3:'Şık bir seyahat kitabı gibi PDF', lf4:'Hava durumu, döviz kuru, harita',
    homeLink:'← Ana Sayfa',
    heroSub:'Sizin için kurgulanan, saat saat ilerleyen bir yol arkadaşı. Her gün bir bilet, her bilet bir hatıra.',
    lblCountry:'Ülke', lblCity:'Şehir', lblStart:'Başlangıç Tarihi', lblDayCount:'Gün Sayısı',
    buildBtn:'Planı Oluştur / Güncelle', aiPlanBtn:'✨ AI ile Oluştur',
    tabPlan:'🗓 Plan', tabDocs:'📋 Belgeler', tabTools:'🧰 Araçlar', tabArchive:'🗂 Geçmiş Planlar', tabJournal:'📖 Seyahatname',
    hdrArchive:'Geçmiş Planlar', noTrips:'Henüz kaydedilmiş bir plan yok. Bir şehir planla, otomatik olarak burada görünecek.',
    currentTrip:'Şu an açık', openTrip:'Aç', deleteTrip:'Sil',
    hdrJournal:'Seyahatname', addJournal:'+ Anı ekle', noJournal:'Henüz bir anı eklemedin. Gezdiğin bir yerin fotoğrafını ve yorumunu ekle.',
    lblJPhoto:'Fotoğraf', lblJPlace:'Yer', lblJDate:'Tarih', lblJRating:'Puan', lblJReview:'Yorum',
    ph_jplace:'ör. Trevi Çeşmesi', ph_jreview:'Bu yer hakkında ne düşünüyorsun?', journalSave:'Kaydet',
    hdrFlights:'Uçuşlar', hdrRes:'Rezervasyonlar', hdrNotes:'Notlar',
    addFlight:'+ Uçuş ekle', addRes:'+ Rezervasyon ekle',
    lblAirline:'Havayolu', lblFlNo:'Uçuş No', lblFlDate:'Tarih', lblDepArr:'Kalkış / Varış Saati',
    lblFrom:'Nereden (Havalimanı)', lblTo:'Nereye (Havalimanı)', lblGate:'Terminal / Kapı', lblBaggage:'Bagaj Hakkı', lblConf:'Rezervasyon Kodu',
    lblResType:'Tür', lblResName:'İsim', lblResDate:'Tarih', lblResConf:'Rezervasyon Kodu', lblResLink:'Link', lblResNote:'Not',
    resTypes:{Hotel:'Otel', Airbnb:'Airbnb', Booking:'Booking', Restaurant:'Restoran', Train:'Tren', Museum:'Müze Bileti'},
    notesPlaceholder:'Gezi ile ilgili aklında kalsın istediğin her şey...',
    cancel:'Vazgeç', add:'Ekle', save:'Kaydet',
    hdrCurrency:'Döviz Çevirici', lblAmount:'Miktar', lblCurFrom:'Kimden', lblCurTo:'Kime', convert:'Çevir',
    currencyNote:'Frankfurter.app üzerinden anlık kur — Avrupa Merkez Bankası referans verisi.',
    calculating:'Hesaplanıyor...', rateError:'Kur alınamadı, bağlantını kontrol et.',
    hdrWeather:'Hava Durumu', weatherLoading:'Yükleniyor...', weatherNotFound:'Konum bulunamadı.',
    weatherNoData:'Bu tarihler için tahmin henüz yok (çok uzak bir tarih olabilir).',
    weatherError:'Hava durumu alınamadı.', weatherNote:'Open-Meteo üzerinden ücretsiz tahmin verisi.',
    hdrMap:'Harita', mapNote:'Harita şehir merkezini gösteriyor. Haritayı iki parmakla yakınlaştırıp gezebilirsin.',
    printBtn:'Yazdır', pdfBtn:'📄 Şık PDF', pdfPreparing:'Hazırlanıyor...', exportBtn:'Planı İndir (.json)', importBtn:'Planı Yükle',
    statLine:(d,a)=>`${d} gün · ${a} aktivite planlandı`,
    aiModalTitle:'AI ile Gezi Planı', lblBudget:'Günlük bütçe (yaklaşık, €)', lblTripType:'Seyahat tipi',
    lblInterests:'İlgi alanları', lblFood:'Yemek tercihi', lblWalk:'Günlük yürüme sınırı',
    aiGenerate:'Planı Oluştur',
    aiHint:(city,n)=>`Şu an ${city} için ${n} günlük bir plan oluşturulacak. Mevcut aktivitelerin üzerine yazılacak.`,
    aiPreparing:'AI rota hazırlıyor...', aiReady:'Plan hazır! Aktiviteler güncellendi.',
    aiError:(m)=>`Bir şeyler ters gitti, tekrar dener misin? (${m})`,
    newActivity:'Yeni Aktivite', editActivity:'Aktiviteyi Düzenle',
    lblTime:'Saat', lblTitle:'Başlık', lblCategory:'Kategori', lblPlace:'Konum', lblNote:'Not', lblPhoto:'Fotoğraf',
    pickPhoto:'Fotoğraf seç', removePhoto:'Kaldır',
    addActivity:'+ Aktivite ekle', editTitle:'Düzenle', deleteTitle:'Sil',
    emptyDay:'Bu gün için henüz bir şey planlanmadı.', emptyDayFirst:'Önce bir plan oluşturun.',
    emptyFlights:'Henüz uçuş eklenmedi.', emptyRes:'Henüz rezervasyon eklenmedi.',
    dayHead:(roman,date)=>`${roman}. Gün — ${date}`,
    ph_placeAct:'ör. Pantheon ziyareti', ph_note:'küçük bir hatırlatma...',
    importError:'Dosya okunamadı: geçerli bir plan dosyası seçtiğinizden emin olun.',
    printEmpty:'Bu gün için planlanmış aktivite yok.', printTitleSuffix:'Planı',
    pdfDayLabel:'Gün', pdfFlightsRes:'Uçuşlar & Rezervasyonlar', pdfFlights:'Uçuşlar', pdfReservations:'Rezervasyonlar',
    pdfNotes:'Notlar', pdfEmptyDay:'Bu gün için planlanmış bir şey yok.', pdfFooter:'Itinerarium AI ile oluşturuldu',
    pdfBagLabel:'Bagaj', pdfCodeLabel:'Kod', fileSuffixJson:'gezi-plani', fileSuffixPdf:'seyahat-plani',
    delTitle:'Sil'
  },
  en:{
    themeDark:'Dark', themeLight:'Light', langCode:'EN',
    landingTitle:'A simple, enjoyable<br>way to plan<br>your trip',
    landingSub:'Pick your city, build your days. Ask AI for a starting point if you want; keep flights, reservations, and notes all in one place.',
    landingCta:'Start Planning →',
    lf1:'A full route from AI in seconds', lf2:'Keep flights and reservations',
    lf3:'A polished PDF travel book', lf4:'Weather, exchange rates, map',
    homeLink:'← Home',
    heroSub:'A companion built just for you, moving hour by hour. Every day a ticket, every ticket a memory.',
    lblCountry:'Country', lblCity:'City', lblStart:'Start Date', lblDayCount:'Number of Days',
    buildBtn:'Build / Update Plan', aiPlanBtn:'✨ Generate with AI',
    tabPlan:'🗓 Plan', tabDocs:'📋 Documents', tabTools:'🧰 Tools', tabArchive:'🗂 Past Plans', tabJournal:'📖 Travelogue',
    hdrArchive:'Past Plans', noTrips:'No saved plans yet. Plan a city and it will automatically appear here.',
    currentTrip:'Currently open', openTrip:'Open', deleteTrip:'Delete',
    hdrJournal:'Travelogue', addJournal:'+ Add memory', noJournal:'No memories added yet. Add a photo and review of a place you visited.',
    lblJPhoto:'Photo', lblJPlace:'Place', lblJDate:'Date', lblJRating:'Rating', lblJReview:'Review',
    ph_jplace:'e.g. Trevi Fountain', ph_jreview:'What did you think of this place?', journalSave:'Save',
    hdrFlights:'Flights', hdrRes:'Reservations', hdrNotes:'Notes',
    addFlight:'+ Add flight', addRes:'+ Add reservation',
    lblAirline:'Airline', lblFlNo:'Flight No', lblFlDate:'Date', lblDepArr:'Departure / Arrival Time',
    lblFrom:'From (Airport)', lblTo:'To (Airport)', lblGate:'Terminal / Gate', lblBaggage:'Baggage Allowance', lblConf:'Confirmation Code',
    lblResType:'Type', lblResName:'Name', lblResDate:'Date', lblResConf:'Confirmation Code', lblResLink:'Link', lblResNote:'Note',
    resTypes:{Hotel:'Hotel', Airbnb:'Airbnb', Booking:'Booking', Restaurant:'Restaurant', Train:'Train', Museum:'Museum Ticket'},
    notesPlaceholder:'Anything about the trip you want to remember...',
    cancel:'Cancel', add:'Add', save:'Save',
    hdrCurrency:'Currency Converter', lblAmount:'Amount', lblCurFrom:'From', lblCurTo:'To', convert:'Convert',
    currencyNote:'Live rates via Frankfurter.app — European Central Bank reference data.',
    calculating:'Calculating...', rateError:'Could not fetch rate, check your connection.',
    hdrWeather:'Weather', weatherLoading:'Loading...', weatherNotFound:'Location not found.',
    weatherNoData:'No forecast yet for these dates (they may be too far ahead).',
    weatherError:'Could not fetch weather.', weatherNote:'Free forecast data via Open-Meteo.',
    hdrMap:'Map', mapNote:'The map is centered on the city. Pinch to zoom and explore.',
    printBtn:'Print', pdfBtn:'📄 Elegant PDF', pdfPreparing:'Preparing...', exportBtn:'Download Plan (.json)', importBtn:'Load Plan',
    statLine:(d,a)=>`${d} days · ${a} activities planned`,
    aiModalTitle:'AI Trip Plan', lblBudget:'Daily budget (approx., €)', lblTripType:'Trip type',
    lblInterests:'Interests', lblFood:'Food preference', lblWalk:'Daily walking limit',
    aiGenerate:'Generate Plan',
    aiHint:(city,n)=>`A ${n}-day plan for ${city} will be generated now. Existing activities will be overwritten.`,
    aiPreparing:'AI is preparing your route...', aiReady:'Plan ready! Activities updated.',
    aiError:(m)=>`Something went wrong, want to try again? (${m})`,
    newActivity:'New Activity', editActivity:'Edit Activity',
    lblTime:'Time', lblTitle:'Title', lblCategory:'Category', lblPlace:'Place', lblNote:'Note', lblPhoto:'Photo',
    pickPhoto:'Choose photo', removePhoto:'Remove',
    addActivity:'+ Add activity', editTitle:'Edit', deleteTitle:'Delete',
    emptyDay:'Nothing planned for this day yet.', emptyDayFirst:'Build a plan first.',
    emptyFlights:'No flights added yet.', emptyRes:'No reservations added yet.',
    dayHead:(roman,date)=>`Day ${roman} — ${date}`,
    ph_placeAct:'e.g. Pantheon visit', ph_note:'a little reminder...',
    importError:'Could not read the file: make sure you selected a valid plan file.',
    printEmpty:'No activities planned for this day.', printTitleSuffix:'Plan',
    pdfDayLabel:'Day', pdfFlightsRes:'Flights & Reservations', pdfFlights:'Flights', pdfReservations:'Reservations',
    pdfNotes:'Notes', pdfEmptyDay:'Nothing planned for this day.', pdfFooter:'Created with Itinerarium AI',
    pdfBagLabel:'Baggage', pdfCodeLabel:'Code', fileSuffixJson:'trip-plan', fileSuffixPdf:'travel-plan',
    delTitle:'Delete'
  }
};
function t(key){ return I18N[APP_LANG][key]; }


const ICONS = {
  muze: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21h18M4 21V10M20 21V10M2 10l10-6 10 6M6 10v7M10 10v7M14 10v7M18 10v7"/></svg>',
  yemek: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2v8a2 2 0 002 2 2 2 0 002-2V2M8 12v10M16 2c-1.5 1.5-2 3-2 5s.5 3.5 2 5v9"/></svg>',
  gezi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-6.5-7-11.5A7 7 0 0119 9.5C19 14.5 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.2"/></svg>',
  manzara: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 17.5s-6-4-6-8.2A6 6 0 0112 3a6 6 0 016 6.3c0 4.2-6 8.2-6 8.2z"/><path d="M9 9.3l2 2 4-4"/></svg>',
  ulasim: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="12" rx="2"/><path d="M4 12h16M8 20l-1.5 2M16 20l1.5 2"/><circle cx="8" cy="16" r="0.5" fill="currentColor"/><circle cx="16" cy="16" r="0.5" fill="currentColor"/></svg>'
};
const CATS = {
  muze:   {label:'Müze',           en:'Museum',        color:'var(--pino)'},
  yemek:  {label:'Yemek',          en:'Food',          color:'var(--rosa)'},
  gezi:   {label:'Gezi / Yürüyüş', en:'Sightseeing',   color:'var(--gold)'},
  manzara:{label:'Manzara / Özel', en:'Viewpoint',     color:'var(--rosso)'},
  ulasim: {label:'Ulaşım',         en:'Transport',     color:'var(--blu)'}
};
function catLabel(k){
  const c = CATS[k] || CATS.gezi;
  return APP_LANG === 'en' ? c.en : c.label;
}
const TR_DAYS = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const TR_MONTHS = ['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
const EN_DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const EN_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function toRoman(n){
  const map=[[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
  let res=''; for(const [v,s] of map){ while(n>=v){res+=s; n-=v;} } return res;
}
function fmtDate(d){ const months = APP_LANG==='en' ? EN_MONTHS : TR_MONTHS; return `${d.getDate()} ${months[d.getMonth()]}`; }
function uid(){ return Math.random().toString(36).slice(2,9); }
