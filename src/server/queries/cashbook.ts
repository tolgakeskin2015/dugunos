import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { accountOf, type Account, type Opening } from "@/lib/cashbook";

const TZ = "Europe/Istanbul";

export type CashRow = { id: string; type: "in" | "out"; day: string; title: string; detail: string | null; method: string | null; amount: number };

/** Kasa hareketleri: tahsilatlar (iadeler çıkış sayılır) ve giderler, tek listede. Gün, Türkiye saatine göredir. */
export async function cashMovements(businessId: string, from: string, to: string): Promise<CashRow[]> {
  const rows = await db.execute<Record<string, unknown>>(sql`
    select * from (
      select p.id::text as id, case when p.kind = 'refund' then 'out' else 'in' end as type, to_char(p.paid_at at time zone ${TZ}, 'YYYY-MM-DD') as day,
        case when p.kind = 'refund' then 'Müşteriye iade' else coalesce(r.title, nullif(p.payer_label, ''), 'Tahsilat') end as title,
        coalesce(nullif(p.note, ''), case when p.kind = 'refund' then r.title else nullif(p.payer_label, '') end) as detail, p.method, p.amount, p.created_at
      from payments p left join reservations r on r.id = p.reservation_id
      where p.business_id = ${businessId} and p.paid_at >= (${from}::date::timestamp at time zone ${TZ}) and p.paid_at < (${to}::date::timestamp at time zone ${TZ})
      union all
      select e.id::text, 'out', to_char(e.spent_on, 'YYYY-MM-DD'), e.title, coalesce(r.title, nullif(e.note, '')), e.method, e.amount, e.created_at
      from business_expenses e left join reservations r on r.id = e.reservation_id
      where e.business_id = ${businessId} and e.spent_on >= ${from}::date and e.spent_on < ${to}::date
    ) x order by day desc, created_at desc`);
  return [...rows].map((r) => ({ id: String(r.id), type: r.type as "in" | "out", day: String(r.day), title: String(r.title), detail: r.detail ? String(r.detail) : null, method: r.method ? String(r.method) : null, amount: Number(r.amount) }));
}

/** Açılış bakiyesinden bugüne (bugün dahil) hesaplarda kalan. İleri tarihli kayıtlar katılmaz. */
export async function cashBalances(businessId: string, opening: Opening): Promise<Record<Account, number>> {
  const rows = await db.execute<Record<string, unknown>>(sql`
    select method, sum(v)::bigint as v from (
      select p.method, case when p.kind = 'refund' then -p.amount else p.amount end as v from payments p
      where p.business_id = ${businessId} and p.paid_at >= (${opening.date}::date::timestamp at time zone ${TZ})
        and (p.paid_at at time zone ${TZ})::date <= (now() at time zone ${TZ})::date
      union all
      select e.method, -e.amount from business_expenses e
      where e.business_id = ${businessId} and e.spent_on >= ${opening.date}::date and e.spent_on <= (now() at time zone ${TZ})::date
    ) x group by method`);
  const out: Record<Account, number> = { cash: opening.cash, bank: opening.bank, other: 0 };
  for (const r of rows) out[accountOf(r.method as string | null)] += Number(r.v);
  return out;
}

/** Giderlere işlenmemiş personel ödemeleri: kasada görünmez, kullanıcı uyarılır. */
export async function unpostedStaffPayments(businessId: string, from: string, to: string): Promise<number> {
  const [r] = await db.execute<Record<string, unknown>>(sql`
    select coalesce(sum(sp.amount), 0)::bigint as v from staff_payments sp
    where sp.business_id = ${businessId} and sp.paid_on >= ${from}::date and sp.paid_on < ${to}::date
      and not exists (select 1 from business_expenses e where e.business_id = sp.business_id and e.category = 'staff' and e.spent_on = sp.paid_on and e.amount = sp.amount)`);
  return Number(r?.v ?? 0);
}
