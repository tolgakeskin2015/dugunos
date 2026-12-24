import { bigint, boolean, date, index, integer, jsonb, pgEnum, pgTable, primaryKey, smallint, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import type { FirmLinkKind } from "@/lib/firm-links";
import { createdAt, id, ts, updatedAt } from "./_common";
import { users } from "./identity";
import { cities, districts } from "./geo";
import { categories } from "./catalog";

export const businessStatusEnum = pgEnum("business_status", ["pending", "approved", "rejected", "suspended"]);
export const businessMemberRoleEnum = pgEnum("business_member_role", ["owner", "manager", "staff", "accountant"]);

export const businesses = pgTable(
  "businesses",
  {
    id: id(),
    legalName: varchar("legal_name", { length: 255 }).notNull(),
    displayName: varchar("display_name", { length: 160 }).notNull(),
    slug: varchar("slug", { length: 180 }).notNull(),
    contactName: varchar("contact_name", { length: 160 }).notNull(),
    taxOffice: varchar("tax_office", { length: 120 }).notNull(),
    taxNumber: varchar("tax_number", { length: 11 }).notNull(),
    phone: varchar("phone", { length: 32 }).notNull(),
    email: varchar("email", { length: 320 }).notNull(),
    cityId: smallint("city_id")
      .notNull()
      .references(() => cities.id),
    districtId: integer("district_id")
      .notNull()
      .references(() => districts.id),
    address: text("address").notNull(),
    description: text("description"),
    website: varchar("website", { length: 255 }),
    /** Arama filtresi için "başlayan fiyat" (kuruş) ve birimi: kisi | paket | saat | gun | adet */
    priceFrom: bigint("price_from", { mode: "number" }),
    priceUnit: varchar("price_unit", { length: 16 }),
    /** Mekânlarda en yüksek misafir kapasitesi (kaynak kapasitesi yoksa) */
    capacity: integer("capacity"),
    logoAssetId: uuid("logo_asset_id"),
    coverAssetId: uuid("cover_asset_id"),
    primaryCategoryId: uuid("primary_category_id")
      .notNull()
      .references(() => categories.id),
    status: businessStatusEnum("status").notNull().default("pending"),
    verifiedAt: ts("verified_at"),
    verifiedBy: uuid("verified_by").references(() => users.id),
    rejectionReason: text("rejection_reason"),
    /** Firma ayarları: çalışma saatleri, teklif varsayılanları vb. */
    settings: jsonb("settings").$type<Record<string, unknown>>().notNull().default({}),
    /** Stil etiketleri (klasik, modern, bohem…) — stil testi eşleştirmesi için */
    styleTags: jsonb("style_tags").$type<string[]>().notNull().default([]),
    /** Kategoriye özgü nitelikler, ör. gelinlik: { yaka: [...], etek: [...], kol: [...] } */
    attributes: jsonb("attributes").$type<Record<string, string[]>>().notNull().default({}),
    /** Yeni teklif talebine otomatik karşılama mesajı */
    autoReplyEnabled: boolean("auto_reply_enabled").notNull().default(false),
    autoReplyBody: text("auto_reply_body"),
    /** Yapay zekâ ile üretilmiş yorum özeti (yalnızca yayımlanmış doğrulanmış yorumlardan) */
    reviewSummary: text("review_summary"),
    reviewSummaryAt: ts("review_summary_at"),
    /** Firma daveti ödülü: bu ana kadar kendi ilinde "Öne çıkan" görünür (satılmaz, yalnızca davetle kazanılır) */
    featuredUntil: ts("featured_until"),
    isDemo: boolean("is_demo").notNull().default(false),
    createdBy: uuid("created_by")
      .notNull()
      .references(() => users.id),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    uniqueIndex("businesses_slug_uq").on(t.slug),
    index("businesses_status_idx").on(t.status),
    index("businesses_city_idx").on(t.cityId, t.districtId),
    index("businesses_category_idx").on(t.primaryCategoryId),
  ],
);

export const businessMembers = pgTable(
  "business_members",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: businessMemberRoleEnum("role").notNull().default("staff"),
    title: varchar("title", { length: 120 }),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("business_members_uq").on(t.businessId, t.userId), index("business_members_user_idx").on(t.userId)],
);

export const businessBranches = pgTable(
  "business_branches",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 160 }).notNull(),
    cityId: smallint("city_id")
      .notNull()
      .references(() => cities.id),
    districtId: integer("district_id").references(() => districts.id),
    address: text("address"),
    phone: varchar("phone", { length: 32 }),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: createdAt(),
  },
  (t) => [index("business_branches_business_idx").on(t.businessId)],
);

export const businessCategories = pgTable(
  "business_categories",
  {
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.businessId, t.categoryId] }), index("business_categories_cat_idx").on(t.categoryId)],
);

/** Hizmet verilen bölgeler. districtId boşsa ilin tamamı. */
export const serviceAreas = pgTable(
  "service_areas",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    cityId: smallint("city_id")
      .notNull()
      .references(() => cities.id),
    districtId: integer("district_id").references(() => districts.id),
  },
  (t) => [
    uniqueIndex("service_areas_uq").on(t.businessId, t.cityId, t.districtId),
    index("service_areas_geo_idx").on(t.cityId, t.districtId),
  ],
);

export const businessPartnerships = pgTable(
  "business_partnerships",
  {
    id: id(),
    requesterBusinessId: uuid("requester_business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    partnerBusinessId: uuid("partner_business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    status: varchar("status", { length: 24 }).notNull().default("pending"), // pending | active | declined | ended
    terms: text("terms"),
    /** Yönlendirme komisyonu vb. (kuruş veya yüzde, açıkça tanımlanır) */
    referralTerms: jsonb("referral_terms").$type<Record<string, unknown>>().notNull().default({}),
    createdAt: createdAt(),
    respondedAt: ts("responded_at"),
  },
  (t) => [uniqueIndex("business_partnerships_pair_uq").on(t.requesterBusinessId, t.partnerBusinessId)],
);

/** İşletmenin CRM müşterileri (DüğünOS dışından gelenler dahil). Yalnızca o işletmeye aittir. */
export const customers = pgTable(
  "customers",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    /** DüğünOS üzerinden gelen çiftse bağlantı */
    coupleId: uuid("couple_id"),
    fullName: varchar("full_name", { length: 200 }).notNull(),
    partnerName: varchar("partner_name", { length: 200 }),
    phone: varchar("phone", { length: 32 }),
    email: varchar("email", { length: 320 }),
    eventDate: ts("event_date"),
    source: varchar("source", { length: 32 }).notNull().default("manual"), // manual | dugunos | referral
    stage: varchar("stage", { length: 32 }).notNull().default("lead"), // lead | offer | won | lost | completed
    /** Müşteriyle ilgilenen satış temsilcisi (işletme üyesi) */
    assignedUserId: uuid("assigned_user_id").references(() => users.id, { onDelete: "set null" }),
    notes: text("notes"),
    createdBy: uuid("created_by").references(() => users.id),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("customers_business_idx").on(t.businessId, t.stage)],
);

/** Rezerve edilebilir kaynak: salon, gelinlik varyantı, araç, ekip vb. */
export const bookableResources = pgTable(
  "bookable_resources",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    kind: varchar("kind", { length: 32 }).notNull(), // hall | dress | vehicle | team | equipment | room
    name: varchar("name", { length: 160 }).notNull(),
    capacity: integer("capacity"),
    /** Kiralama sonrası temizlik/bakım için tampon süre (saat) */
    bufferHours: integer("buffer_hours").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    /** Araçta muayene, sigorta, kasko bitiş günleri (YYYY-MM-DD) */
    details: jsonb("details").$type<Record<string, string>>().notNull().default({}),
    createdAt: createdAt(),
  },
  (t) => [index("bookable_resources_business_idx").on(t.businessId)],
);

/** İşletme içi görevler (Görevler / Personel modülü) */
export const businessTasks = pgTable(
  "business_tasks",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 200 }).notNull(),
    dueAt: ts("due_at"),
    status: varchar("status", { length: 16 }).notNull().default("todo"), // todo | done
    assigneeUserId: uuid("assignee_user_id").references(() => users.id, { onDelete: "set null" }),
    reservationId: uuid("reservation_id"),
    createdBy: uuid("created_by").references(() => users.id),
    completedAt: ts("completed_at"),
    createdAt: createdAt(),
  },
  (t) => [index("business_tasks_business_idx").on(t.businessId, t.status, t.dueAt)],
);

/** Firma profilindeki sosyal medya, Google ve web sitesi bağlantılarının günlük tıklama toplamı. Tıklayan kişi hakkında bilgi içermez. */
export const businessLinkClicks = pgTable(
  "business_link_clicks",
  {
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    /** Türkiye saatine göre gün */
    day: date("day").notNull(),
    kind: varchar("kind", { length: 16 }).$type<FirmLinkKind>().notNull(),
    clicks: integer("clicks").notNull().default(0),
  },
  (t) => [primaryKey({ columns: [t.businessId, t.day, t.kind] }), index("business_link_clicks_day_idx").on(t.day)],
);
