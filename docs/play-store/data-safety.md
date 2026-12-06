# Play Console: Veri güvenliği formu cevapları

Play Console > Politika > Uygulama içeriği > Veri güvenliği. Aşağıdaki cevaplar uygulamanın şu anki davranışına göre hazırlandı. Uygulamaya analiz, reklam, giriş ya da kendi sunucuna veri gönderen bir özellik eklersen bu formu güncellemen gerekir.

## Veri toplama ve paylaşma

| Soru | Cevap | Neden |
|---|---|---|
| Uygulamanız gerekli kullanıcı veri türlerinden herhangi birini topluyor veya paylaşıyor mu? | **Hayır** | Google'ın tanımına göre "toplama", verinin cihazdan geliştiriciye ya da üçüncü tarafa gönderilmesidir. Planlar, notlar, fotoğraflar, harcamalar ve konum cihazdan çıkmaz. |
| Aktarım sırasında veriler şifreleniyor mu? | **Evet** | Tüm bağlantılar HTTPS. |
| Kullanıcıların verilerinin silinmesini istemesi için bir yol sunuyor musunuz? | **Evet** | Ayarlar > Tüm verilerimi sil; ayrıca uygulamayı kaldırmak her şeyi siler. Hesap olmadığı için silme URL'si gerekmez. |

Notlar:
- **Konum:** Yalnızca cihazda, "Yakınımda" için kullanılır, gönderilmez. Google'ın kuralına göre yalnızca cihazda işlenen veri "toplanan veri" sayılmaz.
- **Satın almalar:** Ödeme bilgisini Google Play işler; uygulama yalnızca "Pro etkin mi" bilgisini alır. Google Play Faturalandırma'nın kendisi bu formda beyan edilmez.
- **Üçüncü taraf istekleri (Wikipedia, harita, hava, kur, arama):** Bu isteklerde kullanıcıya ait veri gönderilmez; şehir adı ve şehir koordinatı kullanıcıyı tanımlamaz. IP adresi her internet isteğinin teknik parçasıdır. Emin olmak istersen "Cihaz veya diğer kimlikler" altında beyan etmek yerine bu açıklamayı gizlilik politikasında tutmak yeterlidir; gizlilik politikası bunu zaten anlatıyor.

## Uygulama içeriği bölümündeki diğer formlar

| Form | Cevap |
|---|---|
| Gizlilik politikası | https://lazypanic999.github.io/Itinerarium/gizlilik.html |
| Uygulama erişimi | Tüm işlevler kısıtlama olmadan kullanılabilir (giriş yok). Pro özellikleri için inceleme ekibine not: "Pro features are behind a Google Play subscription; license testers can buy without being charged." |
| Reklamlar | Uygulamada reklam yok |
| İçerik derecelendirmesi | Anket: kategori "Referans, Haberler veya Eğitim" ya da "Yardımcı Program"; şiddet/cinsellik/kumar yok; kullanıcılar arası iletişim yok; konum paylaşımı yok. Beklenen sonuç: 3+ / Herkes |
| Hedef kitle | 13 yaş ve üzeri (13-15, 16-17, 18+). 13 yaş altını seçme; Aileler politikası devreye girer. |
| Haber uygulaması | Hayır |
| Devlet uygulaması | Hayır |
| Finansal özellikler | Hiçbiri |
| Sağlık | Hiçbiri |
| Konum izni | Yalnızca ön planda (uygulama açıkken). Arka plan konumu istenmiyor. |
| Bildirim izni (Android 13+) | Hatırlatıcılar için; kullanıcı açtığında istenir. |
| Tam zamanlı alarm izni | İstenmiyor (kaldırıldı). |
