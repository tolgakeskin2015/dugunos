import { boolean, index, jsonb, pgTable, primaryKey, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createdAt, id, ts } from "./_common";
import { users } from "./identity";
import { businesses } from "./business";
import { couples } from "./couple";

/** Çift ↔ işletme veya işletme ↔ işletme yazışması */
export const conversations = pgTable(
  "conversations",
  {
    id: id(),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "cascade" }),
    partnerBusinessId: uuid("partner_business_id").references(() => businesses.id, { onDelete: "cascade" }),
    subject: varchar("subject", { length: 200 }),
    contextType: varchar("context_type", { length: 24 }), // request | bid | reservation | partnership
    contextId: uuid("context_id"),
    lastMessageAt: ts("last_message_at"),
    /** Taraflardan biri karşı tarafı engellediyse yeni mesaj gönderilemez; engeli yalnızca koyan taraf kaldırır. */
    blockedAt: ts("blocked_at"),
    blockedSide: varchar("blocked_side", { length: 8 }), // couple | business
    createdAt: createdAt(),
  },
  (t) => [
    index("conversations_couple_idx").on(t.coupleId),
    index("conversations_business_idx").on(t.businessId),
    uniqueIndex("conversations_context_uq").on(t.contextType, t.contextId, t.businessId).where(sql`context_id is not null`),
  ],
);

export const conversationParticipants = pgTable(
  "conversation_participants",
  {
    conversationId: uuid("conversation_id")
      .notNull()
      .references(() => conversations.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lastReadAt: ts("last_read_at"),
  },
  (t) => [primaryKey({ columns: [t.conversationId, t.userId] })],
);

export const messages = pgTable(
  "messages",
  {
    id: id(),
    conversationId: uuid("conversation_id")
      .notNull()
      .references(() => conversations.id, { onDelete: "cascade" }),
    senderUserId: uuid("sender_user_id")
      .notNull()
      .references(() => users.id),
    body: text("body").notNull(),
    /** İletişim bilgisi maskelendi mi (teklif kabulünden önce) */
    masked: boolean("masked").notNull().default(false),
    /** İşletmenin otomatik karşılama mesajı (arayüzde "otomatik yanıt" olarak gösterilir) */
    automated: boolean("automated").notNull().default(false),
    attachments: jsonb("attachments").$type<string[]>().notNull().default([]),
    createdAt: createdAt(),
  },
  (t) => [index("messages_conversation_idx").on(t.conversationId, t.createdAt)],
);

export const notifications = pgTable(
  "notifications",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** new_request | new_bid | bid_expiring | appointment_soon | fitting | payment_due | reservation_confirmed | contract_pending | new_message | delivery_delayed | wedding_day_task | business_approved | ... */
    type: varchar("type", { length: 48 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    body: text("body"),
    link: varchar("link", { length: 500 }),
    readAt: ts("read_at"),
    /** Kanal gönderim durumu: { email: "sent" | "skipped" } */
    channels: jsonb("channels").$type<Record<string, string>>().notNull().default({}),
    isCommercial: boolean("is_commercial").notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [index("notifications_user_idx").on(t.userId, t.readAt, t.createdAt)],
);

/** İşletmenin hazır yanıt şablonları ({cift}, {tarih}, {misafir} alanları gönderilmeden önce doldurulur). */
export const businessReplyTemplates = pgTable(
  "business_reply_templates",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 80 }).notNull(),
    body: text("body").notNull(),
    createdAt: createdAt(),
  },
  (t) => [index("reply_templates_business_idx").on(t.businessId)],
);
