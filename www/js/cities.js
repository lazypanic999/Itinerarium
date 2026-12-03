/* Curated cities with starter plans. Edit this file directly to add cities. */
const CITIES = {
  roma:{name:{tr:"Roma",en:"Rome"},cc:"it",iso3:"ITA",cur:"EUR",lat:41.9028,lon:12.4964,region:"europe",
    plan:[
      [{time:"09:00",title:"Kolezyum & Forum Romano",cat:"muze",place:"Piazza del Colosseo",note:"Biletler önceden alınmalı."},{time:"13:00",title:"Trastevere Öğle Yemeği",cat:"yemek",place:"Trastevere",note:"Geleneksel Roma makarnaları."},{time:"17:30",title:"Palatino Tepesi Gün Batımı",cat:"manzara",place:"Palatino",note:"Harika şehir manzarası."}],
      [{time:"09:30",title:"Vatikan Müzeleri",cat:"muze",place:"Vatikan",note:"Sistine Şapeli keşfi."},{time:"13:30",title:"San Pietro Bazilikası",cat:"gezi",place:"Vatikan"},{time:"19:00",title:"Prati Bölgesinde Akşam Yemeği",cat:"yemek",place:"Prati"}],
      [{time:"10:00",title:"Pantheon Ziyareti",cat:"muze",place:"Piazza della Rotonda"},{time:"12:00",title:"Trevi Çeşmesi",cat:"gezi",place:"Fontana di Trevi",note:"Para atma geleneği."},{time:"15:00",title:"İspanyol Merdivenleri",cat:"gezi",place:"Piazza di Spagna"}],
      [{time:"10:00",title:"Borghese Galerisi",cat:"muze",place:"Villa Borghese",note:"Rezervasyon şart."},{time:"14:00",title:"Popolo Meydanı",cat:"gezi",place:"Piazza del Popolo"}],
      [{time:"10:30",title:"Campo de Fiori Pazarı",cat:"gezi",place:"Campo de Fiori",note:"Yerel lezzet alışverişi."},{time:"14:00",title:"Castel Sant Angelo",cat:"muze",place:"Tiber Nehri"}]
    ]},
  milano:{name:{tr:"Milano",en:"Milan"},cc:"it",iso3:"ITA",cur:"EUR",lat:45.4642,lon:9.19,region:"europe",
    plan:[
      [{time:"10:00",title:"Duomo Katedrali",cat:"muze",place:"Piazza del Duomo",note:"Çatı katı terasına çıkın."},{time:"14:00",title:"Galleria Vittorio Emanuele II",cat:"gezi",place:"Duomo Meydanı",note:"Alışveriş galerisi."}],
      [{time:"10:30",title:"Sforza Kalesi",cat:"muze",place:"Castello Sforzesco"},{time:"14:30",title:"Sempione Parkı",cat:"gezi",place:"Parco Sempione"}],
      [{time:"11:00",title:"Brera Sanat Galerisi",cat:"muze",place:"Brera"},{time:"16:00",title:"Navigli Kanalı",cat:"manzara",place:"Navigli",note:"Aperitivo molası."}],
      [{time:"10:00",title:"Santa Maria delle Grazie",cat:"muze",place:"Milano",note:"Son Akşam Yemeği tablosu."}],
      [{time:"11:00",title:"Moda Bölgesi",cat:"gezi",place:"Via Monte Napoleone"}]
    ]},
  napoli:{name:{tr:"Napoli",en:"Naples"},cc:"it",iso3:"ITA",cur:"EUR",lat:40.8518,lon:14.2681,region:"europe",
    plan:[
      [{time:"09:30",title:"Ulusal Arkeoloji Müzesi",cat:"muze",place:"Piazza Museo"},{time:"13:30",title:"L Antica Pizzeria da Michele",cat:"yemek",place:"Via Cesare Sersale",note:"Gerçek Napoli pizzası."}],
      [{time:"09:00",title:"Pompei Antik Kenti",cat:"gezi",place:"Pompei",note:"Trenle ulaşım."}],
      [{time:"10:00",title:"Castel Nuovo & Plebiscito",cat:"gezi",place:"Piazza del Plebiscito"}],
      [{time:"10:00",title:"Vezüv Yanardağı Krater Yürüyüşü",cat:"manzara",place:"Vezüv",note:"Rahat ayakkabı giyin."}],
      [{time:"11:00",title:"Spaccanapoli Sokakları",cat:"gezi",place:"Historic Center",note:"Dar sokaklar."}]
    ]},
  paris:{name:{tr:"Paris",en:"Paris"},cc:"fr",iso3:"FRA",cur:"EUR",lat:48.8566,lon:2.3522,region:"europe",
    plan:[
      [{time:"09:00",title:"Eyfel Kulesi",cat:"manzara",place:"Champ de Mars",note:"Erken gitmek iyi olur."},{time:"14:00",title:"Seine Nehri Tekne Turu",cat:"gezi",place:"Seine"}],
      [{time:"09:30",title:"Louvre Müzesi",cat:"muze",place:"Rue de Rivoli",note:"Mona Lisa ziyareti."},{time:"15:00",title:"Tuileries Bahçesi",cat:"gezi",place:"Place de la Concorde"}],
      [{time:"10:00",title:"Notre-Dame Katedrali",cat:"gezi",place:"Île de la Cité"}],
      [{time:"10:30",title:"Montmartre ve Sacré-Cœur",cat:"manzara",place:"Montmartre",note:"Ressamlar tepesi."}],
      [{time:"11:00",title:"Şanzelize Caddesi & Zafer Takı",cat:"gezi",place:"Champs-Élysées"}]
    ]},
  monako:{name:{tr:"Monako",en:"Monaco"},cc:"mc",iso3:"MCO",cur:"EUR",lat:43.7384,lon:7.4246,region:"europe",
    plan:[
      [{time:"10:00",title:"Prens Sarayı",cat:"gezi",place:"Monaco-Ville",note:"Nöbet değişimi."},{time:"14:00",title:"Oşinografi Müzesi",cat:"muze",place:"Monaco"}],
      [{time:"11:00",title:"Monte Carlo Casino",cat:"gezi",place:"Place du Casino"}],
      [{time:"10:30",title:"Port Hercule",cat:"manzara",place:"Port Hercule",note:"Lüks yat limanı."}],
      [{time:"11:00",title:"Egzotik Bahçe",cat:"gezi",place:"Monako",note:"Kaktüsler ve deniz manzarası."}],
      [{time:"12:00",title:"Larvotto Plajı",cat:"manzara",place:"Larvotto",note:"Sahil yürüyüşü."}]
    ]},
  strazburg:{name:{tr:"Strazburg",en:"Strasbourg"},cc:"fr",iso3:"FRA",cur:"EUR",lat:48.5734,lon:7.7521,region:"europe",
    plan:[
      [{time:"10:00",title:"Strazburg Katedrali",cat:"muze",place:"Place de la Cathédrale",note:"Astronomik saat."},{time:"14:00",title:"Kammerzell Evi",cat:"gezi",place:"Cathedral Square"}],
      [{time:"09:30",title:"Küçük Fransa",cat:"gezi",place:"Grand Île",note:"Ahşap evler ve kanallar."}],
      [{time:"11:00",title:"Tekne ile Kanal Turu",cat:"ulasim",place:"Ill Nehri"}],
      [{time:"10:00",title:"Rohan Sarayı",cat:"muze",place:"Place du Château"}],
      [{time:"11:00",title:"Kléber Meydanı",cat:"gezi",place:"Place Kléber"}]
    ]},
  tokyo:{name:{tr:"Tokyo",en:"Tokyo"},cc:"jp",iso3:"JPN",cur:"JPY",lat:35.6762,lon:139.6503,region:"asia",
    plan:[
      [{time:"09:00",title:"Senso-ji Tapınağı",cat:"muze",place:"Asakusa"},{time:"13:00",title:"Tokyo Skytree",cat:"manzara",place:"Oshiage"}],
      [{time:"10:00",title:"Meiji Tapınağı",cat:"gezi",place:"Shibuya"},{time:"14:00",title:"Shibuya Yaya Geçidi",cat:"gezi",place:"Shibuya"}],
      [{time:"10:30",title:"Akihabara",cat:"gezi",place:"Akihabara",note:"Elektronik ve anime."}],
      [{time:"10:00",title:"TeamLab Planets",cat:"muze",place:"Toyosu",note:"Dijital sanat."}],
      [{time:"11:00",title:"Ginza Alışveriş",cat:"gezi",place:"Ginza"}]
    ]},
  osaka:{name:{tr:"Osaka",en:"Osaka"},cc:"jp",iso3:"JPN",cur:"JPY",lat:34.6937,lon:135.5023,region:"asia",
    plan:[
      [{time:"09:30",title:"Osaka Kalesi",cat:"muze",place:"Chuo Ward"},{time:"14:00",title:"Umeda Sky Building",cat:"manzara",place:"Umeda"}],
      [{time:"11:00",title:"Dotonbori Kanalı",cat:"gezi",place:"Namba",note:"Sokak lezzetleri."}],
      [{time:"10:00",title:"Osaka Akvaryumu",cat:"muze",place:"Tempozan"}],
      [{time:"10:30",title:"Shinsekai & Tsutenkaku",cat:"gezi",place:"Naniwa",note:"Retro Osaka."}],
      [{time:"11:00",title:"Shinsaibashi",cat:"gezi",place:"Shinsaibashi",note:"Alışveriş."}]
    ]},
  kyoto:{name:{tr:"Kyoto",en:"Kyoto"},cc:"jp",iso3:"JPN",cur:"JPY",lat:35.0116,lon:135.7681,region:"asia",
    plan:[
      [{time:"08:30",title:"Fushimi Inari",cat:"muze",place:"Fushimi",note:"Kırmızı kapılar."},{time:"14:00",title:"Kiyomizu-dera",cat:"muze",place:"Higashiyama"}],
      [{time:"08:00",title:"Arashiyama Bambu Ormanı",cat:"manzara",place:"Arashiyama"}],
      [{time:"10:00",title:"Kinkaku-ji (Altın Pavillon)",cat:"muze",place:"North Kyoto"}],
      [{time:"10:30",title:"Gion Mahallesi",cat:"gezi",place:"Gion",note:"Geyşa kültürü."}],
      [{time:"11:00",title:"Nishiki Pazarı",cat:"gezi",place:"Downtown Kyoto"}]
    ]},
  istanbul:{name:{tr:"İstanbul",en:"Istanbul"},cc:"tr",iso3:"TUR",cur:"TRY",lat:41.0082,lon:28.9784,region:"turkey",
    plan:[
      [{time:"09:00",title:"Ayasofya & Sultanahmet",cat:"muze",place:"Sultanahmet"},{time:"13:30",title:"Topkapı Sarayı",cat:"muze",place:"Sultanahmet"}],
      [{time:"10:00",title:"Kapalıçarşı",cat:"gezi",place:"Fatih"}],
      [{time:"10:30",title:"Boğaz Turu",cat:"ulasim",place:"Eminönü"},{time:"14:00",title:"Dolmabahçe Sarayı",cat:"muze",place:"Beşiktaş"}],
      [{time:"11:00",title:"Galata Kulesi",cat:"manzara",place:"Beyoğlu"}],
      [{time:"10:00",title:"Kuzguncuk",cat:"gezi",place:"Üsküdar",note:"Renkli evler."}]
    ]},
  antalya:{name:{tr:"Antalya",en:"Antalya"},cc:"tr",iso3:"TUR",cur:"TRY",lat:36.8969,lon:30.7133,region:"turkey",
    plan:[
      [{time:"09:30",title:"Kaleiçi",cat:"gezi",place:"Kaleiçi"},{time:"14:00",title:"Antalya Müzesi",cat:"muze",place:"Konyaaltı"}],
      [{time:"10:00",title:"Düden Şelalesi",cat:"manzara",place:"Kepez"}],
      [{time:"09:00",title:"Termessos Antik Kenti",cat:"muze",place:"Güllük Dağı"}],
      [{time:"10:00",title:"Kemer ve Göynük Kanyonu",cat:"gezi",place:"Kemer"}],
      [{time:"10:30",title:"Köprülü Kanyon Rafting",cat:"gezi",place:"Manavgat"}]
    ]},
  kapadokya:{name:{tr:"Kapadokya",en:"Cappadocia"},cc:"tr",iso3:"TUR",cur:"TRY",lat:38.6431,lon:34.8289,region:"turkey",
    plan:[
      [{time:"05:30",title:"Gün Doğumu Balon Turu",cat:"manzara",place:"Göreme"},{time:"10:30",title:"Göreme Açık Hava Müzesi",cat:"muze",place:"Göreme"}],
      [{time:"09:30",title:"Paşabağları",cat:"gezi",place:"Zelve"}],
      [{time:"10:00",title:"Derinkuyu Yeraltı Şehri",cat:"muze",place:"Nevşehir"}],
      [{time:"10:30",title:"Uçhisar Kalesi",cat:"manzara",place:"Uçhisar"}],
      [{time:"10:00",title:"Avanos Çömlek Atölyesi",cat:"gezi",place:"Avanos"}]
    ]},
  barcelona:{name:{tr:"Barcelona",en:"Barcelona"},cc:"es",iso3:"ESP",cur:"EUR",lat:41.3874,lon:2.1686,region:"europe",
    plan:[
      [{time:"09:00",title:"Sagrada Familia",cat:"muze",place:"Eixample"},{time:"14:00",title:"Casa Batlló",cat:"gezi",place:"Passeig de Gràcia"}],
      [{time:"10:00",title:"Park Güell",cat:"gezi",place:"Gràcia"}],
      [{time:"10:30",title:"La Rambla & Boqueria",cat:"gezi",place:"La Rambla"}],
      [{time:"10:00",title:"Montjuïc Tepesi",cat:"manzara",place:"Montjuïc"}],
      [{time:"10:30",title:"Picasso Müzesi",cat:"muze",place:"El Born"}]
    ]},
  madrid:{name:{tr:"Madrid",en:"Madrid"},cc:"es",iso3:"ESP",cur:"EUR",lat:40.4168,lon:-3.7038,region:"europe",
    plan:[
      [{time:"09:30",title:"Prado Müzesi",cat:"muze",place:"Paseo del Prado"},{time:"14:00",title:"Retiro Parkı",cat:"gezi",place:"Retiro"}],
      [{time:"10:00",title:"Kraliyet Sarayı",cat:"muze",place:"Calle de Bailén"}],
      [{time:"10:30",title:"Gran Vía",cat:"gezi",place:"Gran Vía"}],
      [{time:"10:00",title:"Reina Sofia Müzesi",cat:"muze",place:"Atocha"}],
      [{time:"11:00",title:"San Miguel Pazarı",cat:"yemek",place:"Plaza de San Miguel"}]
    ]},
  sevilla:{name:{tr:"Sevilla",en:"Seville"},cc:"es",iso3:"ESP",cur:"EUR",lat:37.3891,lon:-5.9845,region:"europe",
    plan:[
      [{time:"09:30",title:"Sevilla Katedrali",cat:"muze",place:"Avenida de la Constitución"},{time:"13:30",title:"Real Alcázar",cat:"muze",place:"Patio de Banderas"}],
      [{time:"10:00",title:"İspanya Meydanı",cat:"gezi",place:"Parque de María Luisa"}],
      [{time:"10:30",title:"Santa Cruz",cat:"gezi",place:"Barrio Santa Cruz"}],
      [{time:"11:00",title:"Metropol Parasol",cat:"manzara",place:"Plaza de la Encarnación"}],
      [{time:"20:00",title:"Flamenko Gösterisi",cat:"gezi",place:"Triana"}]
    ]},
  londra:{name:{tr:"Londra",en:"London"},cc:"gb",iso3:"GBR",cur:"GBP",lat:51.5072,lon:-0.1276,region:"europe",
    plan:[
      [{time:"09:00",title:"Big Ben",cat:"gezi",place:"Westminster"},{time:"11:00",title:"London Eye",cat:"manzara",place:"South Bank"}],
      [{time:"10:00",title:"British Museum",cat:"muze",place:"Bloomsbury"}],
      [{time:"10:00",title:"Londra Kulesi",cat:"muze",place:"Tower Hill"}],
      [{time:"10:30",title:"Buckingham Sarayı",cat:"gezi",place:"Westminster"}],
      [{time:"11:00",title:"Camden Town",cat:"gezi",place:"Camden"}]
    ]},
  manchester:{name:{tr:"Manchester",en:"Manchester"},cc:"gb",iso3:"GBR",cur:"GBP",lat:53.4808,lon:-2.2426,region:"europe",
    plan:[
      [{time:"10:00",title:"Bilim Müzesi",cat:"muze",place:"Liverpool Road"}],
      [{time:"10:30",title:"Old Trafford",cat:"gezi",place:"Stretford"}],
      [{time:"10:00",title:"John Rylands Kütüphanesi",cat:"muze",place:"Deansgate"}],
      [{time:"11:00",title:"Northern Quarter",cat:"gezi",place:"Northern Quarter"}],
      [{time:"11:00",title:"Imperial War Museum",cat:"muze",place:"Trafford"}]
    ]},
  edinburgh:{name:{tr:"Edinburgh",en:"Edinburgh"},cc:"gb",iso3:"GBR",cur:"GBP",lat:55.9533,lon:-3.1883,region:"europe",
    plan:[
      [{time:"09:30",title:"Edinburgh Kulesi",cat:"muze",place:"Castlehill"},{time:"13:30",title:"Royal Mile",cat:"gezi",place:"Old Town"}],
      [{time:"10:00",title:"Holyrood Sarayı",cat:"muze",place:"Canongate"}],
      [{time:"10:30",title:"İskoçya Ulusal Müzesi",cat:"muze",place:"Chambers Street"}],
      [{time:"10:00",title:"Dean Village",cat:"gezi",place:"Water of Leith"}],
      [{time:"11:00",title:"New Town",cat:"gezi",place:"Charlotte Square"}]
    ]},
  kahire:{name:{tr:"Kahire",en:"Cairo"},cc:"eg",iso3:"EGY",cur:"EGP",lat:30.0444,lon:31.2357,region:"africa",
    plan:[
      [{time:"08:30",title:"Gize Piramitleri",cat:"muze",place:"Giza"}],
      [{time:"09:30",title:"Mısır Müzesi",cat:"muze",place:"Tahrir"}],
      [{time:"10:00",title:"Han el-Halili",cat:"gezi",place:"Islamic Cairo"}],
      [{time:"10:30",title:"Kıpti Kahire",cat:"gezi",place:"Old Cairo"}],
      [{time:"11:00",title:"Nil Nehri Tekne",cat:"ulasim",place:"Nile"}]
    ]},
  luksor:{name:{tr:"Luksor",en:"Luxor"},cc:"eg",iso3:"EGY",cur:"EGP",lat:25.6872,lon:32.6396,region:"africa",
    plan:[
      [{time:"08:00",title:"Karnak Tapınağı",cat:"muze",place:"East Bank"}],
      [{time:"07:30",title:"Krallar Vadisi",cat:"muze",place:"West Bank"}],
      [{time:"09:00",title:"Memnon Heykelleri",cat:"gezi",place:"West Bank"}],
      [{time:"09:30",title:"Luksor Müzesi",cat:"muze",place:"Corniche"}],
      [{time:"08:00",title:"Balon Turu",cat:"manzara",place:"West Bank"}]
    ]},
  iskenderiye:{name:{tr:"İskenderiye",en:"Alexandria"},cc:"eg",iso3:"EGY",cur:"EGP",lat:31.2001,lon:29.9187,region:"africa",
    plan:[
      [{time:"09:30",title:"Kayt Bey Kalesi",cat:"muze",place:"Eastern Harbour"}],
      [{time:"10:00",title:"Montazah Sarayı",cat:"gezi",place:"Montaza"}],
      [{time:"10:30",title:"Roma Amfitiyatrosu",cat:"muze",place:"Kom el-Dikka"}],
      [{time:"11:00",title:"İskenderiye Kütüphanesi",cat:"muze",place:"Shatby"}],
      [{time:"10:00",title:"Corniche Yürüyüşü",cat:"manzara",place:"Corniche"}]
    ]},
  atina:{name:{tr:"Atina",en:"Athens"},cc:"gr",iso3:"GRC",cur:"EUR",lat:37.9838,lon:23.7275,region:"europe",
    plan:[
      [{time:"08:30",title:"Akropolis",cat:"muze",place:"Acropolis"},{time:"13:00",title:"Akropolis Müzesi",cat:"muze",place:"Makrygianni"}],
      [{time:"10:00",title:"Antik Agora",cat:"muze",place:"Monastiraki"},{time:"14:00",title:"Plaka",cat:"gezi",place:"Plaka"}],
      [{time:"10:30",title:"Syntagma Meydanı",cat:"gezi",place:"Syntagma"}],
      [{time:"10:00",title:"Lykavittos Tepesi",cat:"manzara",place:"Kolonaki"}],
      [{time:"10:30",title:"Panathenaic Stadyumu",cat:"muze",place:"Vasileos"}]
    ]},
  santorini:{name:{tr:"Santorini",en:"Santorini"},cc:"gr",iso3:"GRC",cur:"EUR",lat:36.3932,lon:25.4615,region:"europe",
    plan:[
      [{time:"10:00",title:"Fira Merkez",cat:"gezi",place:"Fira"}],
      [{time:"10:30",title:"Oia Gün Batımı",cat:"manzara",place:"Oia"}],
      [{time:"11:00",title:"Akrotiri",cat:"muze",place:"Akrotiri"}],
      [{time:"10:30",title:"Pyrgos Köyü",cat:"gezi",place:"Pyrgos"}],
      [{time:"11:00",title:"Kamari Plajı",cat:"manzara",place:"Kamari"}]
    ]},
  mikonos:{name:{tr:"Mikonos",en:"Mykonos"},cc:"gr",iso3:"GRC",cur:"EUR",lat:37.4467,lon:25.3289,region:"europe",
    plan:[
      [{time:"10:00",title:"Rüzgar Değirmenleri",cat:"manzara",place:"Mykonos Town"},{time:"13:00",title:"Küçük Venedik",cat:"manzara",place:"Alefkandra"}],
      [{time:"10:30",title:"Paraportiani Kilisesi",cat:"muze",place:"Kastro"}],
      [{time:"11:00",title:"Super Paradise Plajı",cat:"manzara",place:"Super Paradise"}],
      [{time:"10:00",title:"Ano Mera Köyü",cat:"gezi",place:"Ano Mera"}],
      [{time:"11:00",title:"Delos Adası",cat:"muze",place:"Delos"}]
    ]},
  amsterdam:{name:{tr:"Amsterdam",en:"Amsterdam"},cc:"nl",iso3:"NLD",cur:"EUR",lat:52.3676,lon:4.9041,region:"europe",
    plan:[
      [{time:"09:30",title:"Van Gogh Müzesi",cat:"muze",place:"Museumplein"},{time:"14:00",title:"Rijksmuseum",cat:"muze",place:"Museumplein"}],
      [{time:"10:00",title:"Anne Frank Evi",cat:"muze",place:"Prinsengracht"}],
      [{time:"10:30",title:"Kanal Turu",cat:"ulasim",place:"Damrak"}],
      [{time:"11:00",title:"Vondelpark",cat:"gezi",place:"Amsterdam"}],
      [{time:"10:30",title:"Çiçek Pazarı",cat:"gezi",place:"Singel"}]
    ]},
  zaanseschans:{name:{tr:"Zaanse Schans",en:"Zaanse Schans"},cc:"nl",iso3:"NLD",cur:"EUR",lat:52.4739,lon:4.8172,region:"europe",
    plan:[
      [{time:"10:00",title:"Yel Değirmenleri",cat:"gezi",place:"Zaanse Schans"}],
      [{time:"10:30",title:"Peynir Çiftliği",cat:"yemek",place:"Zaanse Schans"}],
      [{time:"11:00",title:"Zaan Nehri",cat:"manzara",place:"Zaandam"}],
      [{time:"10:00",title:"Tahta Ayakkabı Atölyesi",cat:"muze",place:"Zaanse Schans"}],
      [{time:"11:00",title:"Ahşap Evler",cat:"gezi",place:"Zaanse Schans"}]
    ]},
  rotterdam:{name:{tr:"Rotterdam",en:"Rotterdam"},cc:"nl",iso3:"NLD",cur:"EUR",lat:51.9244,lon:4.4777,region:"europe",
    plan:[
      [{time:"10:00",title:"Küp Evler",cat:"gezi",place:"Blaak"}],
      [{time:"10:30",title:"Erasmus Köprüsü",cat:"manzara",place:"New Meuse"}],
      [{time:"10:00",title:"Maritime Museum",cat:"muze",place:"Leuvehaven"}],
      [{time:"11:00",title:"Markthal Pazarı",cat:"yemek",place:"Rotterdam"}],
      [{time:"10:30",title:"Delfshaven",cat:"gezi",place:"Delfshaven"}]
    ]},
  berlin:{name:{tr:"Berlin",en:"Berlin"},cc:"de",iso3:"DEU",cur:"EUR",lat:52.52,lon:13.405,region:"europe",
    plan:[
      [{time:"09:30",title:"Brandenburg Kapısı",cat:"gezi",place:"Pariser Platz"}],
      [{time:"10:00",title:"East Side Gallery",cat:"gezi",place:"Friedrichshain"}],
      [{time:"10:00",title:"Müze Adası",cat:"muze",place:"Mitte"}],
      [{time:"10:30",title:"Alexanderplatz",cat:"manzara",place:"Mitte"}],
      [{time:"11:00",title:"Tiergarten Parkı",cat:"gezi",place:"Tiergarten"}]
    ]},
  munih:{name:{tr:"Münih",en:"Munich"},cc:"de",iso3:"DEU",cur:"EUR",lat:48.1351,lon:11.582,region:"europe",
    plan:[
      [{time:"10:00",title:"Marienplatz",cat:"gezi",place:"Altstadt"}],
      [{time:"09:30",title:"Nymphenburg Sarayı",cat:"muze",place:"Schloss Nymphenburg"}],
      [{time:"10:30",title:"İngiliz Bahçesi",cat:"gezi",place:"Munich"}],
      [{time:"10:00",title:"Residenz Sarayı",cat:"muze",place:"Max-Joseph-Platz"}],
      [{time:"10:30",title:"Hofbräuhaus Bira Evi",cat:"yemek",place:"Platzl"}]
    ]},
  hamburg:{name:{tr:"Hamburg",en:"Hamburg"},cc:"de",iso3:"DEU",cur:"EUR",lat:53.5511,lon:9.9937,region:"europe",
    plan:[
      [{time:"10:00",title:"Speicherstadt",cat:"gezi",place:"HafenCity"}],
      [{time:"10:30",title:"Elbphilharmonie",cat:"manzara",place:"HafenCity"}],
      [{time:"10:00",title:"St. Michaelis",cat:"muze",place:"Hamburg"}],
      [{time:"11:00",title:"Elbe Tekne Turu",cat:"ulasim",place:"Port of Hamburg"}],
      [{time:"10:30",title:"Miniatur Wunderland",cat:"muze",place:"Speicherstadt"}]
    ]},
  marakes:{name:{tr:"Marakeş",en:"Marrakesh"},cc:"ma",iso3:"MAR",cur:"MAD",lat:31.6295,lon:-7.9811,region:"africa",
    plan:[
      [{time:"09:30",title:"Jemaa el-Fnaa",cat:"gezi",place:"Medina"}],
      [{time:"10:00",title:"Bahia Sarayı",cat:"muze",place:"Riad Zitoun"}],
      [{time:"10:30",title:"Majorelle Bahçesi",cat:"gezi",place:"Gueliz"}],
      [{time:"10:00",title:"Ben Youssef Medresesi",cat:"muze",place:"Medina"}],
      [{time:"11:00",title:"Menara Bahçeleri",cat:"gezi",place:"Menara"}]
    ]},
  kazablanka:{name:{tr:"Kazablanka",en:"Casablanca"},cc:"ma",iso3:"MAR",cur:"MAD",lat:33.5731,lon:-7.5898,region:"africa",
    plan:[
      [{time:"09:30",title:"II. Hasan Camii",cat:"muze",place:"Boulevard de la Corniche"}],
      [{time:"10:00",title:"Kazablanka Medine",cat:"gezi",place:"Old Medina"}],
      [{time:"10:30",title:"Habous Mahallesi",cat:"gezi",place:"Habous"}],
      [{time:"11:00",title:"Rick s Café",cat:"yemek",place:"Boulevard Sour Jdid"}],
      [{time:"10:30",title:"Morocco Mall",cat:"gezi",place:"Coastline"}]
    ]},
  fes:{name:{tr:"Fes",en:"Fez"},cc:"ma",iso3:"MAR",cur:"MAD",lat:34.0181,lon:-5.0078,region:"africa",
    plan:[
      [{time:"09:00",title:"Fes el-Bali Medinesi",cat:"gezi",place:"Fes el-Bali"}],
      [{time:"10:00",title:"Bou Inania Medresesi",cat:"muze",place:"Talaâ Kebira"}],
      [{time:"10:30",title:"Chouara Tabakhaneleri",cat:"manzara",place:"Medina"}],
      [{time:"11:00",title:"Kraliyet Sarayı",cat:"gezi",place:"Fes Jdid"}],
      [{time:"10:00",title:"Merinid Tepesi",cat:"manzara",place:"North Hills"}]
    ]},
  agra:{name:{tr:"Agra",en:"Agra"},cc:"in",iso3:"IND",cur:"INR",lat:27.1767,lon:78.0081,region:"asia",
    plan:[
      [{time:"06:00",title:"Tac Mahal",cat:"muze",place:"Dharmapuri"}],
      [{time:"10:00",title:"Agra Kulesi",cat:"muze",place:"Rakabganj"}],
      [{time:"09:30",title:"Fatehpur Sikri",cat:"gezi",place:"Agra"}],
      [{time:"10:30",title:"Itimad-ud-Daulah",cat:"muze",place:"Jamalpur"}],
      [{time:"11:00",title:"Mehtab Bagh",cat:"manzara",place:"Yamuna Kıyısı"}]
    ]},
  yenidelhi:{name:{tr:"Yeni Delhi",en:"New Delhi"},cc:"in",iso3:"IND",cur:"INR",lat:28.6139,lon:77.209,region:"asia",
    plan:[
      [{time:"09:30",title:"Hümayun Türbesi",cat:"muze",place:"Nizamuddin"}],
      [{time:"10:00",title:"Red Fort",cat:"muze",place:"Old Delhi"}],
      [{time:"10:30",title:"Akshardham Tapınağı",cat:"muze",place:"Noida Mor"}],
      [{time:"11:00",title:"India Gate",cat:"gezi",place:"New Delhi"}],
      [{time:"10:30",title:"Qutb Minar",cat:"muze",place:"Mehrauli"}]
    ]},
  mumbai:{name:{tr:"Mumbai",en:"Mumbai"},cc:"in",iso3:"IND",cur:"INR",lat:19.076,lon:72.8777,region:"asia",
    plan:[
      [{time:"09:30",title:"Gateway of India",cat:"gezi",place:"Colaba"}],
      [{time:"10:00",title:"Marine Drive",cat:"manzara",place:"Back Bay"}],
      [{time:"09:00",title:"Elephanta Mağaraları",cat:"muze",place:"Elephanta Island"}],
      [{time:"10:30",title:"Bandra-Worli Köprüsü",cat:"manzara",place:"Bandra"}],
      [{time:"11:00",title:"Chhatrapati İstasyonu",cat:"gezi",place:"Fort"}]
    ]},
  lizbon:{name:{tr:"Lizbon",en:"Lisbon"},cc:"pt",iso3:"PRT",cur:"EUR",lat:38.7223,lon:-9.1393,region:"europe",
    plan:[
      [{time:"09:30",title:"Belém Kulesi",cat:"gezi",place:"Belém"},{time:"11:00",title:"Jerónimos Manastırı",cat:"muze",place:"Belém"},{time:"13:00",title:"Pastéis de Belém",cat:"yemek",place:"Rua de Belém"}],
      [{time:"10:00",title:"28 numaralı tramvay",cat:"ulasim",place:"Martim Moniz"},{time:"12:00",title:"Alfama sokakları",cat:"gezi",place:"Alfama"},{time:"18:30",title:"Miradouro da Senhora do Monte",cat:"manzara",place:"Graça"}],
      [{time:"10:00",title:"Sintra ve Pena Sarayı",cat:"gezi",place:"Sintra"},{time:"19:30",title:"Time Out Market",cat:"yemek",place:"Cais do Sodré"}]
    ]},
  porto:{name:{tr:"Porto",en:"Porto"},cc:"pt",iso3:"PRT",cur:"EUR",lat:41.1579,lon:-8.6291,region:"europe",
    plan:[
      [{time:"10:00",title:"Livraria Lello",cat:"gezi",place:"Rua das Carmelitas"},{time:"12:00",title:"Clérigos Kulesi",cat:"manzara",place:"Clérigos"},{time:"19:00",title:"Ribeira kıyısında akşam yemeği",cat:"yemek",place:"Ribeira"}],
      [{time:"10:30",title:"Dom Luís I Köprüsü",cat:"gezi",place:"Ribeira"},{time:"15:00",title:"Vila Nova de Gaia şarap mahzenleri",cat:"yemek",place:"Gaia"}],
      [{time:"11:00",title:"São Bento Garı",cat:"gezi",place:"Praça de Almeida Garrett"},{time:"16:00",title:"Foz do Douro sahili",cat:"manzara",place:"Foz"}]
    ]},
  prag:{name:{tr:"Prag",en:"Prague"},cc:"cz",iso3:"CZE",cur:"CZK",lat:50.0755,lon:14.4378,region:"europe",
    plan:[
      [{time:"09:00",title:"Prag Kalesi",cat:"muze",place:"Hradčany"},{time:"12:30",title:"Aziz Vitus Katedrali",cat:"gezi",place:"Hradčany"},{time:"16:00",title:"Karlův most",cat:"manzara",place:"Vltava"}],
      [{time:"10:00",title:"Eski Şehir Meydanı ve astronomik saat",cat:"gezi",place:"Staroměstské náměstí"},{time:"13:00",title:"Yahudi Mahallesi",cat:"muze",place:"Josefov"}],
      [{time:"10:30",title:"Petřín Tepesi",cat:"manzara",place:"Malá Strana"},{time:"19:00",title:"Lokál birahanesi",cat:"yemek",place:"Dlouhá"}]
    ]},
  viyana:{name:{tr:"Viyana",en:"Vienna"},cc:"at",iso3:"AUT",cur:"EUR",lat:48.2082,lon:16.3738,region:"europe",
    plan:[
      [{time:"09:30",title:"Schönbrunn Sarayı",cat:"muze",place:"Hietzing"},{time:"14:00",title:"Naschmarkt",cat:"yemek",place:"Wieden"}],
      [{time:"10:00",title:"Stephansdom",cat:"gezi",place:"Stephansplatz"},{time:"11:30",title:"Hofburg",cat:"muze",place:"Innere Stadt"},{time:"15:30",title:"Café Central",cat:"yemek",place:"Herrengasse"}],
      [{time:"10:00",title:"Belvedere ve Klimt",cat:"muze",place:"Landstraße"},{time:"17:00",title:"Prater dönme dolabı",cat:"manzara",place:"Leopoldstadt"}]
    ]},
  budapeste:{name:{tr:"Budapeşte",en:"Budapest"},cc:"hu",iso3:"HUN",cur:"HUF",lat:47.4979,lon:19.0402,region:"europe",
    plan:[
      [{time:"10:00",title:"Parlamento Binası",cat:"muze",place:"Kossuth tér"},{time:"13:00",title:"Büyük Merkez Çarşısı",cat:"yemek",place:"Fővám tér"}],
      [{time:"09:30",title:"Buda Kalesi",cat:"gezi",place:"Várhegy"},{time:"11:30",title:"Balıkçı Tabyası",cat:"manzara",place:"Várhegy"},{time:"19:00",title:"Tuna gece turu",cat:"gezi",place:"Tuna"}],
      [{time:"10:00",title:"Széchenyi Kaplıcası",cat:"gezi",place:"Városliget"},{time:"20:00",title:"Szimpla Kert",cat:"yemek",place:"Kazinczy utca"}]
    ]},
  kopenhag:{name:{tr:"Kopenhag",en:"Copenhagen"},cc:"dk",iso3:"DNK",cur:"DKK",lat:55.6761,lon:12.5683,region:"europe",
    plan:[
      [{time:"10:00",title:"Nyhavn",cat:"gezi",place:"Nyhavn"},{time:"12:00",title:"Kanal turu",cat:"ulasim",place:"Nyhavn"},{time:"18:00",title:"Tivoli Bahçeleri",cat:"gezi",place:"Vesterbro"}],
      [{time:"10:00",title:"Rosenborg Sarayı",cat:"muze",place:"Øster Voldgade"},{time:"14:00",title:"Christiania",cat:"gezi",place:"Christianshavn"}],
      [{time:"11:00",title:"Torvehallerne",cat:"yemek",place:"Israels Plads"},{time:"15:00",title:"Rundetaarn",cat:"manzara",place:"Købmagergade"}]
    ]},
  stockholm:{name:{tr:"Stockholm",en:"Stockholm"},cc:"se",iso3:"SWE",cur:"SEK",lat:59.3293,lon:18.0686,region:"europe",
    plan:[
      [{time:"10:00",title:"Gamla Stan",cat:"gezi",place:"Gamla Stan"},{time:"13:00",title:"Kraliyet Sarayı",cat:"muze",place:"Slottsbacken"}],
      [{time:"10:00",title:"Vasa Müzesi",cat:"muze",place:"Djurgården"},{time:"14:00",title:"Skansen",cat:"gezi",place:"Djurgården"}],
      [{time:"11:00",title:"Fotografiska",cat:"muze",place:"Södermalm"},{time:"18:00",title:"Monteliusvägen gün batımı",cat:"manzara",place:"Södermalm"}]
    ]},
  oslo:{name:{tr:"Oslo",en:"Oslo"},cc:"no",iso3:"NOR",cur:"NOK",lat:59.9139,lon:10.7522,region:"europe",
    plan:[
      [{time:"10:00",title:"Opera binasının çatısı",cat:"manzara",place:"Bjørvika"},{time:"12:00",title:"Munch Müzesi",cat:"muze",place:"Bjørvika"}],
      [{time:"10:30",title:"Vigeland Parkı",cat:"gezi",place:"Frogner"},{time:"15:00",title:"Akershus Kalesi",cat:"muze",place:"Sentrum"}],
      [{time:"10:00",title:"Bygdøy müzeleri",cat:"muze",place:"Bygdøy"},{time:"18:00",title:"Aker Brygge",cat:"yemek",place:"Aker Brygge"}]
    ]},
  reykjavik:{name:{tr:"Reykjavik",en:"Reykjavík"},cc:"is",iso3:"ISL",cur:"ISK",lat:64.1466,lon:-21.9426,region:"europe",
    plan:[
      [{time:"10:00",title:"Hallgrímskirkja",cat:"manzara",place:"Skólavörðuholt"},{time:"13:00",title:"Harpa",cat:"gezi",place:"Austurbakki"}],
      [{time:"08:30",title:"Golden Circle turu",cat:"ulasim",place:"Þingvellir"},{time:"14:00",title:"Geysir ve Gullfoss",cat:"manzara",place:"Haukadalur"}],
      [{time:"10:00",title:"Blue Lagoon",cat:"gezi",place:"Grindavík"},{time:"21:00",title:"Kuzey ışıkları turu",cat:"manzara",place:"Reykjavík dışı"}]
    ]},
  dublin:{name:{tr:"Dublin",en:"Dublin"},cc:"ie",iso3:"IRL",cur:"EUR",lat:53.3498,lon:-6.2603,region:"europe",
    plan:[
      [{time:"10:00",title:"Trinity College ve Book of Kells",cat:"muze",place:"College Green"},{time:"14:00",title:"Temple Bar",cat:"gezi",place:"Temple Bar"}],
      [{time:"10:30",title:"Guinness Storehouse",cat:"yemek",place:"St James's Gate"},{time:"15:00",title:"Kilmainham Gaol",cat:"muze",place:"Kilmainham"}],
      [{time:"09:30",title:"Howth sahil yürüyüşü",cat:"manzara",place:"Howth"}]
    ]},
  bruksel:{name:{tr:"Brüksel",en:"Brussels"},cc:"be",iso3:"BEL",cur:"EUR",lat:50.8503,lon:4.3517,region:"europe",
    plan:[
      [{time:"10:00",title:"Grand-Place",cat:"gezi",place:"Grand-Place"},{time:"12:30",title:"Waffle ve çikolata turu",cat:"yemek",place:"Galeries Royales"},{time:"15:00",title:"Manneken Pis",cat:"gezi",place:"Rue de l'Étuve"}],
      [{time:"10:00",title:"Atomium",cat:"manzara",place:"Heysel"},{time:"14:00",title:"Magritte Müzesi",cat:"muze",place:"Mont des Arts"}],
      [{time:"09:00",title:"Brugge günübirlik",cat:"ulasim",place:"Brugge"}]
    ]},
  zurih:{name:{tr:"Zürih",en:"Zurich"},cc:"ch",iso3:"CHE",cur:"CHF",lat:47.3769,lon:8.5417,region:"europe",
    plan:[
      [{time:"10:00",title:"Altstadt ve Grossmünster",cat:"gezi",place:"Altstadt"},{time:"14:00",title:"Zürih Gölü tekne turu",cat:"ulasim",place:"Bürkliplatz"}],
      [{time:"10:00",title:"Kunsthaus Zürich",cat:"muze",place:"Heimplatz"},{time:"16:00",title:"Lindenhof",cat:"manzara",place:"Lindenhof"}],
      [{time:"09:00",title:"Uetliberg",cat:"manzara",place:"Uetliberg"}]
    ]},
  varsova:{name:{tr:"Varşova",en:"Warsaw"},cc:"pl",iso3:"POL",cur:"PLN",lat:52.2297,lon:21.0122,region:"europe",
    plan:[
      [{time:"10:00",title:"Eski Şehir",cat:"gezi",place:"Stare Miasto"},{time:"13:00",title:"Kraliyet Şatosu",cat:"muze",place:"Plac Zamkowy"}],
      [{time:"10:00",title:"Varşova Ayaklanması Müzesi",cat:"muze",place:"Wola"},{time:"15:00",title:"Łazienki Parkı",cat:"gezi",place:"Śródmieście"}],
      [{time:"11:00",title:"POLIN Müzesi",cat:"muze",place:"Muranów"},{time:"18:00",title:"Kültür ve Bilim Sarayı",cat:"manzara",place:"Śródmieście"}]
    ]},
  krakow:{name:{tr:"Krakow",en:"Kraków"},cc:"pl",iso3:"POL",cur:"PLN",lat:50.0647,lon:19.945,region:"europe",
    plan:[
      [{time:"10:00",title:"Rynek Główny",cat:"gezi",place:"Stare Miasto"},{time:"12:00",title:"Wawel Kalesi",cat:"muze",place:"Wawel"}],
      [{time:"09:00",title:"Wieliczka Tuz Madeni",cat:"gezi",place:"Wieliczka"},{time:"17:00",title:"Kazimierz",cat:"yemek",place:"Kazimierz"}],
      [{time:"08:00",title:"Auschwitz-Birkenau Anıtı",cat:"muze",place:"Oświęcim"}]
    ]},
  dubrovnik:{name:{tr:"Dubrovnik",en:"Dubrovnik"},cc:"hr",iso3:"HRV",cur:"EUR",lat:42.6507,lon:18.0944,region:"europe",
    plan:[
      [{time:"08:30",title:"Sur yürüyüşü",cat:"manzara",place:"Stari Grad"},{time:"12:00",title:"Stradun",cat:"gezi",place:"Stari Grad"}],
      [{time:"10:00",title:"Srđ teleferiği",cat:"manzara",place:"Srđ"},{time:"15:00",title:"Banje plajı",cat:"gezi",place:"Ploče"}],
      [{time:"09:30",title:"Lokrum adası",cat:"ulasim",place:"Lokrum"}]
    ]},
  floransa:{name:{tr:"Floransa",en:"Florence"},cc:"it",iso3:"ITA",cur:"EUR",lat:43.7696,lon:11.2558,region:"europe",
    plan:[
      [{time:"09:00",title:"Duomo ve Brunelleschi kubbesi",cat:"gezi",place:"Piazza del Duomo"},{time:"14:00",title:"Uffizi Galerisi",cat:"muze",place:"Piazzale degli Uffizi"}],
      [{time:"10:00",title:"Accademia ve Davut heykeli",cat:"muze",place:"Via Ricasoli"},{time:"13:00",title:"Mercato Centrale",cat:"yemek",place:"San Lorenzo"},{time:"18:30",title:"Piazzale Michelangelo",cat:"manzara",place:"Oltrarno"}],
      [{time:"10:00",title:"Ponte Vecchio",cat:"gezi",place:"Arno"},{time:"12:00",title:"Boboli Bahçeleri",cat:"gezi",place:"Pitti"}]
    ]},
  venedik:{name:{tr:"Venedik",en:"Venice"},cc:"it",iso3:"ITA",cur:"EUR",lat:45.4408,lon:12.3155,region:"europe",
    plan:[
      [{time:"09:00",title:"San Marco Bazilikası",cat:"gezi",place:"Piazza San Marco"},{time:"11:00",title:"Doçlar Sarayı",cat:"muze",place:"Piazza San Marco"},{time:"17:00",title:"Gondol turu",cat:"ulasim",place:"Bacino Orseolo"}],
      [{time:"10:00",title:"Rialto Köprüsü ve pazar",cat:"gezi",place:"Rialto"},{time:"15:00",title:"Peggy Guggenheim",cat:"muze",place:"Dorsoduro"}],
      [{time:"10:00",title:"Murano ve Burano",cat:"ulasim",place:"Fondamente Nove"}]
    ]},
  izmir:{name:{tr:"İzmir",en:"İzmir"},cc:"tr",iso3:"TUR",cur:"TRY",lat:38.4237,lon:27.1428,region:"turkey",
    plan:[
      [{time:"10:00",title:"Kemeraltı Çarşısı",cat:"gezi",place:"Konak"},{time:"13:00",title:"Kordon",cat:"yemek",place:"Alsancak"},{time:"18:30",title:"Asansör",cat:"manzara",place:"Karataş"}],
      [{time:"09:00",title:"Efes Antik Kenti",cat:"muze",place:"Selçuk"},{time:"15:00",title:"Şirince",cat:"gezi",place:"Selçuk"}],
      [{time:"10:00",title:"Alaçatı",cat:"gezi",place:"Çeşme"},{time:"17:00",title:"Çeşme Kalesi",cat:"muze",place:"Çeşme"}]
    ]},
  ankara:{name:{tr:"Ankara",en:"Ankara"},cc:"tr",iso3:"TUR",cur:"TRY",lat:39.9334,lon:32.8597,region:"turkey",
    plan:[
      [{time:"10:00",title:"Anıtkabir",cat:"muze",place:"Çankaya"},{time:"14:00",title:"Anadolu Medeniyetleri Müzesi",cat:"muze",place:"Ulus"}],
      [{time:"10:00",title:"Ankara Kalesi",cat:"manzara",place:"Altındağ"},{time:"13:00",title:"Hamamönü",cat:"yemek",place:"Altındağ"}],
      [{time:"11:00",title:"Atakule",cat:"manzara",place:"Çankaya"},{time:"16:00",title:"Gençlik Parkı",cat:"gezi",place:"Ulus"}]
    ]},
  mardin:{name:{tr:"Mardin",en:"Mardin"},cc:"tr",iso3:"TUR",cur:"TRY",lat:37.3212,lon:40.7245,region:"turkey",
    plan:[
      [{time:"10:00",title:"Zinciriye Medresesi",cat:"muze",place:"Artuklu"},{time:"13:00",title:"Mardin Çarşısı",cat:"gezi",place:"Artuklu"},{time:"18:00",title:"Mezopotamya ovasında gün batımı",cat:"manzara",place:"Artuklu"}],
      [{time:"09:30",title:"Deyrulzafaran Manastırı",cat:"muze",place:"Artuklu"},{time:"15:00",title:"Dara Antik Kenti",cat:"muze",place:"Oğuz"}],
      [{time:"10:00",title:"Midyat Taş Evleri",cat:"gezi",place:"Midyat"}]
    ]},
  trabzon:{name:{tr:"Trabzon",en:"Trabzon"},cc:"tr",iso3:"TUR",cur:"TRY",lat:41.0027,lon:39.7168,region:"turkey",
    plan:[
      [{time:"09:00",title:"Sümela Manastırı",cat:"muze",place:"Maçka"},{time:"16:00",title:"Boztepe",cat:"manzara",place:"Ortahisar"}],
      [{time:"09:00",title:"Uzungöl",cat:"manzara",place:"Çaykara"}],
      [{time:"10:00",title:"Ayasofya Camii",cat:"muze",place:"Ortahisar"},{time:"13:00",title:"Akçaabat köftesi",cat:"yemek",place:"Akçaabat"}]
    ]},
  newyork:{name:{tr:"New York",en:"New York"},cc:"us",iso3:"USA",cur:"USD",lat:40.7128,lon:-74.006,region:"americas",
    plan:[
      [{time:"09:00",title:"Central Park",cat:"gezi",place:"Manhattan"},{time:"13:00",title:"The Met",cat:"muze",place:"Fifth Avenue"},{time:"19:00",title:"Times Square",cat:"gezi",place:"Midtown"}],
      [{time:"09:30",title:"Özgürlük Heykeli ve Ellis Island",cat:"gezi",place:"Battery Park"},{time:"15:00",title:"Brooklyn Köprüsü",cat:"manzara",place:"DUMBO"}],
      [{time:"10:00",title:"High Line",cat:"gezi",place:"Chelsea"},{time:"13:00",title:"Chelsea Market",cat:"yemek",place:"Chelsea"},{time:"18:00",title:"Top of the Rock",cat:"manzara",place:"Rockefeller Center"}]
    ]},
  sanfrancisco:{name:{tr:"San Francisco",en:"San Francisco"},cc:"us",iso3:"USA",cur:"USD",lat:37.7749,lon:-122.4194,region:"americas",
    plan:[
      [{time:"09:30",title:"Golden Gate Köprüsü",cat:"manzara",place:"Presidio"},{time:"14:00",title:"Fisherman's Wharf",cat:"yemek",place:"North Beach"}],
      [{time:"09:00",title:"Alcatraz",cat:"muze",place:"Pier 33"},{time:"15:00",title:"Lombard Street",cat:"gezi",place:"Russian Hill"}],
      [{time:"10:00",title:"Teleferik",cat:"ulasim",place:"Powell Street"},{time:"14:00",title:"Mission District",cat:"gezi",place:"Mission"}]
    ]},
  toronto:{name:{tr:"Toronto",en:"Toronto"},cc:"ca",iso3:"CAN",cur:"CAD",lat:43.6532,lon:-79.3832,region:"americas",
    plan:[
      [{time:"10:00",title:"CN Tower",cat:"manzara",place:"Downtown"},{time:"14:00",title:"St. Lawrence Market",cat:"yemek",place:"Old Town"}],
      [{time:"09:00",title:"Niagara Şelalesi",cat:"manzara",place:"Niagara Falls"}],
      [{time:"11:00",title:"Distillery District",cat:"gezi",place:"Distillery District"},{time:"15:00",title:"Royal Ontario Museum",cat:"muze",place:"Bloor Street"}]
    ]},
  meksikosehri:{name:{tr:"Meksiko",en:"Mexico City"},cc:"mx",iso3:"MEX",cur:"MXN",lat:19.4326,lon:-99.1332,region:"americas",
    plan:[
      [{time:"10:00",title:"Zócalo ve Templo Mayor",cat:"muze",place:"Centro Histórico"},{time:"14:00",title:"Palacio de Bellas Artes",cat:"gezi",place:"Centro"}],
      [{time:"09:00",title:"Teotihuacan piramitleri",cat:"muze",place:"Teotihuacan"}],
      [{time:"10:00",title:"Frida Kahlo Müzesi",cat:"muze",place:"Coyoacán"},{time:"14:00",title:"Xochimilco kanalları",cat:"ulasim",place:"Xochimilco"}]
    ]},
  rio:{name:{tr:"Rio de Janeiro",en:"Rio de Janeiro"},cc:"br",iso3:"BRA",cur:"BRL",lat:-22.9068,lon:-43.1729,region:"americas",
    plan:[
      [{time:"09:00",title:"Kurtarıcı İsa Heykeli",cat:"manzara",place:"Corcovado"},{time:"15:00",title:"Copacabana",cat:"gezi",place:"Copacabana"}],
      [{time:"10:00",title:"Şeker Somunu Dağı",cat:"manzara",place:"Urca"},{time:"16:00",title:"Ipanema gün batımı",cat:"manzara",place:"Arpoador"}],
      [{time:"10:30",title:"Selarón Merdivenleri",cat:"gezi",place:"Lapa"},{time:"20:00",title:"Lapa'da samba",cat:"gezi",place:"Lapa"}]
    ]},
  buenosaires:{name:{tr:"Buenos Aires",en:"Buenos Aires"},cc:"ar",iso3:"ARG",cur:"ARS",lat:-34.6037,lon:-58.3816,region:"americas",
    plan:[
      [{time:"10:00",title:"Plaza de Mayo",cat:"gezi",place:"Monserrat"},{time:"14:00",title:"La Boca ve Caminito",cat:"gezi",place:"La Boca"}],
      [{time:"10:00",title:"Recoleta Mezarlığı",cat:"gezi",place:"Recoleta"},{time:"20:30",title:"Tango gösterisi",cat:"gezi",place:"San Telmo"}],
      [{time:"11:00",title:"El Ateneo kitapçısı",cat:"gezi",place:"Avenida Santa Fe"},{time:"20:00",title:"Parrilla akşam yemeği",cat:"yemek",place:"Palermo"}]
    ]},
  cusco:{name:{tr:"Cusco",en:"Cusco"},cc:"pe",iso3:"PER",cur:"PEN",lat:-13.532,lon:-71.9675,region:"americas",
    plan:[
      [{time:"10:00",title:"Plaza de Armas",cat:"gezi",place:"Centro"},{time:"14:00",title:"Qorikancha",cat:"muze",place:"Centro"}],
      [{time:"06:00",title:"Machu Picchu",cat:"muze",place:"Aguas Calientes"}],
      [{time:"09:00",title:"Kutsal Vadi",cat:"manzara",place:"Pisac"}]
    ]},
  seul:{name:{tr:"Seul",en:"Seoul"},cc:"kr",iso3:"KOR",cur:"KRW",lat:37.5665,lon:126.978,region:"asia",
    plan:[
      [{time:"09:30",title:"Gyeongbokgung Sarayı",cat:"muze",place:"Jongno"},{time:"13:00",title:"Bukchon Hanok Köyü",cat:"gezi",place:"Jongno"}],
      [{time:"11:00",title:"Myeongdong sokak yemekleri",cat:"yemek",place:"Jung-gu"},{time:"18:00",title:"N Seoul Tower",cat:"manzara",place:"Namsan"}],
      [{time:"10:00",title:"Gangnam ve COEX",cat:"gezi",place:"Gangnam"},{time:"19:00",title:"Hongdae",cat:"gezi",place:"Mapo"}]
    ]},
  pekin:{name:{tr:"Pekin",en:"Beijing"},cc:"cn",iso3:"CHN",cur:"CNY",lat:39.9042,lon:116.4074,region:"asia",
    plan:[
      [{time:"08:30",title:"Yasak Şehir",cat:"muze",place:"Dongcheng"},{time:"14:00",title:"Tiananmen Meydanı",cat:"gezi",place:"Dongcheng"}],
      [{time:"07:30",title:"Çin Seddi, Mutianyu",cat:"manzara",place:"Huairou"}],
      [{time:"09:00",title:"Cennet Tapınağı",cat:"muze",place:"Dongcheng"},{time:"15:00",title:"Hutong turu",cat:"gezi",place:"Shichahai"}]
    ]},
  hongkong:{name:{tr:"Hong Kong",en:"Hong Kong"},cc:"hk",iso3:"HKG",cur:"HKD",lat:22.3193,lon:114.1694,region:"asia",
    plan:[
      [{time:"10:00",title:"Victoria Tepesi",cat:"manzara",place:"The Peak"},{time:"14:00",title:"Star Ferry",cat:"ulasim",place:"Tsim Sha Tsui"},{time:"20:00",title:"Symphony of Lights",cat:"manzara",place:"Victoria Harbour"}],
      [{time:"10:00",title:"Tian Tan Buddha",cat:"gezi",place:"Lantau"},{time:"19:00",title:"Temple Street Gece Pazarı",cat:"yemek",place:"Yau Ma Tei"}],
      [{time:"11:00",title:"Dim sum",cat:"yemek",place:"Central"}]
    ]},
  bangkok:{name:{tr:"Bangkok",en:"Bangkok"},cc:"th",iso3:"THA",cur:"THB",lat:13.7563,lon:100.5018,region:"asia",
    plan:[
      [{time:"09:00",title:"Büyük Saray",cat:"muze",place:"Phra Nakhon"},{time:"13:00",title:"Wat Pho",cat:"gezi",place:"Phra Nakhon"},{time:"17:30",title:"Wat Arun",cat:"manzara",place:"Thonburi"}],
      [{time:"09:00",title:"Chatuchak Pazarı",cat:"gezi",place:"Chatuchak"},{time:"19:00",title:"Yaowarat sokak yemekleri",cat:"yemek",place:"Chinatown"}],
      [{time:"08:00",title:"Damnoen Saduak yüzen pazar",cat:"ulasim",place:"Ratchaburi"}]
    ]},
  singapur:{name:{tr:"Singapur",en:"Singapore"},cc:"sg",iso3:"SGP",cur:"SGD",lat:1.3521,lon:103.8198,region:"asia",
    plan:[
      [{time:"10:00",title:"Gardens by the Bay",cat:"gezi",place:"Marina Bay"},{time:"19:30",title:"Marina Bay Sands",cat:"manzara",place:"Marina Bay"}],
      [{time:"11:00",title:"Maxwell Food Centre",cat:"yemek",place:"Chinatown"},{time:"14:00",title:"Little India",cat:"gezi",place:"Little India"}],
      [{time:"10:00",title:"Sentosa",cat:"gezi",place:"Sentosa"}]
    ]},
  bali:{name:{tr:"Bali (Ubud)",en:"Bali (Ubud)"},cc:"id",iso3:"IDN",cur:"IDR",lat:-8.5069,lon:115.2625,region:"asia",
    plan:[
      [{time:"09:00",title:"Tegallalang pirinç terasları",cat:"manzara",place:"Tegallalang"},{time:"14:00",title:"Maymun Ormanı",cat:"gezi",place:"Ubud"}],
      [{time:"09:00",title:"Tirta Empul",cat:"gezi",place:"Tampaksiring"},{time:"17:00",title:"Tanah Lot gün batımı",cat:"manzara",place:"Tabanan"}],
      [{time:"10:00",title:"Ubud Sarayı ve pazar",cat:"gezi",place:"Ubud"}]
    ]},
  hanoi:{name:{tr:"Hanoi",en:"Hanoi"},cc:"vn",iso3:"VNM",cur:"VND",lat:21.0278,lon:105.8342,region:"asia",
    plan:[
      [{time:"09:00",title:"Hoàn Kiếm Gölü",cat:"gezi",place:"Hoàn Kiếm"},{time:"12:00",title:"Eski Mahalle'de phở",cat:"yemek",place:"Old Quarter"}],
      [{time:"07:30",title:"Ha Long Körfezi turu",cat:"ulasim",place:"Hạ Long"}],
      [{time:"09:00",title:"Edebiyat Tapınağı",cat:"muze",place:"Đống Đa"},{time:"15:00",title:"Tren Sokağı",cat:"gezi",place:"Hoàn Kiếm"}]
    ]},
  dubai:{name:{tr:"Dubai",en:"Dubai"},cc:"ae",iso3:"ARE",cur:"AED",lat:25.2048,lon:55.2708,region:"asia",
    plan:[
      [{time:"10:00",title:"Burj Khalifa",cat:"manzara",place:"Downtown"},{time:"19:00",title:"Dubai Fountain",cat:"gezi",place:"Downtown"}],
      [{time:"10:00",title:"Al Fahidi ve Dubai Creek",cat:"gezi",place:"Bur Dubai"},{time:"13:00",title:"Baharat ve altın çarşısı",cat:"gezi",place:"Deira"}],
      [{time:"15:00",title:"Çöl safarisi",cat:"gezi",place:"Lahbab"}]
    ]},
  tiflis:{name:{tr:"Tiflis",en:"Tbilisi"},cc:"ge",iso3:"GEO",cur:"GEL",lat:41.7151,lon:44.8271,region:"asia",
    plan:[
      [{time:"10:00",title:"Narikala Kalesi",cat:"manzara",place:"Eski Şehir"},{time:"13:00",title:"Kükürt hamamları",cat:"gezi",place:"Abanotubani"}],
      [{time:"10:00",title:"Mtskheta",cat:"muze",place:"Mtskheta"},{time:"19:00",title:"Gürcü sofrası",cat:"yemek",place:"Sololaki"}],
      [{time:"11:00",title:"Rustaveli Caddesi",cat:"gezi",place:"Mtatsminda"},{time:"16:00",title:"Barış Köprüsü",cat:"gezi",place:"Eski Şehir"}]
    ]},
  baku:{name:{tr:"Bakü",en:"Baku"},cc:"az",iso3:"AZE",cur:"AZN",lat:40.4093,lon:49.8671,region:"asia",
    plan:[
      [{time:"10:00",title:"İçerişehir",cat:"gezi",place:"İçerişehir"},{time:"12:00",title:"Kız Kalesi",cat:"muze",place:"İçerişehir"}],
      [{time:"10:00",title:"Haydar Aliyev Merkezi",cat:"muze",place:"Narimanov"},{time:"19:00",title:"Alev Kuleleri",cat:"manzara",place:"Bayıl"}],
      [{time:"10:00",title:"Gobustan kaya resimleri",cat:"muze",place:"Gobustan"},{time:"15:00",title:"Yanar Dağ",cat:"manzara",place:"Absheron"}]
    ]},
  kapstadt:{name:{tr:"Cape Town",en:"Cape Town"},cc:"za",iso3:"ZAF",cur:"ZAR",lat:-33.9249,lon:18.4241,region:"africa",
    plan:[
      [{time:"08:30",title:"Masa Dağı",cat:"manzara",place:"Table Mountain"},{time:"15:00",title:"V&A Waterfront",cat:"gezi",place:"Waterfront"}],
      [{time:"09:00",title:"Ümit Burnu",cat:"manzara",place:"Cape Point"},{time:"13:00",title:"Boulders Beach penguenleri",cat:"gezi",place:"Simon's Town"}],
      [{time:"10:00",title:"Bo-Kaap",cat:"gezi",place:"Bo-Kaap"},{time:"14:00",title:"Kirstenbosch",cat:"gezi",place:"Newlands"}]
    ]},
  zanzibar:{name:{tr:"Zanzibar",en:"Zanzibar"},cc:"tz",iso3:"TZA",cur:"TZS",lat:-6.1659,lon:39.2026,region:"africa",
    plan:[
      [{time:"10:00",title:"Stone Town",cat:"gezi",place:"Stone Town"},{time:"18:00",title:"Forodhani gece pazarı",cat:"yemek",place:"Stone Town"}],
      [{time:"09:00",title:"Baharat çiftliği",cat:"gezi",place:"Kizimbani"},{time:"15:00",title:"Nungwi plajı",cat:"manzara",place:"Nungwi"}],
      [{time:"09:00",title:"Mnemba atolü",cat:"ulasim",place:"Matemwe"}]
    ]},
  sidney:{name:{tr:"Sidney",en:"Sydney"},cc:"au",iso3:"AUS",cur:"AUD",lat:-33.8688,lon:151.2093,region:"oceania",
    plan:[
      [{time:"10:00",title:"Opera Binası",cat:"gezi",place:"Bennelong Point"},{time:"14:00",title:"Harbour Bridge tırmanışı",cat:"manzara",place:"The Rocks"}],
      [{time:"10:00",title:"Bondi'den Coogee'ye yürüyüş",cat:"manzara",place:"Bondi"},{time:"18:00",title:"Darling Harbour",cat:"yemek",place:"Darling Harbour"}],
      [{time:"09:00",title:"Blue Mountains",cat:"manzara",place:"Katoomba"}]
    ]},
  queenstown:{name:{tr:"Queenstown",en:"Queenstown"},cc:"nz",iso3:"NZL",cur:"NZD",lat:-45.0312,lon:168.6626,region:"oceania",
    plan:[
      [{time:"10:00",title:"Skyline gondol",cat:"manzara",place:"Bob's Peak"},{time:"17:00",title:"Wakatipu Gölü",cat:"gezi",place:"Queenstown"}],
      [{time:"07:00",title:"Milford Sound",cat:"manzara",place:"Fiordland"}],
      [{time:"10:00",title:"Arrowtown",cat:"gezi",place:"Arrowtown"},{time:"14:00",title:"Kawarau Köprüsü",cat:"gezi",place:"Gibbston"}]
    ]}
};
