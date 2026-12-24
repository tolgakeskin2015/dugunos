import { bigint, boolean, index, integer, jsonb, pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, money, ts, updatedAt } from "./_common";
import { users } from "./identity";
import { businesses } from "./business";
import { couples } from "./couple";

/** Yetkilendirilmiş nesne depolama kaydı. Dosyaların kendisi depolama sürücüsündedir. */
export const mediaAssets = pgTable(
  "media_assets",
  {
    id: id(),
    ownerUserId: uuid("owner_user_id").references(() => users.id, { onDelete: "set null" }),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "cascade" }),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    /** public: herkes görebilir (işletme fotoğrafı) | private: yalnızca sahibi/yetkili */
    accessLevel: varchar("access_level", { length: 16 }).notNull().default("private"),
    purpose: varchar("purpose", { length: 32 }).notNull(), // logo | gallery | license | avatar | try_on | room_photo | document
    storageKey: varchar("storage_key", { length: 300 }).notNull().unique(),
    mimeType: varchar("mime_type", { length: 100 }).notNull(),
    sizeBytes: bigint("size_bytes", { mode: "number" }).notNull(),
    sha256: varchar("sha256", { length: 64 }).notNull(),
    originalName: varchar("original_name", { length: 255 }),
    width: integer("width"),
    height: integer("height"),
    deletedAt: ts("deleted_at"),
    createdAt: createdAt(),
  },
  (t) => [index("media_business_idx").on(t.businessId), index("media_couple_idx").on(t.coupleId)],
);

export const documents = pgTable(
  "documents",
  {
    id: id(),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "cascade" }),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    assetId: uuid("asset_id")
      .notNull()
      .references(() => mediaAssets.id),
    /** faaliyet_belgesi | vergi_levhasi | turizm_belgesi | sozlesme | fatura | diger */
    docType: varchar("doc_type", { length: 32 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    reviewStatus: varchar("review_status", { length: 16 }).notNull().default("pending"), // pending | accepted | rejected
    reviewedBy: uuid("reviewed_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [index("documents_business_idx").on(t.businessId), index("documents_couple_idx").on(t.coupleId)],
);

export const aiConversations = pgTable(
  "ai_conversations",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** couple_planner | budget | business_assistant */
    assistant: varchar("assistant", { length: 32 }).notNull(),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "cascade" }),
    messages: jsonb("messages").$type<{ role: string; content: string; at: string }[]>().notNull().default([]),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("ai_conv_user_idx").on(t.userId)],
);

export const aiUsage = pgTable(
  "ai_usage",
  {
    id: id(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "set null" }),
    provider: varchar("provider", { length: 32 }).notNull(),
    model: varchar("model", { length: 64 }).notNull(),
    feature: varchar("feature", { length: 48 }).notNull(),
    inputTokens: integer("input_tokens").notNull().default(0),
    outputTokens: integer("output_tokens").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [index("ai_usage_business_idx").on(t.businessId, t.createdAt)],
);

export const subscriptionPlans = pgTable("subscription_plans", {
  id: id(),
  key: varchar("key", { length: 48 }).notNull().unique(), // ucretsiz | profesyonel | premium | kurumsal | cok_subeli | ai_paketi
  name: varchar("name", { length: 120 }).notNull(),
  audience: varchar("audience", { length: 16 }).notNull().default("business"), // business | couple
  monthlyPrice: money("monthly_price").notNull().default(0),
  yearlyPrice: money("yearly_price").notNull().default(0),
  features: jsonb("features").$type<string[]>().notNull().default([]),
  limits: jsonb("limits").$type<Record<string, number>>().notNull().default({}),
  /** Ücretlendirme yönetici etkinleştirmeden devreye girmez */
  isBillingEnabled: boolean("is_billing_enabled").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: createdAt(),
});

export const subscriptions = pgTable(
  "subscriptions",
  {
    id: id(),
    planId: uuid("plan_id")
      .notNull()
      .references(() => subscriptionPlans.id),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "cascade" }),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    status: varchar("status", { length: 16 }).notNull().default("active"), // active | cancelled | past_due
    period: varchar("period", { length: 8 }).notNull().default("free"), // free | monthly | yearly
    currentPeriodEnd: ts("current_period_end"),
    createdAt: createdAt(),
  },
  (t) => [index("subscriptions_business_idx").on(t.businessId)],
);

export const supportTickets = pgTable(
  "support_tickets",
  {
    id: id(),
    openedBy: uuid("opened_by")
      .notNull()
      .references(() => users.id),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "set null" }),
    /** destek | sikayet | uyusmazlik | ilan_bildirimi | kvkk_talebi */
    kind: varchar("kind", { length: 24 }).notNull().default("destek"),
    subject: varchar("subject", { length: 200 }).notNull(),
    body: text("body").notNull(),
    status: varchar("status", { length: 16 }).notNull().default("open"), // open | in_progress | resolved | closed
    assignedTo: uuid("assigned_to").references(() => users.id),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("support_tickets_status_idx").on(t.status)],
);

/** Ana sayfa ve site içeriği — kod değiştirmeden yönetici panelinden düzenlenir. */
export const siteContent = pgTable("site_content", {
  key: varchar("key", { length: 96 }).primaryKey(),
  value: jsonb("value").$type<unknown>().notNull(),
  updatedBy: uuid("updated_by").references(() => users.id),
  updatedAt: updatedAt(),
});

export const contentPages = pgTable("content_pages", {
  id: id(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  section: varchar("section", { length: 32 }).notNull().default("sayfa"), // sayfa | akademi | rehber (eski "yasal" satırları kullanılmaz: src/content/yasal)
  title: varchar("title", { length: 200 }).notNull(),
  excerpt: text("excerpt"),
  body: text("body").notNull().default(""),
  metaTitle: varchar("meta_title", { length: 200 }),
  metaDescription: varchar("meta_description", { length: 320 }),
  isPublished: boolean("is_published").notNull().default(false),
  publishedAt: ts("published_at"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/**
 * İl / ilçe / kategori sayfalarına yöneticinin yazdığı yerel içerik.
 * path örnekleri: "istanbul", "istanbul/kadikoy", "istanbul/dugun-salonlari", "istanbul/kadikoy/dugun-salonlari"
 */
export const seoTexts = pgTable("seo_texts", {
  path: varchar("path", { length: 300 }).primaryKey(),
  title: varchar("title", { length: 200 }),
  metaDescription: varchar("meta_description", { length: 320 }),
  intro: text("intro").notNull().default(""),
  updatedBy: uuid("updated_by").references(() => users.id),
  updatedAt: updatedAt(),
});
