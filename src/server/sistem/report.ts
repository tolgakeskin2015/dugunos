import "server-only";
import { count, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { openErrors } from "./errors";

/** Haftalık bakımın okuduğu özet. Yalnızca sayılar ve temizlenmiş hata mesajları; kişisel veri içermez. */
export async function weeklyReport(now = new Date()) {
  const week = new Date(now.getTime() - 7 * 864e5);
  const errors = await openErrors();
  const byKey = (rows: { k: string; n: number }[]) => Object.fromEntries(rows.map((r) => [r.k, r.n]));
  const accounts = await db.select({ k: sql<string>`${s.users.accountType}::text`, n: count() }).from(s.users).groupBy(s.users.accountType);
  const newAccounts = await db.select({ k: sql<string>`${s.users.accountType}::text`, n: count() }).from(s.users).where(gte(s.users.createdAt, week)).groupBy(s.users.accountType);
  const businesses = await db.select({ k: sql<string>`${s.businesses.status}::text`, n: count() }).from(s.businesses).groupBy(s.businesses.status);
  const [reservations] = await db.select({ n: count() }).from(s.reservations).where(gte(s.reservations.createdAt, week));
  const tickets = await db.select({ k: s.supportTickets.status, n: count() }).from(s.supportTickets).groupBy(s.supportTickets.status);
  const [failedPosts] = await db.select({ n: count() }).from(s.socialPublications).where(eq(s.socialPublications.status, "failed"));
  const [failedMail] = await db.select({ n: count() }).from(s.mailMessages).where(eq(s.mailMessages.status, "failed"));
  const [size] = await db.execute<{ mb: number }>(sql`select round(pg_database_size(current_database()) / 1048576.0)::int as mb`);
  return {
    createdAt: now.toISOString(),
    errors: errors.map(({ source, route, message, digest, count: n, firstSeenAt, lastSeenAt }) => ({ source, route, message, digest, count: n, firstSeenAt, lastSeenAt })),
    accounts: byKey(accounts),
    newAccounts7d: byKey(newAccounts),
    businesses: byKey(businesses),
    reservations7d: reservations.n,
    supportTickets: byKey(tickets),
    failedSocialPosts: failedPosts.n,
    failedMail: failedMail.n,
    databaseMb: Number(size?.mb ?? 0),
  };
}
