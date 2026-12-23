import { boolean, date, index, integer, jsonb, pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import type { SupportLink, SupportStatus } from "@/lib/support";
import { createdAt, id, ts, updatedAt } from "./_common";
import { users } from "./identity";

/** Destek hattı sohbetleri: önce asistan yanıtlar, çözülemeyen soru yönetim paneline düşer. */
export const supportChats = pgTable(
  "support_chats",
  {
    id: id(),
    /** Ziyaretçinin çerezindeki belirtecin özeti; belirtecin kendisi saklanmaz */
    tokenHash: varchar("token_hash", { length: 64 }).notNull().unique(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    /** ziyaretci | cift | isletme */
    visitorType: varchar("visitor_type", { length: 12 }).notNull().default("ziyaretci"),
    name: varchar("name", { length: 120 }),
    email: varchar("email", { length: 320 }),
    /** bot | waiting | human | closed */
    status: varchar("status", { length: 10 }).$type<SupportStatus>().notNull().default("bot"),
    /** Yönetici henüz görmedi */
    unread: boolean("unread").notNull().default(false),
    /** Sohbetin başladığı sayfa */
    page: varchar("page", { length: 300 }),
    snippet: varchar("snippet", { length: 240 }).notNull().default(""),
    offerHuman: boolean("offer_human").notNull().default(false),
    visitorSeenAt: ts("visitor_seen_at").notNull().defaultNow(),
    handedOffAt: ts("handed_off_at"),
    lastMessageAt: ts("last_message_at").notNull().defaultNow(),
    createdAt: createdAt(),
  },
  (t) => [index("support_chats_status_idx").on(t.status, t.lastMessageAt)],
);

export const supportMessages = pgTable(
  "support_messages",
  {
    id: id(),
    chatId: uuid("chat_id")
      .notNull()
      .references(() => supportChats.id, { onDelete: "cascade" }),
    /** visitor | bot | human */
    role: varchar("role", { length: 8 }).$type<"visitor" | "bot" | "human">().notNull(),
    body: text("body").notNull(),
    links: jsonb("links").$type<SupportLink[]>().notNull().default([]),
    /** hazir (hazır soru) | ai | kural; yalnızca bot yanıtlarında */
    source: varchar("source", { length: 8 }),
    helpful: boolean("helpful"),
    sentBy: uuid("sent_by").references(() => users.id, { onDelete: "set null" }),
    /** Ziyaretçi sitede değilken e-postayla da iletildi */
    emailedAt: ts("emailed_at"),
    createdAt: createdAt(),
  },
  (t) => [index("support_messages_chat_idx").on(t.chatId, t.createdAt)],
);

/** Yöneticinin asistana öğrettiği soru ve yanıtlar (koddaki bilgi bankasına ek) */
export const supportEntries = pgTable("support_entries", {
  id: id(),
  question: varchar("question", { length: 300 }).notNull(),
  answer: text("answer").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/** Günlük yapay zekâ kullanımı (UTC günü, Cloudflare nöronu): ücretsiz hak aşılmasın diye her çağrıdan önce ayrılır */
export const aiDailyUsage = pgTable("ai_daily_usage", {
  day: date("day").primaryKey(),
  neurons: integer("neurons").notNull().default(0),
  calls: integer("calls").notNull().default(0),
});
