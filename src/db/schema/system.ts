import { index, integer, pgTable, uniqueIndex, varchar } from "drizzle-orm/pg-core";
import { id, ts } from "./_common";

/** Sitede yaşanan hatalar. Aynı hata tek satırda sayılır; kişisel veri, adres parametresi ve sorgu değeri tutulmaz. */
export const systemErrors = pgTable(
  "system_errors",
  {
    id: id(),
    /** kaynak + sayfa + temizlenmiş mesaj özeti */
    fingerprint: varchar("fingerprint", { length: 64 }).notNull(),
    /** server | client | timeout */
    source: varchar("source", { length: 12 }).notNull(),
    route: varchar("route", { length: 200 }).notNull(),
    message: varchar("message", { length: 500 }).notNull(),
    digest: varchar("digest", { length: 64 }),
    count: integer("count").notNull().default(1),
    firstSeenAt: ts("first_seen_at").notNull().defaultNow(),
    lastSeenAt: ts("last_seen_at").notNull().defaultNow(),
    /** Çözüldü olarak işaretlenen hata yeniden görülürse tekrar açılır */
    resolvedAt: ts("resolved_at"),
  },
  (t) => [uniqueIndex("system_errors_fingerprint_uq").on(t.fingerprint), index("system_errors_seen_idx").on(t.lastSeenAt)],
);
