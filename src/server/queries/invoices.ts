import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";

const TZ = "Europe/Istanbul";

export type InvoiceRow = {
  /** reservation | payment */
  source: "reservation" | "payment";
  id: string;
  title: string;
  customer: string | null;
  day: string;
  amount: number;
  collected: number;
  invoiced: number;
  documents: { id: string; kind: string; number: string | null; issuedOn: string; amount: number }[];
};

/**
 * Fatura takibi. Rezervasyonlar tutarı üzerinden, rezervasyonsuz tahsilatlar kendi tutarı üzerinden izlenir.
 * Yalnızca iş yapılmış (tarihi gelmiş) ya da parası alınmış rezervasyonlar listelenir; ileri tarihli, ödemesiz iş gürültü yapmaz.
 */
export async function invoiceRows(businessId: string, from: string, to: string): Promise<InvoiceRow[]> {
  const rows = await db.execute<Record<string, unknown>>(sql`
    with docs as (
      select coalesce(reservation_id, payment_id) as ref, sum(amount)::bigint as total,
        json_agg(json_build_object('id', id, 'kind', kind, 'number', number, 'issuedOn', issued_on, 'amount', amount) order by issued_on, created_at) as list
      from business_invoices where business_id = ${businessId} group by 1
    ), res as (
      select r.id, r.title, coalesce(c.full_name, cp.display_name) as customer, (r.starts_at at time zone ${TZ})::date as day, r.total_amount as amount,
        coalesce((select sum(case when p.kind = 'refund' then -p.amount else p.amount end) from payments p where p.reservation_id = r.id and p.business_id = r.business_id), 0)::bigint as collected
      from reservations r left join customers c on c.id = r.customer_id left join couples cp on cp.id = r.couple_id
      where r.business_id = ${businessId} and r.status not in ('cancelled', 'pending')
    )
    select x.source, x.id::text as id, x.title, x.customer, to_char(x.day, 'YYYY-MM-DD') as day, x.amount, x.collected, coalesce(d.total, 0) as invoiced, coalesce(d.list, '[]'::json) as documents
    from (
      select 'reservation' as source, id, title, customer, day, coalesce(nullif(amount, 0), collected) as amount, collected from res
      where coalesce(nullif(amount, 0), collected) > 0 and (day <= (now() at time zone ${TZ})::date or collected > 0 or exists (select 1 from docs where ref = res.id))
      union all
      select 'payment', p.id, coalesce(nullif(p.payer_label, ''), nullif(p.note, ''), 'Tahsilat'), null, (p.paid_at at time zone ${TZ})::date, p.amount, p.amount
      from payments p where p.business_id = ${businessId} and p.reservation_id is null and p.kind <> 'refund'
    ) x left join docs d on d.ref = x.id
    where x.day >= ${from}::date and x.day < ${to}::date
    order by x.day desc`);
  return [...rows].map((r) => ({
    source: r.source as InvoiceRow["source"],
    id: String(r.id),
    title: String(r.title),
    customer: r.customer ? String(r.customer) : null,
    day: String(r.day),
    amount: Number(r.amount),
    collected: Number(r.collected),
    invoiced: Number(r.invoiced),
    documents: (r.documents as InvoiceRow["documents"]).map((d) => ({ ...d, amount: Number(d.amount) })),
  }));
}
