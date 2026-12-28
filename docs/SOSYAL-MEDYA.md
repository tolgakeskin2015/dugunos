# Sosyal Medya Merkezi

Panel: `/yonetim/sosyal-medya` (izin: `admin.social.manage`; süper yönetici ve içerik editörü).

## Akış
1. İçerik iki yoldan gelir: kodla gelen hazır paketler (`src/content/sosyal`) taslak olarak eklenir ya da panel stüdyosunda oluşturulur.
2. Yönetici düzenler ve onaylar. Gönderi haftalık planın sıradaki boş saatine ya da seçilen saate yerleşir.
3. Zamanlayıcı (5 dakikada bir) hesabı bağlı bütün platformlarda paylaşır. Hesabı bağlı olmayan platform elle paylaşılır; zamanı gelince bildirim gider.
4. "Tam otomatik" modda hazır paketler onay beklemeden sıraya girer.

## Çift paylaşım koruması (`src/server/social/index.ts`)
Durumlar: `planned → processing → sending → published | failed`, elle paylaşılanlar `manual`. Geri alınamaz "yayınla" çağrısından
hemen önce `sending` yazılır. Sonuç bilinmiyorsa gönderi kendiliğinden tekrarlanmaz, yöneticiye bildirilir. 24 saatten fazla geciken plan paylaşılmaz.

## Yeni içerik paketi ekleme
1. `src/content/sosyal/tasarimlar.ts` sonuna yeni tasarımlar ekleyin (anahtar bir kez kullanılır, sonradan değiştirilmez).
2. `node scripts/sosyal-uret.mjs` yalnızca eksik olanları üretir (Playwright Chromium ve ffmpeg gerekir). Metin düzeltmesi için `--metin`.
3. Çıkan görsel ve videolara tek tek bakın, sonra testleri çalıştırın: `npx vitest run tests/unit/sosyal-medya.test.ts`.

Yayın saati: yöneticinin paylaşım onayı verdiği pakette `plan: "2027-01-05T20:30"` (Türkiye saati) yazılırsa gönderi eklenirken o saate
onaylı yerleşir. Yalnızca ilk eklenişte çalışır; panelden geri çekilen gönderi yeniden sıraya girmez, saati geçmiş paket taslak kalır.

Dışarıda hazırlanan video: tasarımda `spec` yazılmaz; `public/sosyal/hazir/<anahtar>/` içine `video.mp4` (dikey) ve `kapak.jpg`
konur; aynı dosyalar başka pakette `dosyalar` ile kullanılır, sonra `--metin` çalıştırılır. Dosyalar 25 MB'tan küçük olmalıdır.

YouTube'da videolar dikey (Shorts) paylaşılır. Buffer YouTube'da günde bir paylaşıma izin verir; sınır dolunca paylaşım ertesi gün kendiliğinden yapılır.

Kurallar: uydurma sayı, yorum ya da fiyat yazılmaz; metinler doğal Türkçe olur; videolar sessiz olmaz, onaylı "Yunus" sesi ve gerçek görüntülerle hazırlanır; resim gönderileri kalır.
Müzikler (`public/sosyal/muzik`) kodla bestelenmiştir, telif gerektirmez.

## Hesap bağlama
Ana yol Buffer'dır (`src/server/social/buffer.ts`): Instagram, TikTok ve X için Facebook hesabı ya da ücretli API gerekmez. Ücretsiz planda 3 hesap
ve kanal başına 30 günde 1.000 API çağrısı vardır. Gönderi Buffer kuyruğuna konmaz, saati gelince `shareNow` ile hemen yayınlatılır; sonuç `post`
sorgusuyla izlenir. `external_id` değeri `buffer:` ile başlayan hesaplar bu yolu kullanır, anahtar `social_apps` içinde `buffer` satırındadır.
YouTube (Google) ve Facebook + Instagram (Meta) isteğe bağlı olarak doğrudan da bağlanabilir. Meta, yeni uygulamalara Facebook'suz
"Instagram Login" yolunu kapattı ve geliştirici kaydı için Facebook hesabı istiyor.

Adımlar ve dönüş adresleri panelde "Hesaplar ve Ayarlar" sekmesindedir. Uygulama anahtarları ve erişim anahtarları veritabanında
AES-256-GCM ile şifreli tutulur (`DATA_ENCRYPTION_KEY`); bu anahtar değişirse hesaplar yeniden bağlanır.

## Tanıtım ve Davet (`/yonetim/otomatik/tanitim`)
- Bekleyen taslakların hepsi tek dokunuşla sıraya konabilir. Takvim boşalınca hesabı bağlayan yöneticiye haftada bir haber verilir (`src/server/social/stock.ts`).
- Firma davetleri aynı 5 dakikalık zamanlayıcıyla, hafta içi ve gün içine yayılarak gider (`src/server/auto-invite.ts`). Varsayılan kapalıdır.
- Toplu davet yalnızca İYS'de tacir olarak onaylı görünen ve sonucu 3 günden yeni olan adreslere gider. Bu denetim kaldırılmaz: mevzuat, kayıt ve ret
  kontrolünü gönderimden önce ister. İYS ile bağlantı dosya üzerindendir (liste indir, İYS'ye yükle, sonucu geri yükle).
