import { PACKAGE_TIERS } from "@/lib/catalog";
import { getKind } from "@/lib/package-kinds";

const TIER_IMAGE: Record<string, string> = { premium: "/images/paket/premium.webp", luks: "/images/paket/luks.webp" };

/** Hazır görseli olan paket türleri; diğerlerinde pakette seçilen seviyenin genel görseli kullanılır. */
const KIND_IMAGE: Record<string, string> = {
  balayi: "/images/kategori/balayi.webp",
  salon: "/images/kategori/salon.webp",
  gelinlik: "/images/kategori/gelinlik.webp",
  fotograf: "/images/kategori/fotograf.webp",
  organizasyon: "/images/kategori/organizasyon.webp",
  ulasim: "/images/kategori/gelin-arabasi.webp",
  kuyumcu: "/images/kategori/kuyumcu.webp",
  ev: "/images/kategori/ceyiz.webp",
};

/** Hazır görsel: YALNIZCA paketin de firmanın da kendi fotoğrafı yoksa gösterilir (bkz. PublicPackage.image). */
export function packageStockImage(kind: string | null, tier: string | null): string {
  return KIND_IMAGE[kind ?? ""] ?? TIER_IMAGE[tier ?? ""] ?? "/images/paket/ekonomik.webp";
}

/** Paket kartındaki etiket: türü olan pakette tür (Balayı ve tur…), eski pakette seviye (Premium…). */
export function packageBadge(kind: string | null, tier: string | null): { label: string; icon: string } {
  if (kind) return { label: getKind(kind).label, icon: getKind(kind).icon };
  return { label: PACKAGE_TIERS[tier as keyof typeof PACKAGE_TIERS] ?? "Paket", icon: tier === "premium" || tier === "luks" ? "Crown" : "Heart" };
}
