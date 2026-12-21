/**
 * Kategori "model ve tür" rehberleri (gelinlik modelleri, saç modelleri, pasta türleri…).
 *
 * Kurallar (birim testiyle korunur):
 * - Rakam, yüzde, fiyat, firma adı veya "en çok tercih edilen" gibi veriye dayanmayan iddia YAZILMAZ.
 *   "En çok sunulan" bilgisi yalnızca sayfada, veritabanındaki gerçek işletme verisinden hesaplanır.
 * - Modeller bir stil rehberidir; trend ya da satış sıralaması değildir.
 * - `rehber` yalnızca var olan bir rehber yazısına, `kategori` yalnızca var olan bir kategoriye bağlanır.
 */
import type { StyleTag } from "@/lib/styles";

export type Sss = { s: string; c: string };

/** Gelinlik mağazalarının profilinde işaretlediği niteliklerle eşleşme (aramadaki yaka/etek/kol/tarz filtresi). */
export type ModelFiltre = Partial<Record<"yaka" | "etek" | "kol" | "tarz", string>>;

export type Model = {
  slug: string;
  /** Sayfa başlığı: "Balık Gelinlik" */
  ad: string;
  /** İki üç cümlelik tanım */
  ozet: string;
  /** Kimlere / hangi düğüne yakışır */
  uygun: string[];
  /** Seçerken ve kullanırken ipuçları */
  ipucu: string[];
  /** Ayrıntılı rehber yazısının adresi (/rehber/[slug]) */
  rehber?: string;
  /** Gelinlik niteliği filtresi */
  filtre?: ModelFiltre;
  /** Tarz etiketi filtresi (firmaların seçtiği tarzlar) */
  stil?: StyleTag;
  /** Model aslında ayrı bir alt kategoriyse oraya yönlendirir */
  kategori?: string;
};

export type ModelGrubu = { baslik: string; aciklama?: string; modeller: Model[] };

export type KategoriModelleri = {
  /** Kategori adresi (/kategori/[slug]) */
  kategori: string;
  /** "Gelinlik Modelleri" */
  baslik: string;
  /** Hub sayfasının kısa adı: "modeller", "türler" vb. kart başlıklarında kullanılır */
  kisa: string;
  ozet: string;
  gruplar: ModelGrubu[];
  /** Seçim için genel öneriler (vücut tipi, mekân, mevsim…) */
  secim?: { baslik: string; maddeler: { ad: string; metin: string }[] };
  sss: Sss[];
};
