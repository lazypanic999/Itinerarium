# Hesaplar ve ortak planlar: Supabase kurulumu

## Durum (6 Aralık 2026): kuruldu

| Ne | Değer |
|---|---|
| Supabase organizasyonu / projesi | Itinerarium / `itinerarium`, ref `ffepowihapszxuwthrrn`, bölge eu-central-1 (Frankfurt), ücretsiz plan |
| Veritabanı | `001_accounts_and_shared_trips.sql` çalıştırıldı; 5 tablo, satır düzeyi güvenlik açık, realtime ve `avatars` kovası hazır |
| Google Cloud projesi | `itinerarium-516916`, Google Auth Platform: External, **In production** |
| Web istemcisi | `681342114993-i57dm29uk1bp6rr4folh52s7u3mpj283.apps.googleusercontent.com` (yönlendirme: `https://ffepowihapszxuwthrrn.supabase.co/auth/v1/callback`) |
| Android istemcisi (test/debug) | `681342114993-3had4cfhrft9qqcvlv3fgjou0t4c8t78.apps.googleusercontent.com`, SHA-1 `EB:C6:8C:7C:C9:08:26:29:E9:13:9E:B1:77:E7:74:BB:93:23:20:56` (`android/app/debug.keystore`) |
| Supabase > Google | Açık; Client IDs = Web + Android |

Kalanlar:
1. **Web istemcisinin gizli anahtarı:** Yalnızca web sürümünde (tarayıcıda) Google girişi için gerekli; Android onsuz çalışır. Google Cloud > Google Auth Platform > Clients > "Itinerarium web (Supabase)" içinden kopyalayıp Supabase > Authentication > Sign In / Providers > Google > Client Secret alanına yapıştır.
2. **Play sürümü için Android istemcileri:** Yükleme anahtarını (`scripts/make-upload-key.ps1`) oluşturduğunda ve Play Console'da uygulamayı açtığında, yükleme anahtarının ve Play Uygulama İmzalama anahtarının SHA-1'leri için aynı paket adıyla iki Android istemcisi daha ekle, kimliklerini Supabase'deki Client IDs listesine virgülle ekle.
3. Veritabanı parolası rastgele oluşturuldu ve hiçbir yere yazılmadı; uygulamanın ihtiyacı yok. Gerekirse Supabase > Project Settings > Database > Reset password.

Uygulama `www/runtime-config.js` içindeki üç değer boşken hesapsız (misafir modu) çalışır; profil sayfası yine açılır, rozetler cihazda tutulur. Aşağıdakileri bir kez yapınca Google ile giriş, yedekleme ve ortak planlar açılır.

## 1. Supabase projesi

1. https://supabase.com adresinde GitHub hesabınla giriş yap, **New project** de.
2. **Region: Central EU (Frankfurt)** seç. Gizlilik metni bu bölgeyi yazıyor; başka bölge seçersen metni de değiştir.
3. Veritabanı parolasını bir parola yöneticisine kaydet. Uygulamaya hiç girmez.
4. **SQL Editor** > New query: `supabase/migrations/001_accounts_and_shared_trips.sql` dosyasının tamamını yapıştır, **Run**. Tekrar çalıştırmak zarar vermez.
5. **Database > Publications** altında `supabase_realtime` yayınında `trips`, `trip_items`, `trip_members` tablolarının açık olduğunu kontrol et (SQL bunu zaten yapıyor).
6. **Storage** altında `avatars` kovasının oluştuğunu gör (profil fotoğrafları, en fazla 512 KB).

## 2. Google ile giriş

Google Cloud Console (https://console.cloud.google.com), yeni bir proje:

1. **OAuth izin ekranı**: External; uygulama adı Itinerarium; destek e-postası; kapsamlar `openid`, `email`, `profile`; gizlilik politikası `https://lazypanic999.github.io/Itinerarium/gizlilik.html`. Yayınlama durumunu **In production** yap (yalnızca temel kapsamlar olduğu için inceleme gerekmez).
2. **Kimlik bilgileri > OAuth istemci kimliği** üç tane:
   - **Web application**: Yetkili yönlendirme URI'si `https://<proje-ref>.supabase.co/auth/v1/callback`. İstemci kimliği ve gizli anahtarı not al.
   - **Android** (yayın): paket adı `com.dogukan.itinerarium`, SHA-1 = Play Console > Test ve yayınla > Uygulama bütünlüğü > **Uygulama imzalama anahtarı** sertifikası.
   - **Android** (yükleme ve test): aynı paket adı, SHA-1 = yükleme anahtarın (`keytool -list -v -keystore itinerarium-upload.jks`). Debug APK ile denemek için debug anahtarının SHA-1'i ile bir tane daha ekleyebilirsin.
3. Supabase > **Authentication > Sign In / Providers > Google**: aç. **Client IDs** kutusuna önce Web, sonra Android istemci kimliklerini virgülle yaz. **Client Secret** kutusuna Web istemcisinin gizli anahtarını yaz. Kaydet.
4. Supabase > **Authentication > URL Configuration**: Site URL olarak web sürümünün adresini yaz; Redirect URLs listesine aynı adresi ve geliştirme için `http://localhost:3000` ekle.

## 3. Uygulamaya değerleri gir

`www/runtime-config.js`:

```js
window.ITINERARIUM_SUPABASE_URL = 'https://<proje-ref>.supabase.co';
window.ITINERARIUM_SUPABASE_ANON_KEY = '<Project Settings > API Keys: anon / publishable key>';
window.ITINERARIUM_GOOGLE_WEB_CLIENT_ID = '<Web istemci kimliği>.apps.googleusercontent.com';
```

Bunlar gizli değildir, commit edilebilir. **service_role / secret key'i asla uygulamaya ya da repoya koyma.** Erişimi satır düzeyi güvenlik kuralları sınırlıyor; CI'daki `database` işi bu kuralları her push'ta deniyor.

## 4. Yayından önce yapılacaklar (hukuki)

- **KVKK yurt dışı aktarım:** Veriler Almanya'da duruyor, bu KVKK açısından yurt dışına aktarım. Gizlilik metni, Kurul'un ilan ettiği **standart sözleşme** ile aktarım yapıldığını ve sözleşmenin imzadan sonraki **5 iş günü** içinde Kurum'a bildirildiğini söylüyor. Bunu gerçekten yapman gerekiyor: Supabase'in kendi DPA'sı (AB standart sözleşme maddeleri) KVKK standart sözleşmesinin yerine geçmez. Supabase Türkçe standart sözleşmeyi imzalamazsa seçenekler: bir avukata danışmak, ya da Supabase'i (açık kaynak) Türkiye'deki bir sunucuda kendin barındırıp aktarımı tamamen ortadan kaldırmak. Bu madde netleşmeden hesapları açık yayınlama; o zamana kadar runtime-config'i boş bırakırsan uygulama misafir modunda yayına çıkabilir.
- **VERBİS:** 50'den az çalışan ve 100 milyon TL'nin altında bilanço ile ana faaliyetin özel nitelikli veri işlemek olmadığı sürece kayıt yükümlülüğü yok.
- **Play Console:** Veri güvenliği formunu `data-safety.md`'deki yeni cevaplarla güncelle; "Hesap silme" alanına `https://lazypanic999.github.io/Itinerarium/hesap-silme.html` yaz.
- **İletişim e-postası:** `www/legal/contact.js` içindeki `iletisim@ornek.com` hâlâ yer tutucu. Hesap silme sayfası bu adresi kullanıyor.

## 5. Maliyet ve sınırlar

- Ücretsiz plan: 500 MB veritabanı, 50.000 aylık aktif kullanıcı, 200 eşzamanlı realtime bağlantısı. Bir plan birkaç KB tuttuğu için binlerce kullanıcıya yeter.
- **Ücretsiz projeler 7 gün hiç kullanılmazsa duraklatılır.** Gerçek kullanıcılar varken bu olmaz; test aşamasında durursa panelden tek tıkla açılır. Kullanıcı sayısı artınca Pro plan aylık 25 $ (günlük yedek dahil).

## 6. Dene

1. Uygulamayı iki farklı Google hesabıyla iki cihazda (ya da bir telefon + web) aç.
2. Birinde bir plan yap, profil resmine dokun > Google ile giriş yap. Plan hesaba taşınır.
3. Planın menüsünden **Birlikte planla** > **Davet gönder**.
4. Diğer cihazda ana sayfada **Koda katıl**, kodu yaz.
5. Birinde aktivite ekle ya da işaretle; diğerinde bir iki saniye içinde görünmeli, üye şeridinde açık olan kişinin yanında yeşil nokta çıkmalı.
