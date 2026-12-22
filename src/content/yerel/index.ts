import type { KategoriYerel, Sss } from "./tipler";
import { MEKAN } from "./mekan";
import { HIZMET } from "./hizmet";
import { DIGER } from "./diger";

export type { KategoriYerel, Sss } from "./tipler";

export const KATEGORI_YEREL: Record<string, KategoriYerel> = { ...MEKAN, ...HIZMET, ...DIGER };

/** Kendi içeriği olmayan alt kategorilerin başlıkları; içerik ana kategoriden gelir. */
const ALT_BASLIK: Record<string, string> = {
  ceyiz: "Çeyiz Mağazaları",
  "ev-tekstili": "Ev Tekstili",
  "mutfak-gerecleri": "Mutfak Gereçleri",
  "kucuk-ev-aletleri": "Küçük Ev Aletleri",
  balayi: "Balayı Turları",
  "villa-ve-otel": "Balayı Villa ve Otelleri",
  mobilya: "Mobilya Mağazaları",
  "ev-dekorasyonu": "Ev Dekorasyonu",
  "ic-mimarlik": "İç Mimarlık",
  "beyaz-esya": "Beyaz Eşya",
  "ikinci-el-urunler": "İkinci El Düğün Ürünleri",
  "kiralama-hizmetleri": "Düğün Ekipmanı Kiralama",
  "evlilik-oncesi-danismanlik": "Evlilik Öncesi Danışmanlık",
};

/** Kategori içeriği: önce kendi, yoksa ana kategorinin içeriği (başlık alt kategoriye uyarlanır). */
export function kategoriYerel(slug: string, parentSlug?: string | null): KategoriYerel | null {
  const own = KATEGORI_YEREL[slug];
  if (own) return own;
  const parent = parentSlug ? KATEGORI_YEREL[parentSlug] : undefined;
  if (!parent) return null;
  return { ...parent, baslik: ALT_BASLIK[slug] ?? parent.baslik, ilgili: parent.ilgili.filter((s) => s !== slug) };
}

/** "{yer}" yer tutucusunu doldurur. */
export function yerlestir(text: string, yer: string): string {
  return text.replaceAll("{yer}", yer);
}

/**
 * Nikâh / evlendirme ile ilgili sık sorulanlar. Kaynak: Evlendirme Yönetmeliği (madde numaraları yanıtlarda).
 * Belediyeye göre değişen bilgiler (adres, saat, ücret, randevu kanalı) uydurulmaz; ziyaretçi belediyesine yönlendirilir.
 */
export function nikahSss(yer: string): Sss[] {
  return [
    {
      s: `${yer} bölgesinde nikâh başvurusu nereye yapılır?`,
      c: "Başvuru, çiftlerden birinin yerleşim yerindeki belediyenin evlendirme memurluğuna (müdürlüğüne) birlikte yapılır. İl ve ilçe müftülükleri de evlendirme memurluğu yetkisine sahiptir. Yabancı uyruklu bir eşin bulunduğu evlilikler belediye evlendirme memurlukları ve nüfus müdürlüklerince yapılır.",
    },
    {
      s: "Nikâh başvurusu için hangi belgeler gerekir?",
      c: "Evlendirme Yönetmeliği'ne göre: fotoğraflı kimlik belgesi, evlendirme memurluğunda doldurulan evlenme beyannamesi, evlenmeye engel hâli olmadığını gösteren sağlık raporu, son altı ay içinde çekilmiş vesikalık fotoğraflar ve gerekiyorsa izin (rıza) belgesi. Belediyeler fotoğraf sayısı gibi ayrıntılarda farklı uygulama yapabildiğinden başvurudan önce belediyenize danışın.",
    },
    {
      s: "Nikâh başvurusu ne kadar süre geçerlidir?",
      c: "Evlendirme Yönetmeliği'ne göre başvuru dosyası, evlenme ehliyet belgesinin düzenlendiği tarihten itibaren altı ay geçerlidir; bu süre içinde nikâh kıyılmazsa dosya iptal edilir ve yeniden başvurmak gerekir.",
    },
    {
      s: "Nikâhta kaç şahit gerekir?",
      c: "En az iki şahit gerekir. Şahitlerin ergin ve ayırt etme gücüne sahip olması ve kimlik belgeleriyle nikâhta hazır bulunması gerekir.",
    },
    {
      s: "Nikâh, nikâh salonu dışında (düğün salonunda, bahçede, evde) kıyılabilir mi?",
      c: "Evet. Yönetmelik, taraflar isterse nikâhın konut, özel bina veya salon gibi yerlerde ve mesai saatleri dışında, hafta sonu ya da tatil günlerinde kıyılabilmesine izin verir. Bu hizmetin randevusu ve ücreti belediyeden belediyeye değişir.",
    },
    {
      s: "Evlendirme dairesi hafta sonu açık mı, randevu nasıl alınır?",
      c: `Çalışma günleri, saatleri ve randevu yöntemi (telefon, e-Devlet ya da belediyenin kendi sistemi) her belediyede farklıdır. ${yer} için en güncel bilgiyi ilgili belediyenin evlendirme müdürlüğünden veya resmî internet sitesinden teyit edin.`,
    },
    {
      s: "Evlenme yaşı kaçtır?",
      c: "On sekiz yaşını dolduranlar kimsenin iznine gerek olmadan evlenebilir. On yedi yaşını dolduranlar ebeveyn veya vasi izniyle, on altı yaşını dolduranlar ise olağanüstü durumlarda ancak hâkim izniyle evlenebilir.",
    },
  ];
}

/**
 * İl/ilçe ana sayfalarında öne çıkarılan, en çok aranan hizmetler (Google TR arama önerilerine göre seçildi:
 * "{yer} düğün salonları", "kına salonu", "nişan salonu", "davet salonu", "kır düğünü" vb.).
 */
export const POPULER_KATEGORILER = [
  "dugun-salonlari",
  "kir-dugunu",
  "kina-salonu",
  "nisan-salonu",
  "davet-salonu",
  "otel-dugunu",
  "gelinlik",
  "fotograf-ve-video",
  "organizasyon",
  "kina-organizasyonu",
  "kuafor",
  "gelin-arabasi",
  "muzik-ve-orkestra",
  "dj",
  "dugun-pastasi",
  "alyans",
];
