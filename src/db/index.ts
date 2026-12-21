import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { serialQueries } from "./serial";
import { env } from "@/lib/env";

type Drizzle = ReturnType<typeof makeDb>;

function makeDb(client: ReturnType<typeof postgres>) {
  return drizzle(client, { schema, casing: "snake_case" });
}

/**
 * Sunucusuz ortamda bağlantı havuzlayıcı (Supabase pooler, PgBouncer işlem modu) kullanılır:
 * hazır sorgular (prepared statements) kapatılır ve bağlantı sayısı düşük tutulur.
 */
const pooled = /:6543\b|pooler\.|pgbouncer=true/.test(env.DATABASE_URL);

// ───────── Cloudflare Workers ─────────
// Workers'ta bir isteğin açtığı TCP bağlantısı başka istekte kullanılamaz. Bu yüzden her istek
// kendi istemcisini açar (Hyperdrive bağlantıları sıcak tutar, açılış maliyeti düşüktür).
// OpenNext istek bağlamını bu sembolle globalThis'e koyar (@opennextjs/cloudflare getCloudflareContext).
type CfContext = { env: { HYPERDRIVE?: { connectionString: string } }; ctx: object };
const cfContextSymbol = Symbol.for("__cloudflare-context__");
const isWorkers = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";
const perRequest = new WeakMap<object, Drizzle>();

function workersDb(): Drizzle {
  const cf = (globalThis as Record<symbol, CfContext | undefined>)[cfContextSymbol];
  if (!cf) throw new Error("Cloudflare istek bağlamı bulunamadı");
  let d = perRequest.get(cf.ctx);
  if (!d) {
    const hyperdrive = cf.env.HYPERDRIVE?.connectionString;
    const client = hyperdrive
      ? postgres(hyperdrive, { max: 5, fetch_types: false })
      : // Workers bir istekte en fazla 6 eşzamanlı dış bağlantıya izin verir; aşılınca bağlantılar
        // sessizce bekler ve sayfa hiç açılmaz (canlıda /yonetim ve dolu panolarda yaşandı).
        // İstek başına tek bağlantı: sorgular sıraya girer ama asla kilitlenmez.
        serialQueries(postgres(env.DATABASE_URL, { max: 1, prepare: !pooled, fetch_types: false, connect_timeout: 10, idle_timeout: 5 }));
    d = makeDb(client);
    perRequest.set(cf.ctx, d);
  }
  return d;
}

// ───────── Node.js (geliştirme, test, betikler, klasik sunucu) ─────────
const globalForDb = globalThis as unknown as { pg?: ReturnType<typeof postgres> };
function nodeDb(): Drizzle {
  const client = globalForDb.pg ?? postgres(env.DATABASE_URL, { max: env.DB_POOL_MAX ?? (pooled ? 3 : 10), prepare: !pooled });
  if (env.APP_ENV !== "production") globalForDb.pg = client;
  return makeDb(client);
}

export const db: Drizzle = isWorkers
  ? new Proxy({} as Drizzle, {
      get(_t, prop) {
        const real = workersDb();
        const value = Reflect.get(real, prop, real);
        return typeof value === "function" ? value.bind(real) : value;
      },
    })
  : nodeDb();

export type DB = typeof db;
export type Tx = Parameters<Parameters<DB["transaction"]>[0]>[0];
export { schema };
