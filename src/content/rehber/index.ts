import { CIFT_GUIDES } from "./cift";
import { DAMAT_GUIDES } from "./damat";
import { GELIN_GUIDES } from "./gelin";
import { AUDIENCES, type Audience, type Guide } from "./types";

export { AUDIENCES };
export type { Audience, Guide };

export const GUIDES: Guide[] = [...GELIN_GUIDES, ...DAMAT_GUIDES, ...CIFT_GUIDES];

const BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));

export function getGuide(slug: string) {
  return BY_SLUG.get(slug) ?? null;
}

export function guidesFor(audience: Audience) {
  return GUIDES.filter((g) => g.audience === audience);
}

export function relatedGuides(g: Guide, limit = 3) {
  const picked = g.related.map((s) => BY_SLUG.get(s)).filter((x): x is Guide => !!x);
  for (const other of GUIDES) {
    if (picked.length >= limit) break;
    if (other.slug !== g.slug && other.audience === g.audience && !picked.includes(other)) picked.push(other);
  }
  return picked.slice(0, limit);
}

/** Türkçe metin için dakikada ~200 kelime. */
export function readingMinutes(g: Guide) {
  const words = `${g.body} ${g.faq.map((f) => `${f.q} ${f.a}`).join(" ")}`.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function isAudience(s: string): s is Audience {
  return s in AUDIENCES;
}

/** Bir kategori sayfasında gösterilecek rehberler (yazının "ilgili hizmetler" bağlantılarına göre). */
export function guidesForCategory(slugs: string[], limit = 3) {
  const hrefs = new Set(slugs.map((s) => `/kategori/${s}`));
  return GUIDES.filter((g) => g.services.some((s) => hrefs.has(s.href))).slice(0, limit);
}
