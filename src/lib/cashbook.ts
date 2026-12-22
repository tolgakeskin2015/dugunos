/** Kasa defteri yardımcıları: hangi ödeme yöntemi hangi hesaba yazılır, açılış bakiyesi (saf modül). */
export const ACCOUNTS = { cash: "Nakit kasa", bank: "Banka / kart", other: "Diğer" } as const;
export type Account = keyof typeof ACCOUNTS;

export function accountOf(method: string | null | undefined): Account {
  if (method === "cash") return "cash";
  if (method === "transfer" || method === "card") return "bank";
  return "other";
}

export type Opening = { date: string; cash: number; bank: number };

export function openingFromSettings(settings: Record<string, unknown> | null | undefined): Opening | null {
  const o = settings?.cashOpening as Partial<Opening> | undefined;
  if (!o || typeof o !== "object" || !/^\d{4}-\d{2}-\d{2}$/.test(String(o.date))) return null;
  const n = (v: unknown) => (typeof v === "number" && Number.isSafeInteger(v) ? v : 0);
  return { date: o.date!, cash: n(o.cash), bank: n(o.bank) };
}

/** "YYYY-MM" → ay aralığı; geçersizse verilen günün ayı. */
export function monthRange(v: string | undefined, today: string) {
  const m = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(v ?? "");
  const y = m ? Number(m[1]) : Number(today.slice(0, 4));
  const mo = m ? Number(m[2]) - 1 : Number(today.slice(5, 7)) - 1;
  const iso = (add: number) => new Date(Date.UTC(y, mo + add, 1)).toISOString().slice(0, 10);
  return { from: iso(0), to: iso(1), key: iso(0).slice(0, 7), prev: iso(-1).slice(0, 7), next: iso(1).slice(0, 7) };
}
