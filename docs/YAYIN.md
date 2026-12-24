# Yayına alma kontrol listesi

Barındırma: Cloudflare Workers. Kurulum adımları için bkz. [CLOUDFLARE.md](CLOUDFLARE.md).

Canlı ortam (APP_ENV=production) eksik ayarla açılmaz: https adresi, nesne depolama (STORAGE_DRIVER=s3) ve SMTP tanımlı değilse uygulama başlamaz.

## 1. Proje sahibinden gerekenler
- [ ] Barındırma kararı ve hesaplar (ücretli plan onayı)
- [ ] dugunos.com alan adı ve DNS erişimi
- [ ] E-posta servisi (SMTP) ve alan adı doğrulaması (SPF, DKIM, DMARC)
- [ ] Şirket bilgileri: ünvan, adres, MERSİS, KEP, iletişim e-postası (aydınlatma metni ve altbilgi)
- [ ] Yasal metinler `src/content/yasal`, şirket bilgisi `src/lib/company.ts` içinde. Kalanlar: MERSİS, KEP ve telefonun yazılması; ETBİS kaydı; yurt dışı hizmet sağlayıcılarla (Supabase, Cloudflare, Resend) KVKK standart sözleşmesi ve imzadan sonra 5 iş günü içinde Kurul'a bildirim; VERBİS muafiyetinin teyidi
- [ ] PR #1 ve ardından PR #2 için birleştirme onayı

## 2. Altyapı
- [ ] PostgreSQL 16+ (otomatik günlük yedek açık). Uygulama için havuzlu adres (DATABASE_URL), göç için doğrudan adres (DATABASE_URL_DIRECT)
- [ ] Nesne depolama kovası: **herkese kapalı** (dosyalar yalnızca /api/v1/media üzerinden yetki kontrolüyle sunulur)
- [ ] Ortam değişkenleri (.env.example): APP_ENV=production, APP_URL=https://dugunos.com, DATA_ENCRYPTION_KEY (`openssl rand -base64 32`, ayrıca güvenli yerde saklanmalı; kaybı 2FA anahtarlarını okunamaz yapar), STORAGE_DRIVER=s3 ve S3_*, SMTP_URL, MAIL_FROM
- [ ] (İsteğe bağlı, ücretli — onay gerekir) ANTHROPIC_API_KEY: firma sayfalarında 5+ doğrulanmış yorum için "Yapay zekâ özeti". Anahtar yoksa özellik hiç görünmez.
- [ ] GitHub ortamları (staging, production) ve gizli değişken DATABASE_URL_DIRECT
- [ ] Dosyalar tarayıcıdan doğrudan depolamaya yüklenir (STORAGE_DRIVER=s3 iken kendiliğinden; sunucu istek boyutu sınırlarına takılmaz). Kovada site adresi için PUT izinli CORS kuralı olmalı (Supabase Storage'da gerekmez; R2/S3'te gerekir). Yarım kalan yüklemeler kovanın staging/ klasöründe birikebilir; ayda bir temizlenmeli

## 3. İlk kurulum
- [ ] GitHub Actions → "Veritabanı göçü (elle)" → production, seed işaretli (il/ilçe, kategoriler, roller; demo veri yüklenmez)
- [ ] `npm run admin:create` ile ilk yönetici; girişte 2FA zorunlu
- [ ] /api/health 200 dönüyor
- [ ] Şirket bilgileri tam (`src/lib/company.ts`)
- [ ] Ana sayfa istatistikleri gerçek veriden geliyor (sahte sayı yok)

## 4. Uçtan uca kontrol (canlıda, gerçek e-postayla)
- [ ] Çift kaydı, e-posta doğrulama, şifre sıfırlama, eş daveti
- [ ] İşletme başvurusu → yönetici onayı → firma profili görünür
- [ ] Teklif iste → teklif ver → kabul → rezervasyon
- [ ] Düğün sitesi yayına alma → misafir bağlantısı → LCV
- [ ] Dosya yükleme ve özel belgenin yetkisiz kullanıcıya 404 dönmesi

## 5. Arama motorları
- [ ] Google Search Console ve Bing doğrulaması, sitemap.xml gönderimi
- [ ] İl/ilçe SEO anahtarları yönetim panelinden açılır; kategori sayfaları en az 3 firma olunca dizine girer
- [ ] robots.txt: /panel, /isletme, /yonetim, /dugun/ kapalı

## 6. Yayından sonra
- [ ] Çalışma izleme (/api/health için dakikalık kontrol)
- [ ] Haftalık yedekten geri yükleme denemesi
