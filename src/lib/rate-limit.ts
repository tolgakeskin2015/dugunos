import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";

/**
 * Sabit pencere hız sınırlaması. Veritabanında tutulduğu için birden fazla sunucuda da tutarlıdır.
 * true dönerse istek kabul edilir.
 */
export async function rateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
  const rows = await db.execute<{ count: number }>(sql`
    INSERT INTO rate_limits (key, count, window_start) VALUES (${key}, 1, now())
    ON CONFLICT (key) DO UPDATE SET
      count = CASE WHEN rate_limits.window_start < now() - make_interval(secs => ${windowSeconds}) THEN 1 ELSE rate_limits.count + 1 END,
      window_start = CASE WHEN rate_limits.window_start < now() - make_interval(secs => ${windowSeconds}) THEN now() ELSE rate_limits.window_start END
    RETURNING count
  `);
  return Number(rows[0]?.count ?? 0) <= limit;
}
