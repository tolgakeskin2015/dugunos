import { date, index, integer, jsonb, pgTable, primaryKey, uuid, varchar } from "drizzle-orm/pg-core";
import type { DailyReport } from "@/lib/daily-report";
import type { LinkChannel, TrafficMedium } from "@/lib/traffic";
import { createdAt, id, money, ts, updatedAt } from "./_common";
import { users } from "./identity";

/** Günlük ziyaret ve üyelik toplamları. Kişiye bağlanabilecek hiçbir bilgi (IP, çerez, üye kimliği) içermez. */
export const trafficDaily = pgTable(
  "traffic_daily",
  {
    /** Türkiye saatine göre gün */
    day: date("day").notNull(),
    source: varchar("source", { length: 40 }).notNull(),
    medium: varchar("medium", { length: 12 }).$type<TrafficMedium>().notNull(),
    /** "k:kod" takip bağlantısı, "p:gönderi" sosyal medya gönderisi, diğerleri utm_campaign metni */
    campaign: varchar("campaign", { length: 80 }).notNull().default(""),
    /** Ziyaretin başladığı sayfa */
    landing: varchar("landing", { length: 160 }).notNull().default(""),
    visits: integer("visits").notNull().default(0),
    coupleSignups: integer("couple_signups").notNull().default(0),
    businessSignups: integer("business_signups").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.day, t.source, t.medium, t.campaign, t.landing] }), index("traffic_daily_campaign_idx").on(t.campaign)],
);

/** Reklam ve paylaşımlar için takip bağlantıları: dugunos.com/r/<kod> */
export const trackingLinks = pgTable("tracking_links", {
  id: id(),
  code: varchar("code", { length: 32 }).notNull().unique(),
  name: varchar("name", { length: 100 }).notNull(),
  channel: varchar("channel", { length: 16 }).$type<LinkChannel>().notNull(),
  /** Paralı reklam mı, ücretsiz paylaşım mı */
  medium: varchar("medium", { length: 12 }).$type<TrafficMedium>().notNull(),
  target: varchar("target", { length: 160 }).notNull().default("/"),
  /** Yöneticinin yazdığı toplam reklam harcaması (kuruş) */
  spent: money("spent").notNull().default(0),
  spentAt: ts("spent_at"),
  archivedAt: ts("archived_at"),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/** Otomatik Yönetici'nin her sabah hazırladığı özet */
export const dailyReports = pgTable("daily_reports", {
  /** Özetin çıktığı gün; anlattığı gün bir öncekidir */
  day: date("day").primaryKey(),
  data: jsonb("data").$type<DailyReport>().notNull(),
  createdAt: createdAt(),
});
