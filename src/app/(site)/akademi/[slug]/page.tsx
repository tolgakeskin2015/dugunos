import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ACADEMY, ACADEMY_CATEGORIES, academyReadingMinutes, getAcademyArticle, relatedAcademy, type AcademyArticle } from "@/content/akademi";
import { ContentPage, getPublishedPage } from "@/components/public/content-page";
import { AcademyGrid, BusinessCtaBox } from "@/components/public/academy";
import { JsonLd } from "@/components/public/guide";
import { Breadcrumbs } from "@/components/public/listing";
import { Markdown, tableOfContents } from "@/components/public/markdown";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";

type P = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ACADEMY.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const a = getAcademyArticle(slug);
  if (a) {
    return {
      title: a.metaTitle,
      description: a.description,
      alternates: { canonical: `/akademi/${a.slug}` },
      openGraph: { type: "article", title: a.metaTitle, description: a.description, url: `/akademi/${a.slug}`, images: [{ url: a.image }], publishedTime: a.published, modifiedTime: a.updated, section: "DüğünOS Akademi" },
      twitter: { card: "summary_large_image", title: a.metaTitle, description: a.description, images: [a.image] },
    };
  }
  const p = await getPublishedPage("akademi", slug);
  if (!p) return {};
  return { title: p.metaTitle ?? p.title, description: p.metaDescription ?? p.excerpt ?? undefined, alternates: { canonical: `/akademi/${p.slug}` } };
}

export default async function Page({ params }: P) {
  const { slug } = await params;
  const a = getAcademyArticle(slug);
  if (a) return <AcademyArticleView a={a} />;
  // Yöneticinin panelden eklediği akademi yazıları
  const p = await getPublishedPage("akademi", slug);
  if (!p) notFound();
  return <ContentPage page={p} crumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Akademi", href: "/akademi" }]} />;
}

function AcademyArticleView({ a }: { a: AcademyArticle }) {
  const toc = tableOfContents(a.body);
  const related = relatedAcademy(a, 3);
  const minutes = academyReadingMinutes(a);
  const cat = ACADEMY_CATEGORIES[a.category];
  const base = env.APP_URL;
  const url = `${base}/akademi/${a.slug}`;
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            image: [`${base}${a.image}`],
            datePublished: a.published,
            dateModified: a.updated,
            inLanguage: "tr-TR",
            articleSection: cat.label,
            keywords: a.keywords.join(", "),
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            author: { "@type": "Organization", name: "DüğünOS Editör Ekibi", url: base },
            publisher: { "@type": "Organization", name: "DüğünOS", url: base },
          },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Akademi", href: "/akademi" }, { label: a.title }]} />

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0 space-y-6">
          <header className="space-y-4">
            <Link href={`/akademi#${a.category}`}><Badge>{cat.label}</Badge></Link>
            <h1 className="font-display text-3xl leading-tight font-semibold text-plum sm:text-4xl">{a.title}</h1>
            <p className="text-lg text-muted">{a.excerpt}</p>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              <span>DüğünOS Editör Ekibi</span>
              <span className="inline-flex items-center gap-1"><Icon name="Calendar" className="size-4" />Güncelleme: <time dateTime={a.updated}>{formatDate(a.updated)}</time></span>
              <span className="inline-flex items-center gap-1"><Icon name="Clock" className="size-4" />{minutes} dk okuma</span>
            </p>
          </header>

          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-powder-50">
            <Image src={a.image} alt={a.title} fill priority sizes="(min-width: 1024px) 860px, 100vw" className="object-cover" />
          </div>

          {toc.length > 2 && (
            <details className="rounded-2xl border border-line bg-white p-4 lg:hidden" open>
              <summary className="cursor-pointer font-semibold text-plum">Bu yazıda</summary>
              <TocList toc={toc} />
            </details>
          )}

          <div className="text-[17px]"><Markdown source={a.body} /></div>

          {a.sources && a.sources.length > 0 && (
            <Card className="p-5 text-sm">
              <p className="font-semibold text-plum">Resmî kaynaklar</p>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {a.sources.map((s) => <li key={s.href}><a href={s.href} rel="noopener nofollow" target="_blank" className="text-brand underline">{s.label}</a></li>)}
              </ul>
              <p className="mt-2 text-muted">Bu yazı genel bilgilendirme amaçlıdır ve hukuki danışmanlık yerine geçmez. Bilgiler {formatDate(a.updated)} itibarıyla derlenmiştir; işlem yapmadan önce güncel mevzuatı ve uzman görüşünü kontrol edin.</p>
            </Card>
          )}

          <section aria-labelledby="sss" className="space-y-3">
            <h2 id="sss" className="scroll-mt-24 font-display text-2xl font-semibold text-plum">Sık sorulan sorular</h2>
            <div className="divide-y divide-line rounded-2xl border border-line bg-white">
              {a.faq.map((f) => (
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

          {a.panel.length > 0 && (
            <section aria-labelledby="panelde" className="space-y-3">
              <h2 id="panelde" className="font-display text-2xl font-semibold text-plum">İşletme panelinde</h2>
              <div className="flex flex-wrap gap-2">
                {a.panel.map((s) => (
                  <Link key={s.href} href={s.href} rel="nofollow" className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink ring-1 ring-line hover:text-brand hover:ring-brand">
                    {s.label} <Icon name="ArrowRight" className="size-3.5" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          <BusinessCtaBox />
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
              <p className="font-semibold text-plum">{cat.label}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {ACADEMY.filter((x) => x.category === a.category && x.slug !== a.slug).map((x) => (
                  <li key={x.slug}><Link href={`/akademi/${x.slug}`} className="text-muted hover:text-brand">{x.title}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="ilgili" className="mt-12 space-y-4">
          <h2 id="ilgili" className="font-display text-2xl font-semibold text-plum">İlgili yazılar</h2>
          <AcademyGrid items={related} />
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
