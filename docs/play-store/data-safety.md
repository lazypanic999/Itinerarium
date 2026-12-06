# Play Console: Veri güvenliği formu cevapları

Play Console > Politika > Uygulama içeriği > Veri güvenliği. Cevaplar, isteğe bağlı Google ile giriş ve ortak planlar eklenmiş sürüme göredir. Misafir modunda veri cihazdan çıkmaz; giriş yapan kullanıcının verisi Supabase'e (Frankfurt) gider. Google bu durumda formun "toplanıyor" diye doldurulmasını ister, işaretlemeler "isteğe bağlı" olarak yapılır.

## Veri toplama ve paylaşma

| Soru | Cevap |
|---|---|
| Uygulamanız gerekli kullanıcı veri türlerinden herhangi birini topluyor veya paylaşıyor mu? | **Evet** |
| Toplanan tüm kullanıcı verileri aktarım sırasında şifreleniyor mu? | **Evet** (HTTPS) |
| Kullanıcıların verilerinin silinmesini istemesi için bir yol sunuyor musunuz? | **Evet**: uygulama içinde Profil > Hesabımı sil; web: https://lazypanic999.github.io/Itinerarium/hesap-silme.html |

### Beyan edilecek veri türleri

Hepsinde: **Toplanıyor: Evet · Paylaşılıyor: Hayır** (Supabase veri işleyen/hizmet sağlayıcı olduğu için Google'ın tanımında "paylaşma" sayılmaz) · **İsteğe bağlı** (kullanıcı giriş yapmadan da uygulamayı kullanabilir) · **Geçici olarak işlenmiyor**.

| Kategori > Tür | Amaç |
|---|---|
| Kişisel bilgiler > Ad | Uygulama işlevselliği, Hesap yönetimi |
| Kişisel bilgiler > E-posta adresi | Hesap yönetimi |
| Kişisel bilgiler > Kullanıcı kimlikleri (Google kullanıcı kimliği, hesap kimliği) | Hesap yönetimi, Uygulama işlevselliği |
| Fotoğraflar ve videolar > Fotoğraflar (yalnızca profil fotoğrafı yüklenirse) | Uygulama işlevselliği |
| Uygulama etkinliği > Uygulama içi aramalar ve kullanıcı tarafından oluşturulan diğer içerikler (gezi planları, notlar, harcamalar) | Uygulama işlevselliği |

Beyan EDİLMEYENLER: konum (cihazda kalır), aktivitelere eklenen fotoğraflar ve anı defteri (cihazda kalır), finansal bilgi (ödemeyi Google Play işler), cihaz kimlikleri, analiz verisi (yok).

Notlar:
- **Konum:** Yalnızca cihazda, "Yakınımda" için kullanılır, gönderilmez. Google'ın kuralına göre yalnızca cihazda işlenen veri "toplanan veri" sayılmaz.
- **Satın almalar:** Ödeme bilgisini Google Play işler; uygulama yalnızca "Pro etkin mi" bilgisini alır.
- **Üçüncü taraf istekleri (Wikipedia, harita, hava, kur, arama):** Bu isteklerde kullanıcıya ait veri gönderilmez; IP adresi her internet isteğinin teknik parçasıdır ve gizlilik politikasında anlatılıyor.

## Uygulama içeriği bölümündeki diğer formlar

| Form | Cevap |
|---|---|
| Gizlilik politikası | https://lazypanic999.github.io/Itinerarium/gizlilik.html |
| Uygulama erişimi | Tüm işlevler girişsiz kullanılabilir; yalnızca ortak plan için Google ile giriş gerekir (inceleme ekibi kendi Google hesabıyla girebilir, ayrı test hesabı gerekmez). Pro özellikleri için inceleme ekibine not: "Pro features are behind a Google Play subscription; license testers can buy without being charged." |
| Reklamlar | Uygulamada reklam yok |
| İçerik derecelendirmesi | Anket: kategori "Referans, Haberler veya Eğitim" ya da "Yardımcı Program"; şiddet/cinsellik/kumar yok; kullanıcılar içerik paylaşabilir mi sorusuna **Evet** (yalnızca davet kodu verdikleri kişilerle ortak plan; sohbet ya da herkese açık içerik yok); konum paylaşımı yok. Beklenen sonuç: 3+ / Herkes |
| Hedef kitle | 13 yaş ve üzeri (13-15, 16-17, 18+). 13 yaş altını seçme; Aileler politikası devreye girer. |
| Haber uygulaması | Hayır |
| Devlet uygulaması | Hayır |
| Finansal özellikler | Hiçbiri |
| Sağlık | Hiçbiri |
| Konum izni | Yalnızca ön planda (uygulama açıkken). Arka plan konumu istenmiyor. |
| Bildirim izni (Android 13+) | Hatırlatıcılar için; kullanıcı açtığında istenir. |
| Tam zamanlı alarm izni | İstenmiyor (kaldırıldı). |
