import { boolean, index, integer, jsonb, pgTable, text, uuid, varchar, type AnyPgColumn } from "drizzle-orm/pg-core";
import { createdAt, id, updatedAt } from "./_common";

export type CategoryAttribute = {
  key: string;
  label: string;
  type: "text" | "number" | "select" | "multiselect" | "boolean";
  options?: string[];
  filterable?: boolean;
  unit?: string;
};

export const categories = pgTable(
  "categories",
  {
    id: id(),
    parentId: uuid("parent_id").references((): AnyPgColumn => categories.id, { onDelete: "restrict" }),
    slug: varchar("slug", { length: 96 }).notNull().unique(),
    name: varchar("name", { length: 120 }).notNull(),
    description: text("description"),
    /** lucide ikon adı */
    icon: varchar("icon", { length: 64 }),
    imageUrl: text("image_url"),
    sortOrder: integer("sort_order").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    showOnHome: boolean("show_on_home").notNull().default(false),
    /** Sektörel işletim sistemi modülü: gelinlik | salon | organizasyon | ceyiz | kuyumcu | fotograf | mobilya | kuafor | balayi | genel */
    moduleKey: varchar("module_key", { length: 32 }).notNull().default("genel"),
    /** Turizm gibi yetki belgesi gerektiren kategoriler */
    requiresLicense: boolean("requires_license").notNull().default(false),
    /** Kategoriye özel filtre ve ürün özellikleri */
    /** Kategori seçim rehberi (markdown). Alt kategoriler, boşsa ana kategorininkini kullanır. */
    seoGuide: text("seo_guide"),
    attributeSchema: jsonb("attribute_schema").$type<CategoryAttribute[]>().notNull().default([]),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("categories_parent_idx").on(t.parentId)],
);
