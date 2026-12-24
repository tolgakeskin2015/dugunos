import "server-only";
import { and, count, desc, eq, gte, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { notificationMailStats } from "@/server/notify";
import { cronState } from "@/server/sistem/cron";

/**
 * Sorgu en fazla `ms` bekler; aşılırsa yedek değer döner ve günlüğe yazılır.
 * Canlıda (Workers + Hyperdrive) çok sayıda eşzamanlı sorguda panonun hiç açılmaması yaşandı;
 * sorgular sırayla ve süre sınırıyla çalışır, böylece sayfa her durumda görüntülenir.
 */
async function withTimeout<T>(name: string, q: PromiseLike<T>, fallback: T, ms = 6000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      Promise.resolve(q),
      new Promise<T>((resolve) => {
        timer = setTimeout(() => {
          console.error(`[admin-dashboard] sorgu zaman aşımı: ${name}`);
          resolve(fallback);
        }, ms);
      }),
    ]);
  } catch (e) {
    console.error(`[admin-dashboard] sorgu hatası: ${name}`, e instanceof Error ? e.message : e);
    return fallback;
  } finally {
    clearTimeout(timer);
  }
}

export async function getAdminDashboard() {
  const since = new Date(Date.now() - 30 * 86400_000);
  const byStatus = await withTimeout("byStatus", db.select({ status: s.businesses.status, n: count() }).from(s.businesses).where(eq(s.businesses.isDemo, false)).groupBy(s.businesses.status), []);
  const [couples] = await withTimeout("couples", db.select({ n: count() }).from(s.couples).where(eq(s.couples.isDemo, false)), [{ n: 0 }]);
  const [newCouples] = await withTimeout("newCouples", db.select({ n: count() }).from(s.couples).where(and(eq(s.couples.isDemo, false), gte(s.couples.createdAt, since))), [{ n: 0 }]);
  const [reservations] = await withTimeout("reservations", db.select({ n: count() }).from(s.reservations).innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId)).where(and(eq(s.businesses.isDemo, false), sql`${s.reservations.status} in ('pending','confirmed','awaiting_deposit','disputed')`)), [{ n: 0 }]);
  const [tickets] = await withTimeout("tickets", db.select({ n: count() }).from(s.supportTickets).where(sql`${s.supportTickets.status} in ('open','in_progress')`), [{ n: 0 }]);
  const byCity = await withTimeout(
    "byCity",
    db
      .select({ name: s.cities.name, n: count() })
      .from(s.businesses)
      .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
      .where(and(eq(s.businesses.status, "approved"), eq(s.businesses.isDemo, false)))
      .groupBy(s.cities.name)
      .orderBy(desc(count()))
      .limit(8),
    [],
  );
  const recent = await withTimeout(
    "recent",
    db
      .select({ id: s.auditLogs.id, action: s.auditLogs.action, entityType: s.auditLogs.entityType, createdAt: s.auditLogs.createdAt, sensitive: s.auditLogs.sensitive })
      .from(s.auditLogs)
      .orderBy(desc(s.auditLogs.createdAt))
      .limit(8),
    [],
  );
  const cron = await withTimeout("cron", cronState(), null);
  const mails = await withTimeout("mails", notificationMailStats(new Date(Date.now() - 86400_000)), { sent: 0, failed: 0 });
  const errors = await withTimeout("errors", db.$count(s.systemErrors, and(isNull(s.systemErrors.resolvedAt), gte(s.systemErrors.lastSeenAt, new Date(Date.now() - 7 * 86400_000)))), 0);
  const st = Object.fromEntries(byStatus.map((r) => [r.status, r.n])) as Record<string, number>;
  return { businesses: st, couples: couples.n, newCouples: newCouples.n, reservations: reservations.n, openTickets: tickets.n, byCity, recent, health: { cron, cronLate: !cron || Date.now() - Date.parse(cron.at) > 20 * 60_000, mails, errors } };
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
