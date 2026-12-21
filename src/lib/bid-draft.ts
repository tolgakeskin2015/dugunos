/**
 * Akıllı teklif taslağı: gelen talebe, işletmenin kendi tanımladığı hizmet fiyatlarıyla bir taslak hazırlar.
 * Ücretli yapay zekâ kullanmaz. Fiyat uydurmaz: fiyatı girilmemiş veya "teklif usulü" hizmetler taslağa girmez.
 * Saf fonksiyon, birim testi vardır. Taslak her zaman işletmenin kontrolünden geçtikten sonra gönderilir.
 */
import { formatTRY } from "@/lib/money";

export type DraftService = { name: string; pricingModel: string; basePrice: number | null; minGuests: number | null; maxGuests: number | null; categoryId: string };

const tl = (k: number) => (k / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 });

const UNIT_MODEL: Record<string, string> = { kisi: "per_person", saat: "per_hour", paket: "fixed", gun: "fixed", adet: "fixed" };

export function draftBid(i: {
  services: DraftService[];
  categoryId: string | null;
  guestCount: number | null;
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
  const names: string[] = [];
  let total = 0;
  for (const s of chosen) {
    const p = s.basePrice!;
    if (s.pricingModel === "per_person") {
      if (!i.guestCount) continue;
      const amount = p * i.guestCount;
      lines.push(`${s.name} (kişi başı ${formatTRY(p)} × ${i.guestCount} kişi) | ${tl(amount)}`);
      total += amount;
    } else if (s.pricingModel === "per_hour") {
      lines.push(`${s.name} (saatlik ücret, 1 saat) | ${tl(p)}`);
      total += p;
    } else {
      lines.push(`${s.name} | ${tl(p)}`);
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
  return { lines: lines.join("\n"), message, total, used: names };
}
