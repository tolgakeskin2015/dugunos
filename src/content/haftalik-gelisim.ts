/**
 * Haftalık bakımın yaptıkları (yönetim → Haftalık Gelişim). Her tur en üste bir kayıt ekler.
 * Depo herkese açıktır: ziyaretçi sayısı, gelir, güvenlik açığı ya da kişisel bilgi yazılmaz.
 */
export type WeeklyEntry = {
  /** YYYY-AA-GG */
  date: string;
  /** Kullanıcının göreceği dille, tek cümlelik maddeler */
  done: string[];
  pr?: number;
};

export const WEEKLY_LOG: WeeklyEntry[] = [
  {
    date: "2026-12-28",
    done: [
      "390 sayfa ve 299 bağlantı denendi, hepsi açıldı; kayıtlı hata yok.",
      "Firma sayfalarının Google'da görünen kısa açıklamaları tamamlandı.",
      "Haftalık tarama artık illerin hizmet ve düğün adetleri sayfalarına da bakıyor.",
    ],
  },
  {
    date: "2026-12-23",
    done: [
      "Haftalık bakım kuruldu: hatalar kaydediliyor, site her hafta taranıyor.",
      "İlk taramada 140 sayfa ve 215 bağlantı denendi, hepsi açıldı.",
      "Google'da kesilen uzun stil sayfası açıklamaları kısaltıldı.",
    ],
  },
];
