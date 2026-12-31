# Firma rehberi

Üye olmayan gerçek düğün firmaları il, ilçe, kategori ve arama sayfalarında **"Henüz DüğünOS üyesi değil"** ayrımıyla listelenir. Amaç: sayfalar boş kalmasın, çift bölgesindeki firmayı bulsun, firma kaydını görüp hesabını açsın.

## Kaynak
- Overture Maps "places" açık verisi (CDLA-Permissive-2.0, Apache-2.0, CC0). Atıf her listenin altında durur (`DirectoryNote`), kaldırılmamalı.
- Google Haritalar'dan firma, fotoğraf ya da yorum **kopyalanmaz** (kullanım koşulları yasaklar, yorumlar başkasının kişisel verisidir). Kayıt sayfası Google'daki aramaya bağlantı verir.

## Kurallar
- Tablo `directory_firms`, üye firmalardan (`businesses`) ayrıdır. Teklif, "doğrulanmış" etiketi, fiyat aralığı ve üye sayıları bu tabloyu görmez.
- Cep telefonu ve kişisel e-posta alınmaz: `ayikla.py` süzer, `src/server/directory.ts` ayrıca reddeder.
- Eksik bilgi boş kalır, tahmin edilmez. Görsel "Temsilî görsel" diye yazılır.
- Kayıt sayfaları (`/firma-kaydi/…`) noindex. Kategori sayfalarındaki "en az 3 onaylı üye" indeksleme kuralı rehber kayıtlarını saymaz.
- Firma üye olmadan kaydını kaldırabilir; hemen yayından kalkar, yönetici 30 gün içinde geri alabilir, sonra bilgileri silinir. Kaldırılan kayıt yenilemede geri gelmez.
- "Firmamı ücretsiz aç" ile gelen başvuru kayda bağlanır; başvuru onaylanınca kayıt listeden çıkar.

## Yenileme
`.github/workflows/firma-rehberi.yml` her ayın 26'sında ve elle çalışır: `cek.py` (indir) → `ayikla.py` (süz, kategori ve ilçe ver) → `aktar.py` (siteye gönder). Günlüklere yalnızca sayı yazılır.

Yerelde denemek: `python3 scripts/firma-rehberi/cek.py son /tmp/rehber`, sonra `ayikla.py`. Kural değiştirince her kategoriden örneklere gözle bakın.

Yönetim: `/yonetim/firma-rehberi`.
