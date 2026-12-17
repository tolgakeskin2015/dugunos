import { FaqSection, JsonLd, PopularSearches, breadcrumbLd } from "./geo-seo-blocks";
import { kategoriYerel, nikahSss, POPULER_KATEGORILER } from "@/content/yerel";
import { placeFaq, type Faq } from "@/lib/geo-faq";

type TreeNode = { id: string; slug: string; name: string; children: { id: string; slug: string; name: string }[] };

/** İl ve ilçe ana sayfalarının ortak SEO blokları: en çok aranan hizmetler, SSS ve yapılandırılmış veri. */
export function PlaceExtras({
  place,
  shortName,
  base,
  tree,
  counts,
  firmTotal,
  crumbs,
  extraFaq = [],
}: {
  place: string;
  shortName: string;
  base: string;
  tree: TreeNode[];
  counts: Map<string, number>;
  firmTotal: number;
  crumbs: { label: string; href?: string }[];
  extraFaq?: Faq[];
}) {
  const parentOf = new Map<string, string>();
  const known = new Set<string>();
  for (const p of tree) {
    known.add(p.slug);
    for (const c of p.children) {
      known.add(c.slug);
      parentOf.set(c.slug, p.slug);
    }
  }
  const popular = POPULER_KATEGORILER.filter((s) => known.has(s)).map((s) => ({
    label: `${shortName} ${kategoriYerel(s, parentOf.get(s))?.baslik ?? s}`,
    href: `${base}/${s}`,
  }));
  const top = tree.map((p) => ({ name: p.name, n: counts.get(p.id) ?? 0 })).sort((a, b) => b.n - a.n);
  const faq = [...extraFaq, ...placeFaq({ place, firmTotal, topCategories: top }), ...nikahSss(place)];
  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <PopularSearches title={`${shortName} için en çok aranan düğün hizmetleri`} items={popular} />
      <FaqSection title={`${place} düğün ve nikâh hakkında sık sorulan sorular`} items={faq} />
    </>
  );
}
