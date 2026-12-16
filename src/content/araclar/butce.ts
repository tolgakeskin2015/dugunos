/** Düğün bütçe planlayıcısı: kalem listesi ve hesaplama. Tutar önerisi yoktur; tutarları kullanıcı girer. */

export type BudgetLine = { id: string; group: string; label: string; amount: number };

export const BUDGET_GROUPS: { group: string; items: string[] }[] = [
  { group: "Söz ve nişan", items: ["Söz ikramları ve çikolata", "Nişan mekânı ve ikram", "Nişan yüzükleri", "Nişanlık ve damat kıyafeti"] },
  { group: "Mekân ve yemek", items: ["Düğün mekânı", "Yemek ve içecek", "Düğün pastası"] },
  { group: "Gelin ve damat", items: ["Gelinlik", "Damatlık", "Gelin ayakkabısı ve aksesuar", "Saç ve makyaj", "Alyanslar"] },
  { group: "Fotoğraf ve müzik", items: ["Fotoğrafçı", "Video ve klip", "Müzik, DJ veya orkestra"] },
  { group: "Davet ve süsleme", items: ["Davetiye", "Nikâh şekeri", "Süsleme ve çiçek", "Gelin arabası"] },
  { group: "Kına gecesi", items: ["Kına mekânı ve ikram", "Kınalık", "Kına tepsisi ve keseler"] },
  { group: "Ev ve balayı", items: ["Beyaz eşya", "Mobilya", "Çeyiz ve ev tekstili", "Balayı"] },
  { group: "Diğer", items: ["Nikâh ve resmî işlemler", "Beklenmeyen giderler"] },
];

export function defaultLines(): BudgetLine[] {
  return BUDGET_GROUPS.flatMap((g, gi) => g.items.map((label, i) => ({ id: `${gi}-${i}`, group: g.group, label, amount: 0 })));
}

export function parseAmount(raw: string): number {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return 0;
  const n = Number(digits.slice(0, 12));
  return Number.isFinite(n) ? n : 0;
}

export function summarize(lines: BudgetLine[], budget: number) {
  const planned = lines.reduce((s, l) => s + (l.amount > 0 ? l.amount : 0), 0);
  const byGroup = new Map<string, number>();
  for (const l of lines) byGroup.set(l.group, (byGroup.get(l.group) ?? 0) + Math.max(0, l.amount));
  return { planned, remaining: budget - planned, over: budget > 0 && planned > budget, byGroup: [...byGroup.entries()].map(([group, total]) => ({ group, total })) };
}

export function formatMoney(n: number) {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(n);
}
