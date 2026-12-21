/**
 * Cümleyle arama: "Kadıköy'de 150 kişilik bahçeli mekân, 300 bin TL" gibi serbest bir cümleyi
 * mevcut arama filtrelerine çevirir. Ücretli bir yapay zekâ servisi kullanmaz; sözlük ve kurallarla çalışır.
 * Saf fonksiyon, birim testi vardır. Tanımadığı kelimeleri yok sayar, hiçbir filtreyi uydurmaz.
 */
import { slugify } from "@/lib/slug";
import { STYLE_TAGS, type StyleTag } from "@/lib/styles";

export type SentenceDict = {
  categories: { slug: string; name: string }[];
  cities: { id: number; slug: string; name: string }[];
  districts: { id: number; name: string; cityId: number }[];
};

export type SentenceResult = {
  kategori?: string;
  il?: string;
  ilce?: number;
  misafir?: number;
  /** Kuruş, üst sınır */
  fiyat?: number;
  stil?: StyleTag;
  tarih?: string;
  /** Kullanıcıya "şunu anladık" diye gösterilen açıklamalar */
  understood: string[];
};

/** Küçük harf, Türkçe karakterler sadeleşmiş, kelimeler tek boşlukla ayrılmış metin. */
export const norm = (s: string) => slugify(s.replace(/['’`]/g, "")).replace(/-/g, " ");

/** Sık kullanılan ifadeler → kategori slug'ı. Uzun ifadeler önce denenir. */
const CATEGORY_WORDS: [string, string][] = [
  ["kir dugunu", "kir-dugunu"],
  ["kir bahcesi", "kir-dugunu"],
  ["bahce dugunu", "kir-dugunu"],
  ["otel dugunu", "otel-dugunu"],
  ["tekne dugunu", "tekne-dugunu"],
  ["davet evi", "davet-salonu"],
  ["davet salonu", "davet-salonu"],
  ["kina salonu", "kina-salonu"],
  ["kina organizasyon", "kina-organizasyonu"],
  ["nisan salonu", "nisan-salonu"],
  ["nisan organizasyon", "nisan-organizasyonu"],
  ["soz organizasyon", "soz-organizasyonu"],
  ["dugun salon", "dugun-salonlari"],
  ["nikah sekeri", "nikah-sekeri"],
  ["dugun pastasi", "dugun-pastasi"],
  ["gelin arabasi", "gelin-arabasi"],
  ["beyaz esya", "beyaz-esya"],
  ["ses isik", "ses-ve-isik-sistemleri"],
  ["ic mimar", "ic-mimarlik"],
  ["salon", "dugun-salonlari"],
  ["mekan", "dugun-mekanlari"],
  ["fotografci", "fotografci"],
  ["fotograf", "fotograf-ve-video"],
  ["video", "video-cekimi"],
  ["drone", "video-cekimi"],
  ["gelinlik", "gelinlik"],
  ["damatlik", "damatlik"],
  ["nisanlik", "nisanlik"],
  ["abiye", "abiye"],
  ["kuafor", "kuafor"],
  ["sac", "kuafor"],
  ["makyaj", "makyaj"],
  ["dj", "dj"],
  ["orkestra", "muzik-ve-orkestra"],
  ["muzik", "muzik-ve-orkestra"],
  ["pasta", "dugun-pastasi"],
  ["davetiye", "davetiye"],
  ["catering", "catering"],
  ["cicek", "cicekci"],
  ["organizasyon", "organizasyon"],
  ["alyans", "alyans"],
  ["kuyumcu", "kuyumcu"],
  ["taki", "taki"],
  ["balayi", "balayi"],
  ["mobilya", "mobilya"],
  ["ceyiz", "ceyiz"],
  ["transfer", "vip-transfer"],
];

const STYLE_WORDS: [string, StyleTag][] = [
  ["acik hava", "rustik"],
  ["bahce", "rustik"],
  ["kir", "rustik"],
  ["rustik", "rustik"],
  ["bag evi", "rustik"],
  ["sahil", "sahil"],
  ["deniz", "sahil"],
  ["plaj", "sahil"],
  ["luks", "luks"],
  ["gorkemli", "luks"],
  ["bohem", "bohem"],
  ["vintage", "vintage"],
  ["nostaljik", "vintage"],
  ["minimalist", "minimalist"],
  ["sade", "minimalist"],
  ["modern", "modern"],
  ["klasik", "klasik"],
  ["geleneksel", "geleneksel"],
  ["samimi", "samimi"],
  ["kucuk", "samimi"],
];

const MONTHS = ["ocak", "subat", "mart", "nisan", "mayis", "haziran", "temmuz", "agustos", "eylul", "ekim", "kasim", "aralik"];

/** Yer adlarına gelen hâl ekleri (sadeleşmiş): Kadıköy'de, Van'dan, İzmir'deki, Erciş'in, Bursa'ya */
const PLACE_SUFFIX = "(?:d[ae]|t[ae]|d[ae]ki|t[ae]ki|d[ae]n|t[ae]n|nd[ae]|nd[ae]ki|nd[ae]n|n[iu]n|[iu]n|y[ae]|[ae]|n[ae])?";
const hasPlace = (text: string, name: string) => new RegExp(`(^| )${name}${PLACE_SUFFIX}(?= |$)`).test(text);

/** Kelime başında eşleşme; Türkçe ekleri (de, da, deki, ta, nda, lı, li, lik…) için en fazla 6 harf uzantıya izin verir. */
const hasWord = (text: string, word: string, maxSuffix = 6) => new RegExp(`(^| )${word.replace(/ /g, " ")}[a-z]{0,${maxSuffix}}(?= |$)`).test(text);

/** "300 bin", "1,5 milyon", "300.000 tl", "250k" → TL */
function parseAmount(raw: string): number | undefined {
  const m = raw.match(/(\d+(?:[.,]\d+)*)\s*(milyon|bin|k(?![a-zçğıöşü]))?\s*(tl|₺|lira)?/);
  if (!m) return undefined;
  const [, num, mult, cur] = m;
  if (!mult && !cur) return undefined;
  let n: number;
  if (mult) n = Number(num.replace(/\./g, "").replace(",", "."));
  else n = Number(num.replace(/[.,](\d{3})(?!\d)/g, "$1").replace(",", "."));
  if (!Number.isFinite(n) || n <= 0) return undefined;
  if (mult === "milyon") n *= 1_000_000;
  else if (mult === "bin" || mult === "k") n *= 1_000;
  return n >= 100 && n <= 100_000_000 ? Math.round(n) : undefined;
}

export function parseSentence(input: string, dict: SentenceDict, today = new Date()): SentenceResult {
  const raw = input.slice(0, 300).replace(/I/g, "ı").replace(/İ/g, "i").toLocaleLowerCase("tr-TR");
  const text = norm(raw);
  const out: SentenceResult = { understood: [] };
  const catName = (slug: string) => dict.categories.find((c) => c.slug === slug)?.name;

  // Kategori: önce sözlük, sonra veritabanındaki kategori adları (uzundan kısaya)
  for (const [w, slug] of CATEGORY_WORDS) {
    if (hasWord(text, w) && catName(slug)) {
      out.kategori = slug;
      break;
    }
  }
  if (!out.kategori) {
    const byName = [...dict.categories].map((c) => ({ c, n: norm(c.name) })).filter((x) => x.n.length >= 3).sort((a, b) => b.n.length - a.n.length);
    const hit = byName.find((x) => hasWord(text, x.n, 4));
    if (hit) out.kategori = hit.c.slug;
  }
  if (out.kategori) out.understood.push(`Hizmet: ${catName(out.kategori)}`);

  // İl ve ilçe ("Merkez" gibi her ilde olan adlar tek başına kullanılmaz)
  const city = [...dict.cities].sort((a, b) => b.name.length - a.name.length).find((c) => hasPlace(text, norm(c.name)));
  const districtHits = dict.districts.filter((d) => norm(d.name) !== "merkez" && hasPlace(text, norm(d.name)) && (!city || norm(d.name) !== norm(city.name)));
  let district = city ? districtHits.find((d) => d.cityId === city.id) : undefined;
  if (!city && districtHits.length) {
    const ids = new Set(districtHits.map((d) => d.cityId));
    if (ids.size === 1) district = districtHits[0];
  }
  const cityFinal = city ?? (district ? dict.cities.find((c) => c.id === district!.cityId) : undefined);
  if (cityFinal) {
    out.il = cityFinal.slug;
    if (district) {
      out.ilce = district.id;
      out.understood.push(`Yer: ${district.name}, ${cityFinal.name}`);
    } else out.understood.push(`Yer: ${cityFinal.name}`);
  }

  // Kişi sayısı
  const guests = raw.match(/(\d{1,5})\s*(kişi|kisi|davetli|misafir)/);
  if (guests) {
    const n = Number(guests[1]);
    if (n >= 1 && n <= 20000) {
      out.misafir = n;
      out.understood.push(`${n} kişi`);
    }
  }

  // Bütçe: "kişi başı 900 tl" kişi başı üst sınır, diğerleri toplam üst sınır olarak okunur
  const perPerson = raw.match(/kişi\s*başı\s*([\d.,]+\s*(?:bin|k)?\s*(?:tl|₺|lira)?)/) ?? raw.match(/([\d.,]+\s*(?:bin|k)?\s*(?:tl|₺|lira))\s*kişi\s*başı/);
  const amountText = perPerson?.[1] ?? [...raw.matchAll(/\d+(?:[.,]\d+)*\s*(?:milyon|bin|k(?![a-zçğıöşü]))?\s*(?:tl|₺|lira)?/g)].map((m) => m[0]).find((s) => /(milyon|bin|k|tl|₺|lira)\s*$/.test(s.trim()));
  const amount = amountText ? parseAmount(perPerson ? `${amountText}${/tl|₺|lira|bin|k/.test(amountText) ? "" : " tl"}` : amountText) : undefined;
  if (amount) {
    out.fiyat = amount * 100;
    out.understood.push(`${perPerson ? "Kişi başı en fazla" : "En fazla"} ${amount.toLocaleString("tr-TR")} ₺`);
  }

  // Tarz
  for (const [w, tag] of STYLE_WORDS) {
    if (hasWord(text, w)) {
      out.stil = tag;
      break;
    }
  }

  // Kır düğünü kategorisi zaten bu tarzı anlatır; ayrıca tarz filtresi koyup sonuçları daraltma
  if (out.kategori === "kir-dugunu" && out.stil === "rustik") delete out.stil;
  if (out.stil) out.understood.push(`Tarz: ${STYLE_TAGS[out.stil]}`);

  // Tarih: "12 haziran", "12 haziran 2027"
  const dm = text.match(new RegExp(`(?:^| )(\\d{1,2}) (${MONTHS.join("|")})[a-z]*(?: (20\\d{2}))?`));
  if (dm) {
    const day = Number(dm[1]);
    const month = MONTHS.indexOf(dm[2]) + 1;
    const todayIso = today.toISOString().slice(0, 10);
    let year = dm[3] ? Number(dm[3]) : today.getUTCFullYear();
    const iso = (y: number) => `${y}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    if (!dm[3] && iso(year) < todayIso) year += 1;
    const d = new Date(`${iso(year)}T12:00:00Z`);
    if (day >= 1 && day <= 31 && d.getUTCDate() === day && iso(year) >= todayIso) {
      out.tarih = iso(year);
      out.understood.push(`Tarih: ${day} ${dm[2][0].toLocaleUpperCase("tr-TR")}${dm[2].slice(1)} ${year}`);
    }
  }
  return out;
}
