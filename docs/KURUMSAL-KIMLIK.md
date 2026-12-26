# DüğünOS kurumsal kimliği

**Marka:** DüğünOS · **Alan adı:** dugunos.com · **Slogan:** Evliliğin akıllı hali.
Karakter: premium, modern, kurumsal, güvenilir, teknolojik.

## Tek kaynaklar
| Ne | Nerede |
|---|---|
| Renk/yazı tokenları (CSS, Tailwind) | `src/app/globals.css` → `@theme` (`brand`, `plum`, `powder`, `ivory`, `ink` …) |
| Aynı değerler (JS/TS: e-posta, manifest, meta) | `src/lib/brand.ts` → `BRAND` |
| Logo ve ikon dosyaları | `public/brand/` (yayında `https://dugunos.com/brand/...`) |
| Logo bileşeni | `src/components/ui/logo.tsx` (`Logo`, `LogoMark`) |
| E-posta şablonu | `src/lib/mail-template.ts` (her e-posta otomatik bu şablonla gider) |

## Renkler
| Rol | Renk | Token |
|---|---|---|
| Ana pembe — aksiyon butonları | `#FF005E` | `brand` |
| Koyu mürdüm — kurumsal alanlar, başlıklar, panel menüsü | `#5A005B` | `plum` |
| Yardımcı pembe | `#FF5FA3` | `brand-soft` |
| Açık pudra — yardımcı arka planlar | `#FFE6F1` | `powder` |
| Beyaz | `#FFFFFF` | `white` |
| Açık arka plan | `#FAFAFC` | `ivory` |
| Ana metin | `#241B2B` | `ink` |

Kural: pembe aksiyonlar için, mürdüm kurumsal yüzeyler için, pudra yardımcı zeminler için. Gereksiz renk geçişi yok (eski `brand-gradient` sınıfı artık düz ana pembedir; panel menüsü düz mürdümdür).

## Yazı karakterleri
- Başlıklar: **Poppins** (`font-display`)
- Arayüz ve içerik: **Inter** (`font-sans`, varsayılan)
- İkisi de `latin-ext` alt kümesiyle yüklenir (ç, ğ, ı, İ, ö, ş, ü eksiksiz).
- Logonun içindeki yazı karakteri değiştirilmez (logo çizim olarak kullanılır, yazı olarak değil).
- `font-serif` (Playfair) yalnızca çiftlerin kendi düğün sitesi temalarında kalır; DüğünOS arayüzünde kullanılmaz.

## Logo kullanımı
- Açık zemin: `logo-primary.svg` · Koyu/mürdüm/pembe zemin: `logo-white.svg` · Koyu zemin, renkli amblem: `logo-dark.svg` (en iyi koyu gri/siyah zeminde) · Tek renk baskı: `logo-black.svg`.
- Logo yalnızca yüksekliği verilerek kullanılır; genişlik orandan gelir (1425 × 343). Esnetilmez, döndürülmez, renkleri değiştirilmez, gölge/efekt eklenmez.
- Amblem (iki baş + sonsuzluk) tek başına: `brand-symbol.svg` / `brand-symbol-white.svg`.

## Dosya listesi (`public/brand/`)
logo-primary.svg/.png · logo-white.svg/.png · logo-black.svg · logo-dark.svg/.png · logo-4k.png (3840 px) · brand-symbol.svg/.png · brand-symbol-white.svg · favicon.ico (16/32/48) · favicon.svg · favicon-16x16.png · favicon-32x32.png · apple-touch-icon.png (180) · app-icon-ios-1024.png (köşesiz, saydamlıksız) · app-icon-android-512.png · android-adaptive-foreground.svg/.png + android-adaptive-background.svg/.png (432 px = 108 dp; amblem 66 dp güvenli alanın içinde) · splash-1284x2778.png (açılış ekranı: ana logo) · social-profile.png (1080) · social-cover.png (1500×500) · og-image.png (1200×630) · print/kartvizit.pdf (85×55 mm, ön+arka) · print/antetli-kagit.pdf (A4) · print/tabela-acik.pdf, print/tabela-koyu.pdf (3:1) · source/logo-original.png (onaylı orijinal).

Mobil uygulama ikonu: pembe (#FF005E) zemin üzerinde beyaz amblem, yazısız, ortalı. iOS ikonuna yuvarlak köşe uygulanmadı (sistem uygular).

## Vektörleştirme notu
Orijinal logo 1536 × 512 px raster olarak geldi. SVG'ler bu görselden izlenerek elde edilen **gerçek vektör yollarıdır** (içlerinde gömülü PNG yoktur). Biçimler ve harfler birebir izlendi; renk geçişleri doğrusal gradyanlarla yeniden kuruldu, sonsuzluk şeridindeki yumuşak gölgelendirme bir SVG bulanıklık filtresiyle verildi. Normal boyutlarda orijinalden ayırt edilmez; çok büyük baskıda (tabela) şerit içindeki gölge geçişleri orijinalden çok az farklı olabilir. Profesyonel matbaa işi için tasarımcıdan alınacak ana vektör dosyası (AI/EPS/PDF) gelirse `public/brand/` dosyaları onunla değiştirilmelidir.

## Hazır kategori fotoğraflarının kaynağı
Unsplash lisansı (ücretsiz, ticari kullanım serbest, isim yazmak zorunlu değil). Kırpılarak `public/images/kategori` altına kondu.
- kuafor: https://unsplash.com/photos/bride-getting-makeup-applied-before-wedding-ceremony-S08VfhoKhQI
- davetiye: https://unsplash.com/photos/a-wedding-suite-with-flowers-and-a-ribbon-lxHHTpPfA4w
- muzik: https://unsplash.com/photos/a-white-grand-piano-sits-outdoors-with-floral-arrangements-KaDrapnTaxI
- kiralama: https://unsplash.com/photos/elegant-wedding-dresses-displayed-in-a-modern-bridal-boutique-w1_Q8k9hyWg
- danismanlik: https://unsplash.com/photos/man-and-woman-holding-hands-ELnxUDFs6ec
