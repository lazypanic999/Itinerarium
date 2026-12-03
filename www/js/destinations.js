/* ---------------- DESTINATIONS & TAM 5 GÜNLÜK PLANLAR ---------------- */
const DESTINATIONS = {
  roma: {
    countryId:'it', country:'İtalya', city:'Roma', eyebrowCountry:'ROMA', accent:'#c9a227', accentSoft:'#8f7420', defaultSubtitle:'Roma Antik Miras Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M40 88 Q40 20 300 20 Q560 20 560 88" /><path d="M55 88 Q55 34 300 34 Q545 34 545 88" /><path d="M70 88 Q70 48 300 48 Q530 48 530 88" /><path d="M85 88 Q85 60 300 60 Q515 60 515 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.6" fill="none"><path d="M100 88 L100 62 M124 88 L124 55 M148 88 L148 49 M172 88 L172 45 M196 88 L196 42 M220 88 L220 40 M244 88 L244 38.5 M268 88 L268 37.5 M300 88 L300 37 M332 88 L332 37.5 M356 88 L356 38.5 M380 88 L380 40 M404 88 L404 42 M428 88 L428 45 M452 88 L452 49 M476 88 L476 55 M500 88 L500 62"/></g></svg>`,
    samples:[
      [{time:'09:00', title:'Kolezyum & Forum Romano', cat:'muze', place:'Piazza del Colosseo', note:'Biletler önceden alınmalı.'}, {time:'13:00', title:'Trastevere Öğle Yemeği', cat:'yemek', place:'Trastevere', note:'Geleneksel Roma makarnaları.'}, {time:'17:30', title:'Palatino Tepesi Gün Batımı', cat:'manzara', place:'Palatino', note:'Harika şehir manzarası.'}],
      [{time:'09:30', title:'Vatikan Müzeleri', cat:'muze', place:'Vatikan', note:'Sistine Şapeli keşfi.'}, {time:'13:30', title:'San Pietro Bazilikası', cat:'gezi', place:'Vatikan', note:''}, {time:'19:00', title:'Prati Bölgesinde Akşam Yemeği', cat:'yemek', place:'Prati', note:''}],
      [{time:'10:00', title:'Pantheon Ziyareti', cat:'muze', place:'Piazza della Rotonda', note:''}, {time:'12:00', title:'Trevi Çeşmesi', cat:'gezi', place:'Fontana di Trevi', note:'Para atma geleneği.'}, {time:'15:00', title:'İspanyol Merdivenleri', cat:'gezi', place:'Piazza di Spagna', note:''}],
      [{time:'10:00', title:'Borghese Galerisi', cat:'muze', place:'Villa Borghese', note:'Rezervasyon şart.'}, {time:'14:00', title:'Popolo Meydanı', cat:'gezi', place:'Piazza del Popolo', note:''}],
      [{time:'10:30', title:'Campo de Fiori Pazarı', cat:'gezi', place:'Campo de Fiori', note:'Yerel lezzet alışverişi.'}, {time:'14:00', title:'Castel Sant Angelo', cat:'muze', place:'Tiber Nehri', note:''}]
    ]
  },
  milano: {
    countryId:'it', country:'İtalya', city:'Milano', eyebrowCountry:'MİLANO', accent:'#93a7b3', accentSoft:'#647884', defaultSubtitle:'Milano Moda ve Sanat Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M260 88 L260 50 L270 40 L280 50 L280 88 M285 88 L285 30 L300 15 L315 30 L315 88 M320 88 L320 50 L330 40 L340 50 L340 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M60 88 L540 88" /><path d="M270 40 L270 25 M300 15 L300 5 M330 40 L330 25" /></g></svg>`,
    samples:[
      [{time:'10:00', title:'Duomo Katedrali', cat:'muze', place:'Piazza del Duomo', note:'Çatı katı terasına çıkın.'}, {time:'14:00', title:'Galleria Vittorio Emanuele II', cat:'gezi', place:'Duomo Meydanı', note:'Alışveriş galerisi.'}],
      [{time:'10:30', title:'Sforza Kalesi', cat:'muze', place:'Castello Sforzesco', note:''}, {time:'14:30', title:'Sempione Parkı', cat:'gezi', place:'Parco Sempione', note:''}],
      [{time:'11:00', title:'Brera Sanat Galerisi', cat:'muze', place:'Brera', note:''}, {time:'16:00', title:'Navigli Kanalı', cat:'manzara', place:'Navigli', note:'Aperitivo molası.'}],
      [{time:'10:00', title:'Santa Maria delle Grazie', cat:'muze', place:'Milano', note:'Son Akşam Yemeği tablosu.'}],
      [{time:'11:00', title:'Moda Bölgesi', cat:'gezi', place:'Via Monte Napoleone', note:''}]
    ]
  },
  napoli: {
    countryId:'it', country:'İtalya', city:'Napoli', eyebrowCountry:'NAPOLİ', accent:'#c9713f', accentSoft:'#8f4c28', defaultSubtitle:'Napoli Tarih ve Lezzet Keşfi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M150 88 Q240 60 270 30 L300 35 Q350 70 450 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M270 30 Q285 15 300 10 M280 33 Q295 20 310 18" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Ulusal Arkeoloji Müzesi', cat:'muze', place:'Piazza Museo', note:''}, {time:'13:30', title:'L Antica Pizzeria da Michele', cat:'yemek', place:'Via Cesare Sersale', note:'Gerçek Napoli pizzası.'}],
      [{time:'09:00', title:'Pompei Antik Kenti', cat:'gezi', place:'Pompei', note:'Trenle ulaşım.'}],
      [{time:'10:00', title:'Castel Nuovo & Plebiscito', cat:'gezi', place:'Piazza del Plebiscito', note:''}],
      [{time:'10:00', title:'Vezüv Yanardağı Krater Yürüyüşü', cat:'manzara', place:'Vezüv', note:'Rahat ayakkabı giyin.'}],
      [{time:'11:00', title:'Spaccanapoli Sokakları', cat:'gezi', place:'Historic Center', note:'Dar sokaklar.'}]
    ]
  },
  paris: {
    countryId:'fr', country:'Fransa', city:'Paris', eyebrowCountry:'PARİS', accent:'#6f96c4', accentSoft:'#4a6a90', defaultSubtitle:'Paris Romantik Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M300 4 L300 18"/><path d="M300 6 L316 34 L342 58 L392 88"/><path d="M300 6 L284 34 L258 58 L208 88"/><path d="M280 34 L320 34"/><path d="M258 58 L342 58"/><path d="M208 88 Q250 68 300 68 Q350 68 392 88"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M290 26 L300 18 L310 26"/><path d="M280 34 L338 58 M320 34 L262 58 M270 46 L330 46"/><path d="M258 58 L392 88 M342 58 L208 88 M230 74 L370 74"/></g></svg>`,
    samples:[
      [{time:'09:00', title:'Eyfel Kulesi', cat:'manzara', place:'Champ de Mars', note:'Erken gitmek iyi olur.'}, {time:'14:00', title:'Seine Nehri Tekne Turu', cat:'gezi', place:'Seine', note:''}],
      [{time:'09:30', title:'Louvre Müzesi', cat:'muze', place:'Rue de Rivoli', note:'Mona Lisa ziyareti.'}, {time:'15:00', title:'Tuileries Bahçesi', cat:'gezi', place:'Place de la Concorde', note:''}],
      [{time:'10:00', title:'Notre-Dame Katedrali', cat:'gezi', place:'Île de la Cité', note:''}],
      [{time:'10:30', title:'Montmartre ve Sacré-Cœur', cat:'manzara', place:'Montmartre', note:'Ressamlar tepesi.'}],
      [{time:'11:00', title:'Şanzelize Caddesi & Zafer Takı', cat:'gezi', place:'Champs-Élysées', note:''}]
    ]
  },
  monako: {
    countryId:'fr', country:'Fransa', city:'Monako', eyebrowCountry:'MONAKO', accent:'#c34848', accentSoft:'#8a2f2f', defaultSubtitle:'Monako Lüks Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M240 88 L260 55 L340 55 L360 88" /><path d="M270 55 L270 35 Q300 20 330 35 L330 55" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M280 55 L280 35 M300 55 L300 25 M320 55 L320 35" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'10:00', title:'Prens Sarayı', cat:'gezi', place:'Monaco-Ville', note:'Nöbet değişimi.'}, {time:'14:00', title:'Oşinografi Müzesi', cat:'muze', place:'Monaco', note:''}],
      [{time:'11:00', title:'Monte Carlo Casino', cat:'gezi', place:'Place du Casino', note:''}],
      [{time:'10:30', title:'Port Hercule', cat:'manzara', place:'Port Hercule', note:'Lüks yat limanı.'}],
      [{time:'11:00', title:'Egzotik Bahçe', cat:'gezi', place:'Monako', note:'Kaktüsler ve deniz manzarası.'}],
      [{time:'12:00', title:'Larvotto Plajı', cat:'manzara', place:'Larvotto', note:'Sahil yürüyüşü.'}]
    ]
  },
  strazburg: {
    countryId:'fr', country:'Fransa', city:'Strazburg', eyebrowCountry:'STRAZBURG', accent:'#b98a5a', accentSoft:'#7d5f3d', defaultSubtitle:'Strazburg Kanal Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M260 88 L260 30 L280 10 L300 30 L300 88" /><path d="M310 88 L310 50 L330 30 L350 50 L350 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M280 10 L280 5 M270 50 L290 50 M270 65 L290 65 M320 60 L340 60" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'10:00', title:'Strazburg Katedrali', cat:'muze', place:'Place de la Cathédrale', note:'Astronomik saat.'}, {time:'14:00', title:'Kammerzell Evi', cat:'gezi', place:'Cathedral Square', note:''}],
      [{time:'09:30', title:'Küçük Fransa', cat:'gezi', place:'Grand Île', note:'Ahşap evler ve kanallar.'}],
      [{time:'11:00', title:'Tekne ile Kanal Turu', cat:'ulasim', place:'Ill Nehri', note:''}],
      [{time:'10:00', title:'Rohan Sarayı', cat:'muze', place:'Place du Château', note:''}],
      [{time:'11:00', title:'Kléber Meydanı', cat:'gezi', place:'Place Kléber', note:''}]
    ]
  },
  tokyo: {
    countryId:'jp', country:'Japonya', city:'Tokyo', eyebrowCountry:'TOKYO', accent:'#c9707a', accentSoft:'#8f4a53', defaultSubtitle:'Tokyo Keşfi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M180 88 L300 20 L420 88"/><path d="M440 88 L436 46 M480 88 L484 46"/><path d="M425 46 Q460 34 495 46"/><path d="M436 62 L484 62"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M258 50 Q300 38 342 50"/><path d="M430 54 L490 54"/><path d="M60 88 L540 88"/></g></svg>`,
    samples:[
      [{time:'09:00', title:'Senso-ji Tapınağı', cat:'muze', place:'Asakusa', note:''}, {time:'13:00', title:'Tokyo Skytree', cat:'manzara', place:'Oshiage', note:''}],
      [{time:'10:00', title:'Meiji Tapınağı', cat:'gezi', place:'Shibuya', note:''}, {time:'14:00', title:'Shibuya Yaya Geçidi', cat:'gezi', place:'Shibuya', note:''}],
      [{time:'10:30', title:'Akihabara', cat:'gezi', place:'Akihabara', note:'Elektronik ve anime.'}],
      [{time:'10:00', title:'TeamLab Planets', cat:'muze', place:'Toyosu', note:'Dijital sanat.'}],
      [{time:'11:00', title:'Ginza Alışveriş', cat:'gezi', place:'Ginza', note:''}]
    ]
  },
  osaka: {
    countryId:'jp', country:'Japonya', city:'Osaka', eyebrowCountry:'OSAKA', accent:'#5f9270', accentSoft:'#3f634b', defaultSubtitle:'Osaka Lezzet Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M260 88 L270 65 L330 65 L340 88" /><path d="M270 65 L260 55 L340 55 L330 65" /><path d="M280 55 L275 35 L325 35 L320 55" /><path d="M285 35 L280 20 L320 20 L315 35" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Osaka Kalesi', cat:'muze', place:'Chuo Ward', note:''}, {time:'14:00', title:'Umeda Sky Building', cat:'manzara', place:'Umeda', note:''}],
      [{time:'11:00', title:'Dotonbori Kanalı', cat:'gezi', place:'Namba', note:'Sokak lezzetleri.'}],
      [{time:'10:00', title:'Osaka Akvaryumu', cat:'muze', place:'Tempozan', note:''}],
      [{time:'10:30', title:'Shinsekai & Tsutenkaku', cat:'gezi', place:'Naniwa', note:'Retro Osaka.'}],
      [{time:'11:00', title:'Shinsaibashi', cat:'gezi', place:'Shinsaibashi', note:'Alışveriş.'}]
    ]
  },
  kyoto: {
    countryId:'jp', country:'Japonya', city:'Kyoto', eyebrowCountry:'KYOTO', accent:'#a1645e', accentSoft:'#6e3f3b', defaultSubtitle:'Kyoto Tapınaklar Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M250 88 L250 30 M310 88 L310 30" /><path d="M230 45 L330 45" /><path d="M240 30 Q280 35 320 30" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M350 88 L360 50 L370 50 L380 88 M365 50 L365 20 M355 35 L375 35" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'08:30', title:'Fushimi Inari', cat:'muze', place:'Fushimi', note:'Kırmızı kapılar.'}, {time:'14:00', title:'Kiyomizu-dera', cat:'muze', place:'Higashiyama', note:''}],
      [{time:'08:00', title:'Arashiyama Bambu Ormanı', cat:'manzara', place:'Arashiyama', note:''}],
      [{time:'10:00', title:'Kinkaku-ji (Altın Pavillon)', cat:'muze', place:'North Kyoto', note:''}],
      [{time:'10:30', title:'Gion Mahallesi', cat:'gezi', place:'Gion', note:'Geyşa kültürü.'}],
      [{time:'11:00', title:'Nishiki Pazarı', cat:'gezi', place:'Downtown Kyoto', note:''}]
    ]
  },
  istanbul: {
    countryId:'tr', country:'Türkiye', city:'İstanbul', eyebrowCountry:'İSTANBUL', accent:'#b8543f', accentSoft:'#833a2b', defaultSubtitle:'İstanbul Tarihi Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M230 82 Q300 18 370 82"/><path d="M230 60 L230 82 M370 60 L370 82 M230 82 L370 82"/><path d="M140 74 Q170 48 200 74 M140 74 L140 86 M200 74 L200 86 M140 86 L200 86"/><path d="M400 74 Q430 48 460 74 M400 74 L400 86 M460 74 L460 86 M400 86 L460 86"/><path d="M90 88 L90 22 M84 22 L90 12 L96 22"/><path d="M510 88 L510 22 M504 22 L510 12 L516 22"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M255 65 Q300 40 345 65"/><path d="M84 40 L96 40 M504 40 L516 40"/><path d="M60 88 L540 88"/></g></svg>`,
    samples:[
      [{time:'09:00', title:'Ayasofya & Sultanahmet', cat:'muze', place:'Sultanahmet', note:''}, {time:'13:30', title:'Topkapı Sarayı', cat:'muze', place:'Sultanahmet', note:''}],
      [{time:'10:00', title:'Kapalıçarşı', cat:'gezi', place:'Fatih', note:''}],
      [{time:'10:30', title:'Boğaz Turu', cat:'ulasim', place:'Eminönü', note:''}, {time:'14:00', title:'Dolmabahçe Sarayı', cat:'muze', place:'Beşiktaş', note:''}],
      [{time:'11:00', title:'Galata Kulesi', cat:'manzara', place:'Beyoğlu', note:''}],
      [{time:'10:00', title:'Kuzguncuk', cat:'gezi', place:'Üsküdar', note:'Renkli evler.'}]
    ]
  },
  antalya: {
    countryId:'tr', country:'Türkiye', city:'Antalya', eyebrowCountry:'ANTALYA', accent:'#5991b3', accentSoft:'#3a6682', defaultSubtitle:'Antalya Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M270 88 L270 20 M290 88 L290 20" /><path d="M265 20 L295 20 L295 15 L280 5 L265 15 Z" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M330 88 Q325 50 335 40 Q350 30 360 45 Q340 35 335 40 Q320 30 310 40 Q325 45 335 40" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Kaleiçi', cat:'gezi', place:'Kaleiçi', note:''}, {time:'14:00', title:'Antalya Müzesi', cat:'muze', place:'Konyaaltı', note:''}],
      [{time:'10:00', title:'Düden Şelalesi', cat:'manzara', place:'Kepez', note:''}],
      [{time:'09:00', title:'Termessos Antik Kenti', cat:'muze', place:'Güllük Dağı', note:''}],
      [{time:'10:00', title:'Kemer ve Göynük Kanyonu', cat:'gezi', place:'Kemer', note:''}],
      [{time:'10:30', title:'Köprülü Kanyon Rafting', cat:'gezi', place:'Manavgat', note:''}]
    ]
  },
  kapadokya: {
    countryId:'tr', country:'Türkiye', city:'Kapadokya', eyebrowCountry:'KAPADOKYA', accent:'#bd8e5b', accentSoft:'#8a6137', defaultSubtitle:'Kapadokya Balon Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M240 88 Q250 50 260 40 Q270 50 280 88" /><path d="M320 88 Q330 60 340 50 Q350 60 360 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><circle cx="300" cy="25" r="12" /><path d="M294 35 L296 42 L304 42 L306 35" /><circle cx="230" cy="35" r="8" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'05:30', title:'Gün Doğumu Balon Turu', cat:'manzara', place:'Göreme', note:''}, {time:'10:30', title:'Göreme Açık Hava Müzesi', cat:'muze', place:'Göreme', note:''}],
      [{time:'09:30', title:'Paşabağları', cat:'gezi', place:'Zelve', note:''}],
      [{time:'10:00', title:'Derinkuyu Yeraltı Şehri', cat:'muze', place:'Nevşehir', note:''}],
      [{time:'10:30', title:'Uçhisar Kalesi', cat:'manzara', place:'Uçhisar', note:''}],
      [{time:'10:00', title:'Avanos Çömlek Atölyesi', cat:'gezi', place:'Avanos', note:''}]
    ]
  },
  barcelona: {
    countryId:'es', country:'İspanya', city:'Barcelona', eyebrowCountry:'BARCELONA', accent:'#cf8a52', accentSoft:'#93602f', defaultSubtitle:'Barcelona Gaudi Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M160 88 L163 58 L168 48 L173 58 L176 88"/><path d="M220 88 L224 44 L230 32 L236 44 L240 88"/><path d="M290 88 L294 30 L300 14 L306 30 L310 88"/><path d="M360 88 L364 44 L370 32 L376 44 L380 88"/><path d="M424 88 L427 58 L432 48 L437 58 L440 88"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M226 60 L226 80 M234 60 L234 80"/><path d="M296 45 L296 78 M304 45 L304 78"/><path d="M366 60 L366 80 M374 60 L374 80"/><path d="M60 88 L540 88"/></g></svg>`,
    samples:[
      [{time:'09:00', title:'Sagrada Familia', cat:'muze', place:'Eixample', note:''}, {time:'14:00', title:'Casa Batlló', cat:'gezi', place:'Passeig de Gràcia', note:''}],
      [{time:'10:00', title:'Park Güell', cat:'gezi', place:'Gràcia', note:''}],
      [{time:'10:30', title:'La Rambla & Boqueria', cat:'gezi', place:'La Rambla', note:''}],
      [{time:'10:00', title:'Montjuïc Tepesi', cat:'manzara', place:'Montjuïc', note:''}],
      [{time:'10:30', title:'Picasso Müzesi', cat:'muze', place:'El Born', note:''}]
    ]
  },
  madrid: {
    countryId:'es', country:'İspanya', city:'Madrid', eyebrowCountry:'MADRİD', accent:'#a13a3a', accentSoft:'#6e2525', defaultSubtitle:'Madrid Sanat Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M240 88 L240 40 L360 40 L360 88" /><path d="M260 88 L260 60 Q275 45 290 60 L290 88" /><path d="M310 88 L310 60 Q325 45 340 60 L340 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M290 88 L290 70 Q300 65 310 70 L310 88" /><path d="M240 45 L360 45" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Prado Müzesi', cat:'muze', place:'Paseo del Prado', note:''}, {time:'14:00', title:'Retiro Parkı', cat:'gezi', place:'Retiro', note:''}],
      [{time:'10:00', title:'Kraliyet Sarayı', cat:'muze', place:'Calle de Bailén', note:''}],
      [{time:'10:30', title:'Gran Vía', cat:'gezi', place:'Gran Vía', note:''}],
      [{time:'10:00', title:'Reina Sofia Müzesi', cat:'muze', place:'Atocha', note:''}],
      [{time:'11:00', title:'San Miguel Pazarı', cat:'yemek', place:'Plaza de San Miguel', note:''}]
    ]
  },
  sevilla: {
    countryId:'es', country:'İspanya', city:'Sevilla', eyebrowCountry:'SEVİLLA', accent:'#c7b24c', accentSoft:'#8f7f32', defaultSubtitle:'Sevilla Flamenko Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M280 88 L280 20 L320 20 L320 88" /><path d="M285 20 L285 10 L315 10 L315 20" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M295 10 L295 0 L305 0 L305 10" /><path d="M280 40 L320 40 M280 60 L320 60" /><path d="M290 88 L290 60 M310 88 L310 60" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Sevilla Katedrali', cat:'muze', place:'Avenida de la Constitución', note:''}, {time:'13:30', title:'Real Alcázar', cat:'muze', place:'Patio de Banderas', note:''}],
      [{time:'10:00', title:'İspanya Meydanı', cat:'gezi', place:'Parque de María Luisa', note:''}],
      [{time:'10:30', title:'Santa Cruz', cat:'gezi', place:'Barrio Santa Cruz', note:''}],
      [{time:'11:00', title:'Metropol Parasol', cat:'manzara', place:'Plaza de la Encarnación', note:''}],
      [{time:'20:00', title:'Flamenko Gösterisi', cat:'gezi', place:'Triana', note:''}]
    ]
  },
  londra: {
    countryId:'gb', country:'İngiltere', city:'Londra', eyebrowCountry:'LONDRA', accent:'#5b729a', accentSoft:'#3c4d6c', defaultSubtitle:'Londra Müze Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M270 88 L270 30 M330 88 L330 30"/><path d="M266 30 L334 30"/><path d="M280 24 L300 4 L320 24"/><circle cx="300" cy="52" r="14"/><path d="M300 52 L300 42 M300 52 L308 54"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M266 24 L266 30 M278 24 L278 30 M290 24 L290 30 M310 24 L310 30 M322 24 L322 30 M334 24 L334 30"/><path d="M300 40 L300 38 M300 66 L300 64 M286 52 L288 52 M312 52 L314 52"/><path d="M240 88 L360 88"/></g></svg>`,
    samples:[
      [{time:'09:00', title:'Big Ben', cat:'gezi', place:'Westminster', note:''}, {time:'11:00', title:'London Eye', cat:'manzara', place:'South Bank', note:''}],
      [{time:'10:00', title:'British Museum', cat:'muze', place:'Bloomsbury', note:''}],
      [{time:'10:00', title:'Londra Kulesi', cat:'muze', place:'Tower Hill', note:''}],
      [{time:'10:30', title:'Buckingham Sarayı', cat:'gezi', place:'Westminster', note:''}],
      [{time:'11:00', title:'Camden Town', cat:'gezi', place:'Camden', note:''}]
    ]
  },
  manchester: {
    countryId:'gb', country:'İngiltere', city:'Manchester', eyebrowCountry:'MANCHESTER', accent:'#854e4e', accentSoft:'#5c3232', defaultSubtitle:'Manchester Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M240 88 L240 20 M260 88 L260 20" /><path d="M300 88 L300 40 M320 88 L320 40" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M220 50 L340 50 M220 70 L340 70" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'10:00', title:'Bilim Müzesi', cat:'muze', place:'Liverpool Road', note:''}],
      [{time:'10:30', title:'Old Trafford', cat:'gezi', place:'Stretford', note:''}],
      [{time:'10:00', title:'John Rylands Kütüphanesi', cat:'muze', place:'Deansgate', note:''}],
      [{time:'11:00', title:'Northern Quarter', cat:'gezi', place:'Northern Quarter', note:''}],
      [{time:'11:00', title:'Imperial War Museum', cat:'muze', place:'Trafford', note:''}]
    ]
  },
  edinburgh: {
    countryId:'gb', country:'İngiltere', city:'Edinburgh', eyebrowCountry:'EDİNBURGH', accent:'#4e6659', accentSoft:'#304239', defaultSubtitle:'Edinburgh Tarih Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M200 88 L220 60 L320 60 L350 88" /><path d="M230 60 L230 40 L250 40 L250 50 L270 50 L270 30 L290 30 L290 45 L310 45 L310 60" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M235 40 L235 30 M275 30 L275 20" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Edinburgh Kulesi', cat:'muze', place:'Castlehill', note:''}, {time:'13:30', title:'Royal Mile', cat:'gezi', place:'Old Town', note:''}],
      [{time:'10:00', title:'Holyrood Sarayı', cat:'muze', place:'Canongate', note:''}],
      [{time:'10:30', title:'İskoçya Ulusal Müzesi', cat:'muze', place:'Chambers Street', note:''}],
      [{time:'10:00', title:'Dean Village', cat:'gezi', place:'Water of Leith', note:''}],
      [{time:'11:00', title:'New Town', cat:'gezi', place:'Charlotte Square', note:''}]
    ]
  },
  kahire: {
    countryId:'eg', country:'Mısır', city:'Kahire', eyebrowCountry:'KAHİRE', accent:'#cfa15a', accentSoft:'#8f6f3a', defaultSubtitle:'Kahire Piramitler Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M180 88 L260 30 L340 88"/><path d="M320 88 L380 45 L440 88"/><path d="M410 88 L450 55 L490 88"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M60 88 L540 88"/></g></svg>`,
    samples:[
      [{time:'08:30', title:'Gize Piramitleri', cat:'muze', place:'Giza', note:''}],
      [{time:'09:30', title:'Mısır Müzesi', cat:'muze', place:'Tahrir', note:''}],
      [{time:'10:00', title:'Han el-Halili', cat:'gezi', place:'Islamic Cairo', note:''}],
      [{time:'10:30', title:'Kıpti Kahire', cat:'gezi', place:'Old Cairo', note:''}],
      [{time:'11:00', title:'Nil Nehri Tekne', cat:'ulasim', place:'Nile', note:''}]
    ]
  },
  luksor: {
    countryId:'eg', country:'Mısır', city:'Luksor', eyebrowCountry:'LUKSOR', accent:'#c17b4d', accentSoft:'#87532f', defaultSubtitle:'Luksor Antik Mısır Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M200 88 L200 30 M192 30 L208 30 M192 24 L208 24 L208 30 L192 30 Z"/><path d="M250 88 L250 26 M242 26 L258 26 M242 20 L258 20 L258 26 L242 26 Z"/><path d="M300 88 L300 22 M292 22 L308 22 M292 16 L308 16 L308 22 L292 22 Z"/><path d="M350 88 L350 26 M342 26 L358 26 M342 20 L358 20 L358 26 L342 26 Z"/><path d="M400 88 L400 30 M392 30 L408 30 M392 24 L408 24 L408 30 L392 30 Z"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M150 88 L500 88"/></g></svg>`,
    samples:[
      [{time:'08:00', title:'Karnak Tapınağı', cat:'muze', place:'East Bank', note:''}],
      [{time:'07:30', title:'Krallar Vadisi', cat:'muze', place:'West Bank', note:''}],
      [{time:'09:00', title:'Memnon Heykelleri', cat:'gezi', place:'West Bank', note:''}],
      [{time:'09:30', title:'Luksor Müzesi', cat:'muze', place:'Corniche', note:''}],
      [{time:'08:00', title:'Balon Turu', cat:'manzara', place:'West Bank', note:''}]
    ]
  },
  iskenderiye: {
    countryId:'eg', country:'Mısır', city:'İskenderiye', eyebrowCountry:'İSKENDERİYE', accent:'#427da6', accentSoft:'#2b5573', defaultSubtitle:'İskenderiye Sahil Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M220 88 A 120 120 0 0 1 380 88" /><path d="M240 88 L300 30 L360 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M60 88 Q80 80 100 88 T140 88 T180 88" /><path d="M420 88 Q440 80 460 88 T500 88 T540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Kayt Bey Kalesi', cat:'muze', place:'Eastern Harbour', note:''}],
      [{time:'10:00', title:'Montazah Sarayı', cat:'gezi', place:'Montaza', note:''}],
      [{time:'10:30', title:'Roma Amfitiyatrosu', cat:'muze', place:'Kom el-Dikka', note:''}],
      [{time:'11:00', title:'İskenderiye Kütüphanesi', cat:'muze', place:'Shatby', note:''}],
      [{time:'10:00', title:'Corniche Yürüyüşü', cat:'manzara', place:'Corniche', note:''}]
    ]
  },
  atina: {
    countryId:'gr', country:'Yunanistan', city:'Atina', eyebrowCountry:'ATİNA', accent:'#5f8fae', accentSoft:'#3f6178', defaultSubtitle:'Atina Antik Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M220 40 L300 15 L380 40"/><path d="M210 40 L390 40"/><path d="M222 40 L222 88 M249 40 L249 88 M276 40 L276 88 M300 40 L300 88 M324 40 L324 88 M351 40 L351 88 M378 40 L378 88"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M200 88 L400 88 M205 84 L395 84 M210 80 L390 80"/></g></svg>`,
    samples:[
      [{time:'08:30', title:'Akropolis', cat:'muze', place:'Acropolis', note:''}, {time:'13:00', title:'Akropolis Müzesi', cat:'muze', place:'Makrygianni', note:''}],
      [{time:'10:00', title:'Antik Agora', cat:'muze', place:'Monastiraki', note:''}, {time:'14:00', title:'Plaka', cat:'gezi', place:'Plaka', note:''}],
      [{time:'10:30', title:'Syntagma Meydanı', cat:'gezi', place:'Syntagma', note:''}],
      [{time:'10:00', title:'Lykavittos Tepesi', cat:'manzara', place:'Kolonaki', note:''}],
      [{time:'10:30', title:'Panathenaic Stadyumu', cat:'muze', place:'Vasileos', note:''}]
    ]
  },
  santorini: {
    countryId:'gr', country:'Yunanistan', city:'Santorini', eyebrowCountry:'SANTORİNİ', accent:'#4a90b8', accentSoft:'#2f6483', defaultSubtitle:'Santorini Ege Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M60 88 Q150 60 250 88 Q350 60 450 88 Q500 70 540 88"/><path d="M135 70 L135 58 L165 58 L165 70"/><path d="M135 58 Q150 42 165 58"/><path d="M280 65 L280 50 L320 50 L320 65"/><path d="M280 50 Q300 28 320 50"/><path d="M300 28 L300 20"/><path d="M415 72 L415 60 L445 60 L445 72"/><path d="M415 60 Q430 46 445 60"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M145 62 L155 62 M292 54 L308 54 M424 64 L436 64"/></g></svg>`,
    samples:[
      [{time:'10:00', title:'Fira Merkez', cat:'gezi', place:'Fira', note:''}],
      [{time:'10:30', title:'Oia Gün Batımı', cat:'manzara', place:'Oia', note:''}],
      [{time:'11:00', title:'Akrotiri', cat:'muze', place:'Akrotiri', note:''}],
      [{time:'10:30', title:'Pyrgos Köyü', cat:'gezi', place:'Pyrgos', note:''}],
      [{time:'11:00', title:'Kamari Plajı', cat:'manzara', place:'Kamari', note:''}]
    ]
  },
  mikonos: {
    countryId:'gr', country:'Yunanistan', city:'Mikonos', eyebrowCountry:'MİKONOS', accent:'#6eb1d9', accentSoft:'#487b99', defaultSubtitle:'Mikonos Adalar Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M270 88 L280 45 L320 45 L330 88" /><circle cx="300" cy="45" r="4" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M300 45 L275 25 M300 45 L325 25 M300 45 L275 65 M300 45 L325 65" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'10:00', title:'Rüzgar Değirmenleri', cat:'manzara', place:'Mykonos Town', note:''}, {time:'13:00', title:'Küçük Venedik', cat:'manzara', place:'Alefkandra', note:''}],
      [{time:'10:30', title:'Paraportiani Kilisesi', cat:'muze', place:'Kastro', note:''}],
      [{time:'11:00', title:'Super Paradise Plajı', cat:'manzara', place:'Super Paradise', note:''}],
      [{time:'10:00', title:'Ano Mera Köyü', cat:'gezi', place:'Ano Mera', note:''}],
      [{time:'11:00', title:'Delos Adası', cat:'muze', place:'Delos', note:''}]
    ]
  },
  amsterdam: {
    countryId:'nl', country:'Hollanda', city:'Amsterdam', eyebrowCountry:'AMSTERDAM', accent:'#c97a3a', accentSoft:'#8f5326', defaultSubtitle:'Amsterdam Kanal Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M140 88 L140 50 L155 30 L170 50 L170 88"/><path d="M210 88 L210 48 L225 28 L240 48 L240 88"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M60 88 L460 88"/><path d="M150 70 L160 70 M215 65 L230 65 M255 65 L268 65 M288 68 L298 68"/></g></svg>`,
    samples:[
      [{time:'09:30', title:'Van Gogh Müzesi', cat:'muze', place:'Museumplein', note:''}, {time:'14:00', title:'Rijksmuseum', cat:'muze', place:'Museumplein', note:''}],
      [{time:'10:00', title:'Anne Frank Evi', cat:'muze', place:'Prinsengracht', note:''}],
      [{time:'10:30', title:'Kanal Turu', cat:'ulasim', place:'Damrak', note:''}],
      [{time:'11:00', title:'Vondelpark', cat:'gezi', place:'Amsterdam', note:''}],
      [{time:'10:30', title:'Çiçek Pazarı', cat:'gezi', place:'Singel', note:''}]
    ]
  },
  zaanseschans: {
    countryId:'nl', country:'Hollanda', city:'Zaanse Schans', eyebrowCountry:'ZAANSE SCHANS', accent:'#6a8f5a', accentSoft:'#47603c', defaultSubtitle:'Zaanse Schans Değirmenler',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M280 88 L285 40 L315 40 L320 88"/><path d="M282 40 Q300 28 318 40"/><path d="M300 35 L270 15 M300 35 L330 55 M300 35 L330 15 M300 35 L270 55"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M60 88 L540 88"/></g></svg>`,
    samples:[
      [{time:'10:00', title:'Yel Değirmenleri', cat:'gezi', place:'Zaanse Schans', note:''}],
      [{time:'10:30', title:'Peynir Çiftliği', cat:'yemek', place:'Zaanse Schans', note:''}],
      [{time:'11:00', title:'Zaan Nehri', cat:'manzara', place:'Zaandam', note:''}],
      [{time:'10:00', title:'Tahta Ayakkabı Atölyesi', cat:'muze', place:'Zaanse Schans', note:''}],
      [{time:'11:00', title:'Ahşap Evler', cat:'gezi', place:'Zaanse Schans', note:''}]
    ]
  },
  rotterdam: {
    countryId:'nl', country:'Hollanda', city:'Rotterdam', eyebrowCountry:'ROTTERDAM', accent:'#4f6173', accentSoft:'#303c47', defaultSubtitle:'Rotterdam Mimari Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M200 88 L280 10 L300 88" /><path d="M220 88 L280 30" /><path d="M240 88 L280 50" /><path d="M260 88 L280 70" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M280 10 L360 88 M280 30 L340 88 M280 50 L320 88" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'10:00', title:'Küp Evler', cat:'gezi', place:'Blaak', note:''}],
      [{time:'10:30', title:'Erasmus Köprüsü', cat:'manzara', place:'New Meuse', note:''}],
      [{time:'10:00', title:'Maritime Museum', cat:'muze', place:'Leuvehaven', note:''}],
      [{time:'11:00', title:'Markthal Pazarı', cat:'yemek', place:'Rotterdam', note:''}],
      [{time:'10:30', title:'Delfshaven', cat:'gezi', place:'Delfshaven', note:''}]
    ]
  },
  berlin: {
    countryId:'de', country:'Almanya', city:'Berlin', eyebrowCountry:'BERLİN', accent:'#9c3f42', accentSoft:'#6b2b2d', defaultSubtitle:'Berlin Tarih Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M220 40 L380 40"/><path d="M230 40 L230 88 M255 40 L255 88 M280 40 L280 88 M300 40 L300 88 M320 40 L320 88 M345 40 L345 88 M370 40 L370 88"/><path d="M290 40 L290 30 L310 30 L310 40"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M285 32 L280 26 M315 32 L320 26"/><path d="M210 88 L390 88"/></g></svg>`,
    samples:[
      [{time:'09:30', title:'Brandenburg Kapısı', cat:'gezi', place:'Pariser Platz', note:''}],
      [{time:'10:00', title:'East Side Gallery', cat:'gezi', place:'Friedrichshain', note:''}],
      [{time:'10:00', title:'Müze Adası', cat:'muze', place:'Mitte', note:''}],
      [{time:'10:30', title:'Alexanderplatz', cat:'manzara', place:'Mitte', note:''}],
      [{time:'11:00', title:'Tiergarten Parkı', cat:'gezi', place:'Tiergarten', note:''}]
    ]
  },
  munih: {
    countryId:'de', country:'Almanya', city:'Münih', eyebrowCountry:'MÜNİH', accent:'#40583b', accentSoft:'#283825', defaultSubtitle:'Münih Bavyera Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M270 88 L270 35 M330 88 L330 35" /><path d="M260 35 Q270 15 280 35 Z M320 35 Q330 15 340 35 Z" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M260 88 L260 45 L280 45 L280 88 M320 88 L320 45 L340 45 L340 88" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'10:00', title:'Marienplatz', cat:'gezi', place:'Altstadt', note:''}],
      [{time:'09:30', title:'Nymphenburg Sarayı', cat:'muze', place:'Schloss Nymphenburg', note:''}],
      [{time:'10:30', title:'İngiliz Bahçesi', cat:'gezi', place:'Munich', note:''}],
      [{time:'10:00', title:'Residenz Sarayı', cat:'muze', place:'Max-Joseph-Platz', note:''}],
      [{time:'10:30', title:'Hofbräuhaus Bira Evi', cat:'yemek', place:'Platzl', note:''}]
    ]
  },
  hamburg: {
    countryId:'de', country:'Almanya', city:'Hamburg', eyebrowCountry:'HAMBURG', accent:'#3f4c6e', accentSoft:'#252e45', defaultSubtitle:'Hamburg Liman Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M240 88 L240 50 Q255 35 270 50 T300 50 T330 50 Q345 35 360 50 L360 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M240 70 L360 70" /><path d="M250 50 L250 88 M270 50 L270 88 M290 50 L290 88 M310 50 L310 88 M330 50 L330 88 M350 50 L350 88" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'10:00', title:'Speicherstadt', cat:'gezi', place:'HafenCity', note:''}],
      [{time:'10:30', title:'Elbphilharmonie', cat:'manzara', place:'HafenCity', note:''}],
      [{time:'10:00', title:'St. Michaelis', cat:'muze', place:'Hamburg', note:''}],
      [{time:'11:00', title:'Elbe Tekne Turu', cat:'ulasim', place:'Port of Hamburg', note:''}],
      [{time:'10:30', title:'Miniatur Wunderland', cat:'muze', place:'Speicherstadt', note:''}]
    ]
  },
  marakes: {
    countryId:'ma', country:'Fas', city:'Marakeş', eyebrowCountry:'MARAKEŞ', accent:'#c1603f', accentSoft:'#874026', defaultSubtitle:'Marakeş Çarşı Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M270 88 L270 25 L330 25 L330 88"/><path d="M280 25 L280 12 L320 12 L320 25"/><circle cx="300" cy="8" r="3"/><circle cx="300" cy="3" r="2"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M270 45 L330 45 M270 65 L330 65"/><path d="M180 88 L520 88"/></g></svg>`,
    samples:[
      [{time:'09:30', title:'Jemaa el-Fnaa', cat:'gezi', place:'Medina', note:''}],
      [{time:'10:00', title:'Bahia Sarayı', cat:'muze', place:'Riad Zitoun', note:''}],
      [{time:'10:30', title:'Majorelle Bahçesi', cat:'gezi', place:'Gueliz', note:''}],
      [{time:'10:00', title:'Ben Youssef Medresesi', cat:'muze', place:'Medina', note:''}],
      [{time:'11:00', title:'Menara Bahçeleri', cat:'gezi', place:'Menara', note:''}]
    ]
  },
  kazablanka: {
    countryId:'ma', country:'Fas', city:'Kazablanka', eyebrowCountry:'KAZABLANKA', accent:'#b39352', accentSoft:'#7a6435', defaultSubtitle:'Kazablanka Okyanus Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M280 88 L280 10 L320 10 L320 88" /><path d="M260 88 L260 65 L280 65 M320 65 L340 65 L340 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M295 10 L295 0 L305 0 L305 10" /><path d="M285 30 L315 30 M285 50 L315 50 M285 70 L315 70" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'II. Hasan Camii', cat:'muze', place:'Boulevard de la Corniche', note:''}],
      [{time:'10:00', title:'Kazablanka Medine', cat:'gezi', place:'Old Medina', note:''}],
      [{time:'10:30', title:'Habous Mahallesi', cat:'gezi', place:'Habous', note:''}],
      [{time:'11:00', title:'Rick s Café', cat:'yemek', place:'Boulevard Sour Jdid', note:''}],
      [{time:'10:30', title:'Morocco Mall', cat:'gezi', place:'Coastline', note:''}]
    ]
  },
  fes: {
    countryId:'ma', country:'Fas', city:'Fes', eyebrowCountry:'FES', accent:'#ad5337', accentSoft:'#753724', defaultSubtitle:'Fes Tarih Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M250 88 L250 35 Q300 0 350 35 L350 88" /><path d="M275 88 L275 55 Q300 40 325 55 L325 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M250 45 L350 45 M250 55 L275 55 M325 55 L350 55" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:00', title:'Fes el-Bali Medinesi', cat:'gezi', place:'Fes el-Bali', note:''}],
      [{time:'10:00', title:'Bou Inania Medresesi', cat:'muze', place:'Talaâ Kebira', note:''}],
      [{time:'10:30', title:'Chouara Tabakhaneleri', cat:'manzara', place:'Medina', note:''}],
      [{time:'11:00', title:'Kraliyet Sarayı', cat:'gezi', place:'Fes Jdid', note:''}],
      [{time:'10:00', title:'Merinid Tepesi', cat:'manzara', place:'North Hills', note:''}]
    ]
  },
  agra: {
    countryId:'in', country:'Hindistan', city:'Agra', eyebrowCountry:'AGRA', accent:'#cf8fa0', accentSoft:'#8f5f6c', defaultSubtitle:'Agra Tac Mahal Turu',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M270 55 Q300 20 330 55"/><path d="M300 20 L300 10"/><path d="M275 55 L275 70 L325 70 L325 55"/></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.5" fill="none"><path d="M150 88 L450 88"/></g></svg>`,
    samples:[
      [{time:'06:00', title:'Tac Mahal', cat:'muze', place:'Dharmapuri', note:''}],
      [{time:'10:00', title:'Agra Kulesi', cat:'muze', place:'Rakabganj', note:''}],
      [{time:'09:30', title:'Fatehpur Sikri', cat:'gezi', place:'Agra', note:''}],
      [{time:'10:30', title:'Itimad-ud-Daulah', cat:'muze', place:'Jamalpur', note:''}],
      [{time:'11:00', title:'Mehtab Bagh', cat:'manzara', place:'Yamuna Kıyısı', note:''}]
    ]
  },
  yenidelhi: {
    countryId:'in', country:'Hindistan', city:'Yeni Delhi', eyebrowCountry:'YENİ DELHİ', accent:'#c9633e', accentSoft:'#8f4227', defaultSubtitle:'Yeni Delhi Tapınaklar Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M260 88 L260 30 L340 30 L340 88" /><path d="M285 88 L285 55 Q300 45 315 55 L315 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M250 30 L350 30 L350 20 L250 20 Z" /><path d="M280 20 L280 10 L320 10 L320 20" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Hümayun Türbesi', cat:'muze', place:'Nizamuddin', note:''}],
      [{time:'10:00', title:'Red Fort', cat:'muze', place:'Old Delhi', note:''}],
      [{time:'10:30', title:'Akshardham Tapınağı', cat:'muze', place:'Noida Mor', note:''}],
      [{time:'11:00', title:'India Gate', cat:'gezi', place:'New Delhi', note:''}],
      [{time:'10:30', title:'Qutb Minar', cat:'muze', place:'Mehrauli', note:''}]
    ]
  },
  mumbai: {
    countryId:'in', country:'Hindistan', city:'Mumbai', eyebrowCountry:'MUMBAİ', accent:'#9351a6', accentSoft:'#633373', defaultSubtitle:'Mumbai Sahil Gezisi',
    hero:`<svg viewBox="0 0 600 90" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--gold)" stroke-width="1.2" opacity="0.85" fill="none"><path d="M250 88 L250 30 L350 30 L350 88" /><path d="M280 88 L280 50 Q300 35 320 50 L320 88" /></g><g stroke="var(--gold)" stroke-width="0.8" opacity="0.55" fill="none"><path d="M245 30 L355 30 M270 30 L270 15 Q280 5 290 15 L290 30 M310 30 L310 15 Q280 5 330 15 L330 30" /><path d="M60 88 L540 88" /></g></svg>`,
    samples:[
      [{time:'09:30', title:'Gateway of India', cat:'gezi', place:'Colaba', note:''}],
      [{time:'10:00', title:'Marine Drive', cat:'manzara', place:'Back Bay', note:''}],
      [{time:'09:00', title:'Elephanta Mağaraları', cat:'muze', place:'Elephanta Island', note:''}],
      [{time:'10:30', title:'Bandra-Worli Köprüsü', cat:'manzara', place:'Bandra', note:''}],
      [{time:'11:00', title:'Chhatrapati İstasyonu', cat:'gezi', place:'Fort', note:''}]
    ]
  }
};
