import { boolean, index, integer, pgTable, smallint, uniqueIndex, varchar } from "drizzle-orm/pg-core";

/** 81 il. id = plaka kodu. */
export const cities = pgTable("cities", {
  id: smallint("id").primaryKey(),
  name: varchar("name", { length: 64 }).notNull(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  region: varchar("region", { length: 64 }),
  isActive: boolean("is_active").notNull().default(true),
  /** İçeriği olmayan şehir sayfaları indekslenmez; bu alan yalnızca yönetici tarafından açılır. */
  seoEnabled: boolean("seo_enabled").notNull().default(false),
});

export const districts = pgTable(
  "districts",
  {
    id: integer("id").primaryKey().generatedByDefaultAsIdentity(),
    cityId: smallint("city_id")
      .notNull()
      .references(() => cities.id),
    name: varchar("name", { length: 96 }).notNull(),
    slug: varchar("slug", { length: 96 }).notNull(),
    isActive: boolean("is_active").notNull().default(true),
    /** İlçe sayfalarının arama motorlarına açılması (il de açık olmalı). */
    seoEnabled: boolean("seo_enabled").notNull().default(false),
  },
  (t) => [uniqueIndex("districts_city_slug_uq").on(t.cityId, t.slug), index("districts_city_idx").on(t.cityId)],
);
