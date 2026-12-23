import { index, integer, pgTable, smallint, text, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, ts } from "./_common";
import { users } from "./identity";
import { categories } from "./catalog";
import { cities, districts } from "./geo";
import { businesses } from "./business";
import { couples } from "./couple";

/**
 * Firma daveti: yönetim ekibinin ya da bir çiftin henüz DüğünOS'ta olmayan bir firmayı davet etmesi.
 * Kişiye özel bağlantı /d/<code>; görsel davetiye /d/<code>/gorsel.
 * Takip: e-posta gönderildi → açıldı (e-postadaki görsel ya da bağlantı) → kaydoldu.
 */
export const vendorInvites = pgTable(
  "vendor_invites",
  {
    id: id(),
    code: varchar("code", { length: 16 }).notNull().unique(),
    /** admin | couple */
    source: varchar("source", { length: 12 }).notNull(),
    invitedBy: uuid("invited_by").references(() => users.id, { onDelete: "set null" }),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    businessName: varchar("business_name", { length: 160 }).notNull(),
    contactName: varchar("contact_name", { length: 120 }),
    email: varchar("email", { length: 254 }),
    phone: varchar("phone", { length: 32 }),
    categoryId: uuid("category_id").references(() => categories.id, { onDelete: "set null" }),
    cityId: smallint("city_id").references(() => cities.id, { onDelete: "set null" }),
    districtId: integer("district_id").references(() => districts.id, { onDelete: "set null" }),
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
    createdAt: createdAt(),
  },
  (t) => [index("vendor_invites_created_idx").on(t.createdAt), index("vendor_invites_email_idx").on(t.email), index("vendor_invites_couple_idx").on(t.coupleId)],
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
