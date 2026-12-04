/* Food and experience guide per city, picked from places travellers have recommended for years.
   FOOD rows:  [dish (TR), dish (EN), place, area, price tier 1-3, tip (TR)]
   EXPERIENCES rows: [title (TR), title (EN), price tier 1-3, who it suits, time of day, category]
     who: f = family, c = couple, r = friends, s = solo
     time: m = morning, a = afternoon, s = sunset, e = evening
   Opening hours and prices change; every place links to Google Maps for current reviews. */
const FOOD = {
  roma: [
    ['Carbonara', 'Carbonara', 'Roscioli Salumeria con Cucina', 'Campo de\' Fiori', 2, 'Rezervasyonsuz zor; carbonara ve burrata efsane.'],
    ['Cacio e pepe', 'Cacio e pepe', 'Da Felice a Testaccio', 'Testaccio', 2, 'Makarnayı masada karıştırıyorlar.'],
    ['Pizza al taglio', 'Pizza al taglio', 'Pizzarium Bonci', 'Prati', 1, 'Vatikan sonrası ayakta dilim pizza.'],
    ['Supplì', 'Supplì', 'Supplì Roma', 'Trastevere', 1, 'Pirinç kroket, 2 euroya doyurur.'],
    ['Amatriciana', 'Amatriciana', 'Armando al Pantheon', 'Pantheon', 2, 'Aile işletmesi, günler önceden dolar.'],
    ['Gelato', 'Gelato', 'Giolitti', 'Pantheon', 1, '1900\'den beri; pistacchio + panna iste.'],
    ['Tadım menüsü', 'Tasting menu', 'La Pergola', 'Monte Mario', 3, 'Roma\'nın üç Michelin yıldızlı klasik restoranı.']
  ],
  milano: [
    ['Risotto alla milanese', 'Risotto alla milanese', 'Trattoria Masuelli San Marco', 'Porta Romana', 2, 'Safranlı risotto ve ossobuco birlikte.'],
    ['Panzerotti', 'Panzerotti', 'Luini', 'Duomo', 1, 'Duomo\'nun arkasında sıra beklemeye değer.'],
    ['Aperitivo', 'Aperitivo', 'Navigli kanal barları', 'Navigli', 1, 'Akşam 18-20 arası içkiyle meze büfesi.'],
    ['Cotoletta', 'Cotoletta', 'Al Matarel', 'Brera', 2, 'Kemikli Milano şnitzeli.'],
    ['Panettone ve kahve', 'Panettone and coffee', 'Pasticceria Marchesi', 'Galleria', 2, 'Tarihi pastane, galeride.'],
    ['Fine dining', 'Fine dining', 'Ristorante Cracco', 'Galleria', 3, 'Galleria\'nın içinde şef restoranı.']
  ],
  napoli: [
    ['Pizza margherita', 'Pizza Margherita', 'L\'Antica Pizzeria da Michele', 'Forcella', 1, 'Sadece margherita ve marinara; numara al, bekle.'],
    ['Pizza', 'Pizza', 'Gino e Toto Sorbillo', 'Via dei Tribunali', 1, 'Yerlilerin favorisi, sıra hızlı akar.'],
    ['Kızarmış pizza', 'Fried pizza', 'Pizzeria Starita', 'Materdei', 1, 'Montanara (kızarmış hamur) dene.'],
    ['Sfogliatella', 'Sfogliatella', 'Sfogliatella Mary', 'Galleria Umberto', 1, 'Sıcak çıkanı al.'],
    ['Deniz ürünlü makarna', 'Seafood pasta', 'Trattoria da Nennella', 'Quartieri Spagnoli', 1, 'Gürültülü, eğlenceli, ucuz.'],
    ['Kıyıda akşam yemeği', 'Waterfront dinner', 'Borgo Marinari restoranları', 'Castel dell\'Ovo', 2, 'Kale manzarasıyla balık.']
  ],
  paris: [
    ['Kruvasan', 'Croissant', 'Du Pain et des Idées', 'Canal Saint-Martin', 1, 'Pain des amis ve kruvasan.'],
    ['Falafel', 'Falafel', 'L\'As du Fallafel', 'Le Marais', 1, 'Marais\'nin en uzun kuyruğu, hızlı ilerler.'],
    ['Bistro yemeği', 'Bistro classics', 'Bouillon Chartier', 'Grands Boulevards', 1, '1896\'dan kalma salon, çok uygun.'],
    ['Steak frites', 'Steak frites', 'Le Relais de l\'Entrecôte', 'Saint-Germain', 2, 'Tek menü: antrikot, sos, patates.'],
    ['Macaron', 'Macarons', 'Pierre Hermé', 'Saint-Germain', 2, 'Ispahan aromasını dene.'],
    ['Sıcak çikolata', 'Hot chocolate', 'Angelina', 'Rue de Rivoli', 2, 'Mont-Blanc pastasıyla.'],
    ['Tadım menüsü', 'Tasting menu', 'Le Jules Verne', 'Eyfel Kulesi', 3, 'Eyfel\'in ikinci katında akşam yemeği.']
  ],
  monako: [
    ['Barbagiuan', 'Barbagiuan', 'Condamine Pazarı', 'La Condamine', 1, 'Monako\'nun ulusal atıştırmalığı.'],
    ['Akdeniz mutfağı', 'Mediterranean', 'Café de Paris Monte-Carlo', 'Casino Meydanı', 2, 'Kumarhane manzaralı teras.'],
    ['Pizza', 'Pizza', 'Pizzeria Monégasque', 'Monte-Carlo', 2, 'Yerlilerin gittiği rahat yer.'],
    ['Fine dining', 'Fine dining', 'Le Louis XV - Alain Ducasse', 'Hôtel de Paris', 3, 'Monako\'nun en ünlü restoranı.']
  ],
  strazburg: [
    ['Tarte flambée', 'Tarte flambée', 'Au Brasseur', 'Grande Île', 1, 'Kendi bira fabrikası var.'],
    ['Choucroute', 'Choucroute', 'Maison Kammerzell', 'Katedral', 2, '15. yüzyıl binasında Alsas yemeği.'],
    ['Winstub yemeği', 'Winstub dinner', 'Le Clou', 'Katedral', 2, 'Geleneksel Alsas şarap evi.'],
    ['Kugelhopf', 'Kugelhopf', 'Christian Pâtisserie', 'Grande Île', 1, 'Kahve molası için.']
  ],
  tokyo: [
    ['Ramen', 'Ramen', 'Ichiran Shibuya', 'Shibuya', 1, 'Tek kişilik kabinlerde tonkotsu.'],
    ['Sushi kahvaltısı', 'Sushi breakfast', 'Tsukiji Dış Pazarı', 'Tsukiji', 2, 'Sabah erken git, tezgahlardan tat.'],
    ['Tsukemen', 'Tsukemen', 'Fuunji', 'Shinjuku', 1, 'Batırmalı ramen, sıra hızlı.'],
    ['Yakitori', 'Yakitori', 'Omoide Yokocho', 'Shinjuku', 1, 'Dar sokakta minik tezgahlar.'],
    ['Wagyu', 'Wagyu', 'Yakiniku Jumbo Hanare', 'Tsukishima', 3, 'Masada ızgara wagyu.'],
    ['Tempura', 'Tempura', 'Tempura Kondo', 'Ginza', 3, 'Tezgah başında usta tempura.']
  ],
  osaka: [
    ['Takoyaki', 'Takoyaki', 'Wanaka Sennichimae', 'Namba', 1, 'Ahtapotlu toplar, sıcak sıcak.'],
    ['Okonomiyaki', 'Okonomiyaki', 'Mizuno', 'Dōtonbori', 1, 'Yamaimo\'lu meşhur tarif.'],
    ['Kushikatsu', 'Kushikatsu', 'Daruma Shinsekai', 'Shinsekai', 1, 'Sosa iki kez batırmak yasak.'],
    ['Pazar yemekleri', 'Market bites', 'Kuromon Pazarı', 'Nippombashi', 2, 'Taze deniz ürünleri ve wagyu şiş.'],
    ['Kaiseki', 'Kaiseki', 'Kitchō (Kōraibashi)', 'Kitahama', 3, 'Kitchō zincirinin ana restoranı; özel bir akşam için.']
  ],
  kyoto: [
    ['Tofu yemeği', 'Tofu set', 'Yudofu Sagano', 'Arashiyama', 2, 'Bambu ormanı sonrası sıcak tofu.'],
    ['Matcha tatlı', 'Matcha sweets', 'Nakamura Tokichi', 'Uji / Gion', 1, 'Matcha parfe.'],
    ['Pazar tadımı', 'Market tasting', 'Nishiki Pazarı', 'Nakagyo', 1, '"Kyoto\'nun mutfağı" denen sokak.'],
    ['Soba', 'Soba', 'Honke Owariya', 'Nakagyo', 2, '1465\'ten beri soba.'],
    ['Kaiseki', 'Kaiseki', 'Gion bölgesi kaiseki evleri', 'Gion', 3, 'Rezervasyonla geleneksel çok tabaklı menü.']
  ],
  istanbul: [
    ['Balık ekmek', 'Fish sandwich', 'Eminönü balık tekneleri', 'Eminönü', 1, 'Galata Köprüsü dibinde, turşu suyu ile.'],
    ['Kebap', 'Kebab', 'Hamdi Restaurant', 'Eminönü', 2, 'Haliç manzaralı fıstıklı kebap.'],
    ['Esnaf lokantası', 'Home-style', 'Çiya Sofrası', 'Kadıköy', 2, 'Anadolu\'nun unutulmuş yemekleri.'],
    ['Baklava', 'Baklava', 'Karaköy Güllüoğlu', 'Karaköy', 1, 'Fıstıklı sarma ve kaymaklı.'],
    ['Kahvaltı', 'Breakfast', 'Van Kahvaltı Evi', 'Cihangir', 2, 'Hafta sonu kuyruk olur.'],
    ['Lokum', 'Turkish delight', 'Hafız Mustafa 1864', 'Sirkeci', 1, 'Lokum ve muhallebi.'],
    ['Meyhane', 'Meyhane night', 'Nevizade sokağı', 'Beyoğlu', 2, 'Rakı, meze, fasıl.'],
    ['Fine dining', 'Fine dining', 'Mikla', 'Beyoğlu', 3, 'Çatıdan İstanbul manzarası.']
  ],
  antalya: [
    ['Piyaz', 'Bean salad', 'Piyazcı Ahmet', 'Muratpaşa', 1, 'Tahinli Antalya piyazı ve şiş köfte.'],
    ['Şiş köfte', 'Kofta', 'Kaleiçi lokantaları', 'Kaleiçi', 1, 'Akşam Kaleiçi sokaklarında.'],
    ['Balık', 'Seafood', 'Seraser Fine Dining', 'Kaleiçi', 3, 'Tarihi konakta modern mutfak.'],
    ['Dondurma', 'Ice cream', 'Konyaaltı sahili', 'Konyaaltı', 1, 'Gün batımında sahil yürüyüşüyle.']
  ],
  kapadokya: [
    ['Testi kebabı', 'Pottery kebab', 'Ürgüp lokantaları', 'Ürgüp', 2, 'Masada kırılan testi.'],
    ['Mantı', 'Mantı', 'Göreme kasabası', 'Göreme', 1, 'Kayseri mantısı.'],
    ['Teras yemeği', 'Terrace dinner', 'Seki Restaurant', 'Uçhisar', 3, 'Vadi manzaralı fine dining.'],
    ['Şarap tadımı', 'Wine tasting', 'Turasan Şarapevi', 'Ürgüp', 2, 'Yerel üzümler, mağara mahzen.']
  ],
  barcelona: [
    ['Tapas', 'Tapas', 'Cal Pep', 'El Born', 2, 'Tezgahta otur, ne geliyorsa ye.'],
    ['Bombas', 'Bombas', 'La Cova Fumada', 'Barceloneta', 1, 'Bombanın doğduğu yer, öğlen git.'],
    ['Paella', 'Paella', 'Can Solé', 'Barceloneta', 2, '1903\'ten beri deniz ürünlü pilav.'],
    ['Pazar tezgahı', 'Market counter', 'El Quim de la Boqueria', 'La Rambla', 2, 'Kalamarlı yumurta efsane.'],
    ['Pintxos', 'Pintxos', 'Carrer de Blai', 'Poble-sec', 1, 'Tanesi 1-2 euro, bar bar gez.'],
    ['Churros', 'Churros', 'Granja M. Viader', 'El Raval', 1, 'Kakaolu sütün icat edildiği yer.'],
    ['Tadım menüsü', 'Tasting menu', 'Disfrutar', 'Eixample', 3, 'Dünyanın en iyileri listesinde.']
  ],
  madrid: [
    ['Churros', 'Churros', 'Chocolatería San Ginés', 'Sol', 1, '7/24 açık, çikolataya batır.'],
    ['Kalamar sandviç', 'Calamari sandwich', 'La Campana', 'Plaza Mayor', 1, 'Bocadillo de calamares.'],
    ['Cochinillo', 'Roast suckling pig', 'Sobrino de Botín', 'La Latina', 2, 'Dünyanın en eski restoranı (1725).'],
    ['Tapas turu', 'Tapas crawl', 'Cava Baja', 'La Latina', 2, 'Pazar öğleden sonra kalabalık.'],
    ['Pazar', 'Market', 'Mercado de San Miguel', 'Plaza Mayor', 2, 'Tadım tabakları.'],
    ['Tadım menüsü', 'Tasting menu', 'DiverXO', 'Tetuán', 3, 'Dabiz Muñoz\'un üç yıldızlısı.']
  ],
  sevilla: [
    ['Tapas', 'Tapas', 'El Rinconcillo', 'Santa Catalina', 1, '1670\'ten beri, hesap tebeşirle yazılır.'],
    ['Pringá', 'Pringá', 'Bodeguita Romero', 'Arenal', 1, 'Pringá montadito ve salmorejo.'],
    ['Modern tapas', 'Modern tapas', 'Eslava', 'San Lorenzo', 2, 'Kuyruk var ama hızlı.'],
    ['Kızarmış balık', 'Fried fish', 'Triana pazarı', 'Triana', 1, 'Pescaíto frito.']
  ],
  londra: [
    ['Fish & chips', 'Fish & chips', 'Poppies', 'Spitalfields', 1, 'Gazete kağıdında klasik.'],
    ['Pazar tadımı', 'Market food', 'Borough Market', 'Southwark', 1, 'Raclette ve tuzlu sığır sandviç.'],
    ['Hint yemeği', 'Indian', 'Dishoom', 'Covent Garden', 2, 'Bombay kahvesi; kahvaltıda naan roll.'],
    ['Sunday roast', 'Sunday roast', 'The Harwood Arms', 'Fulham', 2, 'Londra\'nın yıldızlı pub\'ı.'],
    ['Afternoon tea', 'Afternoon tea', 'The Wolseley', 'Piccadilly', 3, 'Scone, reçel, kaymak.'],
    ['Simit', 'Bagel', 'Beigel Bake', 'Brick Lane', 1, '7/24 tuzlu sığırlı bagel.']
  ],
  manchester: [
    ['Curry', 'Curry', 'Curry Mile', 'Rusholme', 1, 'Onlarca Hint-Pakistan restoranı.'],
    ['Pazar yemekleri', 'Food hall', 'Mackie Mayor', 'Northern Quarter', 2, 'Tarihi pazar binasında yemek salonu.'],
    ['Pub', 'Pub', 'Peveril of the Peak', 'Şehir merkezi', 1, 'Yeşil çinili tarihi pub.'],
    ['Steak', 'Steak', 'Hawksmoor Manchester', 'Deansgate', 3, 'Özel bir akşam için.']
  ],
  edinburgh: [
    ['Haggis', 'Haggis', 'The Royal Mile Tavern', 'Royal Mile', 1, 'Neeps & tatties ile.'],
    ['İskoç mutfağı', 'Scottish', 'The Witchery by the Castle', 'Kale', 3, 'Mum ışığında gotik salon.'],
    ['Viski', 'Whisky', 'The Scotch Whisky Experience', 'Royal Mile', 2, 'Tadım turu.'],
    ['Pazar', 'Market', 'Stockbridge Market', 'Stockbridge', 1, 'Pazar günü sokak yemekleri.']
  ],
  kahire: [
    ['Koshari', 'Koshari', 'Abou Tarek', 'Downtown', 1, 'Kahire\'nin en ünlü koşarisi.'],
    ['Ful ve taameya', 'Ful and taameya', 'Zooba', 'Zamalek', 1, 'Modern sokak lezzetleri.'],
    ['Mısır mutfağı', 'Egyptian', 'Felfela', 'Downtown', 1, '1959\'dan beri.'],
    ['Nil\'de akşam yemeği', 'Nile dinner', 'Nil üzerinde akşam teknesi', 'Nil', 2, 'Tanoura gösterili tekne.'],
    ['Fine dining', 'Fine dining', 'Khufu\'s', 'Gize', 3, 'Piramit manzaralı.']
  ],
  luksor: [
    ['Mısır ev yemeği', 'Home cooking', 'Sofra Restaurant', 'Luksor', 1, 'Tarihi evde geleneksel menü.'],
    ['Nil kenarı', 'Nile side', 'Nil kıyısı kafeleri', 'Corniche', 1, 'Gün batımında karkade.'],
    ['Teras', 'Terrace', 'Al-Sahaby Lane', 'Luksor', 2, 'Tapınak manzaralı çatı.']
  ],
  iskenderiye: [
    ['Balık', 'Fish', 'Balbaa Village', 'Kordon', 2, 'Seç, tart, pişirsinler.'],
    ['Liver sandviç', 'Liver sandwich', 'Mohamed Ahmed', 'Raml', 1, 'Ful ve falafel klasik adresi.'],
    ['Tatlı', 'Desserts', 'Délices', 'Saad Zaghloul', 1, '1922\'den kalma pastane.']
  ],
  atina: [
    ['Souvlaki', 'Souvlaki', 'Kostas', 'Syntagma', 1, '1950\'den beri tek tezgah.'],
    ['Gyros', 'Gyros', 'O Thanasis', 'Monastiraki', 1, 'Kebap pita.'],
    ['Taverna', 'Taverna', 'Klimataria', 'Psyrri', 2, 'Canlı müzikli taverna.'],
    ['Loukoumades', 'Loukoumades', 'Krinos', 'Aiolou', 1, 'Ballı lokma.'],
    ['Akropolis manzaralı', 'Acropolis view', 'Orizontes Lycabettus', 'Likavitos', 3, 'Tepede şehir manzarası.']
  ],
  santorini: [
    ['Gyros', 'Gyros', 'Pito Gyros', 'Oia', 1, 'Ucuz ve doyurucu.'],
    ['Balık', 'Seafood', 'Ammoudi Fish Tavern', 'Ammoudi Körfezi', 2, 'Oia\'nın altında deniz kenarı.'],
    ['Şarap', 'Wine', 'Santo Wines', 'Pyrgos', 2, 'Kaldera manzaralı tadım.'],
    ['Gün batımı yemeği', 'Sunset dinner', 'Lycabettus Restaurant', 'Oia', 3, 'Rezervasyonla en iyi gün batımı masası.']
  ],
  mikonos: [
    ['Gyros', 'Gyros', 'Kostas Gyros', 'Chora', 1, 'Gece sonrası klasik.'],
    ['Balık', 'Seafood', 'Kiki\'s Tavern', 'Agios Sostis', 2, 'Telefonsuz, sırayla; ızgara balık.'],
    ['Gün batımı', 'Sunset drinks', 'Little Venice barları', 'Chora', 2, 'Dalgaların vurduğu masalar.'],
    ['Fine dining', 'Fine dining', 'Nammos', 'Psarou', 3, 'Plaj kulübü restoranı.']
  ],
  amsterdam: [
    ['Stroopwafel', 'Stroopwafel', 'Albert Cuyp Pazarı', 'De Pijp', 1, 'Taze yapılanı al.'],
    ['Patates', 'Fries', 'Vleminckx', 'Spui', 1, 'Mayonezli Flaman patates.'],
    ['Elmalı turta', 'Apple pie', 'Winkel 43', 'Jordaan', 1, 'Şehrin en ünlü elmalı turtası.'],
    ['Rijsttafel', 'Rijsttafel', 'Restaurant Blauw', 'Oud-West', 2, 'Endonezya pilav sofrası.'],
    ['Ringa', 'Herring', 'Stubbe\'s Haring', 'Centraal', 1, 'Soğanlı çiğ ringa.'],
    ['Tadım menüsü', 'Tasting menu', 'De Kas', 'Frankendael', 3, 'Serada, kendi sebzeleriyle.']
  ],
  zaanseschans: [
    ['Pankek', 'Pancakes', 'De Kraai', 'Zaanse Schans', 1, 'Hollanda pankeği.'],
    ['Peynir tadımı', 'Cheese tasting', 'Catharina Hoeve', 'Zaanse Schans', 1, 'Gouda tadımı ücretsiz.'],
    ['Restoran', 'Restaurant', 'De Hoop op d\'Swarte Walvis', 'Zaanse Schans', 3, 'Yel değirmeni manzaralı.']
  ],
  rotterdam: [
    ['Pazar yemekleri', 'Market food', 'Markthal', 'Blaak', 1, 'Tavanı resimli pazar.'],
    ['Fenix Food Factory', 'Food hall', 'Fenix Food Factory', 'Katendrecht', 1, 'Liman ambarında yemek salonu.'],
    ['Manzaralı akşam', 'Dinner with a view', 'Euromast restoranı', 'Het Park', 3, '96 metrede akşam yemeği.']
  ],
  berlin: [
    ['Currywurst', 'Currywurst', 'Curry 36', 'Kreuzberg', 1, 'Patatesle.'],
    ['Döner', 'Döner', 'Mustafa\'s Gemüse Kebap', 'Kreuzberg', 1, 'Sebzeli tavuk döner, kuyruk var.'],
    ['Pazar', 'Market', 'Markthalle Neun', 'Kreuzberg', 2, 'Perşembe akşamı sokak yemekleri.'],
    ['Alman mutfağı', 'German', 'Zur letzten Instanz', 'Mitte', 2, 'Berlin\'in en eski restoranı.'],
    ['Tadım menüsü', 'Tasting menu', 'Rutz', 'Mitte', 3, 'Berlin\'in en ödüllü restoranlarından.']
  ],
  munih: [
    ['Beyaz sosis', 'Weisswurst', 'Weisses Bräuhaus', 'Altstadt', 1, 'Öğleden önce, bretzel ile.'],
    ['Bira bahçesi', 'Beer garden', 'Augustiner-Keller', 'Maxvorstadt', 1, 'Kendi yemeğini getirmek serbest.'],
    ['Domuz incik', 'Schweinshaxe', 'Hofbräuhaus', 'Platzl', 2, 'Bando eşliğinde.'],
    ['Pazar', 'Market', 'Viktualienmarkt', 'Altstadt', 1, 'Açık hava pazarı.'],
    ['Fine dining', 'Fine dining', 'Tantris', 'Schwabing', 3, 'Efsanevi 70\'ler binası.']
  ],
  hamburg: [
    ['Balık sandviç', 'Fish sandwich', 'Brücke 10', 'Landungsbrücken', 1, 'Fischbrötchen.'],
    ['Franzbrötchen', 'Franzbrötchen', 'Kleine Konditorei', 'Altstadt', 1, 'Tarçınlı çörek.'],
    ['Labskaus', 'Labskaus', 'Old Commercial Room', 'Michel', 2, 'Denizci yemeği.'],
    ['Fine dining', 'Fine dining', 'The Table Kevin Fehling', 'HafenCity', 3, 'Tek uzun masalı ödüllü restoran.']
  ],
  marakes: [
    ['Tajin', 'Tagine', 'Café Clock', 'Kasbah', 1, 'Deve burgeri de var.'],
    ['Sokak yemekleri', 'Street food', 'Cema el-Fna tezgahları', 'Medine', 1, 'Akşam tezgah 14 ve salyangoz çorbası.'],
    ['Tanjia', 'Tanjia', 'Mechoui Alley', 'Medine', 1, 'Fırında koyun.'],
    ['Teras', 'Rooftop', 'Nomad', 'Rahba Kedima', 2, 'Baharat meydanı manzarası.'],
    ['Saray yemeği', 'Palace dinner', 'Dar Yacout', 'Medine', 3, 'Mumlar ve müzikle çok tabaklı sofra.']
  ],
  kazablanka: [
    ['Balık', 'Seafood', 'Restaurant du Port de Pêche', 'Liman', 2, 'Balıkçı limanında taze balık.'],
    ['Rick\'s Café', 'Rick\'s Café', 'Rick\'s Café', 'Eski Medine', 3, 'Film setinden ilham alan salon.'],
    ['Pastane', 'Pastries', 'Pâtisserie Bennis Habous', 'Habous', 1, 'Ceylan boynuzu tatlısı.']
  ],
  fes: [
    ['Pastilla', 'Pastilla', 'Café Clock Fès', 'Medine', 1, 'Tavuklu tatlı-tuzlu börek.'],
    ['Sokak yemekleri', 'Street food', 'Bab Bou Jeloud sokakları', 'Medine', 1, 'Bisara çorbası.'],
    ['Riad yemeği', 'Riad dinner', 'The Ruined Garden', 'Medine', 2, 'Bahçede Fas mutfağı.']
  ],
  agra: [
    ['Petha', 'Petha', 'Panchhi Petha', 'Sadar Bazaar', 1, 'Agra\'nın meşhur kabak tatlısı.'],
    ['Thali', 'Thali', 'Pinch of Spice', 'Fatehabad Road', 2, 'Kuzey Hint mutfağı.'],
    ['Taç manzarası', 'Taj view', 'Esphahan', 'Oberoi Amarvilas', 3, 'Taç Mahal manzaralı lüks restoran.']
  ],
  yenidelhi: [
    ['Paratha', 'Paratha', 'Paranthe Wali Gali', 'Chandni Chowk', 1, 'Kızarmış dolgulu ekmekler.'],
    ['Butter chicken', 'Butter chicken', 'Moti Mahal', 'Daryaganj', 2, 'Tereyağlı tavuğun doğduğu yer.'],
    ['Kebap', 'Kebabs', 'Karim\'s', 'Cuma Mescidi', 1, '1913\'ten beri Babür mutfağı.'],
    ['Fine dining', 'Fine dining', 'Indian Accent', 'Lodhi Road', 3, 'Modern Hint mutfağı.']
  ],
  mumbai: [
    ['Vada pav', 'Vada pav', 'Ashok Vada Pav', 'Dadar', 1, 'Mumbai\'nin burgeri.'],
    ['İran kafesi', 'Irani café', 'Britannia & Co.', 'Ballard Estate', 1, 'Berry pulav.'],
    ['Deniz ürünleri', 'Seafood', 'Trishna', 'Fort', 2, 'Tereyağlı sarımsaklı yengeç.'],
    ['Leopold Cafe', 'Leopold Cafe', 'Leopold Cafe', 'Colaba', 2, 'Tarihi kafe.'],
    ['Lüks', 'Luxury', 'Wasabi by Morimoto', 'Taj Mahal Palace', 3, 'Hindistan Geçidi manzaralı.']
  ],
  lizbon: [
    ['Pastel de nata', 'Pastel de nata', 'Pastéis de Belém', 'Belém', 1, 'Tarçın ve pudra şekeriyle, sıcak.'],
    ['Bifana', 'Bifana', 'O Trevo', 'Chiado', 1, 'Sarımsaklı domuz sandviç.'],
    ['Deniz ürünleri', 'Seafood', 'Cervejaria Ramiro', 'Intendente', 2, 'Karides ve sonunda prego sandviç.'],
    ['Pazar', 'Food hall', 'Time Out Market', 'Cais do Sodré', 2, 'Şehrin şeflerinin tezgahları.'],
    ['Fado akşamı', 'Fado dinner', 'Tasca do Chico', 'Bairro Alto', 2, 'Küçük salonda canlı fado.'],
    ['Tadım menüsü', 'Tasting menu', 'Belcanto', 'Chiado', 3, 'José Avillez\'in iki yıldızlısı.']
  ],
  porto: [
    ['Francesinha', 'Francesinha', 'Café Santiago', 'Bolhão', 1, 'Soslu dev sandviç.'],
    ['Domuz sandviç', 'Pork sandwich', 'Casa Guedes', 'Praça dos Poveiros', 1, 'Serra peyniriyle.'],
    ['Pastel de nata', 'Pastel de nata', 'Manteigaria', 'Bolhão', 1, 'Fırından yeni çıkmışı.'],
    ['Porto şarabı', 'Port wine', 'Taylor\'s mahzeni', 'Vila Nova de Gaia', 2, 'Tadımlı mahzen turu.'],
    ['Ribeira akşamı', 'Riverside dinner', 'Ribeira kıyısı', 'Ribeira', 2, 'Köprü manzarası.']
  ],
  prag: [
    ['Svíčková', 'Svíčková', 'Lokál Dlouhá', 'Staré Město', 1, 'Çek mutfağı ve tank birası.'],
    ['Domuz incik', 'Pork knee', 'U Fleků', 'Nové Město', 2, '1499\'dan beri bira evi.'],
    ['Trdelník', 'Trdelník', 'Eski Şehir tezgahları', 'Staré Město', 1, 'Turistik ama sıcakken güzel.'],
    ['Kafe', 'Café', 'Café Louvre', 'Národní', 1, 'Kafka\'nın gittiği kafe.'],
    ['Tadım menüsü', 'Tasting menu', 'Field', 'Staré Město', 3, 'Michelin yıldızlı modern Çek mutfağı.']
  ],
  viyana: [
    ['Wiener schnitzel', 'Wiener schnitzel', 'Figlmüller', 'Stephansplatz', 2, 'Tabaktan taşan şnitzel.'],
    ['Sachertorte', 'Sachertorte', 'Café Sacher', 'Opera', 2, 'Orijinal tarif, kremayla.'],
    ['Sosis', 'Sausage', 'Bitzinger Würstelstand', 'Albertina', 1, 'Käsekrainer.'],
    ['Kafe', 'Café', 'Café Central', 'Herrengasse', 2, 'Apfelstrudel ve Melange.'],
    ['Pazar', 'Market', 'Naschmarkt', 'Wieden', 1, 'Cumartesi bit pazarıyla.'],
    ['Fine dining', 'Fine dining', 'Steirereck', 'Stadtpark', 3, 'Avusturya\'nın en iyi restoranı sayılır.']
  ],
  budapeste: [
    ['Lángos', 'Lángos', 'Büyük Merkez Çarşısı', 'Fővám tér', 1, 'Ekşi kremalı kızarmış hamur.'],
    ['Gulaş', 'Goulash', 'Frici Papa', 'Yahudi Mahallesi', 1, 'Ucuz ve klasik.'],
    ['Macar mutfağı', 'Hungarian', 'Café Kör', 'Lipótváros', 2, 'Parlamento yakını.'],
    ['Kafe', 'Café', 'New York Café', 'Erzsébetváros', 2, 'Dünyanın en güzel kafesi denir.'],
    ['Ruin bar', 'Ruin bar', 'Szimpla Kert', 'Kazinczy utca', 1, 'Pazar sabahı çiftçi pazarı da var.']
  ],
  kopenhag: [
    ['Smørrebrød', 'Smørrebrød', 'Aamanns 1921', 'Indre By', 2, 'Açık sandviçlerin en iyileri.'],
    ['Sosis', 'Hot dog', 'Pølsevogn arabaları', 'Rådhuspladsen', 1, 'Danimarka sosisi.'],
    ['Pazar', 'Market', 'Torvehallerne', 'Nørreport', 2, 'Cam pazar salonları.'],
    ['Tarçınlı çörek', 'Cinnamon bun', 'Juno the Bakery', 'Østerbro', 1, 'Sabah erken tükenir.'],
    ['Tadım menüsü', 'Tasting menu', 'Geranium', 'Østerbro', 3, 'Üç yıldızlı.']
  ],
  stockholm: [
    ['Köfte', 'Meatballs', 'Meatballs for the People', 'Södermalm', 2, 'Yaban mersini reçeliyle.'],
    ['Fika', 'Fika', 'Vete-Katten', 'Norrmalm', 1, 'Kanelbulle ve kahve molası.'],
    ['Pazar', 'Market', 'Östermalms Saluhall', 'Östermalm', 2, 'Karides sandviçi.'],
    ['Fine dining', 'Fine dining', 'Frantzén', 'Norrmalm', 3, 'Üç yıldızlı.']
  ],
  oslo: [
    ['Pazar', 'Food hall', 'Mathallen', 'Vulkan', 2, 'Norveç ürünleri.'],
    ['Balık çorbası', 'Fish soup', 'Fiskeriet', 'Sentrum', 2, 'Kremalı balık çorbası.'],
    ['Waffle', 'Waffles', 'Sabah kahvesi', 'Grünerløkka', 1, 'Kahverengi peynirli waffle.'],
    ['Fine dining', 'Fine dining', 'Maaemo', 'Bjørvika', 3, 'Üç yıldızlı.']
  ],
  reykjavik: [
    ['Sosisli', 'Hot dog', 'Bæjarins Beztu Pylsur', 'Liman', 1, '"Bir tane her şeyli" iste.'],
    ['Kuzu çorbası', 'Lamb soup', 'Svarta Kaffið', 'Laugavegur', 1, 'Ekmek kasesinde.'],
    ['Deniz ürünleri', 'Seafood', 'Sægreifinn', 'Eski liman', 2, 'Istakoz çorbası.'],
    ['İzlanda mutfağı', 'Icelandic', 'Dill', 'Laugavegur', 3, 'Yıldızlı Nordic mutfak.']
  ],
  dublin: [
    ['İrlanda yahnisi', 'Irish stew', 'The Brazen Head', 'Usher\'s Quay', 2, 'İrlanda\'nın en eski pub\'ı.'],
    ['Fish & chips', 'Fish & chips', 'Leo Burdock', 'Christchurch', 1, '1913\'ten beri.'],
    ['Kahvaltı', 'Full Irish', 'The Woollen Mills', 'Ha\'penny Bridge', 2, 'Köprü manzaralı.'],
    ['Guinness', 'Guinness', 'Kehoe\'s', 'Grafton', 1, 'Yerel pub, canlı atmosfer.']
  ],
  bruksel: [
    ['Waffle', 'Waffle', 'Maison Dandoy', 'Grand-Place', 1, 'Brüksel ve Liège waffle farkını dene.'],
    ['Patates', 'Frites', 'Maison Antoine', 'Place Jourdan', 1, 'Belçika usulü patates.'],
    ['Midye', 'Mussels', 'Chez Léon', 'Îlot Sacré', 2, 'Midye ve patates.'],
    ['Bira', 'Beer', 'Delirium Café', 'Impasse de la Fidélité', 1, 'Yüzlerce çeşit bira.'],
    ['Çikolata', 'Chocolate', 'Pierre Marcolini', 'Grand Sablon', 2, 'Tadım kutusu.']
  ],
  zurih: [
    ['Zürcher Geschnetzeltes', 'Zürcher Geschnetzeltes', 'Zeughauskeller', 'Altstadt', 2, 'Rösti ile.'],
    ['Fondü', 'Fondue', 'Le Dézaley', 'Altstadt', 2, 'Peynir fondü.'],
    ['Sosis', 'Sausage', 'Sternen Grill', 'Bellevue', 1, 'Şehrin meşhur sosisi.'],
    ['Lüks', 'Luxury', 'Kronenhalle', 'Bellevue', 3, 'Duvarlarında Picasso, Miró asılı.']
  ],
  varsova: [
    ['Pierogi', 'Pierogi', 'Zapiecek', 'Eski Şehir', 1, 'Polonya mantısı.'],
    ['Süt barı', 'Milk bar', 'Bar Prasowy', 'Śródmieście', 1, 'Komünist dönemden kalma ucuz lokanta.'],
    ['Polonya mutfağı', 'Polish', 'Stary Dom', 'Mokotów', 2, 'Klasik Polonya yemekleri.'],
    ['Fine dining', 'Fine dining', 'Atelier Amaro', 'Ujazdów', 3, 'Modern Polonya mutfağı.']
  ],
  krakow: [
    ['Zapiekanka', 'Zapiekanka', 'Plac Nowy', 'Kazimierz', 1, 'Yarım baget pizza.'],
    ['Pierogi', 'Pierogi', 'Przystanek Pierogarnia', 'Eski Şehir', 1, 'Küçük ve uygun.'],
    ['Polonya mutfağı', 'Polish', 'Pod Wawelem', 'Wawel', 2, 'Kocaman porsiyonlar.'],
    ['Obwarzanek', 'Obwarzanek', 'Sokak tezgahları', 'Rynek', 1, 'Krakow simidi.']
  ],
  dubrovnik: [
    ['Midye ve balık', 'Seafood', 'Lucín Kantun', 'Stari Grad', 2, 'Küçük, samimi.'],
    ['Pizza', 'Pizza', 'Pizzeria Oliva', 'Stari Grad', 1, 'Uygun ve hızlı.'],
    ['Kayalıkta içki', 'Cliff bar', 'Buža Bar', 'Surlar dışı', 2, 'Kayalıkta gün batımı.'],
    ['Fine dining', 'Fine dining', 'Restaurant 360', 'Liman', 3, 'Surların üzerinde.']
  ],
  floransa: [
    ['Bistecca', 'Bistecca alla fiorentina', 'Trattoria Mario', 'San Lorenzo', 2, 'Sadece öğlen, ortak masalar.'],
    ['Panino', 'Panino', 'All\'Antico Vinaio', 'Uffizi', 1, 'Dev schiacciata sandviç.'],
    ['Lampredotto', 'Lampredotto', 'Da Nerbone', 'Mercato Centrale', 1, 'Floransa işkembe sandviçi.'],
    ['Gelato', 'Gelato', 'Gelateria dei Neri', 'Santa Croce', 1, 'Yerlilerin dondurmacısı.'],
    ['Toskana akşamı', 'Tuscan dinner', 'Buca Mario', 'Santa Maria Novella', 3, '1886\'dan beri mahzen restoran.']
  ],
  venedik: [
    ['Cicchetti', 'Cicchetti', 'Cantina Do Spade', 'Rialto', 1, 'Spritz ile küçük atıştırmalar.'],
    ['Cicchetti', 'Cicchetti', 'All\'Arco', 'Rialto', 1, 'Öğlen kalabalık.'],
    ['Mürekkep balıklı makarna', 'Squid ink pasta', 'Trattoria alla Madonna', 'Rialto', 2, 'Siyah makarna.'],
    ['Tarihi kafe', 'Historic café', 'Caffè Florian', 'San Marco', 3, '1720\'den beri; müzik eşliğinde.']
  ],
  izmir: [
    ['Boyoz', 'Boyoz', 'Alaylı Boyoz', 'Karataş', 1, 'Haşlanmış yumurtayla kahvaltıda.'],
    ['Kumru', 'Kumru', 'Çeşme kumrucuları', 'Çeşme', 1, 'Sucuklu kumru.'],
    ['Söğüş', 'Söğüş', 'Kemeraltı', 'Kemeraltı', 1, 'İzmir usulü haşlanmış et dürümü.'],
    ['Balık', 'Fish', 'Deniz Restaurant', 'Kordon', 2, 'Kordon\'da balık.'],
    ['Şirince şarabı', 'Şirince wine', 'Şirince bağ evleri', 'Şirince', 2, 'Meyve şarapları.']
  ],
  ankara: [
    ['İskender', 'İskender', 'Kebapçı İskender (Ulus)', 'Ulus', 2, 'Tereyağı masada dökülür.'],
    ['Döner', 'Döner', 'Hamamönü lokantaları', 'Hamamönü', 1, 'Tarihi sokakta.'],
    ['Simit ve çay', 'Simit and tea', 'Ankara Kalesi çay bahçeleri', 'Kale', 1, 'Şehir manzaralı.'],
    ['Balık', 'Seafood', 'Trilye', 'Çankaya', 3, 'Ankara\'nın ünlü balık restoranı.']
  ],
  mardin: [
    ['Kaburga dolması', 'Stuffed ribs', 'Cercis Murat Konağı', 'Artuklu', 2, 'Taş konakta Süryani mutfağı.'],
    ['İkbebet', 'İkbebet', 'Mardin Çarşısı', 'Artuklu', 1, 'Mardin içli köftesi.'],
    ['Süryani şarabı', 'Assyrian wine', 'Midyat şarapevleri', 'Midyat', 2, 'Yerel üzüm.'],
    ['Kahve', 'Coffee', 'Teras kafeleri', 'Artuklu', 1, 'Mezopotamya ovası manzarası.']
  ],
  trabzon: [
    ['Kuymak', 'Kuymak', 'Uzungöl lokantaları', 'Uzungöl', 1, 'Mısır unu ve peynirle.'],
    ['Akçaabat köftesi', 'Akçaabat kofta', 'Cemil Usta', 'Akçaabat', 1, 'Meşhur köfte.'],
    ['Hamsi', 'Anchovy', 'Trabzon balıkçıları', 'Ortahisar', 1, 'Kızartma hamsi.'],
    ['Laz böreği', 'Laz pastry', 'Meydan pastaneleri', 'Meydan', 1, 'Muhallebili börek.']
  ],
  newyork: [
    ['Pizza dilimi', 'Pizza slice', 'Joe\'s Pizza', 'Greenwich Village', 1, 'Klasik NY dilimi.'],
    ['Pastırma sandviç', 'Pastrami sandwich', 'Katz\'s Delicatessen', 'Lower East Side', 2, 'Fişi kaybetme.'],
    ['Bagel', 'Bagel', 'Russ & Daughters', 'Lower East Side', 1, 'Somonlu bagel.'],
    ['Burger', 'Burger', 'Shake Shack Madison Square', 'Flatiron', 1, 'Parktaki ilk şube.'],
    ['Cheesecake', 'Cheesecake', 'Junior\'s', 'Times Square', 1, 'New York cheesecake.'],
    ['Steak', 'Steak', 'Peter Luger', 'Williamsburg', 3, '1887\'den beri steakhouse.']
  ],
  sanfrancisco: [
    ['Clam chowder', 'Clam chowder', 'Boudin Bakery', 'Fisherman\'s Wharf', 1, 'Ekşi mayalı ekmek kasesinde.'],
    ['Burrito', 'Burrito', 'La Taqueria', 'Mission', 1, 'Pirinçsiz Mission burrito.'],
    ['Pazar', 'Food hall', 'Ferry Building Marketplace', 'Embarcadero', 2, 'Cumartesi çiftçi pazarı.'],
    ['Dim sum', 'Dim sum', 'Chinatown', 'Chinatown', 1, 'ABD\'nin en eski Çin mahallesi.'],
    ['Fine dining', 'Fine dining', 'Atelier Crenn', 'Cow Hollow', 3, 'Üç yıldızlı.']
  ],
  toronto: [
    ['Peameal bacon sandviç', 'Peameal bacon sandwich', 'Carousel Bakery', 'St. Lawrence Market', 1, 'Toronto\'nun imza sandviçi.'],
    ['Poutine', 'Poutine', 'Smoke\'s Poutinerie', 'Queen St West', 1, 'Peynirli soslu patates.'],
    ['Dim sum', 'Dim sum', 'Chinatown', 'Spadina', 1, 'Hafta sonu öğlen.'],
    ['Fine dining', 'Fine dining', 'Canoe', 'Financial District', 3, '54. katta Kanada mutfağı.']
  ],
  meksikosehri: [
    ['Tacos al pastor', 'Tacos al pastor', 'El Huequito', 'Centro', 1, 'Al pastor\'un en eskilerinden.'],
    ['Taco', 'Tacos', 'Taquería Los Cocuyos', 'Centro', 1, 'Gece geç saatlere kadar açık.'],
    ['Churros', 'Churros', 'El Moro', 'Centro', 1, '1935\'ten beri.'],
    ['Mole', 'Mole', 'Azul Histórico', 'Centro', 2, 'Avluda Meksika mutfağı.'],
    ['Tadım menüsü', 'Tasting menu', 'Pujol', 'Polanco', 3, 'Enrique Olvera\'nın restoranı.']
  ],
  rio: [
    ['Churrasco', 'Churrasco', 'Churrascaria Palace', 'Copacabana', 2, 'Sınırsız et.'],
    ['Feijoada', 'Feijoada', 'Bar do Mineiro', 'Santa Teresa', 1, 'Cumartesi feijoadası.'],
    ['Açaí', 'Açaí', 'Plaj kioskları', 'Ipanema', 1, 'Plajda soğuk açaí.'],
    ['Kafe', 'Café', 'Confeitaria Colombo', 'Centro', 2, 'Belle époque salon.']
  ],
  buenosaires: [
    ['Asado', 'Asado', 'Don Julio', 'Palermo', 3, 'Şehrin en ünlü parrillası.'],
    ['Parrilla', 'Parrilla', 'La Cabrera', 'Palermo', 2, 'Dev porsiyonlar.'],
    ['Empanada', 'Empanadas', 'El Sanjuanino', 'Recoleta', 1, 'Fırın empanada.'],
    ['Pizza', 'Pizza', 'El Cuartito', 'Retiro', 1, 'Buenos Aires usulü kalın pizza.'],
    ['Kafe', 'Café', 'Café Tortoni', 'Avenida de Mayo', 2, '1858\'den beri; churros ve çikolata.']
  ],
  cusco: [
    ['Cuy', 'Cuy', 'Kusikuy', 'Centro', 2, 'Yerel spesiyal.'],
    ['Pazar', 'Market', 'San Pedro Pazarı', 'San Pedro', 1, 'Meyve suları ve çorba.'],
    ['Alpaka', 'Alpaca', 'Cicciolina', 'Centro', 2, 'Tapas ve alpaka.'],
    ['Fine dining', 'Fine dining', 'Chicha por Gastón Acurio', 'Centro', 3, 'Perulu ünlü şefin restoranı.']
  ],
  seul: [
    ['Kore barbeküsü', 'Korean BBQ', 'Mapo ızgara restoranları', 'Mapo', 2, 'Samgyeopsal.'],
    ['Sokak yemekleri', 'Street food', 'Gwangjang Pazarı', 'Jongno', 1, 'Bindaetteok ve mayak gimbap.'],
    ['Bibimbap', 'Bibimbap', 'Gogung', 'Insadong', 2, 'Jeonju usulü.'],
    ['Kızarmış tavuk', 'Fried chicken', 'Hongdae chimaek barları', 'Hongdae', 1, 'Tavuk + bira.'],
    ['Fine dining', 'Fine dining', 'Mingles', 'Gangnam', 3, 'Modern Kore mutfağı.']
  ],
  pekin: [
    ['Pekin ördeği', 'Peking duck', 'Siji Minfu', 'Dongcheng', 2, 'Yasak Şehir yakını.'],
    ['Pekin ördeği', 'Peking duck', 'Da Dong', 'Dongcheng', 3, 'Daha lüks versiyon.'],
    ['Jianbing', 'Jianbing', 'Sabah sokak tezgahları', 'Hutonglar', 1, 'Çin kreps kahvaltısı.'],
    ['Erişte', 'Noodles', 'Haiwanju', 'Qianmen', 1, 'Zhajiangmian.']
  ],
  hongkong: [
    ['Dim sum', 'Dim sum', 'Tim Ho Wan', 'Sham Shui Po', 1, 'Dünyanın en ucuz yıldızlısı diye bilinir.'],
    ['Wonton noodle', 'Wonton noodles', 'Mak\'s Noodle', 'Central', 1, 'Küçük kase, çok lezzet.'],
    ['Kızarmış kaz', 'Roast goose', 'Yat Lok', 'Central', 2, 'Pilavla.'],
    ['Yumurtalı tart', 'Egg tart', 'Tai Cheong Bakery', 'Central', 1, 'Sıcak çıkanı al.'],
    ['Fine dining', 'Fine dining', 'Lung King Heen', 'Four Seasons', 3, 'Kanton mutfağı, liman manzarası.']
  ],
  bangkok: [
    ['Pad thai', 'Pad thai', 'Thip Samai', 'Phra Nakhon', 1, 'Yumurta ağlı pad thai.'],
    ['Kaplan karides', 'Crab omelette', 'Jay Fai', 'Phra Nakhon', 3, 'Sokak tezgahı ama yıldızlı; erken git.'],
    ['Sokak yemekleri', 'Street food', 'Yaowarat', 'Chinatown', 1, 'Gece tezgahları.'],
    ['Mango sticky rice', 'Mango sticky rice', 'Mae Varee', 'Thong Lo', 1, 'Mangolu pirinç.'],
    ['Çatı barı', 'Rooftop bar', 'Sky Bar', 'Lebua', 3, 'Şehrin ışıkları.']
  ],
  singapur: [
    ['Tavuklu pilav', 'Chicken rice', 'Tian Tian', 'Maxwell Food Centre', 1, 'Hainan tavuklu pilav.'],
    ['Chilli crab', 'Chilli crab', 'Jumbo Seafood', 'Clarke Quay', 3, 'Mantou ekmeğiyle sosu sil.'],
    ['Satay', 'Satay', 'Lau Pa Sat', 'Raffles Place', 1, 'Akşam sokak satay\'ı.'],
    ['Laksa', 'Laksa', '328 Katong Laksa', 'Katong', 1, 'Hindistan cevizli çorba.']
  ],
  bali: [
    ['Babi guling', 'Babi guling', 'Babi Guling Pak Malen', 'Seminyak', 1, 'Balinin meşhur kızarmış domuzu.'],
    ['Bebek betutu', 'Smoked duck', 'Bebek Bengil', 'Ubud', 2, 'Pirinç tarlası manzarası.'],
    ['Warung', 'Warung', 'Warung Biah Biah', 'Ubud', 1, 'Küçük tabaklar.'],
    ['Fine dining', 'Fine dining', 'Locavore NXT', 'Ubud', 3, 'Endonezya malzemeleriyle tadım menüsü.']
  ],
  hanoi: [
    ['Bún chả', 'Bún chả', 'Bún Chả Hương Liên', 'Hai Bà Trưng', 1, 'Obama-Bourdain menüsü.'],
    ['Phở', 'Phở', 'Phở Gia Truyền Bát Đàn', 'Old Quarter', 1, 'Sıra bekle, kendin taşı.'],
    ['Yumurtalı kahve', 'Egg coffee', 'Café Giảng', 'Old Quarter', 1, 'Yumurtalı kahvenin doğduğu yer.'],
    ['Bánh mì', 'Bánh mì', 'Bánh Mì 25', 'Old Quarter', 1, 'Hızlı öğle.'],
    ['Fine dining', 'Fine dining', 'Gia', 'Văn Miếu', 3, 'Modern Vietnam mutfağı.']
  ],
  dubai: [
    ['Shawarma', 'Shawarma', 'Al Mallah', 'Satwa', 1, 'Uygun ve hızlı.'],
    ['Emirlik mutfağı', 'Emirati', 'Al Fanar', 'Festival City', 2, 'Geleneksel Emirlik yemekleri.'],
    ['Hint mutfağı', 'Indian', 'Ravi Restaurant', 'Satwa', 1, 'Pakistan mutfağı, efsane ucuz.'],
    ['Manzaralı akşam', 'Dinner with a view', 'At.mosphere', 'Burj Khalifa', 3, '122. katta.']
  ],
  tiflis: [
    ['Hinkali', 'Khinkali', 'Zakhar Zakharich', 'Eski Şehir', 1, 'Mantı suyunu dökmeden ye.'],
    ['Haçapuri', 'Khachapuri', 'Sakhachapure N1', 'Vake', 1, 'Acharuli haçapuri.'],
    ['Gürcü sofrası', 'Georgian supra', 'Barbarestan', 'Aghmashenebeli', 2, '19. yüzyıl yemek kitabından tarifler.'],
    ['Şarap', 'Wine', 'Vino Underground', 'Eski Şehir', 2, 'Doğal Gürcü şarapları.']
  ],
  baku: [
    ['Plov', 'Plov', 'Şirvanşah Muzey Restoran', 'İçerişehir', 2, 'Hamam binasında.'],
    ['Kutab', 'Qutab', 'İçerişehir kafeleri', 'İçerişehir', 1, 'İnce gözleme.'],
    ['Çay', 'Tea', 'Çay evleri', 'Bulvar', 1, 'Reçelli çay.'],
    ['Fine dining', 'Fine dining', 'Chinar', 'Şehir merkezi', 3, 'Asya füzyon.']
  ],
  kapstadt: [
    ['Bunny chow', 'Bunny chow', 'Eastern Food Bazaar', 'Şehir merkezi', 1, 'Ekmekte köri.'],
    ['Malay köri', 'Cape Malay curry', 'Bo-Kaap Kombuis', 'Bo-Kaap', 2, 'Masa Dağı manzaralı.'],
    ['Şarap', 'Wine', 'Constantia bağları', 'Constantia', 2, 'Yarım günlük tadım.'],
    ['Fine dining', 'Fine dining', 'The Pot Luck Club', 'Woodstock', 3, 'Küçük tabaklar, şehir manzarası.']
  ],
  zanzibar: [
    ['Zanzibar pizzası', 'Zanzibar pizza', 'Forodhani gece pazarı', 'Stone Town', 1, 'Akşam tezgahları.'],
    ['Balık', 'Seafood', 'Lukmaan Restaurant', 'Stone Town', 1, 'Yerel ev yemekleri.'],
    ['Kayada restoran', 'Rock restaurant', 'The Rock', 'Michamvi', 3, 'Denizin ortasında kayada.']
  ],
  sidney: [
    ['Fish & chips', 'Fish & chips', 'Sydney Fish Market', 'Pyrmont', 1, 'Martılara dikkat.'],
    ['Kahvaltı', 'Brunch', 'Bills', 'Darlinghurst', 2, 'Ricotta pankek.'],
    ['Meat pie', 'Meat pie', 'Harry\'s Café de Wheels', 'Woolloomooloo', 1, '1938\'den beri tezgah.'],
    ['Fine dining', 'Fine dining', 'Quay', 'The Rocks', 3, 'Opera manzaralı.']
  ],
  queenstown: [
    ['Burger', 'Burger', 'Fergburger', 'Merkez', 1, 'Dünyaca ünlü burger, kuyruk normal.'],
    ['Pasta', 'Pastries', 'Patagonia Chocolates', 'Göl kıyısı', 1, 'Sıcak çikolata.'],
    ['Şarap', 'Wine', 'Gibbston Valley Winery', 'Gibbston', 2, 'Pinot noir tadımı.'],
    ['Fine dining', 'Fine dining', 'Rata', 'Merkez', 3, 'Yeni Zelanda ürünleri.']
  ]
};

const EXPERIENCES = {
  roma: [['Trastevere\'de akşam yürüyüşü', 'Evening walk in Trastevere', 1, 'crs', 'e', 'gezi'], ['Vespa turu', 'Vespa tour', 2, 'crs', 'a', 'ulasim'], ['Gladyatör okulu', 'Gladiator school', 2, 'fr', 'a', 'gezi'], ['Bisikletle Appia Antica', 'Cycling the Appian Way', 1, 'fcrs', 'm', 'gezi'], ['Pincio\'da gün batımı', 'Sunset at the Pincio', 1, 'fcrs', 's', 'manzara']],
  milano: [['Navigli\'de aperitivo', 'Aperitivo on the Navigli', 1, 'crs', 's', 'yemek'], ['Duomo çatısı', 'Duomo rooftop', 1, 'fcrs', 'm', 'manzara'], ['La Scala\'da opera', 'Opera at La Scala', 3, 'cs', 'e', 'gezi'], ['Como Gölü günübirlik', 'Day trip to Lake Como', 2, 'fcrs', 'm', 'manzara']],
  napoli: [['Pizza yapım atölyesi', 'Pizza-making class', 2, 'fcr', 'a', 'yemek'], ['Napoli Yeraltı turu', 'Napoli Sotterranea tour', 1, 'frs', 'a', 'muze'], ['Capri teknesi', 'Boat to Capri', 3, 'cr', 'm', 'ulasim'], ['Vezüv yürüyüşü', 'Vesuvius hike', 1, 'frs', 'm', 'manzara']],
  paris: [['Seine nehrinde tekne turu', 'Seine river cruise', 1, 'fcrs', 's', 'ulasim'], ['Montmartre\'da ressamlar', 'Artists of Montmartre', 1, 'crs', 'a', 'gezi'], ['Moulin Rouge gösterisi', 'Moulin Rouge show', 3, 'cr', 'e', 'gezi'], ['Disneyland Paris', 'Disneyland Paris', 3, 'f', 'm', 'gezi'], ['Şarap ve peynir tadımı', 'Wine and cheese tasting', 2, 'cr', 'e', 'yemek']],
  monako: [['Liman yürüyüşü', 'Harbour walk', 1, 'fcrs', 'a', 'gezi'], ['Nöbet değişimi', 'Changing of the guard', 1, 'fcrs', 'm', 'gezi'], ['Kumarhane gecesi', 'Night at the casino', 3, 'cr', 'e', 'gezi']],
  strazburg: [['Batobus tekne turu', 'Batorama boat tour', 1, 'fcrs', 'a', 'ulasim'], ['Alsas şarap rotası', 'Alsace wine route', 2, 'cr', 'm', 'yemek'], ['Katedral ışık gösterisi', 'Cathedral light show', 1, 'fcrs', 'e', 'manzara']],
  tokyo: [['Shibuya Sky\'da gün batımı', 'Sunset at Shibuya Sky', 2, 'fcrs', 's', 'manzara'], ['Akihabara ve oyun salonları', 'Akihabara and arcades', 1, 'frs', 'a', 'gezi'], ['Golden Gai\'de bar gezisi', 'Golden Gai bar hop', 2, 'rs', 'e', 'yemek'], ['Kimono ile Asakusa', 'Kimono walk in Asakusa', 2, 'cr', 'm', 'gezi'], ['Ghibli Müzesi', 'Ghibli Museum', 1, 'fc', 'a', 'muze']],
  osaka: [['Dōtonbori gece yürüyüşü', 'Dōtonbori at night', 1, 'fcrs', 'e', 'yemek'], ['Nara geyik parkı', 'Nara deer park', 1, 'fcrs', 'm', 'gezi'], ['Universal Studios', 'Universal Studios', 3, 'fr', 'm', 'gezi']],
  kyoto: [['Fushimi Inari\'ye şafakta tırmanış', 'Fushimi Inari at dawn', 1, 'crs', 'm', 'manzara'], ['Çay seremonisi', 'Tea ceremony', 2, 'fcs', 'a', 'gezi'], ['Gion\'da akşam yürüyüşü', 'Evening in Gion', 1, 'crs', 'e', 'gezi'], ['Hozugawa nehir teknesi', 'Hozugawa river boat', 2, 'fcr', 'a', 'ulasim']],
  istanbul: [['Boğaz vapuru', 'Bosphorus ferry', 1, 'fcrs', 's', 'ulasim'], ['Hamam', 'Turkish bath', 2, 'crs', 'a', 'gezi'], ['Kadıköy-Moda yürüyüşü', 'Kadıköy and Moda walk', 1, 'crs', 'a', 'gezi'], ['Galata\'da gün batımı', 'Sunset at Galata', 1, 'fcrs', 's', 'manzara'], ['Semazen gösterisi', 'Whirling dervish ceremony', 2, 'fcs', 'e', 'gezi']],
  antalya: [['Tekne turu', 'Boat tour', 2, 'fcr', 'm', 'ulasim'], ['Kaleiçi\'nde akşam', 'Evening in Kaleiçi', 1, 'crs', 'e', 'gezi'], ['Teleferikle Tünektepe', 'Cable car to Tünektepe', 1, 'fcrs', 's', 'manzara']],
  kapadokya: [['Balon turu', 'Hot-air balloon', 3, 'crs', 'm', 'manzara'], ['ATV ile vadiler', 'ATV through the valleys', 2, 'r', 'a', 'gezi'], ['At turu', 'Horse ride', 2, 'fcr', 's', 'gezi'], ['Çömlek atölyesi', 'Pottery workshop', 1, 'f', 'a', 'gezi']],
  barcelona: [['Bunkers del Carmel\'de gün batımı', 'Sunset at the Bunkers', 1, 'crs', 's', 'manzara'], ['Flamenko gösterisi', 'Flamenco show', 2, 'cr', 'e', 'gezi'], ['Barceloneta plajı', 'Barceloneta beach', 1, 'fcrs', 'a', 'gezi'], ['Camp Nou turu', 'Camp Nou tour', 2, 'fr', 'm', 'gezi']],
  madrid: [['Retiro\'da kayık', 'Rowing in Retiro', 1, 'fc', 'a', 'gezi'], ['Bernabéu turu', 'Bernabéu tour', 2, 'fr', 'm', 'gezi'], ['Templo de Debod\'da gün batımı', 'Sunset at Templo de Debod', 1, 'fcrs', 's', 'manzara'], ['Toledo günübirlik', 'Day trip to Toledo', 2, 'fcrs', 'm', 'gezi']],
  sevilla: [['Flamenko akşamı', 'Flamenco night', 2, 'crs', 'e', 'gezi'], ['Guadalquivir\'de kayık', 'Boat on the Guadalquivir', 1, 'fc', 'a', 'ulasim'], ['At arabası turu', 'Horse-carriage ride', 2, 'fc', 'a', 'ulasim']],
  londra: [['West End müzikali', 'West End musical', 3, 'fcr', 'e', 'gezi'], ['Harry Potter stüdyo turu', 'Harry Potter studio tour', 3, 'fr', 'm', 'muze'], ['Thames teknesi', 'Thames boat', 1, 'fcrs', 'a', 'ulasim'], ['Camden Market', 'Camden Market', 1, 'rs', 'a', 'gezi'], ['Primrose Hill\'de gün batımı', 'Sunset on Primrose Hill', 1, 'crs', 's', 'manzara']],
  manchester: [['Maç günü', 'Match day', 3, 'rs', 'e', 'gezi'], ['Northern Quarter bar gezisi', 'Northern Quarter bars', 1, 'rs', 'e', 'yemek'], ['Peak District yürüyüşü', 'Peak District hike', 1, 'fcrs', 'm', 'manzara']],
  edinburgh: [['Hayalet turu', 'Ghost tour', 1, 'frs', 'e', 'gezi'], ['Arthur\'s Seat\'te gün batımı', 'Sunset on Arthur\'s Seat', 1, 'crs', 's', 'manzara'], ['Highlands günübirlik', 'Highlands day trip', 2, 'fcrs', 'm', 'manzara']],
  kahire: [['Piramitlerde deve turu', 'Camel ride at the pyramids', 2, 'fcr', 'm', 'gezi'], ['Nil\'de feluka', 'Felucca on the Nile', 1, 'crs', 's', 'ulasim'], ['Ses ve ışık gösterisi', 'Sound and light show', 2, 'fcs', 'e', 'gezi']],
  luksor: [['Şafakta balon', 'Balloon at dawn', 3, 'crs', 'm', 'manzara'], ['Felukayla Muz Adası', 'Felucca to Banana Island', 1, 'fcr', 'a', 'ulasim'], ['Karnak ses ve ışık', 'Karnak sound and light', 2, 'fcs', 'e', 'gezi']],
  iskenderiye: [['Kordon\'da gün batımı', 'Sunset on the Corniche', 1, 'fcrs', 's', 'manzara'], ['Tramvay turu', 'Tram ride', 1, 'fcrs', 'a', 'ulasim']],
  atina: [['Açık hava sineması', 'Open-air cinema', 1, 'crs', 'e', 'gezi'], ['Sounion\'da gün batımı', 'Sunset at Sounion', 2, 'fcrs', 's', 'manzara'], ['Nöbet değişimi', 'Changing of the guard', 1, 'fcrs', 'm', 'gezi']],
  santorini: [['Katamaran turu', 'Catamaran cruise', 3, 'cr', 'a', 'ulasim'], ['Fira-Oia yürüyüşü', 'Fira to Oia hike', 1, 'crs', 'm', 'manzara'], ['Oia\'da gün batımı', 'Sunset in Oia', 1, 'fcrs', 's', 'manzara']],
  mikonos: [['Delos tekne turu', 'Boat to Delos', 2, 'fcrs', 'm', 'muze'], ['Plaj kulübü', 'Beach club', 3, 'cr', 'a', 'gezi'], ['Chora gece hayatı', 'Chora nightlife', 2, 'r', 'e', 'gezi']],
  amsterdam: [['Kanal turu', 'Canal cruise', 1, 'fcrs', 'a', 'ulasim'], ['Bisikletle şehir', 'City by bike', 1, 'fcrs', 'm', 'gezi'], ['A\'DAM Lookout salıncak', 'A\'DAM Lookout swing', 2, 'cr', 's', 'manzara'], ['Jordaan\'da kahverengi kafeler', 'Brown cafés in Jordaan', 1, 'rs', 'e', 'yemek']],
  zaanseschans: [['Takunya atölyesi', 'Clog workshop', 1, 'f', 'a', 'gezi'], ['Değirmenin içi', 'Inside a windmill', 1, 'fcrs', 'm', 'gezi'], ['Bisiklet turu', 'Cycling the polders', 1, 'fcr', 'a', 'gezi']],
  rotterdam: [['Spido liman turu', 'Spido harbour tour', 1, 'fcrs', 'a', 'ulasim'], ['Su taksisi', 'Water taxi', 1, 'crs', 'e', 'ulasim']],
  berlin: [['Tempelhof\'ta bisiklet', 'Cycling Tempelhof', 1, 'fcrs', 'a', 'gezi'], ['Spree tekne turu', 'Spree boat tour', 1, 'fcrs', 'a', 'ulasim'], ['Berlin gece hayatı', 'Berlin nightlife', 2, 'r', 'e', 'gezi'], ['Pazar bit pazarı Mauerpark', 'Mauerpark flea market', 1, 'crs', 'm', 'gezi']],
  munih: [['Bira bahçesi akşamı', 'Beer garden evening', 1, 'fr', 'e', 'yemek'], ['Eisbach sörfçüleri', 'Eisbach surfers', 1, 'fcrs', 'a', 'gezi'], ['Olimpiyat Kulesi', 'Olympic Tower', 1, 'fcrs', 's', 'manzara']],
  hamburg: [['Liman turu', 'Harbour cruise', 1, 'fcrs', 'a', 'ulasim'], ['Elbphilharmonie konseri', 'Elbphilharmonie concert', 3, 'cs', 'e', 'gezi'], ['Pazar balık pazarı', 'Sunday fish market', 1, 'rs', 'm', 'yemek']],
  marakes: [['Hamam ve masaj', 'Hammam and massage', 2, 'cs', 'a', 'gezi'], ['Agafay çölünde akşam yemeği', 'Agafay desert dinner', 3, 'cr', 's', 'yemek'], ['Fas yemek kursu', 'Moroccan cooking class', 2, 'fcr', 'm', 'yemek'], ['Atlas Dağları günübirlik', 'Atlas Mountains day trip', 2, 'fcrs', 'm', 'manzara']],
  kazablanka: [['Kordon\'da yürüyüş', 'Walk along the Corniche', 1, 'fcrs', 's', 'manzara'], ['Habous Mahallesi', 'Habous Quarter', 1, 'fcrs', 'a', 'gezi']],
  fes: [['Rehberli medine turu', 'Guided medina tour', 1, 'fcrs', 'm', 'gezi'], ['Merinid Mezarlarında gün batımı', 'Sunset at the Merenid Tombs', 1, 'crs', 's', 'manzara']],
  agra: [['Tac Mahal\'de gün doğumu', 'Taj Mahal at sunrise', 2, 'fcrs', 'm', 'manzara'], ['Mehtab Bagh\'dan gün batımı', 'Sunset from Mehtab Bagh', 1, 'cr', 's', 'manzara']],
  yenidelhi: [['Eski Delhi\'de bisiklet rikşa', 'Cycle rickshaw in Old Delhi', 1, 'crs', 'm', 'ulasim'], ['Yemek turu', 'Food walk', 1, 'rs', 'e', 'yemek'], ['Bangla Sahib langar', 'Langar at Bangla Sahib', 1, 'fcrs', 'a', 'gezi']],
  mumbai: [['Marine Drive gün batımı', 'Sunset on Marine Drive', 1, 'fcrs', 's', 'manzara'], ['Bollywood stüdyo turu', 'Bollywood studio tour', 2, 'fr', 'a', 'gezi'], ['Elephanta feribotu', 'Ferry to Elephanta', 1, 'fcrs', 'm', 'ulasim']],
  lizbon: [['Fado gecesi', 'Fado night', 2, 'cs', 'e', 'gezi'], ['28 numaralı tramvay', 'Tram 28', 1, 'fcrs', 'm', 'ulasim'], ['Sintra günübirlik', 'Day trip to Sintra', 2, 'fcrs', 'm', 'gezi'], ['Miradouro\'da gün batımı', 'Sunset at a miradouro', 1, 'crs', 's', 'manzara']],
  porto: [['Douro nehir turu', 'Douro river cruise', 2, 'fcrs', 'a', 'ulasim'], ['Douro Vadisi şarap turu', 'Douro Valley wine tour', 3, 'cr', 'm', 'yemek'], ['Jardim do Morro gün batımı', 'Sunset at Jardim do Morro', 1, 'fcrs', 's', 'manzara']],
  prag: [['Vltava\'da tekne', 'Vltava boat', 1, 'fcrs', 'a', 'ulasim'], ['Bira tadım turu', 'Beer tasting', 2, 'rs', 'e', 'yemek'], ['Klasik müzik konseri', 'Classical concert', 2, 'fcs', 'e', 'gezi'], ['Letná Parkı\'nda gün batımı', 'Sunset at Letná Park', 1, 'crs', 's', 'manzara']],
  viyana: [['Opera\'da ayakta bilet', 'Standing tickets at the Opera', 1, 'cs', 'e', 'gezi'], ['Prater lunaparkı', 'Prater amusement park', 2, 'fr', 'a', 'gezi'], ['İspanyol Binicilik Okulu', 'Spanish Riding School', 2, 'fcs', 'm', 'gezi']],
  budapeste: [['Kaplıca', 'Thermal bath', 2, 'fcrs', 'a', 'gezi'], ['Tuna gece teknesi', 'Danube night cruise', 2, 'cr', 'e', 'ulasim'], ['Ruin bar turu', 'Ruin bar crawl', 1, 'r', 'e', 'yemek'], ['Gellért Tepesi', 'Gellért Hill', 1, 'fcrs', 's', 'manzara']],
  kopenhag: [['Tivoli akşamı', 'Evening at Tivoli', 2, 'fcr', 'e', 'gezi'], ['Kanalda yüzme', 'Harbour bath swim', 1, 'rs', 'a', 'gezi'], ['GoBoat ile kanal', 'Self-drive GoBoat', 2, 'cr', 'a', 'ulasim']],
  stockholm: [['Takımadalara vapur', 'Archipelago boat', 2, 'fcrs', 'm', 'ulasim'], ['Fika molası', 'Fika break', 1, 'fcrs', 'a', 'yemek'], ['Monteliusvägen\'de gün batımı', 'Sunset on Monteliusvägen', 1, 'crs', 's', 'manzara']],
  oslo: [['Fiyort turu', 'Fjord cruise', 2, 'fcrs', 'a', 'ulasim'], ['Yüzen sauna', 'Floating sauna', 2, 'crs', 's', 'gezi'], ['Holmenkollen zipline', 'Holmenkollen zipline', 2, 'r', 'm', 'manzara']],
  reykjavik: [['Kuzey ışıkları avı', 'Northern lights hunt', 2, 'fcrs', 'e', 'manzara'], ['Balina turu', 'Whale watching', 2, 'fcrs', 'm', 'ulasim'], ['Sky Lagoon', 'Sky Lagoon', 3, 'cr', 's', 'gezi']],
  dublin: [['Canlı müzikli pub gecesi', 'Live music pub night', 1, 'rs', 'e', 'yemek'], ['Howth uçurum yürüyüşü', 'Howth cliff walk', 1, 'fcrs', 'm', 'manzara'], ['Edebiyat pub turu', 'Literary pub crawl', 2, 'rs', 'e', 'gezi']],
  bruksel: [['Çikolata atölyesi', 'Chocolate workshop', 2, 'fcr', 'a', 'yemek'], ['Bira tadımı', 'Beer tasting', 2, 'rs', 'e', 'yemek'], ['Mini-Europe', 'Mini-Europe', 2, 'f', 'm', 'gezi']],
  zurih: [['Göl kıyısında yüzme', 'Lake swim at a badi', 1, 'crs', 'a', 'gezi'], ['Rigi veya Pilatus günübirlik', 'Day trip to Rigi or Pilatus', 3, 'fcrs', 'm', 'manzara']],
  varsova: [['Chopin konseri', 'Chopin concert', 2, 'fcs', 'e', 'gezi'], ['Vistül kıyısı barları', 'Vistula riverside bars', 1, 'rs', 'e', 'yemek']],
  krakow: [['Kazimierz\'de gece', 'Night in Kazimierz', 1, 'rs', 'e', 'yemek'], ['Vistül teknesi', 'Vistula boat', 1, 'fcrs', 'a', 'ulasim']],
  dubrovnik: [['Deniz kanosu', 'Sea kayaking', 2, 'cr', 'm', 'gezi'], ['Game of Thrones turu', 'Game of Thrones tour', 2, 'rs', 'a', 'gezi'], ['Teleferikle gün batımı', 'Cable car at sunset', 2, 'fcrs', 's', 'manzara']],
  floransa: [['Toskana şarap turu', 'Tuscan wine tour', 3, 'cr', 'm', 'yemek'], ['Makarna atölyesi', 'Pasta class', 2, 'fcr', 'a', 'yemek'], ['Piazzale Michelangelo\'da gün batımı', 'Sunset at Piazzale Michelangelo', 1, 'fcrs', 's', 'manzara']],
  venedik: [['Gondol turu', 'Gondola ride', 3, 'c', 's', 'ulasim'], ['Traghetto ile karşıya', 'Traghetto crossing', 1, 'fcrs', 'a', 'ulasim'], ['Murano cam atölyesi', 'Murano glassblowing', 1, 'fcrs', 'm', 'gezi']],
  izmir: [['Kordon\'da gün batımı', 'Sunset on the Kordon', 1, 'fcrs', 's', 'manzara'], ['Vapurla Karşıyaka', 'Ferry to Karşıyaka', 1, 'fcrs', 'a', 'ulasim'], ['Alaçatı\'da rüzgar sörfü', 'Windsurf in Alaçatı', 2, 'rs', 'a', 'gezi']],
  ankara: [['Kale\'de gün batımı', 'Sunset at the castle', 1, 'fcrs', 's', 'manzara'], ['Gençlik Parkı', 'Gençlik Park', 1, 'f', 'a', 'gezi']],
  mardin: [['Teras\'tan gün batımı', 'Sunset from a terrace', 1, 'fcrs', 's', 'manzara'], ['Gümüş telkari atölyesi', 'Filigree workshop', 1, 'cs', 'a', 'gezi']],
  trabzon: [['Yayla turu', 'Highland plateau tour', 2, 'fcrs', 'm', 'manzara'], ['Boztepe\'de çay', 'Tea on Boztepe', 1, 'fcrs', 's', 'manzara']],
  newyork: [['Broadway müzikali', 'Broadway musical', 3, 'fcr', 'e', 'gezi'], ['Staten Island Feribotu', 'Staten Island Ferry', 1, 'fcrs', 'a', 'ulasim'], ['Brooklyn Köprüsü\'nde yürüyüş', 'Walk the Brooklyn Bridge', 1, 'fcrs', 's', 'manzara'], ['Jazz kulübü', 'Jazz club', 2, 'crs', 'e', 'gezi'], ['Central Park\'ta bisiklet', 'Biking Central Park', 1, 'fcr', 'm', 'gezi']],
  sanfrancisco: [['Golden Gate\'te bisiklet', 'Bike over the Golden Gate', 2, 'fcrs', 'm', 'manzara'], ['Teleferik', 'Cable car ride', 1, 'fcrs', 'a', 'ulasim'], ['Twin Peaks\'te gün batımı', 'Sunset at Twin Peaks', 1, 'crs', 's', 'manzara']],
  toronto: [['Toronto Adaları feribotu', 'Ferry to the Toronto Islands', 1, 'fcrs', 'a', 'ulasim'], ['CN Tower EdgeWalk', 'CN Tower EdgeWalk', 3, 'r', 'm', 'manzara'], ['Maple Leafs maçı', 'Hockey game', 3, 'fr', 'e', 'gezi']],
  meksikosehri: [['Lucha libre', 'Lucha libre', 1, 'frs', 'e', 'gezi'], ['Xochimilco\'da trajinera', 'Trajinera in Xochimilco', 2, 'fcr', 'a', 'ulasim'], ['Teotihuacan\'da balon', 'Balloon over Teotihuacan', 3, 'cr', 'm', 'manzara']],
  rio: [['Samba gecesi', 'Samba night in Lapa', 1, 'rs', 'e', 'gezi'], ['Pedra da Gávea / Dois Irmãos yürüyüşü', 'Dois Irmãos hike', 1, 'rs', 'm', 'manzara'], ['Arpoador\'da gün batımı', 'Sunset at Arpoador', 1, 'fcrs', 's', 'manzara']],
  buenosaires: [['Tango dersi ve milonga', 'Tango class and milonga', 2, 'crs', 'e', 'gezi'], ['San Telmo pazarı', 'San Telmo market', 1, 'fcrs', 'm', 'gezi'], ['Futbol maçı', 'Football match', 2, 'r', 'e', 'gezi']],
  cusco: [['Inka Yolu yürüyüşü', 'Inca Trail hike', 3, 'rs', 'm', 'manzara'], ['Kutsal Vadi turu', 'Sacred Valley tour', 2, 'fcrs', 'm', 'gezi'], ['Pisco sour atölyesi', 'Pisco sour class', 2, 'cr', 'e', 'yemek']],
  seul: [['Hanbok ile saray', 'Palace in hanbok', 1, 'cr', 'm', 'gezi'], ['Han Nehri\'nde piknik', 'Han River picnic', 1, 'fcrs', 's', 'gezi'], ['Kore spa (jjimjilbang)', 'Korean spa', 1, 'fcrs', 'e', 'gezi'], ['DMZ turu', 'DMZ tour', 2, 'rs', 'm', 'muze']],
  pekin: [['Hutonglarda bisiklet', 'Cycling the hutongs', 1, 'fcrs', 'a', 'gezi'], ['Akrobasi gösterisi', 'Acrobatics show', 2, 'fc', 'e', 'gezi'], ['Çin Seddi\'nde kızak', 'Toboggan at Mutianyu', 2, 'fr', 'm', 'manzara']],
  hongkong: [['Symphony of Lights', 'Symphony of Lights', 1, 'fcrs', 'e', 'manzara'], ['Dragon\'s Back yürüyüşü', 'Dragon\'s Back hike', 1, 'rs', 'm', 'manzara'], ['Gece pazarı', 'Night market', 1, 'fcrs', 'e', 'yemek']],
  bangkok: [['Tuk-tuk turu', 'Tuk-tuk tour', 1, 'crs', 'e', 'ulasim'], ['Tay masajı', 'Thai massage', 1, 'crs', 'a', 'gezi'], ['Tay yemek kursu', 'Thai cooking class', 2, 'fcr', 'm', 'yemek'], ['Muay Thai maçı', 'Muay Thai fight', 2, 'r', 'e', 'gezi']],
  singapur: [['Gece safarisi', 'Night Safari', 2, 'fc', 'e', 'gezi'], ['Supertree ışık gösterisi', 'Supertree light show', 1, 'fcrs', 'e', 'manzara'], ['Sentosa plajları', 'Sentosa beaches', 2, 'fr', 'a', 'gezi']],
  bali: [['Batur\'da gün doğumu', 'Sunrise on Mount Batur', 2, 'crs', 'm', 'manzara'], ['Kecak dansı', 'Kecak dance at Uluwatu', 1, 'fcrs', 's', 'gezi'], ['Sörf dersi', 'Surf lesson', 2, 'rs', 'a', 'gezi'], ['Spa', 'Balinese spa', 2, 'c', 'a', 'gezi']],
  hanoi: [['Su kuklası gösterisi', 'Water puppet show', 1, 'fcrs', 'e', 'gezi'], ['Sokak yemekleri turu', 'Street food tour', 1, 'crs', 'e', 'yemek'], ['Ha Long teknede konaklama', 'Overnight Ha Long cruise', 3, 'cr', 'm', 'ulasim']],
  dubai: [['Çöl safarisi', 'Desert safari', 2, 'fcr', 's', 'gezi'], ['Abra ile Creek', 'Abra across the Creek', 1, 'fcrs', 'a', 'ulasim'], ['Aquaventure', 'Aquaventure waterpark', 3, 'fr', 'm', 'gezi']],
  tiflis: [['Kükürt hamamı', 'Sulphur bath', 1, 'crs', 'a', 'gezi'], ['Teleferikle Narikala', 'Cable car to Narikala', 1, 'fcrs', 's', 'manzara'], ['Kakheti şarap turu', 'Kakheti wine tour', 2, 'cr', 'm', 'yemek']],
  baku: [['Bulvarda akşam yürüyüşü', 'Evening on the Boulevard', 1, 'fcrs', 'e', 'gezi'], ['Çamur volkanları', 'Mud volcanoes', 2, 'frs', 'm', 'manzara']],
  kapstadt: [['Lion\'s Head\'de gün batımı', 'Sunset on Lion\'s Head', 1, 'crs', 's', 'manzara'], ['Penguen plajı', 'Penguin beach', 1, 'fcrs', 'a', 'gezi'], ['Köpek balığı kafesi', 'Shark cage diving', 3, 'rs', 'm', 'gezi']],
  zanzibar: [['Dhow ile gün batımı', 'Sunset dhow cruise', 2, 'cr', 's', 'ulasim'], ['Yunuslarla yüzme', 'Swim with dolphins', 2, 'fcr', 'm', 'gezi'], ['Baharat turu', 'Spice tour', 1, 'fcrs', 'm', 'gezi']],
  sidney: [['Bondi-Coogee yürüyüşü', 'Bondi to Coogee walk', 1, 'fcrs', 'm', 'manzara'], ['Manly feribotu', 'Manly ferry', 1, 'fcrs', 'a', 'ulasim'], ['Opera\'da gösteri', 'Show at the Opera House', 3, 'cs', 'e', 'gezi']],
  queenstown: [['Bungee', 'Bungee jump', 3, 'rs', 'm', 'gezi'], ['Jet bot', 'Shotover Jet', 3, 'fr', 'a', 'ulasim'], ['Skyline luge', 'Skyline luge', 2, 'fcrs', 's', 'manzara']]
};
