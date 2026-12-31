import { sql } from "drizzle-orm";
import { index, integer, jsonb, pgTable, smallint, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, ts } from "./_common";
import { categories } from "./catalog";
import { cities, districts } from "./geo";
import { businesses } from "./business";
import { requests } from "./marketplace";

/**
 * Firma rehberi: DüğünOS üyesi OLMAYAN gerçek firmaların açık harita verisinden (Overture Maps) gelen temel bilgileri.
 * Üye firmalardan (businesses) bilerek ayrı tutulur: teklif, arama sıralaması, istatistik ve "doğrulanmış" etiketi bunları görmez.
 * Kurallar: docs/FIRMA-REHBERI.md
 */
export const directoryFirms = pgTable(
  "directory_firms",
  {
    id: id(),
    /** İl + ilçe + ad özeti (sha256). Yenilemede aynı firmayı bulur; kaldırılan firmanın geri gelmesini önler. */
    key: varchar("key", { length: 64 }).notNull().unique(),
    /** Kaynaktaki kayıt numarası; adı değişen firmayı da tanır */
    sourceId: varchar("source_id", { length: 64 }).notNull(),
    slug: varchar("slug", { length: 200 }).notNull().unique(),
    name: varchar("name", { length: 160 }).notNull(),
    categoryId: uuid("category_id").notNull().references(() => categories.id, { onDelete: "cascade" }),
    cityId: smallint("city_id").notNull().references(() => cities.id),
    districtId: integer("district_id").notNull().references(() => districts.id),
    address: varchar("address", { length: 255 }),
    /** Yalnızca sabit ya da kurumsal numara (0212…, 0850…, 444…); cep telefonu tutulmaz */
    phone: varchar("phone", { length: 16 }),
    website: varchar("website", { length: 255 }),
    /** Yalnızca info@ gibi genel adres */
    email: varchar("email", { length: 254 }),
    sources: jsonb("sources").$type<string[]>().notNull().default([]),
    /** Bilgi doluluğu ve kaynak güveni; yalnızca sıralama için */
    score: smallint("score").notNull().default(0),
    /** listed: yayında | removed: firmanın isteği ya da yönetici kararıyla kaldırıldı */
    status: varchar("status", { length: 12 }).$type<"listed" | "removed">().notNull().default("listed"),
    /** Kaydı sahiplenerek başvuran üye firma; onaylanınca rehber kaydı görünmez olur */
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "set null" }),
    removedAt: ts("removed_at"),
    /** Kaynak sürümü, ör. 2026-12-16.0 */
    release: varchar("release", { length: 24 }).notNull(),
    createdAt: createdAt(),
  },
  (t) => [
    index("directory_firms_place_idx").on(t.categoryId, t.cityId, t.districtId, t.score).where(sql`${t.status} = 'listed'`),
    index("directory_firms_city_idx").on(t.cityId, t.districtId).where(sql`${t.status} = 'listed'`),
    index("directory_firms_source_idx").on(t.sourceId),
    index("directory_firms_business_idx").on(t.businessId),
  ],
);

/**
 * Çiftin üye olmayan firmadan istediği teklif. Talep (requests) her zamanki gibi açılır, firmaya ise ancak
 * hesabını açıp onaylanınca iletilir (tenders). Kurallar: docs/FIRMA-REHBERI.md
 */
export const directoryRequests = pgTable(
  "directory_requests",
  {
    id: id(),
    requestId: uuid("request_id").notNull().references(() => requests.id, { onDelete: "cascade" }),
    firmId: uuid("firm_id").notNull().references(() => directoryFirms.id, { onDelete: "cascade" }),
    /** Firma onaylandı ve talep paneline düştü */
    deliveredAt: ts("delivered_at"),
    /** Yönetici firmayı aradı */
    contactedAt: ts("contacted_at"),
    contactNote: varchar("contact_note", { length: 300 }),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("directory_requests_uq").on(t.requestId, t.firmId), index("directory_requests_firm_idx").on(t.firmId)],
);
