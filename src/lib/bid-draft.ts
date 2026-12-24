/**
 * Akıllı teklif taslağı: gelen talebe, işletmenin kendi tanımladığı hizmet fiyatlarıyla bir taslak hazırlar.
 * Ücretli yapay zekâ kullanmaz. Fiyat uydurmaz: fiyatı girilmemiş veya "teklif usulü" hizmetler taslağa girmez.
 * Saf fonksiyon, birim testi vardır. Taslak her zaman işletmenin kontrolünden geçtikten sonra gönderilir.
 */
import { formatTRY } from "@/lib/money";
import type { BidLine } from "@/lib/quotes";

export type DraftService = { name: string; pricingModel: string; basePrice: number | null; minGuests: number | null; maxGuests: number | null; categoryId: string };

const tl = (k: number) => (k / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 });

const UNIT_MODEL: Record<string, string> = { kisi: "per_person", saat: "per_hour", paket: "fixed", gun: "fixed", adet: "per_unit" };

export function draftBid(i: {
  services: DraftService[];
  categoryId: string | null;
  /** Talepteki kişi sayısı; bu hizmette kişi sayısı anlamlı değilse null */
  guestCount: number | null;
  /** Talepte yazan adet (davetiye, nikâh şekeri…) */
  quantity?: number | null;
  /** Talepte yazan süre (saatlik fiyatta kullanılır) */
  hours?: number | null;
  couple: string;
  business: string;
  eventDate: string | null;
  /** Hizmet tanımı yoksa profildeki "başlayan fiyat" kullanılır (kuruş + birim) */
  startingPrice?: { amount: number | null; unit: string | null };
}) {
  let priced = i.services.filter((s) => s.basePrice && s.basePrice > 0 && s.pricingModel !== "quote");
  if (!priced.length && i.startingPrice?.amount && i.startingPrice.amount > 0) {
    const model = UNIT_MODEL[i.startingPrice.unit ?? "paket"] ?? "fixed";
    priced = [{ name: "Başlangıç paketimiz", pricingModel: model, basePrice: i.startingPrice.amount, minGuests: null, maxGuests: null, categoryId: i.categoryId ?? "" }];
  }
  const inCategory = priced.filter((s) => s.categoryId === i.categoryId);
  const pool = inCategory.length ? inCategory : priced;
  const fits = (s: DraftService) => !i.guestCount || ((!s.minGuests || i.guestCount >= s.minGuests) && (!s.maxGuests || i.guestCount <= s.maxGuests));
  const chosen = pool.filter(fits).slice(0, 3);
  const lines: string[] = [];
  const rows: BidLine[] = [];
  const names: string[] = [];
  let total = 0;
  for (const s of chosen) {
    const p = s.basePrice!;
    if (s.pricingModel === "per_person") {
      if (!i.guestCount) continue;
      const amount = p * i.guestCount;
      lines.push(`${s.name} (kişi başı ${formatTRY(p)} × ${i.guestCount} kişi) | ${tl(amount)}`);
      rows.push({ description: `${s.name}, kişi başı`, quantity: String(i.guestCount), price: tl(p) });
      total += amount;
    } else if (s.pricingModel === "per_unit") {
      const q = i.quantity || 1;
      lines.push(`${s.name}${q > 1 ? ` (${tl(p)} ₺ × ${q} adet)` : ""} | ${tl(p * q)}`);
      rows.push({ description: s.name, quantity: String(q), price: tl(p) });
      total += p * q;
    } else if (s.pricingModel === "per_hour") {
      const h = i.hours || 1;
      lines.push(`${s.name} (saatlik ücret, ${h} saat) | ${tl(p * h)}`);
      rows.push({ description: `${s.name}, saatlik`, quantity: String(h), price: tl(p) });
      total += p * h;
    } else {
      lines.push(`${s.name} | ${tl(p)}`);
      rows.push({ description: s.name, quantity: "1", price: tl(p) });
      total += p;
    }
    names.push(s.name);
  }
  if (!lines.length) return null;
  const details = [i.eventDate && `${i.eventDate} tarihli`, i.guestCount && `${i.guestCount} kişilik`].filter(Boolean).join(" ");
  const message = [
    `Merhaba ${i.couple},`,
    `${details ? `${details} ` : ""}talebiniz için teklifimizi hazırladık. Teklifimize ${names.join(", ")} dahildir; toplam tutar ${formatTRY(total)}.`,
    "Paket içeriğini sizin isteklerinize göre birlikte netleştirebiliriz. Merak ettiğiniz her şeyi buradan yazabilirsiniz.",
    `Sevgiler, ${i.business}`,
  ].join("\n\n");
  return { lines: lines.join("\n"), rows, message, total, used: names };
}
