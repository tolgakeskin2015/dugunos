# Telefon uygulaması (Android ve iPhone)

`mobil/` klasörü Capacitor 9 projesidir. Uygulama dugunos.com ile aynı hesabı ve aynı veriyi kullanır; içerik siteden geldiği için sitedeki bir değişiklik uygulamaya mağaza güncellemesi gerekmeden yansır.

| | |
| --- | --- |
| Uygulama kimliği | `com.dugunos.app` (mağazada ilk yüklemeden sonra değiştirilemez) |
| Açılış | `www/index.html` → `https://dugunos.com/uygulama` |
| Tanınma | Tarayıcı kimliğinin sonunda `DugunOSApp/<sürüm> (android\|ios)`; `src/lib/native-app.ts` |
| Alt | Android 8 (API 26), iOS 16, yalnızca telefon |

## Telefona özel özellikler
- Telefon bildirimi (`src/server/push.ts`). Kilit ekranında tutar gösterilmez.
- İnternet yokken düğün günü akışı ve anlaşılan firmaların telefonları (`www/hata.html`, `/api/v1/uygulama/ozet`).
- Misafiri rehberden seçme. Rehberin tamamına erişilmez, izin istenmez.
- Dosya paylaşma ve kaydetme, yazdırma, alt menü.

## Mağaza kurallarının siteye getirdikleri
Yazışmada bildir ve engelle, hakaret süzgeci, `/hesap-silme` sayfası, uygulamada yalnızca zorunlu çerez. Bunlar kaldırılırsa uygulama mağazadan geri çevrilebilir.

## Derleme
Node 24, Java 21, Android SDK 37, Xcode 27 gerekir. `Telefon uygulaması` iş akışı (`.github/workflows/mobil.yml`) `mobil/` değiştiğinde ikisini de derler, sanal telefonda açar, dosyaları ve ekran görüntülerini "Artifacts" bölümüne koyar.

```
cd mobil && npm ci && npx cap sync
cd android && ./gradlew bundleRelease
```

Yeni sürümde `mobil/capacitor.config.ts` içindeki sürüm, `android/app/build.gradle` (`versionCode` her yüklemede artar, `versionName`) ve Xcode'daki `MARKETING_VERSION` birlikte değişir. İkonlar `scripts/ikonlar.py` ile `public/brand` dosyalarından üretilir; elle düzenlenmez.

## Bildirimleri açmak
1. Ücretsiz bir Firebase projesine `com.dugunos.app` kimliğiyle Android ve iOS uygulaması eklenir.
2. `google-services.json` → `mobil/android/app/`, `GoogleService-Info.plist` → `mobil/ios/App/App/`. Yoklarsa uygulama çalışır, bildirim izni hiç istenmez.
3. Hizmet hesabı anahtarı (JSON) Cloudflare'de `FCM_SERVICE_ACCOUNT` gizli değişkenine yazılır. Yoksa site telefon bildirimi göndermez, e-posta ve site içi bildirim sürer.
4. Apple hesabı açılınca APNs anahtarı (.p8) Firebase'e yüklenir.

## İmza
Depo herkese açıktır: anahtar deposu (`.jks`), şifre, `.p8` ve hizmet hesabı dosyası **asla** depoya konmaz. Android imzası `DUGUNOS_KEYSTORE` ve `DUGUNOS_KEYSTORE_PASSWORD` ortam değişkenlerinden okunur. Google Play uygulama imzalama açık olmalıdır; o zaman yükleme anahtarı kaybolsa da yenilenebilir.

## Neler denendi, neler kaldı
Sanal Android ve sanal iPhone'da açılış, canlı siteye geçiş ve alt menü; Android'de ayrıca internetsiz plan ekranı, telefonda saklama ve dosya yazma denendi. Gerçek bildirim gönderimi Firebase açılınca, rehberden seçme ve paylaşma gerçek telefonda denenmelidir.
