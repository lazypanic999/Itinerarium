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
    tabs: { plan: 'Plan', explore: 'Keşfet', map: 'Harita', info: 'El kitabı', memories: 'Anılar' },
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
    weatherForecast: 'Hava tahmini.',
    weatherCredit: 'Veri: MET Norway (CC BY 4.0).',
    pro: {
      title: 'Itinerarium Pro', short: 'Çevrimdışı gezi, sınırsız plan, tam dil rehberi', thanks: 'Desteğin için teşekkürler.',
      lead: 'Gezinin her anında yanında olan tam el kitabı.',
      because: { offline: 'İnternetin olmadığı yerde de planın, fotoğrafların ve rehberin yanında olsun.', trips: `Ücretsiz sürümde aynı anda 2 gezi planlayabilirsin. Pro ile sınırsız.`, phrases: 'Tüm ifadeler, okunuşları ve sesleriyle.', budget: 'Günlük bütçe ve harcamaları Excel\'e aktarma Pro\'da.', reminders: 'Etkinliklerden 30 dakika önce hatırlatma Pro\'da.', card: 'Pro ile özet kartın filigransız.' },
      perks: { offline: ['Çevrimdışı gezi', ' Fotoğraflar, yerler, hava ve kur telefonuna iner'], trips: ['Sınırsız gezi', ' Ücretsizde aynı anda 2'], phrases: ['Tam dil rehberi', ' 31 dilde tüm ifadeler'], budget: ['Bütçe ve dışa aktarma', ' Günlük bütçe, CSV/Excel'], reminders: ['Hatırlatıcılar', ' Etkinlikten 30 dk önce bildirim'], card: ['Filigransız özet kartı', ' Hikâyende temiz görünsün'] },
      yearly: 'Yıllık', perYear: ' / yıl', lifetime: 'Ömür boyu', once: ' tek ödeme', trial: (d) => `${d} gün ücretsiz`,
      fine: 'Yıllık abonelik Google Play üzerinden faturalandırılır ve iptal etmezsen her yıl yenilenir. Deneme bitmeden iptal edersen ücret alınmaz. İstediğin zaman Google Play > Abonelikler bölümünden iptal edebilirsin.',
      restore: 'Satın alımları geri yükle', manage: 'Aboneliği yönet', owned: 'Pro açık', testerNote: 'Test sürümü: tüm Pro özellikleri bu sürümde ücretsiz.', welcome: 'Pro açıldı, iyi yolculuklar!',
      restored: 'Pro geri yüklendi.', nothingToRestore: 'Bu Google hesabında Pro satın alımı bulunamadı.', unavailable: 'Mağaza şu an yanıt vermiyor, biraz sonra dene.', notOnPlay: 'Pro, uygulama Google Play\'de yayınlanınca satın alınabilecek.', failed: 'Satın alma tamamlanamadı.',
      appOnly: 'Satın alma Android uygulamasında yapılır.', webNote: 'Pro, Google Play\'deki Android uygulamasından alınır.', getApp: 'Google Play\'de aç', watermark: 'Itinerarium ile planlandı'
    },
    settings: { title: 'Ayarlar', contact: 'Bize yaz', deleteAll: 'Tüm verilerimi sil', deleteConfirm: 'Emin misin? Tekrar dokun', deleteInfo: 'Bu cihazdaki planların, notların, fotoğrafların ve harcamaların silinir; geri gelmez. Hesabındaki kopyalar için Profil > Hesabımı sil. Pro satın alımın Google hesabında kalır.' },
    legal: { privacy: 'Gizlilik ve KVKK', terms: 'Kullanım koşulları', licenses: 'Lisanslar' },
    photoCredit: 'Fotoğrafın yazarı ve lisansı',
    photoLicense: 'Fotoğraflar Wikimedia Commons\'tan; yazarını ve lisansını görmek için fotoğrafa dokun.',
    weatherTooFar: (n) => `Hava tahmini yola çıkmana 9 gün kala görünür; ${n} gün sonra tekrar bak.`,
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
    reminderBody: (city, note) => `${city}: 30 dakika sonra başlıyor${note ? '. ' + note : ''}`,
    reminders: 'Hatırlatıcılar', remindersOn: 'Etkinliklerden 30 dakika önce bildirim gelecek.', remindersOff: 'Hatırlatıcılar kapatıldı.', remindersDenied: 'Bildirim izni verilmedi.', remindersWeb: 'Hatırlatıcılar Android uygulamasında çalışır.',
    walkMin: (n) => `${n} dk yürüme`, walkHours: (h) => `${h} sa yürüme`, directions: 'Yol tarifi', locating: 'Konumun bulunuyor...',
    nearFilters: { all: 'Hepsi', sight: 'Gezilecek', food: 'Yemek' }, notInCity: (c) => `${c} dışındasın, mesafeler şehir merkezinden.`, fromYou: 'Mesafeler bulunduğun yerden.', noLocation: 'Konum alınamadı, mesafeler şehir merkezinden.',
    savedCopy: '(Kayıtlı kopya.)', downloadTrip: 'Geziyi indir',
    offline: { title: 'Bu geziyi indir', intro: 'Fotoğraflar, yer konumları, hava durumu ve kur telefona kaydedilir. İnternetin yokken de plan, fotoğraflar ve el kitabı çalışır; haritada daha önce baktığın bölgeler görünür.', last: (d) => `Son indirme: ${d}`, steps: { photos: 'Fotoğraflar', places: 'Yer konumları', tiles: 'Harita', extras: 'Hava ve kur' }, note: 'Wi-Fi\'dayken indirmen iyi olur, birkaç MB tutar.', go: 'İndir', done: 'Gezi indirildi', failed: 'İndirme tamamlanamadı, bağlantını kontrol et.' },
    summary: { title: 'Gezi özeti', days: 'gün', places: 'yer', meals: 'yemek', share: 'Paylaş', making: 'Özet kartı hazırlanıyor...', failed: 'Özet kartı hazırlanamadı.' },
    expenses: { title: 'Harcamalar', add: 'Harcama ekle', total: 'Toplam', daily: 'Günlük bütçe', setBudget: 'Belirle', budgetPrompt: 'Günlük bütçe (TL)', amount: 'Tutar', currency: 'Para birimi', notePh: 'Ne için?', empty: 'Henüz harcama yok. Kahveden müze biletine her şeyi ekle, TL karşılığını görelim.',
      csv: 'Excel\'e aktar', cat: 'Kategori',
      cats: { yemek: 'Yemek', ulasim: 'Ulaşım', stay: 'Konaklama', ticket: 'Bilet', shop: 'Alışveriş', other: 'Diğer' } },
    visa: { title: 'Vize (bordo pasaport)', kinds: { free: 'Vize gerekmiyor', eta: 'Online giriş izni gerekiyor', evisa: 'E-vize gerekiyor', voa: 'Kapıda vize', visa: 'Önceden vize gerekiyor', schengen: 'Schengen vizesi gerekiyor' }, days: (n) => `${n} güne kadar`, checked: (d) => `Son kontrol: ${d}. Kurallar değişebilir, yola çıkmadan resmi sayfaya bak:`, source: 'resmi kaynak' },
    shareSummary: 'Özet kartı',
    handbook: {
      title: 'Cep el kitabı', tabs: { guide: 'Bilmen gerekenler', phrases: 'Dil', money: 'Hava ve para', tickets: 'Biletler' },
      sos: 'Acil numara', plug: 'Priz tipi', waterTitle: 'Musluk suyu', water: { 1: 'İçilebilir', 0: 'İçme, şişe su al', 2: 'Bölgeye göre değişir' },
      drive: 'Trafik', left: 'Soldan akar', right: 'Sağdan akar', currency: 'Para birimi', language: 'Dil',
      tipTitle: 'Bahşiş', tricksTitle: 'Püf noktaları', noFacts: 'Bu ülke için el kitabı bilgisi henüz yok.',
      sameLanguage: 'Burada Türkçe konuşuluyor, dil kartına ihtiyacın yok.',
      phraseHint: (l) => `${l} ifadeler. Dokun: büyük harflerle göster, destekleniyorsa sesli dinle.`,
      showHint: 'Ekranı karşındakine çevirip gösterebilirsin.', listen: 'Dinle', next: 'Sonraki'
    },
    wizard: {
      title: 'Sana özel plan', back: 'Geri', next: 'Devam', build: 'Planı hazırla',
      days: 'Kaç gün?', who: 'Kiminle gidiyorsun?', budget: 'Bütçen nasıl?', pace: 'Günler ne kadar dolu olsun?', interests: 'Neler ilgini çeker? (birden fazla seç)',
      whoGlyph: { c: '♥', f: '☺', r: '✦', s: '◎' },
      whoOpts: { c: ['Sevgilimle', 'Gün batımları, romantik akşamlar'], f: ['Ailemle', 'Çocuklara uygun, erken akşamlar'], r: ['Arkadaşlarla', 'Eğlence, gece hayatı, deneyimler'], s: ['Tek başıma', 'Kendi ritminde, yeni insanlar'] },
      budgetOpts: { 1: ['Uygun', 'Sokak lezzetleri, ücretsiz manzaralar'], 2: ['Orta', 'Bilinen lokantalar, birkaç tur'], 3: ['Lüks', 'Ödüllü restoranlar, özel deneyimler'] },
      paceOpts: { slow: ['Sakin', 'Günde 4 durak, bol mola'], medium: ['Dengeli', 'Günde 6 durak'], fast: ['Yoğun', 'Günde 8 durak, sabahtan geceye'] },
      interestOpts: { history: 'Tarih', art: 'Sanat ve müze', food: 'Yemek', views: 'Manzara', walks: 'Sokaklar ve çarşılar', night: 'Gece hayatı' },
      interestIcons: { history: 'muze', art: 'memories', food: 'yemek', views: 'manzara', walks: 'gezi', night: 'moon' },
      building: (c) => `${c} için en sevilen yerler, yemekler ve deneyimler bir araya getiriliyor…`
    },
    optimizeRoute: 'Rotayı düzenle', optimizing: 'Yerler haritada bulunuyor, rota düzenleniyor…', optimizingN: (n, tt) => `Konumlar: ${n}/${tt}`,
    optimized: 'Yakın yerler aynı güne toplandı.', optimizeNone: 'Rota zaten derli toplu.', nearMe: 'Yakınımda',
    upNext: 'Sıradaki', hintPlan: 'Günler arasında parmağınla sağa sola kaydırabilirsin. Yaptığın aktiviteyi daireye dokunup işaretle.',
    hintHome: 'Haritayı sürükle, iki parmakla yakınlaştır. Bir şehre ya da ülkeye dokun.',
    personalPlan: 'Bana özel plan hazırla', starterStart: 'Hazır planla başla', personalize: 'Planımı kişiselleştir',
    confirmReplace: 'Mevcut aktivitelerin yerine yeni plan gelsin mi?', planReady: 'Planın hazır.',
    noteWonder: 'Dünyanın Yeni 7 Harikası\'ndan biri. Bileti önceden al.', noteUnesco: 'UNESCO Dünya Mirası.',
    expNote: (tier) => `Gezginlerin en çok önerdiği deneyimlerden. ${'€'.repeat(tier)}`,
    genericLunch: 'Öğle yemeği', genericDinner: 'Akşam yemeği', hoodWalk: (n) => `${n} semtinde yürüyüş`, hoodNote: 'Turist kalabalığından uzak, yerlilerin yaşadığı sokaklar. Bir kafeye otur, çarşısına gir.',
    dayTrip: (n) => `Günübirlik: ${n}`, dayTripNote: 'Erken çık; dönüş trenini/otobüsünü önceden kontrol et.', lunchIn: (n) => `Öğle yemeği (${n})`, exploreIn: (n) => `${n} gezisi`,
    freeMorning: 'Serbest sabah', freeNote: 'Keşfet listesinden en çok merak ettiğin yere dön ya da sadece kaybol.',
    genericNote: 'Serbest öğün: Keşfet > Ne yenir listesinden ya da bulunduğun yerin yakınından seç.',
    foodTitle: 'Burada ne yenir?', foodSub: 'Gezginlerin yıllardır önerdiği yerler. Gitmeden Haritalar\'dan güncel yorumlara bak.',
    tiers: { 1: 'Uygun', 2: 'Orta', 3: 'Lüks' }, experiencesTitle: 'Yaşanacak deneyimler', mustSeeTitle: 'Görülecek yerler',
    credits: 'Harita: Natural Earth, © OpenStreetMap, © CARTO. Hava durumu: MET Norway. Kur: Frankfurter. Yerler: Wikipedia, OpenStreetMap.',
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
    tabs: { plan: 'Plan', explore: 'Explore', map: 'Map', info: 'Handbook', memories: 'Memories' },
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
    weatherForecast: 'Forecast.',
    weatherCredit: 'Data: MET Norway (CC BY 4.0).',
    pro: {
      title: 'Itinerarium Pro', short: 'Offline trips, unlimited plans, the full phrasebook', thanks: 'Thanks for your support.',
      lead: 'The full handbook, with you at every step of the trip.',
      because: { offline: 'Keep your plan, photos and guide with you where there is no signal.', trips: 'The free version plans 2 trips at a time. Pro has no limit.', phrases: 'Every phrase, with pronunciation and audio.', budget: 'Daily budgets and exporting your spending come with Pro.', reminders: 'Reminders 30 minutes before each activity come with Pro.', card: 'Pro summary cards have no watermark.' },
      perks: { offline: ['Offline trips', ' Photos, places, weather and rates on your phone'], trips: ['Unlimited trips', ' Free: 2 at a time'], phrases: ['Full phrasebook', ' Every phrase in 31 languages'], budget: ['Budget and export', ' Daily budget, CSV/Excel'], reminders: ['Reminders', ' A nudge 30 min before each activity'], card: ['Clean summary card', ' No watermark on your story'] },
      yearly: 'Yearly', perYear: ' / year', lifetime: 'Lifetime', once: ' one-time', trial: (d) => `${d} days free`,
      fine: 'The yearly plan is billed through Google Play and renews every year unless you cancel. Cancel before the trial ends and you are not charged. Cancel any time in Google Play > Subscriptions.',
      restore: 'Restore purchases', manage: 'Manage subscription', owned: 'Pro is on', testerNote: 'Test build: every Pro feature is free in this version.', welcome: 'Pro is on. Have a great trip!',
      restored: 'Pro restored.', nothingToRestore: 'No Pro purchase found on this Google account.', unavailable: 'The store is not responding. Try again shortly.', notOnPlay: 'Pro can be bought once the app is on Google Play.', failed: 'The purchase did not go through.',
      appOnly: 'Purchases are made in the Android app.', webNote: 'Pro is available in the Android app on Google Play.', getApp: 'Open in Google Play', watermark: 'Planned with Itinerarium'
    },
    settings: { title: 'Settings', contact: 'Contact us', deleteAll: 'Delete all my data', deleteConfirm: 'Sure? Tap again', deleteInfo: 'Your trips, notes, photos and spending on this device are deleted and cannot be restored. For the copies in your account use Profile > Delete my account. A Pro purchase stays with your Google account.' },
    legal: { privacy: 'Privacy and KVKK', terms: 'Terms of use', licenses: 'Licences' },
    photoCredit: 'Photo author and licence',
    photoLicense: 'Photos from Wikimedia Commons; tap a photo to see its author and licence.',
    weatherTooFar: (n) => `The forecast appears 9 days before you leave; check back in ${n} days.`,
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
    reminderBody: (city, note) => `${city}: starts in 30 minutes${note ? '. ' + note : ''}`,
    reminders: 'Reminders', remindersOn: 'You will get a notification 30 minutes before each activity.', remindersOff: 'Reminders turned off.', remindersDenied: 'Notification permission was not granted.', remindersWeb: 'Reminders work in the Android app.',
    walkMin: (n) => `${n} min walk`, walkHours: (h) => `${h} h walk`, directions: 'Directions', locating: 'Finding your location...',
    nearFilters: { all: 'All', sight: 'Sights', food: 'Food' }, notInCity: (c) => `You are outside ${c}; distances are from the centre.`, fromYou: 'Distances are from where you are.', noLocation: 'Could not get your location; distances are from the centre.',
    savedCopy: '(Saved copy.)', downloadTrip: 'Download trip',
    offline: { title: 'Download this trip', intro: 'Photos, place locations, the weather and rates are saved to your phone, so the plan, photos and handbook work without a connection; the map shows the areas you have already viewed.', last: (d) => `Last downloaded: ${d}`, steps: { photos: 'Photos', places: 'Place locations', tiles: 'Map', extras: 'Weather and rates' }, note: 'Best done on Wi-Fi; it takes a few MB.', go: 'Download', done: 'Trip downloaded', failed: 'The download did not finish. Check your connection.' },
    summary: { title: 'Trip summary', days: 'days', places: 'places', meals: 'meals', share: 'Share', making: 'Making your summary card...', failed: 'Could not make the summary card.' },
    expenses: { title: 'Spending', add: 'Add expense', total: 'Total', daily: 'Daily budget', setBudget: 'Set', budgetPrompt: 'Daily budget (TRY)', amount: 'Amount', currency: 'Currency', notePh: 'What for?', empty: 'No spending yet. Add anything from a coffee to a museum ticket and see it in lira.',
      csv: 'Export to Excel', cat: 'Category',
      cats: { yemek: 'Food', ulasim: 'Transport', stay: 'Stay', ticket: 'Tickets', shop: 'Shopping', other: 'Other' } },
    visa: { title: 'Visa (Turkish ordinary passport)', kinds: { free: 'No visa needed', eta: 'Online travel permit needed', evisa: 'E-visa needed', voa: 'Visa on arrival', visa: 'Visa needed beforehand', schengen: 'Schengen visa needed' }, days: (n) => `up to ${n} days`, checked: (d) => `Last checked ${d}. Rules change, so check the official page before you go:`, source: 'official source' },
    shareSummary: 'Summary card',
    handbook: {
      title: 'Pocket handbook', tabs: { guide: 'Need to know', phrases: 'Language', money: 'Weather & money', tickets: 'Bookings' },
      sos: 'Emergency', plug: 'Plug type', waterTitle: 'Tap water', water: { 1: 'Drinkable', 0: 'Don\'t drink, buy bottled', 2: 'Varies by area' },
      drive: 'Traffic', left: 'Drives on the left', right: 'Drives on the right', currency: 'Currency', language: 'Language',
      tipTitle: 'Tipping', tricksTitle: 'Tricks', noFacts: 'No handbook for this country yet.',
      sameLanguage: 'You already speak the language here.',
      phraseHint: (l) => `${l} phrases. Tap one to show it large and hear it where supported.`,
      showHint: 'Turn the screen around and show it.', listen: 'Listen', next: 'Next'
    },
    wizard: {
      title: 'A plan made for you', back: 'Back', next: 'Next', build: 'Build my plan',
      days: 'How many days?', who: 'Who are you travelling with?', budget: 'What is your budget?', pace: 'How full should the days be?', interests: 'What are you into? (pick several)',
      whoGlyph: { c: '♥', f: '☺', r: '✦', s: '◎' },
      whoOpts: { c: ['My partner', 'Sunsets and romantic evenings'], f: ['Family', 'Kid-friendly, early evenings'], r: ['Friends', 'Fun, nightlife, experiences'], s: ['Solo', 'Your own rhythm, new people'] },
      budgetOpts: { 1: ['Budget', 'Street food and free views'], 2: ['Mid-range', 'Well-known spots and a few tours'], 3: ['Luxury', 'Award-winning restaurants, special experiences'] },
      paceOpts: { slow: ['Relaxed', '4 stops a day, plenty of breaks'], medium: ['Balanced', '6 stops a day'], fast: ['Packed', '8 stops a day, morning to night'] },
      interestOpts: { history: 'History', art: 'Art and museums', food: 'Food', views: 'Views', walks: 'Streets and markets', night: 'Nightlife' },
      interestIcons: { history: 'muze', art: 'memories', food: 'yemek', views: 'manzara', walks: 'gezi', night: 'moon' },
      building: (c) => `Putting together the best-loved places, food and experiences in ${c}…`
    },
    optimizeRoute: 'Tidy route', optimizing: 'Locating places and tidying the route…', optimizingN: (n, tt) => `Locations: ${n}/${tt}`,
    optimized: 'Nearby places are now on the same day.', optimizeNone: 'The route is already tidy.', nearMe: 'Near me',
    upNext: 'Up next', hintPlan: 'Swipe left or right to change days. Tap the circle to tick off what you\'ve done.',
    hintHome: 'Drag the map, pinch to zoom, tap a city or a country.',
    personalPlan: 'Build a plan for me', starterStart: 'Start with the starter plan', personalize: 'Personalize my plan',
    confirmReplace: 'Replace your current activities with a new plan?', planReady: 'Your plan is ready.',
    noteWonder: 'One of the New 7 Wonders. Book tickets ahead.', noteUnesco: 'UNESCO World Heritage Site.',
    expNote: (tier) => `One of the experiences travellers recommend most. ${'€'.repeat(tier)}`,
    genericLunch: 'Lunch', genericDinner: 'Dinner', hoodWalk: (n) => `Wander around ${n}`, hoodNote: 'Away from the crowds, where locals live. Sit in a café, browse the market.',
    dayTrip: (n) => `Day trip: ${n}`, dayTripNote: 'Leave early and check return trains or buses in advance.', lunchIn: (n) => `Lunch in ${n}`, exploreIn: (n) => `Explore ${n}`,
    freeMorning: 'Free morning', freeNote: 'Go back to a favourite from Explore, or just get lost.',
    genericNote: 'Free meal: pick from Explore > What to eat, or somewhere near where you are.',
    foodTitle: 'What to eat here', foodSub: 'Places travellers have recommended for years. Check current reviews in Maps before you go.',
    tiers: { 1: 'Budget', 2: 'Mid-range', 3: 'Luxury' }, experiencesTitle: 'Experiences', mustSeeTitle: 'Places to see',
    credits: 'Map: Natural Earth, © OpenStreetMap, © CARTO. Weather: MET Norway. Rates: Frankfurter. Places: Wikipedia, OpenStreetMap.',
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
