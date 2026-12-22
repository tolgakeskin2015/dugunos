import "server-only";
import { and, asc, eq, gte, inArray, isNotNull, lt, or, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { getJobSheet, stepStates, type JobSheet } from "@/lib/job-sheets";
import { todayISO } from "@/lib/dates";
import { FOLLOW } from "@/lib/order-calc";

const DAY = 864e5;
export const isoDay = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(d);

export async function getSheet(businessId: string, reservationId: string) {
  const [r] = await db.select().from(s.jobSheets).where(and(eq(s.jobSheets.reservationId, reservationId), eq(s.jobSheets.businessId, businessId)));
  return r ?? null;
}

/**
 * Açık adımı kalan işler. Hiç föyü açılmamış eski işler (60 günden önce bitmiş) listeye girmez;
 * aktarılan geçmiş kayıtlar "gecikti" uyarısı üretmesin.
 */
export async function openJobs(businessId: string, sheet: JobSheet) {
  const today = todayISO();
  const rows = await db
    .select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt, createdAt: s.reservations.createdAt, status: s.reservations.status, customer: s.customers.fullName, phone: s.customers.phone, resource: s.bookableResources.name, steps: s.jobSheets.steps })
    .from(s.reservations)
    .leftJoin(s.jobSheets, eq(s.jobSheets.reservationId, s.reservations.id))
    .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
    .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
    .where(and(eq(s.reservations.businessId, businessId), inArray(s.reservations.status, ["awaiting_deposit", "confirmed", "completed"]), or(isNotNull(s.jobSheets.reservationId), gte(s.reservations.endsAt, new Date(Date.now() - 60 * DAY)))))
    .orderBy(asc(s.reservations.startsAt))
    .limit(1000);
  return rows
    .map((r) => {
      const states = stepStates(sheet, r.steps ?? {}, isoDay(r.startsAt), isoDay(r.endsAt), today, isoDay(r.createdAt));
      return { ...r, states, next: states.find((x) => !x.done && !x.skipped) ?? null, late: states.filter((x) => x.late).length, doneCount: states.filter((x) => x.done || x.skipped).length };
    })
    .filter((r) => r.next)
    .sort((a, b) => a.next!.due.localeCompare(b.next!.due));
}

/** Kaynakların (kıyafet, araç…) şu an kimde olduğu, sıradaki işi ve istenen tarihlerde boş olup olmadığı. */
export async function resourceStatus(businessId: string, kind: string, range?: { from: string; to: string }) {
  const now = new Date();
  const at = (d: string) => new Date(`${d}T00:00:00+03:00`);
  const from = range ? at(range.from) : now;
  const to = range ? new Date(at(range.to).getTime() + DAY) : now;
  const [resources, bookings] = await Promise.all([
    db.select({ id: s.bookableResources.id, name: s.bookableResources.name }).from(s.bookableResources).where(and(eq(s.bookableResources.businessId, businessId), eq(s.bookableResources.isActive, true), eq(s.bookableResources.kind, kind))).orderBy(asc(s.bookableResources.name)),
    db
      .select({ id: s.reservations.id, resourceId: s.reservations.resourceId, title: s.reservations.title, startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt, customer: s.customers.fullName, steps: s.jobSheets.steps })
      .from(s.reservations)
      .innerJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
      .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
      .leftJoin(s.jobSheets, eq(s.jobSheets.reservationId, s.reservations.id))
      .where(
        and(
          eq(s.reservations.businessId, businessId),
          eq(s.bookableResources.kind, kind),
          inArray(s.reservations.status, ["pending", "awaiting_deposit", "confirmed", "completed"]),
          // Teslim edilip iadesi işaretlenmemiş kıyafet, süresi geçse de "müşteride" sayılır
          or(gte(s.reservations.endsAt, range && from < now ? from : now), sql`(${s.jobSheets.steps} ? 'teslim' and ${s.jobSheets.steps}->>'teslim' <> 'skip' and not (${s.jobSheets.steps} ? 'iade'))`),
        ),
      )
      .orderBy(asc(s.reservations.startsAt)),
  ]);
  return resources.map((r) => {
    const list = bookings.filter((b) => b.resourceId === r.id);
    const overdue = list.find((b) => b.endsAt < now && b.steps?.teslim && b.steps.teslim !== "skip" && !b.steps.iade) ?? null;
    const current = list.find((b) => b.startsAt <= now && b.endsAt > now && !(b.steps?.iade && b.steps.iade !== "skip")) ?? null;
    const next = list.find((b) => b.startsAt > now) ?? null;
    const clash = range ? (list.find((b) => b.startsAt < to && b.endsAt > from) ?? null) : null;
    return { ...r, overdue, current, next, clash };
  });
}

/** Bugün ekranı: geciken veya bugün yapılması gereken adımlar ve biten opsiyonlar. */
export async function jobsForToday(businessId: string, profession: string, day: string) {
  const sheet = getJobSheet(profession);
  const end = new Date(Date.parse(`${day}T00:00:00+03:00`) + 2 * DAY);
  const [jobs, options] = await Promise.all([
    sheet ? openJobs(businessId, sheet) : [],
    db
      .select({ id: s.reservations.id, title: s.reservations.title, until: s.jobSheets.optionUntil, name: s.customers.fullName, phone: s.customers.phone })
      .from(s.jobSheets)
      .innerJoin(s.reservations, eq(s.reservations.id, s.jobSheets.reservationId))
      .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
      .where(and(eq(s.jobSheets.businessId, businessId), inArray(s.reservations.status, ["pending", "awaiting_deposit"]), lt(s.jobSheets.optionUntil, isoDay(end))))
      .orderBy(asc(s.jobSheets.optionUntil)),
  ]);
  return { steps: jobs.filter((j) => j.next!.due <= day), options };
}

export const staffNames = (businessId: string) =>
  db
    .select({ name: s.businessStaff.fullName })
    .from(s.businessStaff)
    .where(and(eq(s.businessStaff.businessId, businessId), eq(s.businessStaff.isActive, true)))
    .orderBy(asc(s.businessStaff.fullName))
    .then((r) => r.map((x) => x.name));

const at = (day: string) => new Date(`${day}T00:00:00+03:00`);

/** Verilen günlerde (bitiş hariç) kesinleşen işler ve föyleri: günlük personel listesi, prim ve ekip planı buradan çıkar. */
export async function jobsBetween(businessId: string, from: string, to: string) {
  const rows = await db
    .select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt, resource: s.bookableResources.name, data: s.jobSheets.data })
    .from(s.reservations)
    .leftJoin(s.jobSheets, eq(s.jobSheets.reservationId, s.reservations.id))
    .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
    .where(and(eq(s.reservations.businessId, businessId), inArray(s.reservations.status, ["awaiting_deposit", "confirmed", "completed"]), gte(s.reservations.startsAt, at(from)), lt(s.reservations.startsAt, at(to))))
    .orderBy(asc(s.reservations.startsAt));
  return rows.map((r) => ({ ...r, day: isoDay(r.startsAt), time: new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" }).format(r.startsAt) }));
}

/** Araçlar ve belge bitiş günleri. */
export const vehiclesOf = (businessId: string) =>
  db
    .select({ id: s.bookableResources.id, name: s.bookableResources.name, details: s.bookableResources.details })
    .from(s.bookableResources)
    .where(and(eq(s.bookableResources.businessId, businessId), eq(s.bookableResources.isActive, true), eq(s.bookableResources.kind, "vehicle")))
    .orderBy(asc(s.bookableResources.name));

/** Bütün işlerin föylerindeki açık kalemler (ödenmemiş otel, gelmemiş ürün, emanet), tarihi yakın olan önce. */
export async function followItems(businessId: string, profession: string) {
  const follow = FOLLOW[profession];
  if (!follow) return [];
  const rows = await db
    .select({ id: s.reservations.id, title: s.reservations.title, data: s.jobSheets.data })
    .from(s.jobSheets)
    .innerJoin(s.reservations, eq(s.reservations.id, s.jobSheets.reservationId))
    .where(and(eq(s.jobSheets.businessId, businessId), inArray(s.reservations.status, ["awaiting_deposit", "confirmed", "completed"]), gte(s.reservations.endsAt, new Date(Date.now() - 365 * DAY))))
    .orderBy(asc(s.reservations.startsAt))
    .limit(2000);
  return rows.flatMap((r) => follow.items(r.data ?? {}).map((x) => ({ ...x, id: r.id, title: r.title }))).sort((a, b) => (a.day || "9").localeCompare(b.day || "9"));
}
