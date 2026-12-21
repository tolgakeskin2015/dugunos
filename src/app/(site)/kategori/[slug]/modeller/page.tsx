import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/public/listing";
import { FaqSection, JsonLd, siteUrl } from "@/components/public/geo-seo-blocks";
import { ModelCard, OfferedModels, SelectionTips, modelCountKey, modelHref } from "@/components/public/model-guide";
import { GuideGrid } from "@/components/public/guide";
import { ButtonLink } from "@/components/ui/button";
import { modellerFor, tumModeller } from "@/content/modeller";
import { getGuide } from "@/content/rehber";
import { getCategoryBySlug, getCategoryTree } from "@/server/queries/public";
import { offeredCounts } from "@/server/queries/kategori-icerik";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const k = modellerFor(slug);
  if (!k) return {};
  const names = tumModeller(k).slice(0, 4).map((m) => m.ad.toLocaleLowerCase("tr")).join(", ");
  return {
    title: `${k.baslik}: Rehber ve Seçim İpuçları`,
    description: `${k.baslik} rehberi: ${names} ve daha fazlası. Hangi model kime yakışır, seçerken nelere dikkat edilir; modeli sunan doğrulanmış işletmeler.`,
    alternates: { canonical: `/kategori/${slug}/modeller` },
  };
}

async function categoryIdsFor(slug: string) {
  const cat = await getCategoryBySlug(slug);
  if (!cat) return null;
  const tree = await getCategoryTree();
  const node = tree.find((t) => t.id === cat.id);
  return { cat, ids: node ? [node.id, ...node.children.map((c) => c.id)] : [cat.id] };
}

export default async function ModelHub({ params }: P) {
  const { slug } = await params;
  const k = modellerFor(slug);
  if (!k) notFound();
  const c = await categoryIdsFor(slug);
  if (!c) notFound();
  const offered = await offeredCounts(c.ids.join(","));
  const guideSlugs = [...new Set(tumModeller(k).map((m) => m.rehber).filter((s): s is string => Boolean(s)))];
  const guides = guideSlugs.map((s) => getGuide(s)).filter((g): g is NonNullable<ReturnType<typeof getGuide>> => Boolean(g)).slice(0, 6);
  const all = tumModeller(k);
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: k.baslik,
    itemListElement: all.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.ad, url: siteUrl(modelHref(k, m)) })),
  };
  return (
    <div className="mx-auto max-w-[1400px] space-y-10 px-4 py-8 sm:px-6 lg:px-10">
      <JsonLd data={ld} />
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Kategoriler", href: "/kategoriler" }, { label: c.cat.name, href: `/kategori/${slug}` }, { label: k.baslik }]} />
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-semibold text-plum">{k.baslik}</h1>
          <p className="mt-3 text-[17px] leading-7 text-ink/80">{k.ozet}</p>
        </div>
        <nav aria-label="Bölümler" className="flex flex-wrap gap-2">
          {k.gruplar.map((g, i) => (
            <a key={g.baslik} href={`#grup-${i}`} className="rounded-full bg-white px-3 py-1.5 text-sm text-ink ring-1 ring-line hover:text-brand">{g.baslik}</a>
          ))}
          {k.secim && <a href="#secim" className="rounded-full bg-white px-3 py-1.5 text-sm text-ink ring-1 ring-line hover:text-brand">{k.secim.baslik}</a>}
        </nav>
      </div>

      <OfferedModels k={k} counts={offered.counts} total={offered.total} />

      {k.gruplar.map((g, i) => (
        <section key={g.baslik} id={`grup-${i}`} aria-labelledby={`grup-${i}-h`} className="scroll-mt-24 space-y-4">
          <div>
            <h2 id={`grup-${i}-h`} className="font-display text-2xl font-semibold text-plum">{g.baslik}</h2>
            {g.aciklama && <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">{g.aciklama}</p>}
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {g.modeller.map((m) => {
              const key = modelCountKey(m);
              return <ModelCard key={m.slug} k={k} m={m} count={key ? offered.counts.get(key) : null} />;
            })}
          </div>
        </section>
      ))}

      <SelectionTips k={k} />

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-powder/60 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-semibold text-plum">Beğendiğiniz modeli sunan işletmelerden teklif alın</h2>
          <p className="mt-1 text-sm text-ink/80">Ücretsiz hesabınızla tarih ve beklentinizi yazın; doğrulanmış işletmelerden gelen teklifleri tek ekranda karşılaştırın.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href={`/kategori/${slug}`}>{c.cat.name} işletmeleri</ButtonLink>
          <ButtonLink href="/stil-testi" variant="outline">Stil testini çöz</ButtonLink>
        </div>
      </section>

      {guides.length > 0 && (
        <section aria-labelledby="model-rehber" className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="model-rehber" className="font-display text-2xl font-semibold text-plum">Ayrıntılı rehberler</h2>
            <Link href="/rehber" className="shrink-0 text-sm font-semibold text-brand hover:underline">Tüm rehberler</Link>
          </div>
          <GuideGrid items={guides} />
        </section>
      )}

      <FaqSection title={`${k.baslik} hakkında sık sorulan sorular`} items={k.sss} />
    </div>
  );
}
