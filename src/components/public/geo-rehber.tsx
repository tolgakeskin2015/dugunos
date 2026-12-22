import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { JsonLd, siteUrl } from "./geo-seo-blocks";
import { priceRows } from "@/server/queries/geo-seo";
import { priceStats } from "@/lib/price-stats";
import { yerelRehber, type RehberGirdi, type YerelRehber } from "@/lib/yerel-rehber";
import { TUIK_YIL, type CityMarriage, type DistrictMarriage } from "@/lib/tuik";

type TreeNode = { id: string; slug: string; name: string; children: { id: string; slug: string; name: string }[] };

/** Rehber için gereken firma sayısı ve fiyat verisini yükleyip yazıyı kurar (sunucu tarafı). */
export async function loadPlaceGuide(input: {
  kind: "city" | "district";
  city: { id: number; name: string; slug: string; region: string | null };
  district?: { id: number; name: string; slug: string };
  tree: TreeNode[];
  counts: Map<string, number>;
  firmTotal: number;
  m: CityMarriage;
  d?: DistrictMarriage | null;
  districtNames: Map<string, string>;
}): Promise<YerelRehber | null> {
  const { kind, city, district, tree, counts, m, d } = input;
  if (kind === "district" && !d) return null;
  const idOf = new Map<string, string>();
  for (const p of tree) {
    idOf.set(p.slug, p.id);
    for (const c of p.children) idOf.set(c.slug, c.id);
  }
  const ids = (...slugs: string[]) => slugs.map((s) => idOf.get(s)).filter((x): x is string => !!x);
  const load = async (...slugs: string[]) => priceStats(await priceRows(ids(...slugs), city.id, district?.id));
  const [salon, gelinlik, kuafor, fotograf] = await Promise.all([
    load("dugun-salonlari", "davet-salonu"),
    load("gelinlik"),
    load("kuafor", "makyaj"),
    load("fotograf-ve-video"),
  ]);
  const firms: Record<string, number> = {};
  for (const p of tree) firms[p.slug] = counts.get(p.id) ?? 0;
  const girdi: RehberGirdi = {
    kind,
    name: district?.name ?? city.name,
    slug: district?.slug ?? city.slug,
    cityName: city.name,
    citySlug: city.slug,
    region: city.region,
    m,
    d,
    firms,
    firmTotal: input.firmTotal,
    prices: { salon, gelinlik, kuafor, fotograf },
    digerIlceler: m.topDistricts
      .filter((x) => x.slug !== district?.slug)
      .map((x) => ({ slug: x.slug, n: x.n, name: input.districtNames.get(x.slug) ?? "" }))
      .filter((x) => x.name),
    ilceSayisi: input.districtNames.size,
  };
  return yerelRehber(girdi);
}

/** İl/ilçe sayfasındaki "Düğün rehberi" yazısı + Article yapılandırılmış verisi. */
export function PlaceGuide({ g, path }: { g: YerelRehber; path: string }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.baslik,
    inLanguage: "tr-TR",
    mainEntityOfPage: siteUrl(path),
    publisher: { "@type": "Organization", name: "DüğünOS" },
    articleSection: g.bolumler.map((b) => b.baslik),
  };
  return (
    <Card className="p-5 sm:p-8">
      <JsonLd data={ld} />
      <article className="mx-auto max-w-3xl">
        <h2 className="flex items-center gap-2 font-display text-3xl font-semibold text-plum">
          <Icon name="FileText" className="size-6 text-brand" />
          {g.baslik}
        </h2>
        <nav aria-label="İçindekiler" className="mt-4 rounded-xl bg-ivory p-4 text-sm ring-1 ring-line">
          <p className="mb-2 font-semibold text-ink">İçindekiler</p>
          <ol className="list-decimal space-y-1 pl-5 text-muted">
            {g.bolumler.map((b) => (
              <li key={b.id}><a href={`#rehber-${b.id}`} className="hover:text-brand">{b.baslik}</a></li>
            ))}
          </ol>
        </nav>
        {g.bolumler.map((b) => (
          <section key={b.id} id={`rehber-${b.id}`} className="mt-8 scroll-mt-24">
            <h3 className="font-display text-2xl font-semibold text-plum">{b.baslik}</h3>
            {b.paragraflar.map((p, i) => (
              <p key={i} className="mt-3 leading-7 text-ink/90">{p}</p>
            ))}
            {b.maddeler && (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-7 text-ink/90">
                {b.maddeler.map((x, i) => <li key={i}>{x}</li>)}
              </ul>
            )}
            {b.baglantilar && b.baglantilar.length > 0 && (
              <p className="mt-3 flex flex-wrap gap-2 text-sm">
                {b.baglantilar.map((l) => (
                  <Link key={l.href} href={l.href} className="rounded-full bg-powder-50 px-3 py-1 text-plum hover:bg-powder">{l.label}</Link>
                ))}
              </p>
            )}
          </section>
        ))}
        <p className="mt-8 text-xs leading-5 text-muted">
          Bu rehberdeki sayılar TÜİK Evlenme İstatistikleri ve Adrese Dayalı Nüfus Kayıt Sistemi ({TUIK_YIL}) ile {"DüğünOS'taki"} doğrulanmış işletmelerin kendi girdiği bilgilerden anlık olarak hazırlanır. Fiyat aralıkları yalnızca en az üç işletmenin fiyat girdiği durumlarda gösterilir.
        </p>
      </article>
    </Card>
  );
}
