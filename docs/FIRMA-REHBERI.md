# Firma rehberi

Üye olmayan gerçek düğün firmaları il, ilçe, kategori ve arama sayfalarında **"Henüz DüğünOS üyesi değil"** ayrımıyla listelenir. Amaç: sayfalar boş kalmasın, çift bölgesindeki firmayı bulsun, firma kaydını görüp hesabını açsın.

## Kaynak
- Overture Maps "places" açık verisi (CDLA-Permissive-2.0, Apache-2.0, CC0). Atıf her listenin altında durur (`DirectoryNote`), kaldırılmamalı.
- Google Haritalar'dan firma, fotoğraf ya da yorum **kopyalanmaz** (kullanım koşulları yasaklar, yorumlar başkasının kişisel verisidir). Kayıt sayfası Google'daki aramaya bağlantı verir.

## Kurallar
- Tablo `directory_firms`, üye firmalardan (`businesses`) ayrıdır. "Doğrulanmış" etiketi, fiyat aralığı ve üye sayıları bu tabloyu görmez.
- Cep telefonu ve kişisel e-posta alınmaz: `ayikla.py` süzer, `src/server/directory.ts` ayrıca reddeder.
- Eksik bilgi boş kalır, tahmin edilmez. Görsel "Temsilî görsel" diye yazılır.
- Kayıt sayfaları (`/firma-kaydi/…`) noindex. Kategori sayfalarındaki "en az 3 onaylı üye" indeksleme kuralı rehber kayıtlarını saymaz.
- Firma üye olmadan kaydını kaldırabilir; hemen yayından kalkar, yönetici 30 gün içinde geri alabilir, sonra bilgileri silinir. Kaldırılan kayıt yenilemede geri gelmez.
- "Firmamı ücretsiz aç" ile gelen başvuru kayda bağlanır; başvuru onaylanınca kayıt listeden çıkar.

## Üye olmayan firmadan teklif isteme
- Çift, kayıt sayfasındaki formla talep bırakır (`requests` + `directory_requests`). Firma hesabını açıp **onaylanınca** talep `tenders` olarak paneline düşer (`deliverDirectoryRequests`), çifte bildirim gider. Talep 60 gün açık kalır, firma katılınca en az 21 gün daha süre verilir.
- Firmaya giden hiçbir metinde çiftin adı, telefonu, e-postası ya da notu yer almaz.
- **Bizden giden haber ticari iletidir** (Ticari İletişim Yönetmeliği m. 4 ve m. 6): alıcı tacir olduğu için onay aranmaz, ama gönderimden önce adres İYS'ye kaydedilir ve ret denetlenir. Bu yüzden talep, davet sırasına yalnızca bir satır ekler (`queueDirectoryInvite`); şirket İYS'ye kayıtlı değilken, adres denetlenmemişken ya da açık talep kalmamışken ne sıra ne de tek tek gönderim çalışır. Firmaya en fazla bir e-posta gider.
- Otomatik WhatsApp yoktur: WhatsApp alıcının önceden izin vermesini ister ve rehberde cep numarası tutulmaz.
- Çift firmaya kendisi haber verebilir; hazır mesaj talep sayfasındadır. Yönetim ekranı: `/yonetim/firma-rehberi/talepler`.
- Rehber sayfasından geçmeden kaydolan firma, davet kodundan ya da aynı ildeki tek eşleşen telefon veya e-postadan tanınır (`matchDirectoryFirm`).

## Yenileme
`.github/workflows/firma-rehberi.yml` her ayın 26'sında ve elle çalışır: `cek.py` (indir) → `ayikla.py` (süz, kategori ve ilçe ver) → `aktar.py` (siteye gönder). Günlüklere yalnızca sayı yazılır.

Yerelde denemek: `python3 scripts/firma-rehberi/cek.py son /tmp/rehber`, sonra `ayikla.py`. Kural değiştirince her kategoriden örneklere gözle bakın.

Yönetim: `/yonetim/firma-rehberi`.
