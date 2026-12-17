import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { env } from "@/lib/env";

const globalForDb = globalThis as unknown as { pg?: ReturnType<typeof postgres> };

/**
 * Sunucusuz ortamda (Vercel) bağlantı havuzlayıcı (Supabase pooler, PgBouncer işlem modu) kullanılır:
 * hazır sorgular (prepared statements) kapatılır ve fonksiyon başına bağlantı sayısı düşük tutulur.
 */
const pooled = /:6543\b|pooler\.|pgbouncer=true/.test(env.DATABASE_URL);
const client = globalForDb.pg ?? postgres(env.DATABASE_URL, { max: env.DB_POOL_MAX ?? (pooled ? 3 : 10), prepare: !pooled });
if (env.APP_ENV !== "production") globalForDb.pg = client;

export const db = drizzle(client, { schema, casing: "snake_case" });
export type DB = typeof db;
export type Tx = Parameters<Parameters<DB["transaction"]>[0]>[0];
export { schema };
