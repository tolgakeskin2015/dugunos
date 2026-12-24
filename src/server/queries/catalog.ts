import "server-only";
import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { getKind, packageHighlights, packagePrice, readDetails, type Currency, type PackageDetails } from "@/lib/package-kinds";
import { isDemoEnv } from "@/lib/env";
import { firmPhotoSql } from "./firm-photo";

export type PublicPackage = {
  id: string;
  name: string;
  tier: string | null;
  description: string | null;
  isDemo: boolean;
  businessName: string;
  businessSlug: string;
  city: string;
  category: string;
  total: number;
  hasUnpriced: boolean;
  items: { description: string; amount: number | null }[];
  /** Kategoriye özel tür ve ayrıntılar */
  kind: string | null;
  kindLabel: string;
  details: PackageDetails;
  price: { amount: number | null; currency: Currency; basis: string; from: boolean };
  highlights: { label: string; value: string }[];
  /** Paketin kendi ilk fotoğrafı */
  cover: string | null;
  /** Paketi gösteren her yerde kullanılacak görsel: paketin fotoğrafı, yoksa firmanın kapak/galeri fotoğrafı. Null ise hazır görsel. */
  image: string | null;
  updatedAt: Date;
};

/**
 * Yayındaki paketler: yalnızca onaylı işletmelerin "active" paketleri; demo paketler yalnızca demo ortamında.
 * businessId verilirse o işletmenin paketleri (firma profili).
 */
export async function listPublicPackages(opts: { businessId?: string; cityId?: number; tier?: string; kind?: string; id?: string; limit?: number; preview?: boolean; activeOnly?: boolean; oldestFirst?: boolean } = {}): Promise<PublicPackage[]> {
  const rows = await db
    .select({ p: s.packages, businessName: s.businesses.displayName, businessSlug: s.businesses.slug, city: s.cities.name, category: s.categories.name, firmPhoto: firmPhotoSql(s.businesses.id) })
    .from(s.packages)
    .innerJoin(s.businesses, eq(s.businesses.id, s.packages.ownerBusinessId))
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(
      and(
        // Önizleme: işletme kendi taslak/yayından alınmış paketini görebilsin (çağıran üyeliği doğrular)
        opts.preview && !opts.activeOnly ? undefined : eq(s.packages.status, "active"),
        opts.preview ? undefined : eq(s.businesses.status, "approved"),
        isDemoEnv || opts.preview ? undefined : eq(s.packages.isDemo, false),
        opts.businessId ? eq(s.packages.ownerBusinessId, opts.businessId) : undefined,
        opts.cityId ? eq(s.businesses.cityId, opts.cityId) : undefined,
        opts.tier ? eq(s.packages.tier, opts.tier) : undefined,
        opts.kind ? eq(s.packages.kind, opts.kind) : undefined,
        opts.id ? eq(s.packages.id, opts.id) : undefined,
      ),
    )
    .orderBy(opts.oldestFirst ? asc(s.packages.createdAt) : desc(s.packages.updatedAt))
    .limit(opts.limit ?? 60);
  if (!rows.length) return [];
  const items = await db
    .select({ packageId: s.packageItems.packageId, description: s.packageItems.description, amount: s.packageItems.amount })
    .from(s.packageItems)
    .where(inArray(s.packageItems.packageId, rows.map((r) => r.p.id)))
    .orderBy(asc(s.packageItems.sortOrder));
  return rows.map((r) => {
    const its = items.filter((i) => i.packageId === r.p.id).map((i) => ({ description: i.description ?? "", amount: i.amount }));
    const details = readDetails(r.p.details);
    const price = packagePrice(r.p.kind, details, its);
    return {
      id: r.p.id,
      name: r.p.name,
      tier: r.p.tier,
      description: r.p.description,
      isDemo: r.p.isDemo,
      businessName: r.businessName,
      businessSlug: r.businessSlug,
      city: r.city,
      category: r.category,
      items: its,
      total: price.currency === "TRY" ? (price.amount ?? 0) : 0,
      hasUnpriced: price.from,
      kind: r.p.kind,
      kindLabel: getKind(r.p.kind).label,
      details,
      price,
      highlights: packageHighlights(r.p.kind, details),
      cover: details.photos[0]?.id ?? null,
      image: details.photos[0]?.id ?? r.firmPhoto,
      updatedAt: r.p.updatedAt,
    };
  });
}

/** Ana sayfa paketleri: yalnızca işletmelerin yayımladığı gerçek paketler. */
export const getHomePackages = () => listPublicPackages({ limit: 3, oldestFirst: true });

/** İşletme panelindeki yayında olan paketler (işletme onay bekliyor olsa da kendi panelinde görünür). */
export const getBusinessPackages = (businessId: string) => listPublicPackages({ businessId, preview: true, activeOnly: true, limit: 3 });

/** Tek paketin herkese açık ayrıntısı (paket sayfası). */
export async function getPublicPackage(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [p] = await listPublicPackages({ id, limit: 1 });
  return p ?? null;
}

/** İşletme üyesinin kendi paketini (taslak dahil) önizlemesi; üye değilse null. */
export async function getOwnPackagePreview(id: string, userId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [own] = await db
    .select({ status: s.packages.status })
    .from(s.packages)
    .innerJoin(s.businessMembers, eq(s.businessMembers.businessId, s.packages.ownerBusinessId))
    .where(and(eq(s.packages.id, id), eq(s.businessMembers.userId, userId)))
    .limit(1);
  if (!own) return null;
  const [p] = await listPublicPackages({ id, limit: 1, preview: true });
  return p ? { ...p, status: own.status } : null;
}

/** Firma profilinde gösterilen yayındaki hizmetler. */
export async function listPublicServices(businessId: string) {
  return db
    .select({ id: s.services.id, name: s.services.name, description: s.services.description, pricingModel: s.services.pricingModel, basePrice: s.services.basePrice, minGuests: s.services.minGuests, maxGuests: s.services.maxGuests, priceRules: s.services.priceRules, category: s.categories.name })
    .from(s.services)
    .innerJoin(s.categories, eq(s.categories.id, s.services.categoryId))
    .where(and(eq(s.services.businessId, businessId), eq(s.services.status, "active"), isDemoEnv ? undefined : eq(s.services.isDemo, false)))
    .orderBy(asc(s.services.name))
    .limit(40);
}

/**
 * Yönetici tarafından yayından kaldırılmış ve işletmenin henüz düzenleyip yeniden göndermediği kayıtlar.
 * Son denetim kaydı "moderate_pause" olan kimlikleri döner (ayrı sütun gerektirmez; denetim kaydından okunur).
 */
export async function moderationHeldIds(kind: "package" | "service", ids: string[]): Promise<Set<string>> {
  if (!ids.length) return new Set();
  const rows = await db
    .selectDistinctOn([s.auditLogs.entityId], { id: s.auditLogs.entityId, action: s.auditLogs.action })
    .from(s.auditLogs)
    .where(and(eq(s.auditLogs.entityType, kind), inArray(s.auditLogs.entityId, ids), inArray(s.auditLogs.action, [`${kind}.moderate_pause`, `${kind}.moderate_restore`, `${kind}.resubmit`])))
    .orderBy(s.auditLogs.entityId, desc(s.auditLogs.createdAt));
  return new Set(rows.filter((r) => r.action === `${kind}.moderate_pause` && r.id).map((r) => r.id!));
}
