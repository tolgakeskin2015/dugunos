import "server-only";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { isDemoEnv } from "@/lib/env";
import { readAttributes, type CatalogCategory, type ModelAttributes } from "@/lib/model-catalog";

export type PublicModel = {
  id: string;
  name: string;
  description: string | null;
  brand: string | null;
  model: string | null;
  price: number | null;
  rentalPrice: number | null;
  depositAmount: number | null;
  isForSale: boolean;
  isForRent: boolean;
  isDemo: boolean;
  attrs: ModelAttributes;
  businessId: string;
  businessName: string;
  businessSlug: string;
  city: string;
  cityId: number;
  updatedAt: Date;
};

export type ModelFilters = { catalog?: CatalogCategory; style?: string; offer?: "satilik" | "kiralik"; size?: string; cityId?: number; maxPrice?: number; businessId?: string; ids?: string[]; limit?: number };

/** Yayındaki modeller: yalnızca onaylı mağazaların "active" ürünleri; demo yalnızca demo ortamında. */
export async function listPublicModels(f: ModelFilters = {}): Promise<PublicModel[]> {
  if (f.ids && !f.ids.length) return [];
  const priceExpr = f.offer === "kiralik" ? s.products.rentalPrice : f.offer === "satilik" ? s.products.price : sql`coalesce(${s.products.price}, ${s.products.rentalPrice})`;
  const rows = await db
    .select({ p: s.products, businessName: s.businesses.displayName, businessSlug: s.businesses.slug, city: s.cities.name, cityId: s.cities.id })
    .from(s.products)
    .innerJoin(s.businesses, eq(s.businesses.id, s.products.businessId))
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .where(
      and(
        eq(s.products.status, "active"),
        eq(s.businesses.status, "approved"),
        isDemoEnv ? undefined : eq(s.products.isDemo, false),
        sql`${s.products.attributes} ? 'catalog'`,
        f.catalog ? sql`${s.products.attributes}->>'catalog' = ${f.catalog}` : undefined,
        f.style ? sql`${s.products.attributes}->'styles' ? ${f.style}` : undefined,
        f.size ? sql`${s.products.attributes}->'sizes' ? ${f.size}` : undefined,
        f.offer === "kiralik" ? eq(s.products.isForRent, true) : f.offer === "satilik" ? eq(s.products.isForSale, true) : undefined,
        f.cityId ? eq(s.businesses.cityId, f.cityId) : undefined,
        f.maxPrice ? sql`${priceExpr} <= ${f.maxPrice}` : undefined,
        f.businessId ? eq(s.products.businessId, f.businessId) : undefined,
        f.ids ? inArray(s.products.id, f.ids) : undefined,
      ),
    )
    .orderBy(desc(s.products.updatedAt))
    .limit(f.limit ?? 60);
  return rows.map((r) => ({
    id: r.p.id,
    name: r.p.name,
    description: r.p.description,
    brand: r.p.brand,
    model: r.p.model,
    price: r.p.price,
    rentalPrice: r.p.rentalPrice,
    depositAmount: r.p.depositAmount,
    isForSale: r.p.isForSale,
    isForRent: r.p.isForRent,
    isDemo: r.p.isDemo,
    attrs: readAttributes(r.p.attributes),
    businessId: r.p.businessId,
    businessName: r.businessName,
    businessSlug: r.businessSlug,
    city: r.city,
    cityId: r.cityId,
    updatedAt: r.p.updatedAt,
  }));
}

export async function getPublicModel(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [m] = await listPublicModels({ ids: [id], limit: 1 });
  return m ?? null;
}

/** Katalog sayfası dizine eklenecek mi: en az 3 farklı gerçek mağazanın yayında modeli olmalı. */
export async function catalogStoreCount(catalog?: CatalogCategory) {
  const [r] = await db
    .select({ n: sql<number>`count(distinct ${s.products.businessId})::int` })
    .from(s.products)
    .innerJoin(s.businesses, eq(s.businesses.id, s.products.businessId))
    .where(and(eq(s.products.status, "active"), eq(s.businesses.status, "approved"), eq(s.products.isDemo, false), sql`${s.products.attributes} ? 'catalog'`, catalog ? sql`${s.products.attributes}->>'catalog' = ${catalog}` : undefined));
  return r?.n ?? 0;
}

/** Çiftin (ve eşinin paylaştığı) favori model kimlikleri. */
export async function favoriteModelIds(userIds: string[]) {
  if (!userIds.length) return new Set<string>();
  const rows = await db.select({ id: s.favorites.targetId }).from(s.favorites).where(and(eq(s.favorites.targetType, "product"), inArray(s.favorites.userId, userIds)));
  return new Set(rows.map((r) => r.id));
}
