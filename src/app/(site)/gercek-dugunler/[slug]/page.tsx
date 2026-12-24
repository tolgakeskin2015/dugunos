import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { DemoBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Breadcrumbs } from "@/components/public/listing";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";
import { STYLE_TAGS, isStyleTag } from "@/lib/styles";
import { getPublishedRealWedding } from "@/server/queries/real-weddings";
import { shareImage } from "@/lib/share-image";
import { mediaImg } from "@/lib/media-variants";

type P = { params: Promise<{ slug: string }> };
const load = cache(getPublishedRealWedding);

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const r = await load((await params).slug);
  if (!r) return { title: "Hikâye bulunamadı" };
  return {
    title: `${r.rw.title} – Gerçek Düğün`,
    description: r.rw.story.slice(0, 160),
    alternates: { canonical: `/gercek-dugunler/${r.rw.slug}` },
    ...shareImage(r.rw.coverMediaId),
    robots: r.coupleIsDemo ? { index: false } : undefined,
  };
}

export default async function RealWeddingPage({ params }: P) {
  const r = await load((await params).slug);
  if (!r) notFound();
  const { rw, city, photos, vendors } = r;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: rw.title,
    datePublished: rw.publishedAt?.toISOString(),
    image: photos.slice(0, 3).map((p) => `${env.APP_URL}/api/v1/media/${p.mediaId}`),
    publisher: { "@type": "Organization", name: "DüğünOS" },
    mentions: vendors.map((v) => ({ "@type": "LocalBusiness", name: v.name, url: `${env.APP_URL}/firma/${v.slug}` })),
  };
  return (
    <article className="mx-auto max-w-[1100px] space-y-6 px-4 py-8 sm:px-6">
      {!r.coupleIsDemo && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Gerçek Düğünler", href: "/gercek-dugunler" }, { label: rw.title }]} />
      <header>
        <p className="text-sm text-muted">{[city?.name, rw.weddingDate ? formatDate(rw.weddingDate, { month: "long", year: "numeric" }) : null, rw.guestCount ? `${rw.guestCount} misafir` : null].filter(Boolean).join(" · ")} {r.coupleIsDemo && <DemoBadge />}</p>
        <h1 className="mt-1 font-display text-4xl font-semibold text-plum sm:text-5xl">{rw.title}</h1>
        {rw.styleTags.length > 0 && <p className="mt-3 flex flex-wrap gap-2">{rw.styleTags.filter(isStyleTag).map((t) => <span key={t} className="rounded-full bg-powder-50 px-3 py-1 text-sm text-brand">{STYLE_TAGS[t]}</span>)}</p>}
      </header>
      {photos[0] && (
        // eslint-disable-next-line @next/next/no-img-element
        <img {...mediaImg(rw.coverMediaId ?? photos[0].mediaId, "(min-width: 1200px) 1100px, 100vw")} alt={rw.title} className="max-h-[560px] w-full rounded-3xl object-cover" />
      )}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <div className="whitespace-pre-line text-lg leading-relaxed text-ink/85">{rw.story}</div>
          {photos.length > 1 && (
            <div className="columns-1 gap-3 sm:columns-2">
              {photos.map((p) => (
                <figure key={p.id} className="mb-3 break-inside-avoid">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...mediaImg(p.mediaId, "(min-width: 768px) 380px, 50vw")} alt={p.caption ?? ""} loading="lazy" className="w-full rounded-2xl" />
                  {p.caption && <figcaption className="mt-1 text-sm text-muted">{p.caption}</figcaption>}
                </figure>
              ))}
            </div>
          )}
        </div>
        <aside className="space-y-4">
          <Card>
            <CardHeader title="Çalıştıkları firmalar" icon="Store" />
            <div className="px-5 pb-5">
              {vendors.length ? (
                <ul className="space-y-2">
                  {vendors.map((v) => (
                    <li key={v.slug}><Link href={`/firma/${v.slug}`} className="font-medium text-brand hover:underline">{v.name}</Link><p className="text-xs text-muted">{v.category}</p></li>
                  ))}
                </ul>
              ) : <p className="text-sm text-muted">Bu hikâyede firma etiketi yok.</p>}
              <p className="mt-3 flex items-start gap-1.5 text-xs text-muted"><Icon name="ShieldCheck" className="mt-0.5 size-4 shrink-0 text-success" />Etiketler, çiftin DüğünOS üzerindeki kesinleşmiş rezervasyonlarından gelir.</p>
            </div>
          </Card>
          <Card className="p-5 text-sm">
            <p className="font-semibold text-ink">Siz de planlamaya başlayın</p>
            <p className="mt-1 text-muted">Ücretsiz planlama araçları, doğrulanmış firmalar ve gizli tekliflerle.</p>
            <Link href="/kayit/cift" className="mt-3 inline-flex h-9 items-center rounded-full brand-gradient px-4 text-sm font-semibold text-white">Ücretsiz başla</Link>
          </Card>
        </aside>
      </div>
    </article>
  );
}
