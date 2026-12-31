import { sql } from "drizzle-orm";
import { index, integer, pgTable, smallint, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, ts } from "./_common";
import { users } from "./identity";
import { categories } from "./catalog";
import { cities, districts } from "./geo";
import { businesses, customers } from "./business";
import { couples } from "./couple";
import { directoryFirms } from "./directory";

/**
 * Firma daveti: yönetim ekibinin, bir çiftin ya da kayıtlı bir firmanın henüz DüğünOS'ta olmayan bir firmayı davet etmesi.
 * Kişiye özel bağlantı /d/<code>; görsel davetiye /d/<code>/gorsel.
 * Takip: e-posta gönderildi → açıldı (e-postadaki görsel ya da bağlantı) → kaydoldu.
 */
export const vendorInvites = pgTable(
  "vendor_invites",
  {
    id: id(),
    code: varchar("code", { length: 16 }).notNull().unique(),
    /** admin | couple | business */
    source: varchar("source", { length: 12 }).notNull(),
    invitedBy: uuid("invited_by").references(() => users.id, { onDelete: "set null" }),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    /** source = business: daveti gönderen firma */
    inviterBusinessId: uuid("inviter_business_id").references(() => businesses.id, { onDelete: "cascade" }),
    businessName: varchar("business_name", { length: 160 }).notNull(),
    contactName: varchar("contact_name", { length: 120 }),
    email: varchar("email", { length: 254 }),
    phone: varchar("phone", { length: 32 }),
    categoryId: uuid("category_id").references(() => categories.id, { onDelete: "set null" }),
    cityId: smallint("city_id").references(() => cities.id, { onDelete: "set null" }),
    districtId: integer("district_id").references(() => districts.id, { onDelete: "set null" }),
    /** Rehberdeki firmadan bir çift teklif istedi: davet bunu söyler ve yalnızca talep açıkken gönderilir */
    directoryFirmId: uuid("directory_firm_id").references(() => directoryFirms.id, { onDelete: "cascade" }),
    /** foto (varsayılan) | murdum | pudra */
    design: varchar("design", { length: 12 }).notNull().default("foto"),
    emailSentAt: ts("email_sent_at"),
    emailError: text("email_error"),
    /** İYS sonucu: onay | ret. Boşsa adres henüz İYS'de denetlenmemiştir ve toplu gönderime girmez. */
    iysStatus: varchar("iys_status", { length: 8 }).$type<"onay" | "ret">(),
    /** İYS sonucunun panele yüklendiği an; sonuç birkaç gün sonra eskir (src/lib/auto-invite.ts) */
    iysCheckedAt: ts("iys_checked_at"),
    whatsappAt: ts("whatsapp_at"),
    openedAt: ts("opened_at"),
    openCount: integer("open_count").notNull().default(0),
    registeredAt: ts("registered_at"),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "set null" }),
    /** Davet edilen firma onaylandığı için davet eden firmaya öne çıkma süresi verildiği an */
    rewardedAt: ts("rewarded_at"),
    createdAt: createdAt(),
  },
  (t) => [index("vendor_invites_created_idx").on(t.createdAt), index("vendor_invites_email_idx").on(t.email), index("vendor_invites_couple_idx").on(t.coupleId), index("vendor_invites_inviter_idx").on(t.inviterBusinessId), index("vendor_invites_business_idx").on(t.businessId), index("vendor_invites_directory_idx").on(t.directoryFirmId)],
);

/** Tanıtım/davet iletisi istemeyen adresler (KVKK / İYS: "abonelikten çık"). Bu adreslere davet e-postası gönderilmez. */
export const marketingOptouts = pgTable("marketing_optouts", {
  id: id(),
  email: varchar("email", { length: 254 }).unique(),
  phone: varchar("phone", { length: 32 }).unique(),
  /** E-posta reddinin İYS'ye bildirildiği an (mevzuat: 3 iş günü içinde) */
  iysReportedAt: ts("iys_reported_at"),
  createdAt: createdAt(),
});

/**
 * Müşteri daveti: kayıtlı bir firmanın kendi müşterisini (çifti) DüğünOS'a davet etmesi.
 * Kişiye özel sayfa /hosgeldin/<code>; görsel davetiye /hosgeldin/<code>/gorsel.
 * kind: personal (tek çift) | general (firmanın herkese açık bağlantısı, firma başına bir tane) | link (genel bağlantıdan katılan çift).
 */
export const customerInvites = pgTable(
  "customer_invites",
  {
    id: id(),
    code: varchar("code", { length: 16 }).notNull().unique(),
    kind: varchar("kind", { length: 12 }).$type<"personal" | "general" | "link">().notNull().default("personal"),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    invitedBy: uuid("invited_by").references(() => users.id, { onDelete: "set null" }),
    /** Firmanın müşteri kartı; kart silinince davet de silinir */
    customerId: uuid("customer_id").references(() => customers.id, { onDelete: "cascade" }),
    fullName: varchar("full_name", { length: 200 }).notNull(),
    partnerName: varchar("partner_name", { length: 200 }),
    email: varchar("email", { length: 254 }),
    phone: varchar("phone", { length: 32 }),
    emailSentAt: ts("email_sent_at"),
    emailError: text("email_error"),
    whatsappAt: ts("whatsapp_at"),
    openedAt: ts("opened_at"),
    openCount: integer("open_count").notNull().default(0),
    /** Davetle hesap açan ya da daveti mevcut hesabıyla kabul eden kişi */
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    /** Düğün planı oluşturulunca bağlanan çift hesabı */
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "set null" }),
    registeredAt: ts("registered_at"),
    createdAt: createdAt(),
  },
  (t) => [
    index("customer_invites_business_idx").on(t.businessId, t.createdAt),
    index("customer_invites_customer_idx").on(t.customerId),
    index("customer_invites_user_idx").on(t.userId),
    index("customer_invites_couple_idx").on(t.coupleId),
    uniqueIndex("customer_invites_general_uq").on(t.businessId).where(sql`${t.kind} = 'general'`),
  ],
);
