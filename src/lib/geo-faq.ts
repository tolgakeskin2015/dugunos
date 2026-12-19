/**
 * İl/ilçe sayfalarındaki SSS'yi gerçek veriden kurar. Saf fonksiyon; birim testi vardır.
 * Yanıtlardaki her sayı girdiden gelir (işletme sayısı, ilan edilen fiyatlar); hiçbir sayı uydurulmaz.
 */
import { formatTRY } from "./money";
import { PRICE_UNIT_LABEL } from "./search";
import type { PriceStat } from "./price-stats";

export type Faq = { s: string; c: string };

const lower = (s: string) => s.toLocaleLowerCase("tr");

export function priceSentence(stats: PriceStat[]): string {
  return stats
    .map((p) => `${PRICE_UNIT_LABEL[p.unit] ?? p.unit} fiyatlarda ${p.firms} işletmenin ilan ettiği başlangıç fiyatı ${formatTRY(p.min)} ile ${formatTRY(p.max)} arasında (ortanca ${formatTRY(p.median)})`)
    .join("; ");
}

export function categoryFaq(input: {
  place: string;
  title: string;
  firmCount: number;
  prices: PriceStat[];
  priceFactors: string[];
  extra: Faq[];
}): Faq[] {
  const { place, title, firmCount, prices } = input;
  const t = lower(title);
  const out: Faq[] = [];
  out.push({
    s: `${place} ${t} fiyatları ne kadar?`,
    c: prices.length
      ? `DüğünOS'ta ${place} bölgesinde listelenen işletmelerden ${priceSentence(prices)}. Bunlar işletmelerin kendi girdiği "başlayan" fiyatlardır; tarih, kişi sayısı ve paket içeriğine göre değişir. Kesin fiyat için ücretsiz teklif isteyin.`
      : `${place} için henüz yeterli sayıda işletme fiyat paylaşmadığından bir fiyat aralığı göstermiyoruz; tahmini rakam vermek yerine gerçek tekliflere yönlendiriyoruz. Fiyatı belirleyen başlıca etkenler: ${input.priceFactors.map((f) => lower(f).replace(/\.$/, "")).join("; ")}. Ücretsiz hesabınızla birden fazla işletmeden teklif isteyip karşılaştırabilirsiniz.`,
  });
  if (firmCount > 0)
    out.push({
      s: `${place} için DüğünOS'ta kaç işletme listeleniyor?`,
      c: `Bu kategoride şu an ${place} bölgesine hizmet veren ${firmCount} doğrulanmış işletme listeleniyor. Listeye yalnızca belgeleri ve hizmet bölgesi DüğünOS ekibi tarafından kontrol edilen işletmeler girer.`,
    });
  out.push({
    s: `${place} ${t} için nasıl teklif alırım?`,
    c: "Ücretsiz çift hesabı oluşturup tarihinizi, davetli sayınızı ve beklentinizi yazarak birden fazla işletmeden teklif isteyebilirsiniz. Gelen teklifleri tek ekranda karşılaştırır, işletmelerle platform üzerinden mesajlaşırsınız; iletişim bilgileri teklif kabul edilene kadar gizli kalır.",
  });
  return [...out, ...input.extra];
}

/** İl ve ilçe ana sayfaları için gerçek veriye dayalı SSS. */
export function placeFaq(input: { place: string; firmTotal: number; topCategories: { name: string; n: number }[] }): Faq[] {
  const { place, firmTotal, topCategories } = input;
  const out: Faq[] = [];
  if (firmTotal > 0) {
    const top = topCategories.filter((c) => c.n > 0).slice(0, 5);
    out.push({
      s: `${place} bölgesinde DüğünOS'ta kaç düğün işletmesi var?`,
      c: `Şu an ${place} bölgesine hizmet veren ${firmTotal} doğrulanmış işletme listeleniyor.${top.length ? ` En çok işletme bulunan kategoriler: ${top.map((c) => `${c.name} (${c.n})`).join(", ")}.` : ""}`,
    });
  }
  out.push({
    s: `${place} bölgesinde düğün hazırlığına nereden başlamalı?`,
    c: "Önce tarih aralığını, davetli sayısını ve toplam bütçeyi belirleyin; ardından mekânı ayırın. Fotoğrafçı, organizasyon, kuaför ve müzik gibi hizmetler mekâna ve saate göre planlandığı için mekândan sonra gelir. DüğünOS'un ücretsiz bütçe, görev ve davetli listesi araçları bu sırayı adım adım takip etmenizi sağlar.",
  });
  return out;
}
