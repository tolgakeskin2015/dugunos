/**
 * İl / ilçe kategori sayfalarındaki kalıcı (evergreen) içerik.
 *
 * Kurallar (proje kuralı, birim testiyle korunur):
 * - Fiyat, yüzde, istatistik, firma adı veya doğrulanamayan yerel bilgi YAZILMAZ. Fiyat bilgisi yalnızca
 *   veritabanındaki gerçek işletme fiyatlarından, sayfa üzerinde ayrıca hesaplanır.
 * - "{yer}" yer tutucusu sayfada "Kadıköy, İstanbul" gibi yer adıyla değiştirilir. Türkçe ek gerektirmeyecek
 *   biçimde kullanılır ("{yer} bölgesinde", "{yer} için").
 * - Henüz olmayan özellikler (ör. çeyiz listesi) vaat edilmez.
 */
export type Sss = { s: string; c: string };

export type KategoriYerel = {
  /** Başlıkta kullanılan çoğul ad: "Düğün Salonları" */
  baslik: string;
  /** 2–3 cümlelik giriş */
  ozet: string;
  /** Seçerken dikkat edilecekler */
  dikkat: string[];
  /** Fiyatı belirleyen etkenler (rakam yok) */
  fiyat: string[];
  /** Ne zaman başlanmalı / rezervasyon zamanlaması */
  zaman: string;
  /** Görüşmede işletmeye sorulacak sorular */
  sorular: string[];
  /** Kategoriye özgü sık sorulan sorular */
  sss: Sss[];
  /** İlgili kategori adresleri (iç bağlantı) */
  ilgili: string[];
};
