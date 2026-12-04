/* Entry rules for holders of an ordinary (burgundy) Turkish passport, short tourist trips.
   Checked December 2026. Rules change: the card always links to an official page and says when it was checked.
   kind: free (no visa), eta (online permit before you fly), evisa, voa (visa at the airport), visa (apply beforehand),
   schengen (Schengen visa), home. */
const VISA_CHECKED = '2026-12';
const MFA_TR = 'https://www.mfa.gov.tr/turk-vatandaslarinin-tabi-oldugu-vize-uygulamalari.tr.mfa';
const SCHENGEN = ['at', 'be', 'ch', 'cz', 'de', 'dk', 'es', 'fr', 'gr', 'hr', 'hu', 'is', 'it', 'mc', 'nl', 'no', 'pl', 'pt', 'se'];
const VISA = {
  tr: { kind: 'home' },
  gb: { kind: 'visa', src: 'https://www.gov.uk/check-uk-visa' },
  ie: { kind: 'visa', src: 'https://www.irishimmigration.ie/' },
  us: { kind: 'visa', src: 'https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html' },
  ca: { kind: 'visa', note: { tr: 'Son 10 yılda Kanada vizesi aldıysan ya da geçerli ABD vizen varsa ve uçakla gidiyorsan eTA yeterli olabilir.', en: 'If you held a Canadian visa in the last 10 years or have a valid US visa and fly in, an eTA may be enough.' }, src: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta.html' },
  au: { kind: 'visa', note: { tr: 'Visitor (600) vizesi online başvuruyla alınır.', en: 'Visitor (600) visa, applied for online.' }, src: 'https://immi.homeaffairs.gov.au/' },
  nz: { kind: 'visa', src: 'https://www.immigration.govt.nz/' },
  ae: { kind: 'visa', note: { tr: 'Bordo pasaporta kapıda vize yok; vize online (ICP) ya da havayolu/otel üzerinden önceden alınır.', en: 'No visa on arrival for ordinary passports; get it online (ICP) or via the airline or hotel before you fly.' }, src: 'https://icp.gov.ae/' },
  cn: { kind: 'visa', note: { tr: 'Çin\'in vizesiz girişi yalnızca diplomatik, hizmet, hususi ve kamu görevlilerinin umuma mahsus pasaportlarını kapsıyor; bordo pasaportla vize alınır.', en: 'China\'s exemption covers diplomatic, service, special and public-servant ordinary passports only; private ordinary passports need a visa.' }, src: 'https://english.beijing.gov.cn/specials/beijinginboundtour/faqs/202601/t20260119_4446192.html' },
  mx: { kind: 'eta', days: 30, note: { tr: 'Uçakla gidenler ücretsiz SAE elektronik izni alabilir; tek giriş, 30 gün. Havayolunun SAE\'ye dahil olduğunu kontrol et.', en: 'Flying in, you can get the free SAE electronic authorisation: one entry, 30 days. Check your airline takes part in SAE.' }, src: 'https://www.inm.gob.mx/sae/publico/tr/solicitud.html' },
  kr: { kind: 'eta', days: 90, note: { tr: 'Vize yok ama uçmadan önce K-ETA onayı gerekiyor; Türkiye muafiyet listesinde değil.', en: 'No visa, but a K-ETA approval is needed before you fly; Türkiye is not on the exemption list.' }, src: 'https://www.k-eta.go.kr/' },
  jp: { kind: 'free', days: 90, src: 'https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html' },
  sg: { kind: 'free', days: 30, note: { tr: 'Varıştan önce SG Arrival Card doldurulur.', en: 'Fill in the SG Arrival Card before you land.' }, src: 'https://www.ica.gov.sg/' },
  hk: { kind: 'free', days: 90, src: 'https://www.immd.gov.hk/eng/services/visas/visit-transit/visit-visa-entry-permit.html' },
  th: { kind: 'free', days: 30, note: { tr: '15 Eylül 2026\'dan beri vizesiz süre 60 değil 30 gün. Varıştan en çok 3 gün önce TDAC dijital giriş kartı doldurulur.', en: 'Since 15 September 2026 the visa-free stay is 30 days, not 60. Fill in the TDAC arrival card within 3 days of arrival.' }, src: 'https://www.mfa.go.th/en/content/visa-exemption-scheme' },
  vn: { kind: 'evisa', days: 90, src: 'https://evisa.gov.vn/' },
  id: { kind: 'voa', days: 30, note: { tr: 'Kapıda vize ya da önceden online e-VOA; Bali\'de ayrıca turist vergisi ödenir.', en: 'Visa on arrival, or e-VOA online beforehand; Bali also charges a tourist levy.' }, src: 'https://evisa.imigrasi.go.id/' },
  in: { kind: 'evisa', src: 'https://indianvisaonline.gov.in/evisa/' },
  eg: { kind: 'voa', days: 30, note: { tr: 'Havalimanında 25 USD\'lik kapı vizesi; istersen önceden e-vize de alabilirsin. Sina tatil bölgeleri için ayrı kurallar var.', en: 'A 25 USD visa at the airport; you can also get an e-visa beforehand. Sinai resorts have their own rules.' }, src: 'https://visa2egypt.gov.eg/' },
  ma: { kind: 'free', days: 90, src: 'https://www.consulat.ma/' },
  tz: { kind: 'evisa', days: 90, note: { tr: 'Önceden e-vize önerilir; kapıda vize de var.', en: 'An e-visa beforehand is best; a visa on arrival also exists.' }, src: 'https://visa.immigration.go.tz/' },
  za: { kind: 'free', days: 30, note: { tr: 'Pasaport çıkıştan sonra en az 30 gün geçerli olmalı, 2 boş sayfa gerekir.', en: 'Passport valid 30 days past departure, with 2 blank pages.' }, src: 'https://www.dha.gov.za/index.php/immigration-services/exempt-countries' },
  az: { kind: 'free', days: 90, note: { tr: 'Yeni kimlik kartıyla da girilebilir.', en: 'The new Turkish ID card also works.' }, src: MFA_TR },
  ge: { kind: 'free', days: 365, note: { tr: 'Kimlik kartıyla da girilebilir.', en: 'The Turkish ID card also works.' }, src: MFA_TR },
  br: { kind: 'free', days: 90, src: MFA_TR },
  ar: { kind: 'free', days: 90, src: MFA_TR },
  pe: { kind: 'free', days: 90, src: MFA_TR }
};
SCHENGEN.forEach((cc) => { VISA[cc] = { kind: 'schengen', days: 90, src: 'https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy_en' }; });

function visaInfo(cc) {
  return VISA[String(cc || '').toLowerCase()] || null;
}
