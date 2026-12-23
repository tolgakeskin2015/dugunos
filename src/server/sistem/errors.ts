import "server-only";
import { and, count, desc, gte, isNull, lt, sql } from "drizzle-orm";
import { db } from "@/db";
import { systemErrors } from "@/db/schema";
import { sha256 } from "@/lib/crypto";
import { errorText, safeMessage, safeRoute } from "@/lib/error-report";

export type ErrorSource = "server" | "client" | "timeout";

/** Farklı hata sayısı bu sınıra ulaşınca yeni tür eklenmez; bilinen hataların sayacı işlemeye devam eder. */
const MAX_ROWS = 1000;
const KEEP_DAYS = 60;

/** Hatayı kaydeder. Kayıt sırasında çıkan sorun asıl isteği etkilemez. */
export async function recordError(source: ErrorSource, route: string, error: unknown, digest?: string): Promise<void> {
  const r = safeRoute(route);
  const message = typeof error === "string" ? safeMessage(error) : errorText(error);
  if (!message) return;
  const fingerprint = sha256(`${source}|${r}|${message}`);
  const known = await db
    .update(systemErrors)
    .set({ count: sql`${systemErrors.count} + 1`, lastSeenAt: new Date(), resolvedAt: null })
    .where(sql`${systemErrors.fingerprint} = ${fingerprint}`)
    .returning({ id: systemErrors.id });
  if (known.length) return;
  const [{ n }] = await db.select({ n: count() }).from(systemErrors);
  if (n >= MAX_ROWS) return;
  await db
    .insert(systemErrors)
    .values({ fingerprint, source, route: r, message, digest: digest?.slice(0, 64) })
    .onConflictDoUpdate({ target: systemErrors.fingerprint, set: { count: sql`${systemErrors.count} + 1`, lastSeenAt: new Date(), resolvedAt: null } });
}

export async function openErrors(days = 30, limit = 100) {
  return db
    .select()
    .from(systemErrors)
    .where(and(isNull(systemErrors.resolvedAt), gte(systemErrors.lastSeenAt, new Date(Date.now() - days * 864e5))))
    .orderBy(desc(systemErrors.count), desc(systemErrors.lastSeenAt))
    .limit(limit);
}

export async function purgeOldErrors(now = Date.now()) {
  await db.delete(systemErrors).where(lt(systemErrors.lastSeenAt, new Date(now - KEEP_DAYS * 864e5)));
}
