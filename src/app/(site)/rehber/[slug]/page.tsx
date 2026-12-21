import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AUDIENCES, GUIDES, TOPICS, getGuide, guidesFor, guidesForTopic, isAudience, isTopic, readingMinutes, relatedGuides, type Guide } from "@/content/rehber";
import { ContentPage, getPublishedPage } from "@/components/public/content-page";
import { Breadcrumbs } from "@/components/public/listing";
import { Markdown, tableOfContents } from "@/components/public/markdown";
import { AudienceTabs, GuideGrid, JsonLd, PlanCtaBox } from "@/components/public/guide";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...Object.keys(AUDIENCES), ...Object.keys(TOPICS), ...GUIDES.map((g) => g.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  if (isAudience(slug) || isTopic(slug)) {
    const a = isAudience(slug) ? AUDIENCES[slug] : TOPICS[slug];
    return { title: `${a.title}: Evlilik Hazırlığı İçin Rehberler`, description: a.description, alternates: { canonical: `/rehber/${slug}` }, openGraph: { title: a.title, description: a.description, url: `/rehber/${slug}` } };
  }
  const g = getGuide(slug);
  if (g) {
    return {
      title: g.metaTitle ?? g.title,
      description: g.description,
      alternates: { canonical: `/rehber/${g.slug}` },
      openGraph: { type: "article", title: g.metaTitle ?? g.title, description: g.description, url: `/rehber/${g.slug}`, images: [{ url: g.image }], publishedTime: g.published, modifiedTime: g.updated, section: AUDIENCES[g.audience].title },
      twitter: { card: "summary_large_image", title: g.metaTitle ?? g.title, description: g.description, images: [g.image] },
    };
  }
  const p = await getPublishedPage("rehber", slug);
  if (!p) return {};
  return { title: p.metaTitle ?? p.title, description: p.metaDescription ?? p.excerpt ?? undefined, alternates: { canonical: `/rehber/${p.slug}` } };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  if (isAudience(slug)) return <Hub info={AUDIENCES[slug]} items={guidesFor(slug)} />;
  if (isTopic(slug)) return <Hub info={TOPICS[slug]} items={guidesForTopic(slug)} />;
  const g = getGuide(slug);
  if (g) return <GuideArticle g={g} />;
  // Yöneticinin panelden eklediği rehber yazıları
  const p = await getPublishedPage("rehber", slug);
  if (!p) notFound();
  return <ContentPage page={p} crumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Rehber", href: "/rehber" }]} />;
}

function Hub({ info: a, items }: { info: { slug: string; title: string; description: string; intro: string }; items: Guide[] }) {
  const base = env.APP_URL;
  return (
    <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-8 sm:px-6">
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "CollectionPage", name: a.title, description: a.description, url: `${base}/rehber/${a.slug}`, mainEntity: { "@type": "ItemList", itemListElement: items.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: `${base}/rehber/${g.slug}`, name: g.title })) } },
          breadcrumbLd([{ name: "Ana Sayfa", url: base }, { name: "Rehber", url: `${base}/rehber` }, { name: a.title }]),
        ]}
      />
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Rehber", href: "/rehber" }, { label: a.title }]} />
        <h1 className="font-display text-4xl font-semibold text-plum">{a.title}</h1>
        <p className="max-w-3xl text-muted">{a.intro}</p>
        <AudienceTabs active={a.slug} />
      </div>
      <GuideGrid items={items} priorityFirst />
      <PlanCtaBox />
    </div>
  );
}

function breadcrumbLd(items: { name: string; url?: string }[]) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, ...(it.url ? { item: it.url } : {}) })) };
}

function GuideArticle({ g }: { g: Guide }) {
  const a = AUDIENCES[g.audience];
  const toc = tableOfContents(g.body);
  const related = relatedGuides(g, 3);
  const minutes = readingMinutes(g);
  const base = env.APP_URL;
  const url = `${base}/rehber/${g.slug}`;
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.title,
            description: g.description,
            image: [`${base}${g.image}`],
            datePublished: g.published,
            dateModified: g.updated,
            inLanguage: "tr-TR",
            articleSection: a.title,
            keywords: g.keywords.join(", "),
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            author: { "@type": "Organization", name: "DüğünOS Editör Ekibi", url: base },
            publisher: { "@type": "Organization", name: "DüğünOS", url: base },
          },
          breadcrumbLd([{ name: "Ana Sayfa", url: base }, { name: "Rehber", url: `${base}/rehber` }, { name: a.title, url: `${base}/rehber/${a.slug}` }, { name: g.title }]),
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Rehber", href: "/rehber" }, { label: a.title, href: `/rehber/${a.slug}` }, { label: g.title }]} />

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0 space-y-6">
          <header className="space-y-4">
            <Link href={`/rehber/${a.slug}`}><Badge>{a.title}</Badge></Link>
            <h1 className="font-display text-3xl leading-tight font-semibold text-plum sm:text-4xl">{g.title}</h1>
            <p className="text-lg text-muted">{g.excerpt}</p>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              <span>DüğünOS Editör Ekibi</span>
              <span className="inline-flex items-center gap-1"><Icon name="Calendar" className="size-4" />Güncelleme: <time dateTime={g.updated}>{formatDate(g.updated)}</time></span>
              <span className="inline-flex items-center gap-1"><Icon name="Clock" className="size-4" />{minutes} dk okuma</span>
            </p>
          </header>

          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-powder-50">
            <Image src={g.image} alt={g.title} fill priority sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />
          </div>

          {toc.length > 2 && (
            <details className="rounded-2xl border border-line bg-white p-4 lg:hidden" open>
              <summary className="cursor-pointer font-semibold text-plum">Bu yazıda</summary>
              <TocList toc={toc} />
            </details>
          )}

          <div className="text-[17px]"><Markdown source={g.body} /></div>

          {g.sources && g.sources.length > 0 && (
            <Card className="p-5 text-sm">
              <p className="font-semibold text-plum">Resmî kaynaklar</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {g.sources.map((s) => <li key={s.href}><a href={s.href} rel="noopener nofollow" target="_blank" className="text-brand underline">{s.label}</a></li>)}
              </ul>
              <p className="mt-2 text-muted">Bilgiler {formatDate(g.updated)} itibarıyla derlenmiştir; işlem yapmadan önce ilgili kurumdan güncel bilgiyi teyit edin.</p>
            </Card>
          )}

          <section aria-labelledby="sss" className="space-y-3">
            <h2 id="sss" className="scroll-mt-24 font-display text-2xl font-semibold text-plum">Sık sorulan sorular</h2>
            <div className="divide-y divide-line rounded-2xl border border-line bg-white">
              {g.faq.map((f) => (
                <details key={f.q} className="group p-4">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-semibold text-ink">
                    <h3 className="text-base">{f.q}</h3>
                    <Icon name="ChevronDown" className="mt-0.5 size-5 shrink-0 text-muted transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-2 text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {g.services.length > 0 && (
            <section aria-labelledby="hizmetler" className="space-y-3">
              <h2 id="hizmetler" className="font-display text-2xl font-semibold text-plum">Bu rehberle ilgili hizmetler</h2>
              <div className="flex flex-wrap gap-2">
                {g.services.map((s) => (
                  <Link key={s.href} href={s.href} className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink ring-1 ring-line hover:text-brand hover:ring-brand">
                    {s.label} <Icon name="ArrowRight" className="size-3.5" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <PlanCtaBox />
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            {toc.length > 2 && (
              <nav aria-label="İçindekiler" className="rounded-2xl border border-line bg-white p-5">
                <p className="font-semibold text-plum">Bu yazıda</p>
                <TocList toc={toc} />
              </nav>
            )}
            <div className="rounded-2xl border border-line bg-white p-5">
              <p className="font-semibold text-plum">{a.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {/* Tümü listelenmez: yüzlerce bağlantı her yazıyı megabaytlarca büyütüp telefonda yavaşlatıyordu */}
                {guidesFor(g.audience).filter((x) => x.slug !== g.slug).slice(0, 12).map((x) => (
                  <li key={x.slug}><Link href={`/rehber/${x.slug}`} className="text-muted hover:text-brand">{x.title}</Link></li>
                ))}
              </ul>
              <Link href={`/rehber/${g.audience}`} className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">Tümünü gör</Link>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="ilgili" className="mt-12 space-y-4">
          <h2 id="ilgili" className="font-display text-2xl font-semibold text-plum">İlgili rehberler</h2>
          <GuideGrid items={related} />
        </section>
      )}
    </div>
  );
}

function TocList({ toc }: { toc: { id: string; label: string }[] }) {
  return (
    <ol className="mt-3 space-y-2 text-sm">
      {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-muted hover:text-brand">{t.label}</a></li>)}
      <li><a href="#sss" className="text-muted hover:text-brand">Sık sorulan sorular</a></li>
    </ol>
  );
}
