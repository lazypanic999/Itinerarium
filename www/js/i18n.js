/* Strings and formatting helpers. Turkish is the default language. */
const I18N = {
  tr: {
    searchPlaceholder: 'Nereye gidiyorsun?',
    searchCurated: 'Hazır planı olan şehirler',
    searchWorld: 'Dünyadaki diğer yerler',
    searchEmpty: 'Bu isimde bir yer bulunamadı.',
    searchOffline: 'Diğer yerleri aramak için internet bağlantısı gerekiyor.',
    mapHint: 'Sürükle, yakınlaştır, bir noktaya dokun.',
    randomCity: 'Rastgele bir şehir',
    statsNone: 'Henüz plan yok. Haritadan bir şehir seç.',
    stats: (trips, countries) => `${countries} ülkede ${trips} plan`,
    yourTrips: 'Planların',
    readyRoutes: 'Hazır rotalar',
    regions: { all: 'Tümü', turkey: 'Türkiye', europe: 'Avrupa', asia: 'Asya', americas: 'Amerika', africa: 'Afrika', oceania: 'Okyanusya' },
    daysCount: (n) => `${n} gün`,
    planThisCity: 'Bu şehri planla',
    openPlan: 'Plana git',
    starterPlan: (n) => `${n} günlük hazır başlangıç planı var.`,
    noStarterPlan: 'Hazır plan yok. Boş bir planla başlarsın, istersen AI ile doldurursun.',
    countryNoCities: 'Bu ülke için henüz hazır rota yok.',
    searchInCountry: (c) => `${c} içinde ara`,
    close: 'Kapat',
    countdownFuture: (n) => n === 1 ? 'Yarın' : `${n} gün kaldı`,
    countdownToday: 'Bugün başlıyor',
    countdownOngoing: (d) => `${d}. gün`,
    countdownPast: 'Tamamlandı',
    progress: (done, total) => `${done}/${total} aktivite`,
    back: 'Planlar',
    menu: 'Diğer işlemler',
    editDates: 'Tarihleri değiştir',
    dates: 'Tarihler',
    startDate: 'Başlangıç',
    dayCount: 'Gün sayısı',
    save: 'Kaydet',
    cancel: 'Vazgeç',
    delete: 'Sil',
    tabs: { plan: 'Plan', explore: 'Keşfet', map: 'Harita', info: 'Bilgiler', memories: 'Anılar' },
    exploreEyebrow: (c) => `${c} rehberi`, exploreTitle: 'Gitmeden görmen gerekenler',
    exploreSub: 'Şehrin en çok gezilen ve ödüllü yerleri. Fotoğrafa dokun, ayrıntıları gör; TikTok ve Instagram\'da insanların ne paylaştığına bak.',
    filterAll: 'Hepsi', filterAward: 'Ödüllü', addToPlan: 'Plana ekle', inPlan: 'Planda', whichDay: 'Hangi gün?',
    addToPlanTitle: (n) => `${n} plana eklensin`, addedToDay: (d) => `${d}. güne eklendi.`,
    noHighlights: 'Bu yer için hazır öneri listemiz yok. Sosyal medyada neler paylaşıldığına bakabilirsin:',
    exploreCredit: 'Fotoğraflar ve açıklamalar Wikipedia\'dan, UNESCO unvanları UNESCO Dünya Mirası listesine göre.',
    sourceLabel: 'Kaynak', offlineInfo: 'Ayrıntılar için internet bağlantısı gerekiyor.', mustSee: 'Öne çıkanlar',
    dayN: (n) => `${n}. gün`,
    emptyDay: 'Bu gün boş. Bir aktivite ekle.',
    addActivity: 'Aktivite ekle',
    fillWithAI: 'AI ile doldur',
    markDone: 'Yapıldı olarak işaretle',
    markUndone: 'İşareti kaldır',
    newActivity: 'Yeni aktivite',
    editActivity: 'Aktiviteyi düzenle',
    time: 'Saat', title: 'Ne yapacaksın?', category: 'Tür', place: 'Yer', note: 'Not', photo: 'Fotoğraf',
    titlePlaceholder: 'Örn. Pantheon', placePlaceholder: 'Örn. Piazza della Rotonda', notePlaceholder: 'Bilet, saat, hatırlatma',
    addPhoto: 'Fotoğraf ekle', removePhoto: 'Fotoğrafı kaldır',
    cats: { muze: 'Müze', yemek: 'Yemek', gezi: 'Gezi', manzara: 'Manzara', ulasim: 'Ulaşım' },
    exportPdf: 'PDF olarak indir', exportJson: 'Planı dosyaya kaydet', importJson: 'Dosyadan plan aç', deleteTrip: 'Planı sil',
    confirmDeleteTrip: (c) => `${c} planı silinsin mi? Bu işlem geri alınamaz.`,
    pdfPreparing: 'PDF hazırlanıyor',
    importError: 'Bu dosya bir Itinerarium planı değil.',
    storageFull: 'Telefonun depolama alanı doldu, son değişiklik kaydedilemedi. Birkaç fotoğrafı silmeyi dene.',
    mapLoading: (n, total) => `Konumlar bulunuyor (${n}/${total})`,
    mapNotFound: 'Haritada bulunamadı',
    mapEmpty: 'Bu günün aktivitelerinde yer bilgisi yok.',
    mapOffline: 'Harita için internet bağlantısı gerekiyor.',
    flights: 'Uçuşlar', addFlight: 'Uçuş ekle', noFlights: 'Uçuş eklemedin.',
    airline: 'Havayolu', flightNo: 'Uçuş no', date: 'Tarih', departs: 'Kalkış', arrives: 'Varış', from: 'Nereden', to: 'Nereye',
    gate: 'Terminal / kapı', baggage: 'Bagaj', confirmation: 'Rezervasyon kodu',
    stays: 'Rezervasyonlar', addStay: 'Rezervasyon ekle', noStays: 'Rezervasyon eklemedin.',
    resType: 'Tür', resName: 'İsim', link: 'Bağlantı',
    resTypes: { Hotel: 'Otel', Airbnb: 'Airbnb', Booking: 'Booking', Restaurant: 'Restoran', Train: 'Tren', Museum: 'Müze bileti' },
    notes: 'Notlar', notesPlaceholder: 'Vize, adaptör, kimden ne alınacak...',
    weather: 'Hava durumu',
    weatherForecast: 'Open-Meteo tahmini.',
    weatherLastYear: 'Tahmin henüz yok. Geçen yıl aynı günlerde hava böyleydi (Open-Meteo arşivi).',
    weatherError: 'Hava durumu alınamadı. Bağlantını kontrol et.',
    currency: 'Döviz',
    amount: 'Tutar',
    rateNote: (date) => `Frankfurter kuru, ${date}.`,
    rateError: 'Kur alınamadı. Bağlantını kontrol et.',
    swap: 'Para birimlerini değiştir',
    memories: 'Anılar', addMemory: 'Anı ekle', noMemories: 'Bu gezide gittiğin bir yerin fotoğrafını ve birkaç cümleni ekle.',
    rating: 'Puan', review: 'Ne düşündün?', reviewPlaceholder: 'Kısa bir not',
    aiTitle: 'AI ile plan', aiHint: (city, n) => `${city} için ${n} günlük plan hazırlanacak. Mevcut aktivitelerin yerine geçer.`,
    aiStart: 'Başlangıç noktası', aiStartPh: 'Örn. otelin ya da havalimanı', aiBudget: 'Günlük bütçe (€)', aiType: 'Kiminle?',
    aiInterests: 'İlgi alanları', aiInterestsPh: 'Örn. tarih, sokak yemekleri, doğa', aiFood: 'Yemek tercihi', aiFoodPh: 'Örn. vejetaryen',
    aiWalk: 'Yürüme', aiPace: 'Tempo', aiGenerate: 'Planı oluştur', aiPreparing: 'Plan hazırlanıyor, bu 30 saniye kadar sürebilir.',
    aiReady: 'Plan hazır.', aiError: (m) => `Plan oluşturulamadı: ${m}`,
    aiUnreachable: 'AI planlayıcıya ulaşılamadı. Planı elle oluşturabilirsin.',
    aiTypes: { 'romantik çift': 'Partnerimle', 'çocuklu aile': 'Çocuklu aile', 'solo traveller': 'Tek başıma', 'arkadaş grubu': 'Arkadaşlarla' },
    levels: { 'düşük': 'Az', 'orta': 'Orta', 'yüksek': 'Çok' }, paces: { slow: 'Sakin', medium: 'Dengeli', fast: 'Yoğun' },
    theme: 'Tema', themeLight: 'Açık tema', themeDark: 'Koyu tema', language: 'Dil',
    customPlace: 'Kendi eklediğin yer',
    credits: 'Harita: Natural Earth. Hava durumu: Open-Meteo. Kur: Frankfurter. Yerler: OpenStreetMap.',
    tripNamePh: 'Bu geziye bir ad ver', tripNameLabel: 'Gezi adı',
    pdfFlightsStays: 'Uçuşlar ve rezervasyonlar', pdfNotes: 'Notlar', pdfEmptyDay: 'Bu gün boş.', fileSuffix: 'gezi-plani'
  },
  en: {
    searchPlaceholder: 'Where are you going?',
    searchCurated: 'Cities with starter plans',
    searchWorld: 'Other places in the world',
    searchEmpty: 'No place found with that name.',
    searchOffline: 'Connect to the internet to search other places.',
    mapHint: 'Drag, zoom, tap a dot.',
    randomCity: 'Random city',
    statsNone: 'No plans yet. Pick a city on the map.',
    stats: (trips, countries) => `${trips} ${trips === 1 ? 'plan' : 'plans'} in ${countries} ${countries === 1 ? 'country' : 'countries'}`,
    yourTrips: 'Your plans',
    readyRoutes: 'Starter plans',
    regions: { all: 'All', turkey: 'Türkiye', europe: 'Europe', asia: 'Asia', americas: 'Americas', africa: 'Africa', oceania: 'Oceania' },
    daysCount: (n) => `${n} ${n === 1 ? 'day' : 'days'}`,
    planThisCity: 'Plan this city',
    openPlan: 'Open plan',
    starterPlan: (n) => `Comes with a ${n}-day starter plan.`,
    noStarterPlan: 'No starter plan. You start empty and can fill it with AI.',
    countryNoCities: 'No starter plans for this country yet.',
    searchInCountry: (c) => `Search in ${c}`,
    close: 'Close',
    countdownFuture: (n) => n === 1 ? 'Tomorrow' : `In ${n} days`,
    countdownToday: 'Starts today',
    countdownOngoing: (d) => `Day ${d}`,
    countdownPast: 'Done',
    progress: (done, total) => `${done}/${total} activities`,
    back: 'Plans',
    menu: 'More actions',
    editDates: 'Change dates',
    dates: 'Dates',
    startDate: 'Start',
    dayCount: 'Days',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    tabs: { plan: 'Plan', explore: 'Explore', map: 'Map', info: 'Info', memories: 'Memories' },
    exploreEyebrow: (c) => `${c} guide`, exploreTitle: 'Don\'t leave without seeing',
    exploreSub: 'The city\'s most visited and award-winning places. Tap a photo for details, and see what people share on TikTok and Instagram.',
    filterAll: 'All', filterAward: 'Awarded', addToPlan: 'Add to plan', inPlan: 'In plan', whichDay: 'Which day?',
    addToPlanTitle: (n) => `Add ${n} to the plan`, addedToDay: (d) => `Added to day ${d}.`,
    noHighlights: 'We have no picks for this place yet. See what people share on social media:',
    exploreCredit: 'Photos and descriptions from Wikipedia; UNESCO titles from the World Heritage List.',
    sourceLabel: 'Source', offlineInfo: 'Details need an internet connection.', mustSee: 'Highlights',
    dayN: (n) => `Day ${n}`,
    emptyDay: 'Nothing planned. Add an activity.',
    addActivity: 'Add activity',
    fillWithAI: 'Fill with AI',
    markDone: 'Mark as done',
    markUndone: 'Mark as not done',
    newActivity: 'New activity',
    editActivity: 'Edit activity',
    time: 'Time', title: 'What will you do?', category: 'Type', place: 'Place', note: 'Note', photo: 'Photo',
    titlePlaceholder: 'E.g. Pantheon', placePlaceholder: 'E.g. Piazza della Rotonda', notePlaceholder: 'Tickets, hours, reminders',
    addPhoto: 'Add photo', removePhoto: 'Remove photo',
    cats: { muze: 'Museum', yemek: 'Food', gezi: 'Sightseeing', manzara: 'Viewpoint', ulasim: 'Transport' },
    exportPdf: 'Download as PDF', exportJson: 'Save plan to a file', importJson: 'Open plan from a file', deleteTrip: 'Delete plan',
    confirmDeleteTrip: (c) => `Delete the ${c} plan? This cannot be undone.`,
    pdfPreparing: 'Preparing PDF',
    importError: 'This file is not an Itinerarium plan.',
    storageFull: 'Storage is full, so the last change was not saved. Try removing a few photos.',
    mapLoading: (n, total) => `Finding places (${n}/${total})`,
    mapNotFound: 'Not found on the map',
    mapEmpty: 'None of this day\'s activities have a place.',
    mapOffline: 'The map needs an internet connection.',
    flights: 'Flights', addFlight: 'Add flight', noFlights: 'No flights yet.',
    airline: 'Airline', flightNo: 'Flight no', date: 'Date', departs: 'Departs', arrives: 'Arrives', from: 'From', to: 'To',
    gate: 'Terminal / gate', baggage: 'Baggage', confirmation: 'Confirmation code',
    stays: 'Reservations', addStay: 'Add reservation', noStays: 'No reservations yet.',
    resType: 'Type', resName: 'Name', link: 'Link',
    resTypes: { Hotel: 'Hotel', Airbnb: 'Airbnb', Booking: 'Booking', Restaurant: 'Restaurant', Train: 'Train', Museum: 'Museum ticket' },
    notes: 'Notes', notesPlaceholder: 'Visa, adapter, gifts to buy...',
    weather: 'Weather',
    weatherForecast: 'Forecast by Open-Meteo.',
    weatherLastYear: 'No forecast yet. This is how the same days looked last year (Open-Meteo archive).',
    weatherError: 'Could not load the weather. Check your connection.',
    currency: 'Currency',
    amount: 'Amount',
    rateNote: (date) => `Frankfurter rate, ${date}.`,
    rateError: 'Could not load the rate. Check your connection.',
    swap: 'Swap currencies',
    memories: 'Memories', addMemory: 'Add memory', noMemories: 'Add a photo and a few lines about a place you visited on this trip.',
    rating: 'Rating', review: 'What did you think?', reviewPlaceholder: 'A short note',
    aiTitle: 'Plan with AI', aiHint: (city, n) => `A ${n}-day plan for ${city} will replace your current activities.`,
    aiStart: 'Starting point', aiStartPh: 'E.g. your hotel or the airport', aiBudget: 'Daily budget (€)', aiType: 'Who with?',
    aiInterests: 'Interests', aiInterestsPh: 'E.g. history, street food, nature', aiFood: 'Food preference', aiFoodPh: 'E.g. vegetarian',
    aiWalk: 'Walking', aiPace: 'Pace', aiGenerate: 'Create plan', aiPreparing: 'Creating your plan. This can take about 30 seconds.',
    aiReady: 'Plan ready.', aiError: (m) => `Could not create the plan: ${m}`,
    aiUnreachable: 'The AI planner could not be reached. You can still plan by hand.',
    aiTypes: { 'romantik çift': 'With my partner', 'çocuklu aile': 'Family with kids', 'solo traveller': 'Solo', 'arkadaş grubu': 'With friends' },
    levels: { 'düşük': 'Little', 'orta': 'Some', 'yüksek': 'A lot' }, paces: { slow: 'Relaxed', medium: 'Balanced', fast: 'Packed' },
    theme: 'Theme', themeLight: 'Light theme', themeDark: 'Dark theme', language: 'Language',
    customPlace: 'Place you added',
    credits: 'Map: Natural Earth. Weather: Open-Meteo. Rates: Frankfurter. Places: OpenStreetMap.',
    tripNamePh: 'Name this trip', tripNameLabel: 'Trip name',
    pdfFlightsStays: 'Flights and reservations', pdfNotes: 'Notes', pdfEmptyDay: 'Nothing planned.', fileSuffix: 'trip-plan'
  }
};

let APP_LANG = (() => { try { return localStorage.getItem('itinerarium-lang') || 'tr'; } catch { return 'tr'; } })();

function t(key) { return I18N[APP_LANG][key]; }
function locale() { return APP_LANG === 'en' ? 'en-GB' : 'tr-TR'; }

function cityName(place) {
  if (!place) return '';
  return (place.name && (place.name[APP_LANG] || place.name.tr || place.name.en)) || '';
}

const regionNames = {};
function countryName(cc, fallback) {
  if (!cc) return fallback || '';
  try {
    regionNames[APP_LANG] = regionNames[APP_LANG] || new Intl.DisplayNames([locale()], { type: 'region' });
    return regionNames[APP_LANG].of(cc.toUpperCase()) || fallback || cc.toUpperCase();
  } catch {
    return fallback || cc.toUpperCase();
  }
}

function parseDate(str) { return new Date(str + 'T00:00:00'); }
function toDateStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function addDays(str, n) { const d = parseDate(str); d.setDate(d.getDate() + n); return toDateStr(d); }
function todayStr() { return toDateStr(new Date()); }
function daysBetween(a, b) { return Math.round((parseDate(b) - parseDate(a)) / 86400000); }

function fmtDay(str, opts) {
  return parseDate(str).toLocaleDateString(locale(), opts || { day: 'numeric', month: 'short' });
}
function fmtRange(start, end) {
  const a = parseDate(start), b = parseDate(end);
  const sameMonth = a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();
  if (start === end) return fmtDay(start, { day: 'numeric', month: 'long' });
  if (sameMonth) return `${a.getDate()}–${b.toLocaleDateString(locale(), { day: 'numeric', month: 'long' })}`;
  return `${fmtDay(start, { day: 'numeric', month: 'short' })} – ${fmtDay(end, { day: 'numeric', month: 'short' })}`;
}
function weekday(str, style) { return parseDate(str).toLocaleDateString(locale(), { weekday: style || 'short' }); }

function toRoman(n) {
  let r = '';
  for (const [v, sym] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { r += sym; n -= v; }
  return r;
}

function uid() { return Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3); }

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function normalizeText(s) {
  return String(s || '').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i');
}
