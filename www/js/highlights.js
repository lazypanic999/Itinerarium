/* Must-see places per city. Each row: [English Wikipedia title, Turkish name or '', category, badges].
   Badges: 'unesco' = UNESCO World Heritage Site (or part of one), 'wonder' = New 7 Wonders of the World.
   Photos and descriptions are loaded from Wikipedia when shown. */
const HIGHLIGHTS = {
  roma: [['Colosseum', 'Kolezyum', 'muze', ['unesco', 'wonder']], ['Pantheon, Rome', 'Pantheon', 'muze', ['unesco']], ['Trevi Fountain', 'Trevi Çeşmesi', 'gezi', ['unesco']], ['Vatican Museums', 'Vatikan Müzeleri', 'muze', ['unesco']], ['St. Peter\'s Basilica', 'Aziz Petrus Bazilikası', 'gezi', ['unesco']], ['Roman Forum', 'Forum Romanum', 'muze', ['unesco']], ['Trastevere', '', 'yemek', []], ['Galleria Borghese', 'Borghese Galerisi', 'muze', []]],
  milano: [['Milan Cathedral', 'Duomo di Milano', 'gezi', []], ['The Last Supper (Leonardo)', 'Son Akşam Yemeği', 'muze', ['unesco']], ['Galleria Vittorio Emanuele II', '', 'gezi', []], ['Castello Sforzesco', 'Sforza Kalesi', 'muze', []], ['Navigli', '', 'yemek', []], ['Pinacoteca di Brera', 'Brera Pinakoteki', 'muze', []]],
  napoli: [['Pompeii', 'Pompeii', 'muze', ['unesco']], ['Mount Vesuvius', 'Vezüv', 'manzara', []], ['National Archaeological Museum, Naples', 'Ulusal Arkeoloji Müzesi', 'muze', []], ['Spaccanapoli', '', 'gezi', ['unesco']], ['Castel dell\'Ovo', '', 'manzara', []], ['Amalfi Coast', 'Amalfi Kıyısı', 'manzara', ['unesco']]],
  paris: [['Eiffel Tower', 'Eyfel Kulesi', 'manzara', ['unesco']], ['Louvre', 'Louvre Müzesi', 'muze', ['unesco']], ['Musée d\'Orsay', 'Orsay Müzesi', 'muze', []], ['Notre-Dame de Paris', 'Notre-Dame', 'gezi', ['unesco']], ['Sacré-Cœur, Paris', 'Sacré-Cœur', 'manzara', []], ['Sainte-Chapelle', '', 'gezi', ['unesco']], ['Palace of Versailles', 'Versay Sarayı', 'muze', ['unesco']]],
  monako: [['Monte Carlo Casino', 'Monte Carlo Kumarhanesi', 'gezi', []], ['Prince\'s Palace of Monaco', 'Prens Sarayı', 'muze', []], ['Oceanographic Museum', 'Oşinografi Müzesi', 'muze', []], ['Jardin Exotique de Monaco', 'Egzotik Bahçe', 'manzara', []], ['Circuit de Monaco', 'Monako Pisti', 'gezi', []]],
  strazburg: [['Strasbourg Cathedral', 'Strazburg Katedrali', 'gezi', ['unesco']], ['Petite France', '', 'gezi', ['unesco']], ['Barrage Vauban', '', 'manzara', []], ['Palais Rohan, Strasbourg', 'Rohan Sarayı', 'muze', []], ['European Parliament', 'Avrupa Parlamentosu', 'gezi', []]],
  tokyo: [['Sensō-ji', 'Sensō-ji Tapınağı', 'gezi', []], ['Shibuya Crossing', 'Shibuya Kavşağı', 'gezi', []], ['Meiji Shrine', 'Meiji Tapınağı', 'gezi', []], ['Tokyo Skytree', '', 'manzara', []], ['Tsukiji fish market', 'Tsukiji Pazarı', 'yemek', []], ['TeamLab Planets', '', 'muze', []], ['Shinjuku Gyo-en', '', 'gezi', []]],
  osaka: [['Osaka Castle', 'Osaka Kalesi', 'muze', []], ['Dōtonbori', '', 'yemek', []], ['Universal Studios Japan', '', 'gezi', []], ['Kuromon Market', 'Kuromon Pazarı', 'yemek', []], ['Umeda Sky Building', '', 'manzara', []], ['Shitennō-ji', '', 'gezi', []]],
  kyoto: [['Fushimi Inari-taisha', 'Fushimi Inari', 'gezi', []], ['Kinkaku-ji', 'Kinkaku-ji', 'gezi', ['unesco']], ['Kiyomizu-dera', '', 'manzara', ['unesco']], ['Arashiyama', '', 'manzara', []], ['Gion', '', 'gezi', []], ['Ryōan-ji', '', 'gezi', ['unesco']], ['Nishiki Market', 'Nishiki Pazarı', 'yemek', []]],
  istanbul: [['Hagia Sophia', 'Ayasofya', 'muze', ['unesco']], ['Topkapı Palace', 'Topkapı Sarayı', 'muze', ['unesco']], ['Sultan Ahmed Mosque', 'Sultanahmet Camii', 'gezi', ['unesco']], ['Basilica Cistern', 'Yerebatan Sarnıcı', 'muze', ['unesco']], ['Grand Bazaar', 'Kapalıçarşı', 'gezi', []], ['Galata Tower', 'Galata Kulesi', 'manzara', []], ['Süleymaniye Mosque', 'Süleymaniye Camii', 'gezi', ['unesco']], ['Dolmabahçe Palace', 'Dolmabahçe Sarayı', 'muze', []]],
  antalya: [['Kaleiçi', '', 'gezi', []], ['Düden Falls', 'Düden Şelalesi', 'manzara', []], ['Aspendos', '', 'muze', []], ['Antalya Museum', 'Antalya Müzesi', 'muze', []], ['Konyaaltı Beach', 'Konyaaltı Plajı', 'manzara', []], ['Termessos', '', 'muze', []]],
  kapadokya: [['Göreme National Park', 'Göreme Açık Hava Müzesi', 'muze', ['unesco']], ['Derinkuyu underground city', 'Derinkuyu Yeraltı Şehri', 'muze', ['unesco']], ['Uçhisar', 'Uçhisar Kalesi', 'manzara', []], ['Ihlara Valley', 'Ihlara Vadisi', 'manzara', []], ['Love Valley', 'Aşıklar Vadisi', 'manzara', []], ['Avanos', '', 'gezi', []]],
  barcelona: [['Sagrada Família', 'Sagrada Família', 'gezi', ['unesco']], ['Park Güell', '', 'manzara', ['unesco']], ['Casa Batlló', '', 'muze', ['unesco']], ['Casa Milà', 'La Pedrera', 'muze', ['unesco']], ['La Boqueria', 'La Boqueria Pazarı', 'yemek', []], ['Gothic Quarter, Barcelona', 'Gotik Mahalle', 'gezi', []], ['Montjuïc', '', 'manzara', []]],
  madrid: [['Museo del Prado', 'Prado Müzesi', 'muze', ['unesco']], ['Royal Palace of Madrid', 'Kraliyet Sarayı', 'muze', []], ['Retiro Park', 'Retiro Parkı', 'gezi', ['unesco']], ['Plaza Mayor, Madrid', 'Plaza Mayor', 'gezi', []], ['Museo Reina Sofía', 'Reina Sofía Müzesi', 'muze', []], ['Mercado de San Miguel', 'San Miguel Pazarı', 'yemek', []]],
  sevilla: [['Alcázar of Seville', 'Sevilla Alcázarı', 'muze', ['unesco']], ['Seville Cathedral', 'Sevilla Katedrali', 'gezi', ['unesco']], ['Giralda', '', 'manzara', ['unesco']], ['Plaza de España, Seville', 'İspanya Meydanı', 'gezi', []], ['Metropol Parasol', 'Las Setas', 'manzara', []], ['Triana, Seville', 'Triana', 'yemek', []]],
  londra: [['British Museum', 'British Museum', 'muze', []], ['Tower of London', 'Londra Kulesi', 'muze', ['unesco']], ['Palace of Westminster', 'Westminster Sarayı', 'gezi', ['unesco']], ['Tower Bridge', '', 'manzara', []], ['Borough Market', 'Borough Pazarı', 'yemek', []], ['National Gallery', '', 'muze', []], ['London Eye', '', 'manzara', []]],
  manchester: [['Old Trafford', '', 'gezi', []], ['Etihad Stadium', '', 'gezi', []], ['Science and Industry Museum', 'Bilim ve Sanayi Müzesi', 'muze', []], ['John Rylands Library', 'John Rylands Kütüphanesi', 'muze', []], ['Northern Quarter, Manchester', 'Northern Quarter', 'yemek', []]],
  edinburgh: [['Edinburgh Castle', 'Edinburgh Kalesi', 'muze', ['unesco']], ['Royal Mile', '', 'gezi', ['unesco']], ['Arthur\'s Seat', '', 'manzara', []], ['Calton Hill', '', 'manzara', ['unesco']], ['National Museum of Scotland', 'İskoçya Ulusal Müzesi', 'muze', []], ['Holyrood Palace', 'Holyrood Sarayı', 'muze', []]],
  kahire: [['Giza pyramid complex', 'Gize Piramitleri', 'muze', ['unesco']], ['Great Sphinx of Giza', 'Büyük Sfenks', 'muze', ['unesco']], ['Grand Egyptian Museum', 'Büyük Mısır Müzesi', 'muze', []], ['Khan el-Khalili', 'Han el-Halili', 'gezi', ['unesco']], ['Cairo Citadel', 'Kahire Kalesi', 'manzara', ['unesco']], ['Al-Azhar Mosque', 'Ezher Camii', 'gezi', ['unesco']]],
  luksor: [['Karnak', 'Karnak Tapınağı', 'muze', ['unesco']], ['Valley of the Kings', 'Krallar Vadisi', 'muze', ['unesco']], ['Luxor Temple', 'Luksor Tapınağı', 'muze', ['unesco']], ['Mortuary Temple of Hatshepsut', 'Hatşepsut Tapınağı', 'muze', ['unesco']], ['Colossi of Memnon', 'Memnon Heykelleri', 'manzara', ['unesco']]],
  iskenderiye: [['Bibliotheca Alexandrina', 'İskenderiye Kütüphanesi', 'muze', []], ['Citadel of Qaitbay', 'Kayıtbay Kalesi', 'manzara', []], ['Catacombs of Kom El Shoqafa', 'Kom el-Şukafa Katakombları', 'muze', []], ['Montaza Palace', 'Montaza Sarayı', 'gezi', []], ['Pompey\'s Pillar (column)', 'Pompeius Sütunu', 'muze', []]],
  atina: [['Acropolis of Athens', 'Akropolis', 'muze', ['unesco']], ['Parthenon', 'Parthenon', 'muze', ['unesco']], ['Acropolis Museum', 'Akropolis Müzesi', 'muze', []], ['Plaka', '', 'yemek', []], ['Ancient Agora of Athens', 'Antik Agora', 'muze', []], ['Lycabettus', 'Likavitos Tepesi', 'manzara', []], ['Temple of Poseidon, Sounion', 'Sounion Poseidon Tapınağı', 'manzara', []]],
  santorini: [['Oia, Greece', 'Oia', 'manzara', []], ['Fira', '', 'gezi', []], ['Akrotiri (prehistoric city)', 'Akrotiri', 'muze', []], ['Red Beach (Santorini)', 'Kırmızı Plaj', 'manzara', []], ['Nea Kameni', '', 'manzara', []]],
  mikonos: [['Little Venice (Mykonos)', 'Küçük Venedik', 'manzara', []], ['Windmills of Mykonos', 'Mikonos Yel Değirmenleri', 'manzara', []], ['Delos', '', 'muze', ['unesco']], ['Paraportiani', '', 'gezi', []], ['Paradise Beach (Mykonos)', 'Paradise Plajı', 'gezi', []]],
  amsterdam: [['Rijksmuseum', '', 'muze', []], ['Van Gogh Museum', 'Van Gogh Müzesi', 'muze', []], ['Anne Frank House', 'Anne Frank Evi', 'muze', []], ['Canals of Amsterdam', 'Amsterdam Kanalları', 'gezi', ['unesco']], ['Jordaan', '', 'yemek', []], ['Vondelpark', '', 'gezi', []]],
  zaanseschans: [['Zaanse Schans', '', 'gezi', []], ['Kinderdijk', '', 'manzara', ['unesco']], ['Volendam', '', 'gezi', []], ['Marken', '', 'gezi', []], ['Zaans Museum', 'Zaans Müzesi', 'muze', []]],
  rotterdam: [['Cube houses', 'Küp Evler', 'gezi', []], ['Markthal', '', 'yemek', []], ['Erasmusbrug', 'Erasmus Köprüsü', 'manzara', []], ['Depot Boijmans Van Beuningen', 'Depot Boijmans', 'muze', []], ['Euromast', '', 'manzara', []], ['Kinderdijk', '', 'manzara', ['unesco']]],
  berlin: [['Brandenburg Gate', 'Brandenburg Kapısı', 'gezi', []], ['Museum Island', 'Müzeler Adası', 'muze', ['unesco']], ['East Side Gallery', '', 'gezi', []], ['Reichstag building', 'Reichstag', 'manzara', []], ['Memorial to the Murdered Jews of Europe', 'Holokost Anıtı', 'gezi', []], ['Berlin Wall Memorial', 'Berlin Duvarı Anıtı', 'muze', []]],
  munih: [['Marienplatz', '', 'gezi', []], ['Neuschwanstein Castle', 'Neuschwanstein Şatosu', 'manzara', ['unesco']], ['Englischer Garten', 'İngiliz Bahçesi', 'gezi', []], ['Nymphenburg Palace', 'Nymphenburg Sarayı', 'muze', []], ['Hofbräuhaus am Platzl', 'Hofbräuhaus', 'yemek', []], ['Deutsches Museum', 'Alman Müzesi', 'muze', []]],
  hamburg: [['Elbphilharmonie', '', 'manzara', []], ['Speicherstadt', '', 'gezi', ['unesco']], ['Miniatur Wunderland', '', 'muze', []], ['St. Michael\'s Church, Hamburg', 'St. Michaelis Kilisesi', 'manzara', []], ['Reeperbahn', '', 'gezi', []], ['Hamburger Fischmarkt', 'Balık Pazarı', 'yemek', []]],
  marakes: [['Jemaa el-Fnaa', 'Cema el-Fna Meydanı', 'yemek', ['unesco']], ['Jardin Majorelle', 'Majorelle Bahçesi', 'gezi', []], ['Bahia Palace', 'Bahia Sarayı', 'muze', []], ['Koutoubia Mosque', 'Kutubiye Camii', 'gezi', ['unesco']], ['Ben Youssef Madrasa', 'Ben Yusuf Medresesi', 'muze', ['unesco']], ['Saadian Tombs', 'Saadi Türbeleri', 'muze', ['unesco']]],
  kazablanka: [['Hassan II Mosque', 'II. Hasan Camii', 'gezi', []], ['Corniche (Casablanca)', 'Ain Diab Kordonu', 'manzara', []], ['Old Medina of Casablanca', 'Eski Medine', 'gezi', []], ['Mahkama du Pacha', '', 'muze', []], ['Morocco Mall', '', 'gezi', []]],
  fes: [['Fes el Bali', 'Fes Medinesi', 'gezi', ['unesco']], ['Chouara Tannery', 'Şuara Tabakhanesi', 'gezi', ['unesco']], ['University of al-Qarawiyyin', 'Karaviyyin Üniversitesi', 'muze', ['unesco']], ['Bou Inania Madrasa (Fez)', 'Bu İnaniye Medresesi', 'muze', ['unesco']], ['Bab Bou Jeloud', 'Mavi Kapı', 'gezi', ['unesco']]],
  agra: [['Taj Mahal', 'Tac Mahal', 'muze', ['unesco', 'wonder']], ['Agra Fort', 'Agra Kalesi', 'muze', ['unesco']], ['Fatehpur Sikri', '', 'muze', ['unesco']], ['Tomb of I\'timād-ud-Daulah', 'İtimad-üd-Devle Türbesi', 'muze', []], ['Mehtab Bagh', '', 'manzara', []]],
  yenidelhi: [['Red Fort', 'Kızıl Kale', 'muze', ['unesco']], ['Humayun\'s Tomb', 'Hümayun Türbesi', 'muze', ['unesco']], ['Qutb Minar', 'Kutub Minar', 'muze', ['unesco']], ['India Gate', 'Hindistan Kapısı', 'gezi', []], ['Akshardham (Delhi)', 'Akshardham Tapınağı', 'gezi', []], ['Chandni Chowk', '', 'yemek', []], ['Lotus Temple', 'Lotus Tapınağı', 'gezi', []]],
  mumbai: [['Gateway of India', 'Hindistan Geçidi', 'gezi', []], ['Chhatrapati Shivaji Terminus', 'Chhatrapati Shivaji İstasyonu', 'gezi', ['unesco']], ['Elephanta Caves', 'Elephanta Mağaraları', 'muze', ['unesco']], ['Marine Drive, Mumbai', 'Marine Drive', 'manzara', []], ['Taj Mahal Palace Hotel', 'Taj Mahal Palace', 'gezi', []], ['Dhobi Ghat (Mumbai)', 'Dhobi Ghat', 'gezi', []]],
  lizbon: [['Belém Tower', 'Belém Kulesi', 'muze', ['unesco']], ['Jerónimos Monastery', 'Jerónimos Manastırı', 'muze', ['unesco']], ['Alfama', '', 'gezi', []], ['Lisbon tramway network', 'Lizbon Tramvayı', 'ulasim', []], ['Pena Palace', 'Pena Sarayı', 'manzara', ['unesco']], ['Pastéis de Belém', '', 'yemek', []], ['São Jorge Castle', 'São Jorge Kalesi', 'manzara', []]],
  porto: [['Livraria Lello', '', 'gezi', []], ['Dom Luís I Bridge', 'Dom Luís I Köprüsü', 'manzara', ['unesco']], ['Ribeira (Porto)', 'Ribeira', 'yemek', ['unesco']], ['Clérigos Church', 'Clérigos Kulesi', 'manzara', ['unesco']], ['São Bento railway station', 'São Bento Garı', 'gezi', ['unesco']], ['Port wine', 'Porto Şarabı Mahzenleri', 'yemek', []]],
  prag: [['Charles Bridge', 'Karl Köprüsü', 'gezi', ['unesco']], ['Prague Castle', 'Prag Kalesi', 'muze', ['unesco']], ['Prague astronomical clock', 'Astronomik Saat', 'gezi', ['unesco']], ['Old Town Square', 'Eski Şehir Meydanı', 'gezi', ['unesco']], ['St. Vitus Cathedral', 'Aziz Vitus Katedrali', 'gezi', ['unesco']], ['Josefov', 'Yahudi Mahallesi', 'muze', ['unesco']]],
  viyana: [['Schönbrunn Palace', 'Schönbrunn Sarayı', 'muze', ['unesco']], ['St. Stephen\'s Cathedral, Vienna', 'Stephansdom', 'gezi', ['unesco']], ['Belvedere, Vienna', 'Belvedere Sarayı', 'muze', ['unesco']], ['Vienna State Opera', 'Viyana Devlet Operası', 'gezi', ['unesco']], ['Hofburg', '', 'muze', ['unesco']], ['Naschmarkt', '', 'yemek', []], ['Wiener Riesenrad', 'Prater Dönme Dolabı', 'manzara', []]],
  budapeste: [['Hungarian Parliament Building', 'Macar Parlamentosu', 'gezi', ['unesco']], ['Buda Castle', 'Buda Kalesi', 'muze', ['unesco']], ['Fisherman\'s Bastion', 'Balıkçı Tabyası', 'manzara', ['unesco']], ['Széchenyi thermal bath', 'Széchenyi Kaplıcası', 'gezi', []], ['Chain Bridge (Budapest)', 'Zincir Köprü', 'manzara', ['unesco']], ['Great Market Hall (Budapest)', 'Büyük Merkez Çarşısı', 'yemek', []], ['Szimpla Kert', '', 'yemek', []]],
  kopenhag: [['Nyhavn', '', 'gezi', []], ['Tivoli Gardens', 'Tivoli Bahçeleri', 'gezi', []], ['Rosenborg Castle', 'Rosenborg Şatosu', 'muze', []], ['The Little Mermaid (statue)', 'Küçük Deniz Kızı', 'gezi', []], ['Freetown Christiania', 'Christiania', 'gezi', []], ['Rundetårn', 'Yuvarlak Kule', 'manzara', []]],
  stockholm: [['Gamla stan', 'Gamla Stan', 'gezi', []], ['Vasa Museum', 'Vasa Müzesi', 'muze', []], ['Stockholm Palace', 'Kraliyet Sarayı', 'muze', []], ['Skansen', '', 'gezi', []], ['ABBA The Museum', 'ABBA Müzesi', 'muze', []], ['Drottningholm Palace', 'Drottningholm Sarayı', 'muze', ['unesco']]],
  oslo: [['Oslo Opera House', 'Oslo Opera Binası', 'manzara', []], ['Vigeland installation', 'Vigeland Heykel Parkı', 'gezi', []], ['Munch Museum', 'Munch Müzesi', 'muze', []], ['Akershus Fortress', 'Akershus Kalesi', 'muze', []], ['Fram Museum', 'Fram Müzesi', 'muze', []], ['Holmenkollbakken', 'Holmenkollen', 'manzara', []]],
  reykjavik: [['Hallgrímskirkja', '', 'manzara', []], ['Blue Lagoon (geothermal spa)', 'Blue Lagoon', 'gezi', []], ['Þingvellir', 'Þingvellir Milli Parkı', 'manzara', ['unesco']], ['Gullfoss', '', 'manzara', []], ['Harpa (concert hall)', 'Harpa', 'gezi', []], ['Geysir', '', 'manzara', []]],
  dublin: [['Trinity College Dublin', 'Trinity College', 'muze', []], ['Book of Kells', 'Kells Kitabı', 'muze', []], ['Guinness Storehouse', '', 'yemek', []], ['Temple Bar, Dublin', 'Temple Bar', 'yemek', []], ['Kilmainham Gaol', 'Kilmainham Hapishanesi', 'muze', []], ['Cliffs of Moher', 'Moher Kayalıkları', 'manzara', []]],
  bruksel: [['Grand-Place', '', 'gezi', ['unesco']], ['Atomium', '', 'manzara', []], ['Manneken Pis', '', 'gezi', []], ['Royal Galleries of Saint-Hubert', 'Saint-Hubert Galerileri', 'gezi', []], ['Magritte Museum', 'Magritte Müzesi', 'muze', []], ['Bruges', 'Brugge', 'gezi', ['unesco']]],
  zurih: [['Grossmünster', '', 'gezi', []], ['Lake Zurich', 'Zürih Gölü', 'manzara', []], ['Kunsthaus Zürich', '', 'muze', []], ['Uetliberg', '', 'manzara', []], ['Bahnhofstrasse', '', 'gezi', []], ['Lindt Home of Chocolate', 'Lindt Çikolata Müzesi', 'yemek', []]],
  varsova: [['Warsaw Old Town', 'Varşova Eski Şehir', 'gezi', ['unesco']], ['Royal Castle, Warsaw', 'Kraliyet Şatosu', 'muze', ['unesco']], ['Palace of Culture and Science', 'Kültür ve Bilim Sarayı', 'manzara', []], ['Łazienki Park', 'Łazienki Parkı', 'gezi', []], ['Warsaw Uprising Museum', 'Varşova Ayaklanması Müzesi', 'muze', []], ['POLIN Museum of the History of Polish Jews', 'POLIN Müzesi', 'muze', []]],
  krakow: [['Wawel Castle', 'Wawel Şatosu', 'muze', ['unesco']], ['Main Square, Kraków', 'Rynek Główny', 'gezi', ['unesco']], ['St. Mary\'s Basilica, Kraków', 'Aziz Meryem Bazilikası', 'gezi', ['unesco']], ['Wieliczka Salt Mine', 'Wieliczka Tuz Madeni', 'muze', ['unesco']], ['Kazimierz', '', 'yemek', ['unesco']], ['Auschwitz concentration camp', 'Auschwitz-Birkenau', 'muze', ['unesco']]],
  dubrovnik: [['Walls of Dubrovnik', 'Dubrovnik Surları', 'manzara', ['unesco']], ['Stradun (street)', 'Stradun', 'gezi', ['unesco']], ['Lokrum', '', 'gezi', []], ['Rector\'s Palace, Dubrovnik', 'Rektör Sarayı', 'muze', ['unesco']], ['Fort Lovrijenac', 'Lovrijenac Kalesi', 'manzara', []], ['Srđ', 'Srđ Tepesi', 'manzara', []]],
  floransa: [['Florence Cathedral', 'Floransa Katedrali', 'gezi', ['unesco']], ['Uffizi', 'Uffizi Galerisi', 'muze', ['unesco']], ['Ponte Vecchio', '', 'gezi', ['unesco']], ['Galleria dell\'Accademia', 'Accademia Galerisi', 'muze', ['unesco']], ['Piazzale Michelangelo', '', 'manzara', []], ['Boboli Gardens', 'Boboli Bahçeleri', 'gezi', ['unesco']], ['Mercato Centrale (Florence)', 'Mercato Centrale', 'yemek', []]],
  venedik: [['St Mark\'s Basilica', 'San Marco Bazilikası', 'gezi', ['unesco']], ['Doge\'s Palace', 'Doçlar Sarayı', 'muze', ['unesco']], ['Rialto Bridge', 'Rialto Köprüsü', 'gezi', ['unesco']], ['Grand Canal (Venice)', 'Büyük Kanal', 'ulasim', ['unesco']], ['Burano', '', 'gezi', ['unesco']], ['Peggy Guggenheim Collection', 'Peggy Guggenheim Koleksiyonu', 'muze', []]],
  izmir: [['Ephesus', 'Efes Antik Kenti', 'muze', ['unesco']], ['Kemeraltı', 'Kemeraltı Çarşısı', 'gezi', []], ['İzmir Clock Tower', 'Saat Kulesi', 'gezi', []], ['Asansör (İzmir)', 'Tarihi Asansör', 'manzara', []], ['Alaçatı', '', 'gezi', []], ['Şirince', '', 'yemek', []]],
  ankara: [['Anıtkabir', '', 'muze', []], ['Museum of Anatolian Civilizations', 'Anadolu Medeniyetleri Müzesi', 'muze', []], ['Ankara Castle', 'Ankara Kalesi', 'manzara', []], ['Hamamönü', '', 'yemek', []], ['Atakule', '', 'manzara', []], ['Hacı Bayram Mosque', 'Hacı Bayram Camii', 'gezi', []]],
  mardin: [['Mardin Castle', 'Mardin Kalesi', 'manzara', []], ['Zinciriye Medrese', 'Zinciriye Medresesi', 'muze', []], ['Deyrulzafaran Monastery', 'Deyrulzafaran Manastırı', 'muze', []], ['Kasimiye Medrese', 'Kasımiye Medresesi', 'muze', []], ['Midyat', '', 'gezi', []], ['Dara (Mesopotamia)', 'Dara Antik Kenti', 'muze', []]],
  trabzon: [['Sumela Monastery', 'Sümela Manastırı', 'muze', []], ['Uzungöl', '', 'manzara', []], ['Hagia Sophia, Trabzon', 'Trabzon Ayasofya', 'muze', []], ['Boztepe', '', 'manzara', []], ['Atatürk Pavilion', 'Atatürk Köşkü', 'muze', []]],
  newyork: [['Statue of Liberty', 'Özgürlük Heykeli', 'gezi', ['unesco']], ['Central Park', '', 'gezi', []], ['Metropolitan Museum of Art', 'The Met', 'muze', []], ['Empire State Building', '', 'manzara', []], ['Brooklyn Bridge', 'Brooklyn Köprüsü', 'manzara', []], ['Times Square', '', 'gezi', []], ['High Line', '', 'gezi', []], ['Museum of Modern Art', 'MoMA', 'muze', []]],
  sanfrancisco: [['Golden Gate Bridge', 'Golden Gate Köprüsü', 'manzara', []], ['Alcatraz Island', 'Alcatraz', 'muze', []], ['San Francisco cable car system', 'Teleferik Tramvayı', 'ulasim', []], ['Fisherman\'s Wharf, San Francisco', 'Fisherman\'s Wharf', 'yemek', []], ['Lombard Street (San Francisco)', 'Lombard Street', 'gezi', []], ['Painted ladies', 'Painted Ladies', 'gezi', []]],
  toronto: [['CN Tower', '', 'manzara', []], ['Niagara Falls', 'Niagara Şelalesi', 'manzara', []], ['Royal Ontario Museum', 'Royal Ontario Müzesi', 'muze', []], ['St. Lawrence Market', 'St. Lawrence Pazarı', 'yemek', []], ['Distillery District', '', 'gezi', []], ['Casa Loma', '', 'muze', []]],
  meksikosehri: [['Teotihuacan', '', 'muze', ['unesco']], ['Museo Frida Kahlo', 'Frida Kahlo Müzesi', 'muze', []], ['National Museum of Anthropology (Mexico)', 'Ulusal Antropoloji Müzesi', 'muze', []], ['Zócalo', '', 'gezi', ['unesco']], ['Xochimilco', '', 'ulasim', ['unesco']], ['Palacio de Bellas Artes', '', 'gezi', ['unesco']]],
  rio: [['Christ the Redeemer (statue)', 'Kurtarıcı İsa Heykeli', 'manzara', ['unesco', 'wonder']], ['Sugarloaf Mountain', 'Şeker Somunu Dağı', 'manzara', ['unesco']], ['Copacabana, Rio de Janeiro', 'Copacabana', 'gezi', ['unesco']], ['Ipanema', '', 'gezi', []], ['Escadaria Selarón', 'Selarón Merdivenleri', 'gezi', []], ['Maracanã Stadium', 'Maracanã Stadyumu', 'gezi', []]],
  buenosaires: [['La Boca', 'La Boca ve Caminito', 'gezi', []], ['La Recoleta Cemetery', 'Recoleta Mezarlığı', 'gezi', []], ['Teatro Colón', '', 'gezi', []], ['Plaza de Mayo', '', 'gezi', []], ['El Ateneo Grand Splendid', 'El Ateneo', 'gezi', []], ['San Telmo, Buenos Aires', 'San Telmo', 'yemek', []]],
  cusco: [['Machu Picchu', '', 'muze', ['unesco', 'wonder']], ['Sacred Valley', 'Kutsal Vadi', 'manzara', []], ['Coricancha', 'Qorikancha', 'muze', ['unesco']], ['Sacsayhuamán', '', 'muze', ['unesco']], ['Rainbow Mountain (Peru)', 'Gökkuşağı Dağı', 'manzara', []], ['Plaza de Armas, Cusco', 'Plaza de Armas', 'gezi', ['unesco']]],
  seul: [['Gyeongbokgung', 'Gyeongbokgung Sarayı', 'muze', []], ['Bukchon Hanok Village', 'Bukchon Hanok Köyü', 'gezi', []], ['N Seoul Tower', '', 'manzara', []], ['Changdeokgung', 'Changdeokgung Sarayı', 'muze', ['unesco']], ['Myeong-dong', 'Myeongdong', 'yemek', []], ['Gwangjang Market', 'Gwangjang Pazarı', 'yemek', []]],
  pekin: [['Forbidden City', 'Yasak Şehir', 'muze', ['unesco']], ['Great Wall of China', 'Çin Seddi', 'manzara', ['unesco', 'wonder']], ['Temple of Heaven', 'Cennet Tapınağı', 'gezi', ['unesco']], ['Summer Palace', 'Yaz Sarayı', 'muze', ['unesco']], ['Tiananmen Square', 'Tiananmen Meydanı', 'gezi', []], ['Hutong', '', 'gezi', []]],
  hongkong: [['Victoria Peak', 'Victoria Tepesi', 'manzara', []], ['Star Ferry', '', 'ulasim', []], ['Tian Tan Buddha', '', 'gezi', []], ['Temple Street Night Market', 'Temple Street Gece Pazarı', 'yemek', []], ['Victoria Harbour', 'Victoria Limanı', 'manzara', []], ['M+', '', 'muze', []]],
  bangkok: [['Grand Palace', 'Büyük Saray', 'muze', []], ['Wat Pho', '', 'gezi', []], ['Wat Arun', '', 'manzara', []], ['Chatuchak Weekend Market', 'Chatuchak Pazarı', 'gezi', []], ['Yaowarat Road', 'Yaowarat (Çin Mahallesi)', 'yemek', []], ['Damnoen Saduak floating market', 'Damnoen Saduak Yüzen Pazarı', 'yemek', []]],
  singapur: [['Gardens by the Bay', '', 'gezi', []], ['Marina Bay Sands', '', 'manzara', []], ['Singapore Botanic Gardens', 'Singapur Botanik Bahçesi', 'gezi', ['unesco']], ['Sentosa', '', 'gezi', []], ['Maxwell Food Centre', '', 'yemek', []], ['Jewel Changi Airport', 'Jewel Changi', 'gezi', []]],
  bali: [['Tegallalang', 'Tegallalang Pirinç Terasları', 'manzara', []], ['Ubud Monkey Forest', 'Ubud Maymun Ormanı', 'gezi', []], ['Tanah Lot', '', 'manzara', []], ['Pura Tirta Empul', 'Tirta Empul', 'gezi', []], ['Uluwatu Temple', 'Uluwatu Tapınağı', 'manzara', []], ['Mount Batur', 'Batur Dağı', 'manzara', []]],
  hanoi: [['Hoàn Kiếm Lake', 'Hoàn Kiếm Gölü', 'gezi', []], ['Ha Long Bay', 'Ha Long Körfezi', 'manzara', ['unesco']], ['Temple of Literature, Hanoi', 'Edebiyat Tapınağı', 'muze', []], ['Old Quarter (Hanoi)', 'Eski Mahalle', 'yemek', []], ['Ho Chi Minh Mausoleum', 'Ho Chi Minh Anıt Mezarı', 'muze', []], ['One Pillar Pagoda', 'Tek Sütunlu Pagoda', 'gezi', []]],
  dubai: [['Burj Khalifa', '', 'manzara', []], ['Dubai Mall', '', 'gezi', []], ['Dubai Fountain', '', 'gezi', []], ['Al Fahidi Historical Neighbourhood', 'Al Fahidi', 'muze', []], ['Museum of the Future', 'Geleceğin Müzesi', 'muze', []], ['Burj Al Arab', '', 'manzara', []], ['Dubai Creek', '', 'ulasim', []]],
  tiflis: [['Narikala', 'Narikala Kalesi', 'manzara', []], ['Bridge of Peace', 'Barış Köprüsü', 'gezi', []], ['Abanotubani', 'Kükürt Hamamları', 'gezi', []], ['Mtskheta', '', 'muze', ['unesco']], ['Holy Trinity Cathedral of Tbilisi', 'Sameba Katedrali', 'gezi', []], ['Rustaveli Avenue', 'Rustaveli Caddesi', 'gezi', []]],
  baku: [['Old City (Baku)', 'İçerişehir', 'gezi', ['unesco']], ['Maiden Tower (Baku)', 'Kız Kalesi', 'muze', ['unesco']], ['Flame Towers', 'Alev Kuleleri', 'manzara', []], ['Heydar Aliyev Center', 'Haydar Aliyev Merkezi', 'muze', []], ['Gobustan National Park', 'Gobustan', 'muze', ['unesco']], ['Yanar Dag', 'Yanar Dağ', 'manzara', []]],
  kapstadt: [['Table Mountain', 'Masa Dağı', 'manzara', []], ['Cape of Good Hope', 'Ümit Burnu', 'manzara', []], ['Boulders Beach', 'Boulders Plajı', 'gezi', []], ['Robben Island', 'Robben Adası', 'muze', ['unesco']], ['Bo-Kaap', '', 'gezi', []], ['Kirstenbosch National Botanical Garden', 'Kirstenbosch Bahçesi', 'gezi', ['unesco']]],
  zanzibar: [['Stone Town', 'Stone Town', 'gezi', ['unesco']], ['Nungwi', 'Nungwi Plajı', 'manzara', []], ['Prison Island', 'Hapishane Adası', 'gezi', []], ['Forodhani Gardens', 'Forodhani Bahçeleri', 'yemek', ['unesco']], ['Jozani Chwaka Bay National Park', 'Jozani Ormanı', 'gezi', []]],
  sidney: [['Sydney Opera House', 'Sidney Opera Binası', 'gezi', ['unesco']], ['Sydney Harbour Bridge', 'Harbour Köprüsü', 'manzara', []], ['Bondi Beach', 'Bondi Plajı', 'gezi', []], ['Blue Mountains (New South Wales)', 'Blue Mountains', 'manzara', ['unesco']], ['Taronga Zoo Sydney', 'Taronga Hayvanat Bahçesi', 'gezi', []], ['The Rocks, Sydney', 'The Rocks', 'yemek', []]],
  queenstown: [['Milford Sound', '', 'manzara', ['unesco']], ['Lake Wakatipu', 'Wakatipu Gölü', 'manzara', []], ['Skyline Queenstown', 'Skyline Gondol', 'manzara', []], ['Kawarau Gorge Suspension Bridge', 'Kawarau Köprüsü', 'gezi', []], ['Arrowtown', '', 'gezi', []], ['Glenorchy, New Zealand', 'Glenorchy', 'manzara', []]]
};

/* Wikipedia lookups for a highlight: photo, short description, Turkish article if there is one. */
const Wiki = (() => {
  const mem = {};
  async function summary(lang, title) {
    const res = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`, { signal: AbortSignal.timeout(9000) });
    if (!res.ok) throw new Error(String(res.status));
    return res.json();
  }
  async function info(title) {
    const key = 'wiki:' + title;
    if (mem[key]) return mem[key];
    const cached = Cache.get(key);
    if (cached && cached.v === 2) return (mem[key] = cached);
    let en;
    try { en = await summary('en', title); } catch (err) {
      // Titles can be renamed on Wikipedia; fall back to a title search.
      const res = await fetch(`https://en.wikipedia.org/w/rest.php/v1/search/title?q=${encodeURIComponent(title)}&limit=1`, { signal: AbortSignal.timeout(9000) });
      const found = (await res.json()).pages || [];
      if (!found.length) throw err;
      en = await summary('en', found[0].key);
    }
    const out = {
      v: 2,
      thumb: en.thumbnail ? en.thumbnail.source : null,
      image: en.originalimage ? en.originalimage.source : null,
      en: { extract: en.extract || '', url: en.content_urls && en.content_urls.mobile && en.content_urls.mobile.page },
      lat: en.coordinates ? en.coordinates.lat : null,
      lon: en.coordinates ? en.coordinates.lon : null,
      qid: en.wikibase_item || null,
      tr: null
    };
    mem[key] = out;
    Cache.set(key, out);
    return out;
  }
  // Turkish text comes from the Turkish article linked to the same Wikidata item.
  async function turkish(title) {
    const base = await info(title);
    if (base.tr !== null || !base.qid) return base.tr;
    try {
      const res = await fetch(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${base.qid}&props=sitelinks&sitefilter=trwiki&format=json&origin=*`, { signal: AbortSignal.timeout(9000) });
      const data = await res.json();
      const trTitle = data.entities && data.entities[base.qid] && data.entities[base.qid].sitelinks && data.entities[base.qid].sitelinks.trwiki;
      if (trTitle) {
        const tr = await summary('tr', trTitle.title);
        base.tr = { extract: tr.extract || '', url: tr.content_urls && tr.content_urls.mobile && tr.content_urls.mobile.page };
      } else base.tr = false;
    } catch { return null; }
    Cache.set('wiki:' + title, base);
    return base.tr;
  }
  // Photos used in the article, largest-first thumbnails at 640px.
  async function media(title) {
    const key = 'wikimedia:' + title;
    const cached = Cache.get(key);
    if (cached) return cached;
    const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/media-list/${encodeURIComponent(title.replace(/ /g, '_'))}`, { signal: AbortSignal.timeout(9000) });
    if (!res.ok) return [];
    const data = await res.json();
    const urls = (data.items || [])
      .filter((it) => it.type === 'image' && it.srcset && it.srcset.length && !/\.svg/i.test(it.title || '') && !/(logo|map|flag|icon|locator|coat_of_arms|signature)/i.test(it.title || ''))
      .map((it) => {
        const src = it.srcset[it.srcset.length - 1].src;
        return (src.startsWith('//') ? 'https:' + src : src).replace(/\/\d+px-/, '/640px-');
      })
      .slice(0, 10);
    Cache.set(key, urls);
    return urls;
  }
  return { info, turkish, media };
})();
