import "server-only";
import { and, asc, eq, gte, inArray, isNotNull, lt, ne, or, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { getSchedules } from "@/server/queries/venue";

const at = (day: string) => new Date(`${day}T00:00:00+03:00`);
const DAY = 864e5;

/** "Bugün" ekranı: seçilen günün işleri, vadesi gelen ödemeler, görevler ve aranacak müşteriler. Hepsi firmanın kendi kayıtlarıdır. */
export async function todayBoard(businessId: string, day: string, opts: { finance: boolean }) {
  const from = at(day);
  const to = new Date(from.getTime() + DAY);
  const now = new Date();
  const [jobs, appts, tasks, quotes, leads, options, due] = await Promise.all([
    db
      .select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt, status: s.reservations.status, guestCount: s.reservations.guestCount, resource: s.bookableResources.name, customer: s.customers.fullName, phone: s.customers.phone })
      .from(s.reservations)
      .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
      .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
      .where(and(eq(s.reservations.businessId, businessId), ne(s.reservations.status, "cancelled"), lt(s.reservations.startsAt, to), sql`${s.reservations.endsAt} > ${from.toISOString()}::timestamptz`))
      .orderBy(asc(s.reservations.startsAt)),
    db
      .select({ id: s.appointments.id, title: s.appointments.title, kind: s.appointments.kind, startsAt: s.appointments.startsAt, customer: s.customers.fullName, phone: s.customers.phone })
      .from(s.appointments)
      .leftJoin(s.customers, eq(s.customers.id, s.appointments.customerId))
      .where(and(eq(s.appointments.businessId, businessId), ne(s.appointments.status, "cancelled"), gte(s.appointments.startsAt, from), lt(s.appointments.startsAt, to)))
      .orderBy(asc(s.appointments.startsAt)),
    db
      .select({ id: s.businessTasks.id, title: s.businessTasks.title, dueAt: s.businessTasks.dueAt, firstName: s.userProfiles.firstName })
      .from(s.businessTasks)
      .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.businessTasks.assigneeUserId))
      .where(and(eq(s.businessTasks.businessId, businessId), ne(s.businessTasks.status, "done"), isNotNull(s.businessTasks.dueAt), lt(s.businessTasks.dueAt, to)))
      .orderBy(asc(s.businessTasks.dueAt))
      .limit(30),
    // 2 günden fazladır yanıt beklenen teklifler
    db
      .select({ id: s.customerQuotes.id, title: s.customerQuotes.title, total: s.customerQuotes.total, since: s.customerQuotes.updatedAt, customerId: s.customers.id, name: s.customers.fullName, phone: s.customers.phone })
      .from(s.customerQuotes)
      .innerJoin(s.customers, eq(s.customers.id, s.customerQuotes.customerId))
      .where(and(eq(s.customerQuotes.businessId, businessId), eq(s.customerQuotes.status, "sent"), lt(s.customerQuotes.updatedAt, new Date(now.getTime() - 2 * DAY))))
      .orderBy(asc(s.customerQuotes.updatedAt))
      .limit(15),
    // Eklenip hiç teklif hazırlanmamış adaylar (etkinlik tarihi geçmemiş)
    db
      .select({ id: s.customers.id, name: s.customers.fullName, phone: s.customers.phone, eventDate: s.customers.eventDate, since: s.customers.createdAt })
      .from(s.customers)
      .where(
        and(
          eq(s.customers.businessId, businessId),
          eq(s.customers.stage, "lead"),
          lt(s.customers.createdAt, new Date(now.getTime() - DAY)),
          or(isNull(s.customers.eventDate), gte(s.customers.eventDate, now)),
          sql`not exists (select 1 from customer_quotes q where q.customer_id = ${s.customers.id})`,
        ),
      )
      .orderBy(asc(s.customers.createdAt))
      .limit(15),
    db
      .select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt, status: s.reservations.status, name: s.customers.fullName, phone: s.customers.phone })
      .from(s.reservations)
      .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
      .where(and(eq(s.reservations.businessId, businessId), inArray(s.reservations.status, ["pending", "awaiting_deposit"]), gte(s.reservations.startsAt, now)))
      .orderBy(asc(s.reservations.startsAt))
      .limit(10),
    opts.finance ? getSchedules(businessId, { untilDays: 3 }) : Promise.resolve([]),
  ]);
  return { jobs, appts, tasks, quotes, leads, options, due };
}
