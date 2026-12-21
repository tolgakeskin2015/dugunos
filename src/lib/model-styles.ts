import { modellerFor } from "@/content/modeller";
import type { CatalogCategory } from "@/lib/model-catalog";

// ───────────── Stil seçenekleri (/stil rehberleriyle aynı adresler) ─────────────

export type StyleGroup = { title: string; options: { slug: string; label: string }[] };

/** Katalog kategorisinin stil grupları: siluet, yaka, kol, tarz… (başka kategoriye yönlenen modeller hariç). */
export function styleGroups(cat: CatalogCategory): StyleGroup[] {
  const k = modellerFor(cat);
  if (!k) return [];
  return k.gruplar
    .map((g) => ({ title: g.baslik.split(":")[0].trim(), options: g.modeller.filter((m) => !m.kategori).map((m) => ({ slug: m.slug, label: m.ad })) }))
    .filter((g) => g.options.length);
}

export function styleLabel(cat: CatalogCategory, slug: string): string | null {
  for (const g of styleGroups(cat)) for (const o of g.options) if (o.slug === slug) return o.label;
  return null;
}
