/** Takı & hediye defteri — saf yardımcılar (birim testi vardır). */
export const GIFT_KINDS = { altin: "Altın / takı", para: "Para", hediye: "Hediye", diger: "Diğer" } as const;
export type GiftKind = keyof typeof GIFT_KINDS;

export const GOLD_TYPES = {
  ceyrek: "Çeyrek altın",
  yarim: "Yarım altın",
  tam: "Tam altın",
  cumhuriyet: "Cumhuriyet altını",
  ata: "Ata lira",
  resat: "Reşat altını",
  gram: "Gram altın",
  bilezik: "Bilezik",
  set: "Takı seti",
  diger: "Diğer takı",
} as const;
export type GoldType = keyof typeof GOLD_TYPES;

export type GiftRow = { kind: string; goldType: string | null; quantity: number | null; amount: number | null; currency: string; thankedAt: Date | string | null };

/** Toplamlar: altın türüne göre adet, para birimine göre tutar, teşekkür durumu. Altının TL karşılığı hesaplanmaz (kur değişkendir). */
export function summarizeGifts(rows: GiftRow[]) {
  const gold: Record<string, number> = {};
  const cash: Record<string, number> = {};
  let items = 0;
  let thanked = 0;
  for (const r of rows) {
    if (r.thankedAt) thanked++;
    if (r.kind === "altin") {
      const k = r.goldType && r.goldType in GOLD_TYPES ? r.goldType : "diger";
      gold[k] = (gold[k] ?? 0) + Math.max(1, r.quantity ?? 1);
    } else if (r.kind === "para" && r.amount) {
      cash[r.currency] = (cash[r.currency] ?? 0) + r.amount;
    } else items++;
  }
  return { total: rows.length, thanked, pending: rows.length - thanked, gold, cash, items };
}

export function describeGift(r: { kind: string; goldType: string | null; quantity: number | null; description: string | null }) {
  if (r.kind === "altin") {
    const name = r.goldType && r.goldType in GOLD_TYPES ? GOLD_TYPES[r.goldType as GoldType] : "Takı";
    return `${r.quantity && r.quantity > 1 ? `${r.quantity} adet ` : ""}${name.toLocaleLowerCase("tr")}${r.description ? ` (${r.description})` : ""}`;
  }
  if (r.kind === "para") return r.description ? `para hediyesi (${r.description})` : "para hediyesi";
  return r.description || "hediye";
}

/** Teşekkür mesajı taslağı. Tutar yazılmaz (nezaket gereği); çift gönderirken düzenleyebilir. */
export function thankYouText(giverName: string, kind: string, coupleName: string) {
  const first = giverName.trim().split(/\s+/)[0] || giverName;
  const what = kind === "altin" ? "taktığınız takı" : kind === "para" ? "gönderdiğiniz hediye" : "hediyeniz";
  return `Sevgili ${first}, düğünümüzde yanımızda olduğunuz ve ${what} için çok teşekkür ederiz. Bu güzel günü sizinle paylaşmak bizi çok mutlu etti. Sevgiyle, ${coupleName}`;
}
