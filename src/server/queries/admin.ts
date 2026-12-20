import "server-only";
import { and, count, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";

export async function getAdminDashboard() {
  const since = new Date(Date.now() - 30 * 86400_000);
  const [byStatus, [couples], [newCouples], [reservations], [tickets], byCity, recent] = await Promise.all([
    db.select({ status: s.businesses.status, n: count() }).from(s.businesses).where(eq(s.businesses.isDemo, false)).groupBy(s.businesses.status),
    db.select({ n: count() }).from(s.couples),
    db.select({ n: count() }).from(s.couples).where(gte(s.couples.createdAt, since)),
    db.select({ n: count() }).from(s.reservations).where(sql`${s.reservations.status} in ('pending','confirmed','awaiting_deposit','disputed')`),
    db.select({ n: count() }).from(s.supportTickets).where(sql`${s.supportTickets.status} in ('open','in_progress')`),
    db
      .select({ name: s.cities.name, n: count() })
      .from(s.businesses)
      .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
      .where(and(eq(s.businesses.status, "approved"), eq(s.businesses.isDemo, false)))
      .groupBy(s.cities.name)
      .orderBy(desc(count()))
      .limit(8),
    db
      .select({ id: s.auditLogs.id, action: s.auditLogs.action, entityType: s.auditLogs.entityType, createdAt: s.auditLogs.createdAt, sensitive: s.auditLogs.sensitive })
      .from(s.auditLogs)
      .orderBy(desc(s.auditLogs.createdAt))
      .limit(8),
  ]);
  const st = Object.fromEntries(byStatus.map((r) => [r.status, r.n])) as Record<string, number>;
  return { businesses: st, couples: couples.n, newCouples: newCouples.n, reservations: reservations.n, openTickets: tickets.n, byCity, recent };
}

export function maskEmail(e: string) {
  const [u, d] = e.split("@");
  return `${u.slice(0, 2)}${"•".repeat(Math.max(1, u.length - 2))}@${d}`;
}
export function maskName(n: string) {
  return n
    .split(" ")
    .map((p) => (p ? p[0] + "•".repeat(Math.max(1, p.length - 1)) : p))
    .join(" ");
}
