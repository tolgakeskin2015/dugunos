/**
 * Bütçe hesapları (saf fonksiyonlar — birim testleri var).
 * Kurallar (Bölüm 10):
 *  - Ödenen tutar, sözleşme tutarı ve planlanan tutar ayrı tutulur.
 *  - "Gerçekleşen" yalnızca ödemelerden hesaplanır; bir ödeme yalnızca bir harcamaya bağlıdır → çift sayım olmaz.
 *  - "Planlanan" = taahhüt edilmiş ama henüz ödenmemiş tutar (sözleşmeli ise sözleşme tutarı, değilse planlanan tutar).
 *  - "Kalan kullanılabilir" = toplam bütçe − gerçekleşen − planlanan.
 */
export type BudgetItemIn = { id: string; key: string; name: string; allocated: number };
export type ExpenseIn = {
  id: string;
  budgetItemId: string | null;
  status: "planned" | "contracted" | "cancelled" | string;
  planned: number;
  contract: number | null;
  deposit: number | null;
  dueDate: string | null;
};
export type PaymentIn = { expenseId: string | null; kind: "deposit" | "installment" | "full" | "refund" | string; amount: number };

export function expenseFigures(e: ExpenseIn, payments: PaymentIn[]) {
  const mine = payments.filter((p) => p.expenseId === e.id);
  const paid = mine.reduce((sum, p) => sum + (p.kind === "refund" ? -p.amount : p.amount), 0);
  const committed = e.status === "cancelled" ? 0 : e.status === "contracted" ? (e.contract ?? e.planned) : e.planned;
  const outstanding = Math.max(committed - paid, 0);
  const depositPaid = mine.filter((p) => p.kind === "deposit").reduce((s, p) => s + p.amount, 0);
  return {
    paid,
    committed,
    /** Sözleşmeli harcamalarda kalan borç */
    remainingDebt: e.status === "contracted" ? outstanding : 0,
    /** Henüz sözleşmeye bağlanmamış planlanan tutar (ödenmemiş kısmı) */
    plannedOnly: e.status === "planned" ? outstanding : 0,
    depositPaid,
    /** Sözleşmeden fazla ödeme/iadesi beklenen tutar */
    overpaid: Math.max(paid - committed, 0),
  };
}

export function summarizeBudget(total: number, items: BudgetItemIn[], expenses: ExpenseIn[], payments: PaymentIn[]) {
  const byItem = new Map<string, { spent: number; pendingDebt: number; planned: number; deposit: number; nextDue: string | null }>();
  const ensure = (id: string) => {
    if (!byItem.has(id)) byItem.set(id, { spent: 0, pendingDebt: 0, planned: 0, deposit: 0, nextDue: null });
    return byItem.get(id)!;
  };
  let spent = 0,
    pendingDebt = 0,
    plannedOnly = 0;
  for (const e of expenses) {
    const f = expenseFigures(e, payments);
    spent += f.paid;
    pendingDebt += f.remainingDebt;
    plannedOnly += f.plannedOnly;
    const bucket = ensure(e.budgetItemId ?? "_unassigned");
    bucket.spent += f.paid;
    bucket.pendingDebt += f.remainingDebt;
    bucket.planned += f.plannedOnly;
    bucket.deposit += e.deposit ?? 0;
    if (e.status !== "cancelled" && e.dueDate && f.remainingDebt + f.plannedOnly > 0 && (!bucket.nextDue || e.dueDate < bucket.nextDue)) bucket.nextDue = e.dueDate;
  }
  const planned = pendingDebt + plannedOnly;
  const categories = items.map((it) => {
    const b = byItem.get(it.id) ?? { spent: 0, pendingDebt: 0, planned: 0, deposit: 0, nextDue: null };
    const used = b.spent + b.pendingDebt + b.planned;
    return { ...it, ...b, used, remaining: it.allocated - used, over: it.allocated > 0 && used > it.allocated };
  });
  const allocatedTotal = items.reduce((s, i) => s + i.allocated, 0);
  return {
    total,
    spent,
    planned,
    pendingDebt,
    plannedOnly,
    available: total - spent - planned,
    allocatedTotal,
    unallocated: total - allocatedTotal,
    overBudget: spent + planned > total,
    categories,
    unassigned: byItem.get("_unassigned") ?? null,
  };
}

/** Varsayılan kategori dağılımı (yüzde). Tahmini oransal dağılımdır, gerçek fiyat değildir. */
export const DEFAULT_BUDGET_SPLIT: { key: string; name: string; pct: number }[] = [
  { key: "salon", name: "Düğün salonu", pct: 30 },
  { key: "organizasyon", name: "Organizasyon", pct: 10 },
  { key: "gelinlik_damatlik", name: "Gelinlik ve damatlık", pct: 8 },
  { key: "ceyiz", name: "Çeyiz", pct: 8 },
  { key: "mobilya", name: "Mobilya", pct: 12 },
  { key: "beyaz_esya", name: "Beyaz eşya", pct: 8 },
  { key: "kuyumcu", name: "Kuyumcu", pct: 8 },
  { key: "foto_video", name: "Fotoğraf ve video", pct: 5 },
  { key: "balayi", name: "Balayı", pct: 7 },
  { key: "diger", name: "Diğer giderler", pct: 4 },
];

/** Toplamı kuruşu kuruşuna koruyarak yüzdelere göre böler (yuvarlama farkı son kaleme eklenir). */
export function splitBudget(total: number, split = DEFAULT_BUDGET_SPLIT) {
  const pctSum = split.reduce((s, x) => s + x.pct, 0);
  const out = split.map((x) => ({ ...x, amount: Math.floor((total * x.pct) / pctSum / 100) * 100 }));
  const diff = total - out.reduce((s, x) => s + x.amount, 0);
  out[out.length - 1].amount += diff;
  return out;
}

export function countdown(weddingDate: string | null, time = "20:00", now = new Date()) {
  if (!weddingDate) return null;
  // Türkiye saati (UTC+3, yaz saati uygulanmıyor)
  const target = new Date(`${weddingDate}T${time}:00+03:00`);
  const ms = target.getTime() - now.getTime();
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, past: true };
  const minutesTotal = Math.floor(ms / 60000);
  return { days: Math.floor(minutesTotal / 1440), hours: Math.floor((minutesTotal % 1440) / 60), minutes: minutesTotal % 60, past: false };
}

/** Kalemlere henüz tutar ayrılmadıysa toplam bütçeyi önerilen oranlarla kalemlere dağıtır; ayrılmışsa dokunmaz (boş dizi). */
export function firstDistribution(total: number, items: { id: string; key: string; allocatedAmount: number }[]) {
  if (total <= 0 || items.some((i) => i.allocatedAmount > 0)) return [];
  const split = DEFAULT_BUDGET_SPLIT.filter((x) => items.some((i) => i.key === x.key));
  return splitBudget(total, split).flatMap((x) => items.filter((i) => i.key === x.key).slice(0, 1).map((i) => ({ id: i.id, amount: x.amount })));
}
