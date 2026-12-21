import type { KategoriModelleri, Model } from "./tipler";
import { GIYIM } from "./giyim";
import { TAKI_GUZELLIK } from "./taki-guzellik";
import { HIZMET_MODELLERI } from "./hizmet";

export type { KategoriModelleri, Model, ModelGrubu, ModelFiltre } from "./tipler";
export { STIL_GORSELLERI, stilGorsel } from "./gorseller";

export const KATEGORI_MODELLERI: KategoriModelleri[] = [...GIYIM, ...TAKI_GUZELLIK, ...HIZMET_MODELLERI];

const bySlug = new Map(KATEGORI_MODELLERI.map((k) => [k.kategori, k]));

/** Kategorinin kendi model rehberi. */
export const modellerFor = (categorySlug: string) => bySlug.get(categorySlug) ?? null;

/** Kategori sayfasında gösterilecek rehberler: kendisi, yoksa alt kategorilerinin rehberleri. */
export function modellerForCategory(slug: string, childSlugs: string[] = []): KategoriModelleri[] {
  const own = bySlug.get(slug);
  if (own) return [own];
  return childSlugs.map((c) => bySlug.get(c)).filter((k): k is KategoriModelleri => Boolean(k));
}

export const tumModeller = (k: KategoriModelleri): Model[] => k.gruplar.flatMap((g) => g.modeller);

export function findModel(categorySlug: string, modelSlug: string) {
  const k = bySlug.get(categorySlug);
  if (!k) return null;
  const m = tumModeller(k).find((x) => x.slug === modelSlug);
  return m ? { k, m } : null;
}

/** Modelin firma aramasına bağlantısı (/ara filtreleriyle). */
export function modelSearchHref(categorySlug: string, m: Model): string {
  if (m.kategori) return `/kategori/${m.kategori}`;
  const p = new URLSearchParams({ kategori: categorySlug });
  for (const [g, v] of Object.entries(m.filtre ?? {})) if (v) p.set(g, v);
  if (m.stil) p.set("stil", m.stil);
  return `/ara?${p.toString()}`;
}
