# Itinerarium'u Play Store'da yayınlama rehberi

Kodda yapılması gerekenler hazır. Bu liste, yalnızca senin hesabınla yapılabilecek adımları sırayla anlatır. Toplam süre: kişisel hesapla en az 3 hafta (14 günlük kapalı test yüzünden).

## 0. Bir kerelik kararlar

- [ ] **Hesap türü.** Kişisel hesap ($25): 13 Kasım 2023'ten sonra açılan kişisel hesaplar, üretime çıkmadan önce **en az 12 test kullanıcısıyla 14 gün kesintisiz kapalı test** yapmak zorunda. Kuruluş hesabı bu kuraldan muaf ama şirket ve D-U-N-S numarası ister. Şirketin yoksa kişisel hesap aç ve testi şimdiden planla.
- [ ] **Satış yapılan ülkeler.** Ücretli içerik satıyorsan Google, AB'de "tacir" bilgisi (adres ve telefon) ister ve bunu mağaza sayfasında gösterir. İstemezsen ilk sürümü yalnızca Türkiye'de yayınla.
- [ ] **İletişim e-postası.** `www/legal/contact.js` dosyasındaki `iletisim@ornek.com` adresini kendi adresinle değiştir. Uygulama, gizlilik sayfaları ve "Bize yaz" hepsi bu satırı kullanır.

## 1. Servis anahtarları (ücretsiz)

- [ ] **CARTO harita anahtarı:** https://carto.com/basemaps/apikey/ adresinden al ("commercial" seç; ayda 1 milyon karoya kadar ücretsiz). `www/runtime-config.js` içinde `ITINERARIUM_CARTO_KEY` satırına yaz. Anahtar yoksa uygulama OpenStreetMap karolarını kullanır; az kullanımda sorun değil ama ticari uygulamada CARTO'yu tercih et.
- [ ] **Sunucu (isteğe bağlı ama önerilir):** Render'da `render.yaml` ile web sürümünü aç. Hava durumu, MET Norway doğrudan yanıt vermezse bu sunucu üzerinden gelir. Adresini `www/runtime-config.js` içinde `ITINERARIUM_API_URL` satırına yaz. `NVIDIA_API_KEY` ekleme; yapay zekâ planlayıcı kapalı kalmalı (NVIDIA'nın ücretsiz deneme API'si üretimde kullanılamıyor).

## 2. Gizlilik sayfasını yayınla

- [ ] GitHub > Itinerarium > Settings > Pages > Source: **GitHub Actions** seç.
- [ ] Actions sekmesinde "Legal pages" iş akışını bir kez çalıştır (Run workflow).
- [ ] https://lazypanic999.github.io/Itinerarium/gizlilik.html açılıyor mu kontrol et. Play Console bu linki isteyecek.

## 3. Yükleme anahtarı ve imzalı paket

- [ ] Bilgisayarında, repo klasöründe PowerShell aç:
  `powershell -ExecutionPolicy Bypass -File scripts\make-upload-key.ps1`
  Bu komut anahtarı `%USERPROFILE%\.itinerarium-signing\` klasörüne oluşturur ve GitHub'a gizli değişken olarak kaydeder. **İki dosyayı da yedekle** (şifre yöneticisi ya da şifreli bir disk).
- [ ] Sürüm etiketi at: `git tag v1.0.0` ve `git push origin v1.0.0`. "Play Store release" iş akışı imzalı `.aab` dosyasını üretir (Actions > çalışma > Artifacts, ayrıca taslak GitHub sürümü).

## 4. Play Console'da uygulamayı oluştur

- [ ] Uygulama oluştur: ad "Itinerarium: Gezi Planlayıcı", varsayılan dil Türkçe, Uygulama, **Ücretsiz** (uygulama içi satın alma içerir).
- [ ] **Play Uygulama İmzalama**'yı kabul et (varsayılan). Google asıl imza anahtarını saklar; senin anahtarın yalnızca yükleme anahtarı olur.
- [ ] Mağaza sayfası: `docs/play-store/listing.md` metinleri, `icon-512.png`, `feature-graphic-1024x500.png`, `screenshots/` klasörü.
- [ ] Uygulama içeriği formları: `docs/play-store/data-safety.md` dosyasındaki cevaplar.

## 5. Premium ürünlerini tanımla

Play Console > Para kazanma > Ürünler. Kimlikler koddakiyle **birebir aynı** olmalı (`www/js/premium.js`).

- [ ] **Abonelik:** Ürün kimliği `itinerarium_pro_yearly`, ad "Itinerarium Pro (Yıllık)". Temel plan: yıllık, otomatik yenilenen, örnek fiyat ₺249,99. Bu temel plana bir **teklif** ekle: "Ücretsiz deneme", 7 gün, uygunluk "Yeni müşteriler".
- [ ] **Tek seferlik ürün:** Ürün kimliği `itinerarium_pro_lifetime`, ad "Itinerarium Pro (Ömür boyu)", örnek fiyat ₺599,99.
- [ ] Ürünleri **Etkin** yap. Not: Ürünler, uygulamanın en az bir sürümü bir test kanalına yüklendikten sonra oluşturulabilir.
- [ ] Ayarlar > Lisans testi: kendi Gmail adresini ve test kullanıcılarını ekle. Bu hesaplar satın alma akışını ücret ödemeden dener.
- [ ] Ödeme profili: Play Console > Ayarlar > Ödeme profili; banka hesabı ve vergi bilgileri.

## 6. Test ve yayın

- [ ] **Dahili test:** `.aab` dosyasını yükle, kendinle dene. Satın al, uygulamayı silip yeniden kur, "Satın alımları geri yükle" ile Pro'nun geri geldiğini gör.
- [ ] **Kapalı test (kişisel hesapta zorunlu):** En az 12 kişiyi (öneri: 15-20, bırakanlar olur) Google Grubu ya da e-posta listesiyle ekle. 14 gün boyunca katılımda kalmalılar ve uygulamayı gerçekten kullanmalılar.
- [ ] 14 gün dolunca Play Console > Gösterge tablosu > "Üretim erişimine başvur" formunu doldur.
- [ ] Onaydan sonra üretime yükle. İnceleme genelde birkaç gün sürer.

## 7. İsteğe bağlı: otomatik yükleme

Google Cloud'da bir hizmet hesabı oluşturup Play Console'da yetki verirsen, JSON anahtarını `PLAY_SERVICE_ACCOUNT_JSON` adıyla GitHub gizli değişkeni olarak ekle. Sonraki her etiket dahili test kanalına taslak olarak yüklenir.

## Hukuk ve vergi notları

- **KVKK:** Uygulama, verileri cihazda tutacak ve dışarıya kişisel veri göndermeyecek şekilde tasarlandı. Aydınlatma metni `www/legal/gizlilik.html` dosyasında. Ben avukat değilim; yayına çıkmadan önce metinlere bir KVKK uzmanının göz atması iyi olur.
- **VERBİS:** Ana faaliyeti özel nitelikli veri işlemek olmayan ve yıllık çalışan sayısı 50'den az olan veri sorumluları kayıttan muaf. Tek başına geliştirici olarak bu kapsamdasın; çalışan alırsan ya da şirkete dönüşürsen yeniden değerlendir.
- **Vergi:** Mobil uygulama geliştiren gerçek kişiler, uygulama mağazalarından elde ettikleri kazanç için GVK mükerrer 20/B istisnasından yararlanabilir: özel banka hesabı açılır, banka %15 stopaj keser. 2026 sınırı 5.300.000 TL. Başvuru ve hesap bildirimi için bir mali müşavirle görüş.
- **Mesafeli satış:** Satışı Google Play yapar ve iadeleri Google yönetir. Kullanım koşullarında abonelik, yenileme, iptal ve cayma hakkı maddeleri var.
