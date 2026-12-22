import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";

/**
 * İşletme raporları. Tüm sayılar yalnızca bu işletmenin kendi kayıtlarından hesaplanır; tahmin veya sektör ortalaması yoktur.
 * Aylar Türkiye saatine göre gruplanır.
 */
const TZ = "Europe/Istanbul";

export type MonthRow = { month: string; collected: number; expenses: number; booked: number; bookedValue: number; events: number; tenders: number; bids: number; won: number };

/** Son N ay (bu ay dahil): tahsilat, yeni rezervasyon, o ay gerçekleşen etkinlik ve teklif hareketleri. */
export async function monthlyReport(businessId: string, months = 12): Promise<MonthRow[]> {
  const rows = await db.execute<Record<string, unknown>>(sql`
    with m as (
      select to_char(d, 'YYYY-MM') as month
      from generate_series(date_trunc('month', now() at time zone ${TZ}) - make_interval(months => ${months - 1}), date_trunc('month', now() at time zone ${TZ}), interval '1 month') d
    )
    select m.month,
      coalesce((select sum(case when p.kind = 'refund' then -p.amount else p.amount end) from payments p
        where p.business_id = ${businessId} and to_char(p.paid_at at time zone ${TZ}, 'YYYY-MM') = m.month), 0)::bigint as collected,
      coalesce((select sum(e.amount) from business_expenses e where e.business_id = ${businessId} and to_char(e.spent_on, 'YYYY-MM') = m.month), 0)::bigint as expenses,
      (select count(*) from reservations r where r.business_id = ${businessId} and r.status <> 'cancelled'
        and to_char(r.created_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as booked,
      coalesce((select sum(r.total_amount) from reservations r where r.business_id = ${businessId} and r.status <> 'cancelled'
        and to_char(r.created_at at time zone ${TZ}, 'YYYY-MM') = m.month), 0)::bigint as booked_value,
      (select count(*) from reservations r where r.business_id = ${businessId} and r.status <> 'cancelled'
        and to_char(r.starts_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as events,
      (select count(*) from tenders t where t.business_id = ${businessId} and to_char(t.notified_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as tenders,
      (select count(*) from bids b where b.business_id = ${businessId} and b.submitted_at is not null and to_char(b.submitted_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as bids,
      (select count(*) from bids b where b.business_id = ${businessId} and b.status = 'accepted' and to_char(b.updated_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as won
    from m order by m.month`);
  return [...rows].map((r) => ({
    month: String(r.month),
    collected: Number(r.collected),
    expenses: Number(r.expenses),
    booked: Number(r.booked),
    bookedValue: Number(r.booked_value),
    events: Number(r.events),
    tenders: Number(r.tenders),
    bids: Number(r.bids),
    won: Number(r.won),
  }));
}

export type OccupancyRow = { month: string; bookedDays: number; days: number; weekendBooked: number; weekendDays: number };

/** Önümüzdeki N ay: rezervasyonlu gün sayısı (iptal hariç) ve hafta sonu doluluğu. */
export async function occupancyReport(businessId: string, months = 6): Promise<OccupancyRow[]> {
  const rows = await db.execute<Record<string, unknown>>(sql`
    with d as (
      select g::date as day
      from generate_series(date_trunc('month', now() at time zone ${TZ}), date_trunc('month', now() at time zone ${TZ}) + make_interval(months => ${months}) - interval '1 day', interval '1 day') g
    ), booked as (
      select distinct (r.starts_at at time zone ${TZ})::date as day from reservations r
      where r.business_id = ${businessId} and r.status <> 'cancelled'
    )
    select to_char(d.day, 'YYYY-MM') as month,
      count(*)::int as days,
      count(*) filter (where extract(isodow from d.day) in (6, 7))::int as weekend_days,
      count(b.day)::int as booked_days,
      count(b.day) filter (where extract(isodow from d.day) in (6, 7))::int as weekend_booked
    from d left join booked b on b.day = d.day
    group by 1 order by 1`);
  return [...rows].map((r) => ({ month: String(r.month), days: Number(r.days), weekendDays: Number(r.weekend_days), bookedDays: Number(r.booked_days), weekendBooked: Number(r.weekend_booked) }));
}

/** Son 12 ayın genel göstergeleri. */
export async function reportTotals(businessId: string) {
  const [r] = await db.execute<Record<string, unknown>>(sql`
    select
      (select count(*) from tenders t where t.business_id = ${businessId} and t.notified_at >= now() - interval '12 months')::int as tenders,
      (select count(*) from tenders t where t.business_id = ${businessId} and t.notified_at >= now() - interval '12 months' and t.viewed_at is not null)::int as viewed,
      (select count(*) from bids b where b.business_id = ${businessId} and b.submitted_at >= now() - interval '12 months')::int as bids,
      (select count(*) from bids b where b.business_id = ${businessId} and b.submitted_at >= now() - interval '12 months' and b.status = 'accepted')::int as won,
      (select count(*) from bids b where b.business_id = ${businessId} and b.submitted_at >= now() - interval '12 months' and b.status = 'rejected')::int as lost,
      (select percentile_cont(0.5) within group (order by extract(epoch from (b.submitted_at - t.notified_at)) / 3600)
        from bids b join tenders t on t.request_id = b.request_id and t.business_id = b.business_id
        where b.business_id = ${businessId} and b.submitted_at is not null and t.notified_at is not null and b.submitted_at >= now() - interval '12 months') as median_hours,
      (select count(*) from reservations r where r.business_id = ${businessId} and r.created_at >= now() - interval '12 months')::int as reservations,
      (select count(*) from reservations r where r.business_id = ${businessId} and r.created_at >= now() - interval '12 months' and r.status = 'cancelled')::int as cancelled,
      (select avg(r.total_amount) from reservations r where r.business_id = ${businessId} and r.status <> 'cancelled' and r.total_amount is not null and r.created_at >= now() - interval '12 months') as avg_value,
      (select avg(r.guest_count) from reservations r where r.business_id = ${businessId} and r.status <> 'cancelled' and r.guest_count is not null and r.created_at >= now() - interval '12 months') as avg_guests,
      (select coalesce(sum(r.total_amount), 0) from reservations r where r.business_id = ${businessId} and r.status in ('pending', 'awaiting_deposit', 'confirmed') and r.starts_at >= now()) as upcoming_value,
      (select avg(v.rating) from reviews v where v.business_id = ${businessId} and v.status = 'published') as rating,
      (select count(*) from reviews v where v.business_id = ${businessId} and v.status = 'published')::int as review_count`);
  const n = (v: unknown) => (v === null || v === undefined ? null : Number(v));
  return {
    tenders: Number(r.tenders),
    viewed: Number(r.viewed),
    bids: Number(r.bids),
    won: Number(r.won),
    lost: Number(r.lost),
    medianHours: n(r.median_hours),
    reservations: Number(r.reservations),
    cancelled: Number(r.cancelled),
    avgValue: n(r.avg_value),
    avgGuests: n(r.avg_guests),
    upcomingValue: Number(r.upcoming_value ?? 0),
    rating: n(r.rating),
    reviewCount: Number(r.review_count),
  };
}

/** CRM müşteri hunisi: kaynak ve aşamaya göre sayılar. */
export async function customerBreakdown(businessId: string) {
  const rows = await db.execute<Record<string, unknown>>(sql`
    select source, stage, count(*)::int as n from customers where business_id = ${businessId} group by source, stage`);
  return [...rows].map((r) => ({ source: String(r.source), stage: String(r.stage), n: Number(r.n) }));
}
