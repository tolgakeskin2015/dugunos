import type { Metadata } from "next";
import Link from "next/link";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { contentPages } from "@/db/schema";
import { AUDIENCES, TOPICS, guidesFor, guidesForTopic } from "@/content/rehber";
import { Breadcrumbs } from "@/components/public/listing";
import { AudienceTabs, GuideGrid, JsonLd, PlanCtaBox } from "@/components/public/guide";
import { Card } from "@/components/ui/card";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  title: "Düğün Rehberi: Gelin ve Damat İçin Evlilik Hazırlık Yazıları",
  description: "Gelinlik ve damatlık seçimi, kız isteme, nikâh belgeleri, düğün hazırlık listesi, bütçe, çeyiz listesi ve balayı: gelin ve damat adayları için kapsamlı düğün rehberi.",
  alternates: { canonical: "/rehber" },
  openGraph: { title: "DüğünOS Düğün Rehberi", description: "Gelin ve damat adayları için adım adım evlilik hazırlık rehberleri.", url: "/rehber", type: "website" },
};

export default async function GuideHub() {
  // Yöneticinin panelden eklediği "Rehber" bölümündeki yazılar da listelenir
  const extra = await db.select({ slug: contentPages.slug, title: contentPages.title, excerpt: contentPages.excerpt }).from(contentPages).where(and(eq(contentPages.section, "rehber"), eq(contentPages.isPublished, true))).orderBy(desc(contentPages.publishedAt));
  const base = env.APP_URL;
  return (
    <div className="mx-auto max-w-[1200px] space-y-10 px-4 py-8 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "DüğünOS Düğün Rehberi",
          url: `${base}/rehber`,
          mainEntity: { "@type": "ItemList", itemListElement: (Object.keys(AUDIENCES) as (keyof typeof AUDIENCES)[]).flatMap((a) => guidesFor(a).slice(0, 9)).map((g, i) => ({ "@type": "ListItem", position: i + 1, url: `${base}/rehber/${g.slug}`, name: g.title })) },
        }}
      />
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Rehber" }]} />
        <h1 className="font-display text-4xl font-semibold text-plum">Düğün Rehberi</h1>
        <p className="max-w-3xl text-muted">Gelin ve damat adayları için evlilik hazırlığının her adımı: kız istemeden nikâh belgelerine, gelinlikten balayına kadar sade, güncel ve uygulanabilir rehberler.</p>
        <AudienceTabs />
      </div>
      {(Object.keys(AUDIENCES) as (keyof typeof AUDIENCES)[]).map((a, idx) => (
        <section key={a} aria-labelledby={`bolum-${a}`} className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id={`bolum-${a}`} className="font-display text-2xl font-semibold text-plum">{AUDIENCES[a].title}</h2>
            <Link href={`/rehber/${a}`} className="shrink-0 text-sm font-semibold text-brand hover:underline">Tümünü gör</Link>
          </div>
          {/* Ana rehber sayfası her bölümden ilk 9 yazıyı gösterir; tamamı "Tümünü gör" sayfasında */}
          <GuideGrid items={guidesFor(a).slice(0, 9)} priorityFirst={idx === 0} />
        </section>
      ))}
      <section aria-labelledby="konular" className="space-y-4">
        <h2 id="konular" className="font-display text-2xl font-semibold text-plum">Konulara göre</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {Object.values(TOPICS).map((t) => (
            <Link key={t.slug} href={`/rehber/${t.slug}`}>
              <Card className="h-full p-5 hover:shadow-[var(--shadow-card)]">
                <h3 className="font-semibold text-ink">{t.title}</h3>
                <p className="mt-1 text-sm text-muted">{t.description}</p>
                <p className="mt-3 text-sm font-semibold text-brand">{guidesForTopic(t.slug as keyof typeof TOPICS).length} rehber</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
      {extra.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-plum">Diğer yazılar</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {extra.map((p) => (
              <Link key={p.slug} href={`/rehber/${p.slug}`}><Card className="h-full p-5 hover:shadow-[var(--shadow-card)]"><h3 className="font-semibold text-ink">{p.title}</h3>{p.excerpt && <p className="mt-1 text-sm text-muted">{p.excerpt}</p>}</Card></Link>
            ))}
          </div>
        </section>
      )}
      <PlanCtaBox />
    </div>
  );
}
