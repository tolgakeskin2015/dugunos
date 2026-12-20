# DüğünOS — Evliliğin akıllı hali.

Türkiye'nin 81 ili için yapay zekâ destekli evlilik pazaryeri, düğün sektörü işletim sistemi, işletmeler arası iş birliği ağı ve evlilik planlama platformu.

Tek veri katmanı üzerinde dört alan çalışır:

| Alan | Adres | Kimler |
|---|---|---|
| Herkese açık site | `/`, `/kategoriler`, `/kategori/…`, `/{il}/{kategori}`, `/{il}/{ilce}/{kategori}`, `/firma/{slug}` | Ziyaretçiler |
| Çift paneli | `/panel` | Çiftler, davet edilen aile üyeleri ve planlayıcılar |
| İşletme paneli | `/isletme` | İşletme sahibi, yönetici, personel, muhasebe |
| Merkezi yönetim paneli | `/yonetim` | DüğünOS yöneticileri (rol bazlı) |

## Teknoloji

- **Next.js 16** (App Router, Server Components, Server Actions, Turbopack) · React 19 · TypeScript
- **Tailwind CSS 4** — tasarım renkleri `src/app/globals.css` içindeki `@theme` bloğunda
- **PostgreSQL 16** + **Drizzle ORM** (göçler `drizzle/`)
- Kimlik doğrulama: kendi oturum sistemi (httpOnly çerez + veritabanında SHA-256 özetli oturum), Argon2id şifreler, TOTP iki adımlı doğrulama
- Testler: Vitest (birim + gerçek veritabanına karşı entegrasyon), Playwright (uçtan uca, masaüstü + mobil)

## Kurulum

```bash
npm install
cp .env.example .env            # DATA_ENCRYPTION_KEY için: openssl rand -base64 32
createdb dugunos
npm run db:migrate              # şema + bütünlük kuralları
npm run db:seed                 # 81 il, 973 ilçe, kategoriler, roller, planlar, ana sayfa içerikleri, yasal metin taslakları
ADMIN_EMAIL=... ADMIN_PASSWORD=... ADMIN_NAME="Ad Soyad" npm run admin:create
npm run dev
```

Demo verileri (yalnızca `APP_ENV=demo|development|test`; canlı ortamda çalışmaz):

```bash
npm run db:seed:demo
# Çift: elif@demo.dugunos.local · İşletme: salon@demo.dugunos.local · Şifre: DemoSifre2026! (DEMO_PASSWORD ile değiştirilebilir)
```

Tüm demo kayıtları `is_demo = true` ile işaretlenir, arayüzde **Demo** etiketiyle gösterilir ve canlı ortamda hiçbir listede yer almaz.

## Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` / `build` / `start` | Geliştirme, üretim derlemesi, üretim sunucusu |
| `npm run typecheck` · `npm run lint` | TypeScript ve ESLint |
| `npm test` | Birim + entegrasyon testleri (`TEST_DATABASE_URL`, varsayılan `postgres://postgres@localhost:5432/dugunos_test`; önce bu veritabanına `db:migrate` ve `db:seed` uygulanmalı) |
| `npm run test:e2e` | Playwright. Çalışan sunucuya bağlanır (`E2E_BASE_URL`). Yönetici senaryosu için `E2E_ADMIN_EMAIL`/`E2E_ADMIN_PASSWORD`; sistem Chrome'u için `PLAYWRIGHT_CHROME_PATH`. Kayıt hız sınırı (IP başına saatte 10) nedeniyle e2e'yi temiz bir veritabanında çalıştırın. |
| `npm run db:generate` | Şema değişikliğinden yeni göç üretir |

## Mimari

```
src/
  app/                 Sayfalar (route group'lar: (site), (auth), panel, isletme, yonetim, api/v1)
  components/          ui/ (tasarım sistemi), site/, home/, panel/, public/, account/, business/
  db/schema/           ~72 tablo: kimlik, coğrafya, katalog, işletme, çift, pazaryeri, operasyon, iletişim, platform
  db/seed/             Temel veriler, demo verileri, yönetici oluşturma
  lib/                 Saf yardımcılar (para, bütçe, TOTP, şifreleme, slug, izinler)
  server/              authz.ts (yetkilendirme katmanı), actions/ (sunucu eylemleri), queries/ (okuma), storage, mail, notify
tests/                 unit/, integration/, e2e/
```

**Yetkilendirme** (`src/server/authz.ts`): Her sayfa ve her sunucu eylemi kimliği ve yetkiyi sunucuda doğrular. İşletme sorguları her zaman oturumdaki kullanıcının üyesi olduğu işletmeyle filtrelenir; aktif işletme çerezi üyelikle doğrulanır. Formdan gelen her kimlik (kaynak, müşteri, rezervasyon) işletmeye ait olduğu doğrulanmadan kullanılmaz. Çift hesabında eşler her şeyi görür; aile üyeleri ve planlayıcılar yalnızca verilen kapsamları (`guests`, `budget`, `budget:<kalemId>` …) görür. Özel notlar ve özel harcamalar yalnızca sahibine görünür. Yönetici izinleri rol → izin tablolarından okunur (Süper Yönetici, Operasyon, İçerik Editörü, Denetçi).

**Veri bütünlüğü** (`drizzle/0001_integrity.sql`): aynı kaynakta çakışan rezervasyonu engelleyen `EXCLUDE` kısıtı (tampon süre dahil), çift başına en fazla iki eş tetikleyicisi, tutar/tarih/puan kontrolleri. Tüm tutarlar kuruş cinsinden tamsayı tutulur.

**Bütçe kuralları** (`src/lib/budget.ts`): gerçekleşen tutar yalnızca ödemelerden hesaplanır (çift sayım olmaz); planlanan, sözleşmeli ve ödenen ayrı izlenir; kalan = toplam − gerçekleşen − planlanan.

## Güvenlik ve KVKK

- Argon2id şifre özeti, hesap ve IP bazlı hız sınırı, hesap kilitleme, zamanlama saldırısına karşı sabit süreli doğrulama
- TOTP iki adımlı doğrulama (anahtar AES-256-GCM ile şifreli); canlı ortamda yöneticiler için zorunlu
- httpOnly + SameSite oturum çerezi, yetki değişince oturumların sonlandırılması
- Yükleme güvenliği: 10 MB sınırı, içerik imzası (magic bytes) doğrulaması, tahmin edilemez depolama anahtarı; özel belgeler yalnızca yetkiliye, yetkisiz isteğe 404
- Denetim kaydı (`audit_logs`), hassas veri erişimleri ayrıca işaretlenir; yönetici panelinde çift verileri maskelenir
- KVKK aydınlatma onayı, ayrı ticari ileti izni, çerez tercihleri ve rıza kayıtları (`consent_records`), hesap ve veri silme talebi (KVKK destek talebi oluşturur)
- Güvenlik başlıkları (X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy); API anahtarları yalnızca sunucuda
- Canlı ortam dışındaki kurulumlar `robots.txt` ile arama motorlarına kapalıdır; içeriği olmayan il/kategori sayfaları `noindex`

## Arama motorları: 81 il ve tüm ilçeler

Tüm Türkiye sayfaları hazırdır; yayını **Yönetim › İl ve İlçe Yönetimi** ekranından açılır/kapatılır (tek tuşla tüm Türkiye, il bazında ilçeler, tek tek ilçe). Her değişiklik denetim kaydına yazılır.

| Sayfa | Adres | İndekslenme koşulu |
|---|---|---|
| İl | `/istanbul` | İl SEO açık |
| İlçe | `/istanbul/kadikoy` | İl ve ilçe SEO açık |
| İl + kategori | `/istanbul/dugun-salonlari` | İl açık **ve** (en az N doğrulanmış işletme **veya** yerel metin) |
| İlçe + kategori | `/istanbul/kadikoy/dugun-salonlari` | İl ve ilçe açık **ve** (en az N işletme **veya** yerel metin) |

N varsayılan 3'tür ve aynı ekrandan değiştirilir. Koşulu sağlamayan sayfalar ziyaretçiye açıktır ama `noindex` kalır; böylece içeriği zayıf sayfalar toplu yayınlanmaz.
Her sayfa gerçek veriyle dolar: bölgedeki doğrulanmış işletme sayıları, kategori seçim rehberi (Kategori Yönetimi'nden düzenlenir), ülke genelinde geçerli nikâh başvurusu bilgisi, ilçe/komşu il bağlantıları. Yönetici her sayfaya yerel metin, başlık ve meta açıklama yazabilir. Uydurma istatistik veya yerel kurum bilgisi gösterilmez.
Site haritası `generateSitemaps` ile bölünmüştür: `/sitemap/0.xml` genel sayfalar + açık il/ilçeler, `/sitemap/1.xml` … `/sitemap/81.xml` o ilin indekslenebilir kategori sayfaları (plaka koduna göre). `robots.txt` hepsini listeler; canlı ortam dışında tüm site kapalıdır.

## Doğrulanmış değerlendirmeler

Sahte yorumu yapısal olarak imkânsız kılmak için yorum yalnızca **gerçek bir hizmete** bağlı yazılır:

1. İşletme, Rezervasyon & Takvim ekranında rezervasyonu çiftin e-postasına davet eder.
2. Çift kendi hesabından "Benim rezervasyonum, onayla" der (canlıda e-posta doğrulaması şart). Başka e-postanın sahibi kabul edemez.
3. İşletme hizmeti "Tamamlandı" yapar. Çift (aile üyesi/planlamacı değil) 365 gün içinde değerlendirme yazar: genel puan + 5 kriter (kalite, iletişim, zamanlama, fiyat/performans, sözleşmeye uyum) + tavsiye.
4. Yorum **yönetici denetiminden** geçer (Yönetim › Yorum Denetimi). Telefon, e-posta, bağlantı, kimlik no gibi içerikler otomatik işaretlenir.
5. İşletme yorumu silemez/değiştiremez; herkese açık yanıt verebilir ve itiraz edebilir. İtiraz kabul edilirse yorum yayından kalkar.

Rezervasyon başına tek yorum (veritabanı tekil indeksi), puan 1–5 (CHECK kısıtı), tüm kararlar denetim kaydında. Profilde yazar adı maskelenir (Elif Y.).

## Düğün sitesi ve online davetiye (LCV)

- Çift `/panel/dugun-sitesi` ekranında sayfa adresi, mesaj, hikâye, mekân, harita bağlantısı (yalnızca Google/Apple/Yandex Haritalar), gün akışı, son yanıt tarihi ve tema seçer; tarih ve saat de buradan güncellenebilir.
- Sayfa taslak olarak oluşur; çift "Yayına al" demeden hiçbir bağlantı açılmaz. Yayındaki sayfalar `noindex` ve `no-referrer` ile sunulur, robots.txt `/dugun/` yolunu kapatır.
- Genel sayfa `/dugun/[adres]`: tarih ve mekân varsayılan olarak gizlidir; istenirse erişim koduyla korunur (kod özetlenerek saklanır, 15 dakikada 10 deneme sınırı).
- Kişiye özel bağlantı `/dugun/[adres]/[anahtar]`: her misafirin tahmin edilemez anahtarı vardır, yalnızca kendi yanıtını görür ve değiştirir. Gelecek kişi sayısı davetiye kontenjanını aşamaz. Anahtar panelden yenilenebilir; eski bağlantı geçersiz olur. Takvim dosyası (`takvim.ics`) da bu bağlantıyla alınır.
- Yanıtlar misafir listesine işlenir ve eşlere bildirim gider. Misafir listesi Excel uyumlu CSV olarak indirilebilir (formül enjeksiyonuna karşı korumalı).
- Davetiye WhatsApp paylaşım bağlantısıyla çiftin kendi telefonundan gönderilir; DüğünOS toplu SMS veya e-posta göndermez (ücretli servis yok).

## Tasarım

Üç referans tasarım (ana sayfa, işletme paneli, çift paneli) yerleşim olarak birebir uygulanmıştır. Bilinçli farklar:

- Referanslardaki örnek sayılar (20.000+ çift, 4.9/5 puan vb.) **gösterilmez**; tüm sayılar gerçek kayıtlardan hesaplanır, yönetici panelindeki eşiklerin altındaki metrikler gizlenir.
- **®** işareti marka tescili tamamlanana kadar kullanılmaz.
- Henüz geliştirilmemiş modüller menüde saat simgesiyle ve sayfalarında "Geliştirme aşamasında · Faz N" etiketiyle gösterilir; çalışıyormuş gibi sunulmaz.
- Görseller yapay zekâ ile üretilmiştir (kişiler kurgusaldır, gerçek müşteri olarak sunulmaz). Ana sayfa görseli yönetim panelinden (Ana Sayfa Yönetimi) değiştirilebilir.

## Faz durumu

### Faz 1 — tamamlandı

| Modül | Durum |
|---|---|
| Ana sayfa (referans tasarım, akıllı arama paneli, kategori karoları, gerçek istatistikler) | ✅ |
| Çift ve işletme üyeliği, giriş, şifre sıfırlama, 2FA, hesap silme | ✅ |
| Çift paneli: ihtiyaç analizi, genel bakış, planlama adımları, bütçe ve harcamalar, ödemeler, misafir listesi, notlar, eş ve aile daveti (kapsamlı yetki), bildirimler, ayarlar | ✅ |
| İşletme paneli: genel bakış (referans tasarım), rezervasyon ve takvim (çakışma koruması), CRM, operasyon ve görevler, tahsilat ve finans, belgeler, firma ayarları, çoklu işletme geçişi | ✅ |
| Yönetim paneli: kontrol merkezi, işletme onayları, işletme ve çift yönetimi, kategori ve alt kategori, 81 il / ilçe ve SEO yayını, ana sayfa içerik yönetimi, içerik ve SEO sayfaları, abonelik (ücretlendirme kapalı), destek ve KVKK talepleri, yetkilendirme, denetim kayıtları | ✅ |
| Herkese açık: kategoriler, il / ilçe / kategori SEO sayfaları, firma profili (JSON-LD), yasal metinler, çerez tercihleri, sitemap, robots | ✅ |
| Veritabanı, yetkilendirme, kategori ve il altyapısı, demo verileri | ✅ |
| Öne çekilenler: doğrulanmış değerlendirmeler, teklif iste ve gizli teklif, site içi mesajlaşma, akıllı arama ve müsaitlik, favoriler ve karşılaştırma, düğün sitesi ve online davetiye (LCV) | ✅ |

### Sonraki fazlar

| Faz | Kapsam |
|---|---|
| Faz 2 | Paket ve hizmet yönetimi, sözleşme ve e-imza, online ödeme (lisanslı ödeme kuruluşu), işletmeler arası ihale |
| Faz 3 | İşletmeler arası iş ortaklığı ve ortak paketler, düğün günü canlı operasyon, çeyiz ve ev kurma, balayı (turizm API'leri, Tatilliyoruz entegrasyonu), raporlar |
| Faz 4 | Yapay zekâ asistanları (çift ve işletme), sanal gelinlik stüdyosu, 3D salon tasarımı |
| Faz 5 | Mobil uygulamalar, gelişmiş analitik, ölçekleme |

### Kabul senaryoları

| # | Senaryo | Faz 1 durumu | Test |
|---|---|---|---|
| 1 | Çift eşini davet eder | ✅ | e2e `cift.spec.ts`, entegrasyon `couple-privacy` |
| 2 | Bağlı hesaplar aynı planı görür | ✅ | e2e `cift.spec.ts` |
| 3 | Bütçe oluşturma ve takibi | ✅ | birim `budget.test.ts`, e2e |
| 4–8 | İhale yönlendirme, teklif, karşılaştırma, paket, çift onaylı rezervasyon | Faz 2 | — |
| 9 | Rezervasyon takvimi günceller | ✅ (işletme tarafı) | entegrasyon `reservations` |
| 10–11 | Ödeme/sözleşme kaydı ve bütçeye otomatik yansıma | Kısmi: ödeme kayıtları ✅, bütçeye otomatik bağ Faz 2 | birim |
| 12 | Düğün günü görevleri | Faz 3 | — |
| 13 | Yönetici denetimi | ✅ | entegrasyon `admin` |
| 14 | İşletme veri izolasyonu | ✅ | entegrasyon `tenant-isolation` |
| 15 | Çift gizliliği (aile kapsamı, özel harcama) | ✅ | entegrasyon `couple-privacy` |
| 16 | Mobil uyumluluk | ✅ | e2e `mobil.spec.ts` |
| 17 | Çift rezervasyon engeli | ✅ | entegrasyon + e2e |
| 18 | İptal / iade | Kısmi: rezervasyon iptali ve iade kaydı ✅, iade akışı Faz 2 | entegrasyon |
| 19 | Yapay zekâ gerçek veriyi kullanır | Faz 4 (şimdilik kural tabanlı öneriler, etiketli) | — |
| 20 | Demo veri canlıda gerçek gibi gösterilmez | ✅ | demo betiği ortam kontrolü, `is_demo` filtreleri |

Yayın adımları: [docs/YAYIN.md](docs/YAYIN.md)

## Gerekli dış hizmetler (proje sahibi onayı gerekir)

| Hizmet | Neden | Ne zaman |
|---|---|---|
| Sunucu ve yönetilen PostgreSQL (Türkiye'de veya KVKK'ya uygun bölgede) | Canlı ortam | Yayın öncesi |
| SMTP / e-posta hizmeti | Davet, şifre sıfırlama, bildirim e-postaları (şimdilik sunucu günlüğüne yazılıyor) | Yayın öncesi |
| S3 uyumlu nesne depolama | Belge ve fotoğraflar (sürücü hazır: STORAGE_DRIVER=s3; Supabase Storage, R2 veya S3) | Yayın öncesi |
| Yedekleme | Günlük veritabanı ve dosya yedeği | Yayın öncesi |
| Hukuki inceleme | KVKK aydınlatma, çerez politikası, kullanım koşulları taslakları | Yayın öncesi |
| Lisanslı ödeme kuruluşu | Online ödeme (DüğünOS müşteri parası tutmaz) | Faz 2 |
| E-imza sağlayıcısı | Sözleşme imzası | Faz 2 |
| SMS / WhatsApp Business | Bildirim ve doğrulama | Faz 2 |
| Turizm API'leri (Tatilliyoruz vb.) | Balayı modülü | Faz 3 |
| Yapay zekâ sağlayıcısı | Asistanlar (`AI_PROVIDER`, anahtar yalnızca sunucuda) | Faz 4 |
