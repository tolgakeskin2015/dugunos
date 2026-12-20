import "server-only";
import { and, asc, avg, count, desc, eq, gte, inArray, lt, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";

const TZ_OFFSET = "+03:00";
function monthStart(d = new Date(), add = 0) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit" }).formatToParts(d);
  const y = Number(parts.find((p) => p.type === "year")!.value);
  const m = Number(parts.find((p) => p.type === "month")!.value) - 1 + add;
  const yy = y + Math.floor(m / 12);
  const mm = ((m % 12) + 12) % 12;
  return new Date(`${yy}-${String(mm + 1).padStart(2, "0")}-01T00:00:00${TZ_OFFSET}`);
}

/** Tüm sorgular businessId ile sınırlandırılır: işletmeler arası veri izolasyonu. */
export async function getBusinessDashboard(businessId: string) {
  const now = new Date();
  const m0 = monthStart(now);
  const m1 = monthStart(now, 1);
  const mPrev = monthStart(now, -1);
  const sixAgo = monthStart(now, -5);

  const [[newLeads], [activeRes], [pendingBids], [revenue], [prevRevenue], [rating], monthly, resources, monthRes] = await Promise.all([
    db.select({ n: count() }).from(s.customers).where(and(eq(s.customers.businessId, businessId), eq(s.customers.stage, "lead"))),
    db.select({ n: count() }).from(s.reservations).where(and(eq(s.reservations.businessId, businessId), inArray(s.reservations.status, ["pending", "awaiting_deposit", "confirmed", "disputed"]), gte(s.reservations.endsAt, now))),
    db.select({ n: count() }).from(s.bids).where(and(eq(s.bids.businessId, businessId), eq(s.bids.status, "submitted"))),
    db.select({ v: sql<number>`coalesce(sum(case when ${s.payments.kind} = 'refund' then -${s.payments.amount} else ${s.payments.amount} end), 0)`.mapWith(Number) }).from(s.payments).where(and(eq(s.payments.businessId, businessId), gte(s.payments.paidAt, m0), lt(s.payments.paidAt, m1))),
    db.select({ v: sql<number>`coalesce(sum(case when ${s.payments.kind} = 'refund' then -${s.payments.amount} else ${s.payments.amount} end), 0)`.mapWith(Number) }).from(s.payments).where(and(eq(s.payments.businessId, businessId), gte(s.payments.paidAt, mPrev), lt(s.payments.paidAt, m0))),
    db.select({ avg: avg(s.reviews.rating), n: count() }).from(s.reviews).where(and(eq(s.reviews.businessId, businessId), eq(s.reviews.status, "published"))),
    db
      .select({
        month: sql<string>`to_char(${s.payments.paidAt} at time zone 'Europe/Istanbul', 'YYYY-MM')`,
        v: sql<number>`sum(case when ${s.payments.kind} = 'refund' then -${s.payments.amount} else ${s.payments.amount} end)`.mapWith(Number),
      })
      .from(s.payments)
      .where(and(eq(s.payments.businessId, businessId), gte(s.payments.paidAt, sixAgo)))
      .groupBy(sql`1`),
    db.select({ id: s.bookableResources.id }).from(s.bookableResources).where(and(eq(s.bookableResources.businessId, businessId), eq(s.bookableResources.isActive, true))),
    db
      .select({ resourceId: s.reservations.resourceId, day: sql<string>`to_char(${s.reservations.startsAt} at time zone 'Europe/Istanbul', 'YYYY-MM-DD')` })
      .from(s.reservations)
      .where(and(eq(s.reservations.businessId, businessId), ne(s.reservations.status, "cancelled"), gte(s.reservations.startsAt, m0), lt(s.reservations.startsAt, m1))),
  ]);

  // Doluluk: bu ay rezerve edilen kaynak-gün / toplam kaynak-gün
  const daysInMonth = Math.round((m1.getTime() - m0.getTime()) / 864e5);
  const booked = new Set(monthRes.filter((r) => r.resourceId).map((r) => `${r.resourceId}:${r.day}`)).size;
  const occupancy = resources.length ? Math.round((booked / (resources.length * daysInMonth)) * 100) : null;

  const series = Array.from({ length: 6 }, (_, i) => {
    const d = monthStart(now, i - 5);
    const key = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit" }).format(d).slice(0, 7);
    return { key, label: new Intl.DateTimeFormat("tr-TR", { month: "short", timeZone: "Europe/Istanbul" }).format(d), value: monthly.find((m) => m.month === key)?.v ?? 0 };
  });

  return {
    newLeads: newLeads.n,
    activeReservations: activeRes.n,
    pendingBids: pendingBids.n,
    revenue: revenue.v,
    prevRevenue: prevRevenue.v,
    rating: rating.n > 0 ? { avg: Number(rating.avg), count: rating.n } : null,
    occupancy,
    series,
  };
}

export async function getCalendarItems(businessId: string, from: Date, to: Date) {
  const [res, appts] = await Promise.all([
    db
      .select({ id: s.reservations.id, code: s.reservations.code, title: s.reservations.title, startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt, status: s.reservations.status, totalAmount: s.reservations.totalAmount, resourceName: s.bookableResources.name, customerName: s.customers.fullName, customerEmail: s.customers.email, coupleId: s.reservations.coupleId, inviteEmail: s.reservations.inviteEmail })
      .from(s.reservations)
      .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
      .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
      .where(and(eq(s.reservations.businessId, businessId), gte(s.reservations.endsAt, from), lt(s.reservations.startsAt, to)))
      .orderBy(asc(s.reservations.startsAt)),
    db
      .select({ id: s.appointments.id, title: s.appointments.title, startsAt: s.appointments.startsAt, kind: s.appointments.kind, customerName: s.customers.fullName })
      .from(s.appointments)
      .leftJoin(s.customers, eq(s.customers.id, s.appointments.customerId))
      .where(and(eq(s.appointments.businessId, businessId), gte(s.appointments.startsAt, from), lt(s.appointments.startsAt, to), ne(s.appointments.status, "cancelled")))
      .orderBy(asc(s.appointments.startsAt)),
  ]);
  return { res, appts };
}

export async function getBusinessTasks(businessId: string, limit = 50) {
  return db.select().from(s.businessTasks).where(eq(s.businessTasks.businessId, businessId)).orderBy(asc(s.businessTasks.status), asc(s.businessTasks.dueAt)).limit(limit);
}

export async function getPartnerships(businessId: string) {
  return db
    .select({ id: s.businessPartnerships.id, status: s.businessPartnerships.status, partnerName: s.businesses.displayName, categoryName: s.categories.name })
    .from(s.businessPartnerships)
    .innerJoin(s.businesses, eq(s.businesses.id, s.businessPartnerships.partnerBusinessId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(eq(s.businessPartnerships.requesterBusinessId, businessId))
    .orderBy(desc(s.businessPartnerships.createdAt))
    .limit(6);
}

export async function getBusinessPackages(businessId: string) {
  return db
    .select({ id: s.packages.id, name: s.packages.name, tier: s.packages.tier, status: s.packages.status, total: sql<number>`coalesce(sum(${s.packageItems.amount}),0)`.mapWith(Number) })
    .from(s.packages)
    .leftJoin(s.packageItems, eq(s.packageItems.packageId, s.packages.id))
    .where(eq(s.packages.ownerBusinessId, businessId))
    .groupBy(s.packages.id)
    .limit(3);
}

export { monthStart };
