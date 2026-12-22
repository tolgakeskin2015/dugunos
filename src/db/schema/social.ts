import { boolean, index, integer, jsonb, pgTable, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import type { SocialCaptions, SocialMedia, SocialMetrics, SocialPlatform } from "@/lib/social";
import { createdAt, id, ts, updatedAt } from "./_common";
import { users } from "./identity";

/** Geliştirici uygulaması bilgileri (Meta, Google). Gizli anahtar ve bekleyen hesap seçimi AES-256-GCM ile şifrelidir. */
export const socialApps = pgTable("social_apps", {
  /** meta | google | buffer */
  provider: varchar("provider", { length: 16 }).primaryKey(),
  clientId: varchar("client_id", { length: 200 }).notNull(),
  secretEnc: text("secret_enc").notNull(),
  /** Bağlantı sonrası seçilecek hesap listesi (erişim anahtarları içerir, şifreli) */
  pendingEnc: text("pending_enc"),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: updatedAt(),
});

/** DüğünOS'un bağlı sosyal medya hesapları (platform başına bir hesap). */
export const socialAccounts = pgTable("social_accounts", {
  platform: varchar("platform", { length: 16 }).$type<SocialPlatform>().primaryKey(),
  displayName: varchar("display_name", { length: 200 }).notNull(),
  externalId: varchar("external_id", { length: 128 }).notNull(),
  profileUrl: varchar("profile_url", { length: 500 }),
  tokenEnc: text("token_enc").notNull(),
  /** connected | error */
  status: varchar("status", { length: 16 }).notNull().default("connected"),
  lastError: text("last_error"),
  connectedBy: uuid("connected_by").references(() => users.id, { onDelete: "set null" }),
  connectedAt: createdAt(),
  updatedAt: updatedAt(),
});

export const socialPosts = pgTable(
  "social_posts",
  {
    id: id(),
    /** Kodla gelen hazır içerik paketinin anahtarı; panelde oluşturulanlarda boş */
    sourceKey: varchar("source_key", { length: 96 }).unique(),
    title: varchar("title", { length: 160 }).notNull(),
    /** image | carousel | video */
    kind: varchar("kind", { length: 12 }).$type<"image" | "carousel" | "video">().notNull(),
    captions: jsonb("captions").$type<SocialCaptions>().notNull(),
    media: jsonb("media").$type<SocialMedia[]>().notNull(),
    platforms: text("platforms").array().$type<SocialPlatform[]>().notNull(),
    /** draft | approved | archived — paylaşım sonucu social_publications'tadır */
    status: varchar("status", { length: 12 }).$type<"draft" | "approved" | "archived">().notNull().default("draft"),
    /** Yapay zekâ ile üretilmiş fotoğraf/video içeriyor: platformlara bildirilir */
    aiMedia: boolean("ai_media").notNull().default(true),
    scheduledAt: ts("scheduled_at"),
    approvedBy: uuid("approved_by").references(() => users.id, { onDelete: "set null" }),
    approvedAt: ts("approved_at"),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("social_posts_status_idx").on(t.status, t.scheduledAt)],
);

export const socialPublications = pgTable(
  "social_publications",
  {
    id: id(),
    postId: uuid("post_id")
      .notNull()
      .references(() => socialPosts.id, { onDelete: "cascade" }),
    platform: varchar("platform", { length: 16 }).$type<SocialPlatform>().notNull(),
    /** planned | processing | sending | published | failed | manual */
    status: varchar("status", { length: 12 }).$type<"planned" | "processing" | "sending" | "published" | "failed" | "manual">().notNull().default("planned"),
    /** Instagram kapsayıcısı gibi yarım kalan yüklemenin kimliği */
    containerId: varchar("container_id", { length: 200 }),
    externalId: varchar("external_id", { length: 200 }),
    permalink: varchar("permalink", { length: 600 }),
    error: text("error"),
    attempts: integer("attempts").notNull().default(0),
    nextTryAt: ts("next_try_at").notNull().defaultNow(),
    remindedAt: ts("reminded_at"),
    publishedAt: ts("published_at"),
    metrics: jsonb("metrics").$type<SocialMetrics>(),
    metricsAt: ts("metrics_at"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("social_publications_post_platform").on(t.postId, t.platform), index("social_publications_due_idx").on(t.status, t.nextTryAt)],
);
