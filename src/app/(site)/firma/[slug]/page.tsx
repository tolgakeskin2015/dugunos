import Link from "next/link";
import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { and, asc, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { DemoBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { ActionForm, Field, FormAlert, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { reportBusiness } from "@/server/actions/trust";
import { firmMetaDescription } from "@/lib/firm-meta";
import { BUSINESS_REPORT_REASONS } from "@/lib/trust";
import { Breadcrumbs } from "@/components/public/listing";
import { env, isDemoEnv } from "@/lib/env";
import { ReviewItem, ReviewSummary } from "@/components/reviews/review-ui";
import { getReviewSummary, listPublishedReviews } from "@/server/queries/reviews";
import { QuoteRequestForm } from "@/components/quotes/request-form";
import { FavoriteButton } from "@/components/search/result-card";
import { formatTRY } from "@/lib/money";
import { PackageCard } from "@/components/public/package-card";
import { formatMoney } from "@/lib/package-kinds";
import { PRICE_SUFFIX, PRICING_MODELS } from "@/lib/catalog";
import { listPublicPackages, listPublicServices } from "@/server/queries/catalog";
import { favoriteModelIds, listPublicModels } from "@/server/queries/models";
import { ModelCard } from "@/components/public/model-card";
import { getPublicPartners } from "@/server/queries/business";
import { businessResponseHours } from "@/server/queries/search";
import { getViewer, hasCoupleScope, loadCoupleContext } from "@/server/authz";
import { getCities } from "@/server/queries/public";
import { liveDealsForBusiness } from "@/server/queries/deals";
import { DealCard } from "@/components/public/deal-card";
import { RealWeddingCard } from "@/components/public/real-wedding-card";
import { listPublishedRealWeddings } from "@/server/queries/real-weddings";
import { todayISO } from "@/lib/dates";
import { MIN_REVIEWS_FOR_SUMMARY } from "@/server/review-summary";
import { GELINLIK_ATTRIBUTES, STYLE_TAGS, isStyleTag } from "@/lib/styles";
import { businessAvailableOn } from "@/server/queries/search";
import { readVideos, videoEmbedUrl } from "@/lib/video";
import { formatDate } from "@/lib/dates";
import { shareImage } from "@/lib/share-image";
import { firmImageSql } from "@/server/queries/firm-photo";
import { mediaImg } from "@/lib/media-variants";
import { readFirmLinks } from "@/lib/firm-links";
import { FirmLinkList } from "@/components/public/firm-links";

type P = { params: Promise<{ slug: string }>; searchParams?: Promise<{ tarih?: string }> };

const load = cache(async (slug: string) => {
  const [row] = await db
    .select({ b: s.businesses, city: s.cities, district: s.districts, category: s.categories, image: firmImageSql(s.businesses.id) })
    .from(s.businesses)
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.districts, eq(s.districts.id, s.businesses.districtId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(and(eq(s.businesses.slug, slug), isDemoEnv ? undefined : eq(s.businesses.isDemo, false)))
    .limit(1);
  if (!row) return null;
  // Onaylanmamış profil yalnızca firmanın kendi ekibine önizleme olarak açılır
  const preview = row.b.status !== "approved";
  if (preview) {
    const viewer = await getViewer();
    const [member] = viewer ? await db.select({ id: s.businessMembers.id }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, row.b.id), eq(s.businessMembers.userId, viewer.id))).limit(1) : [];
    if (!member) return null;
  }
  const id = row.b.id;
  const [gallery, areas, summary, reviews] = await Promise.all([
    db.select({ id: s.mediaAssets.id }).from(s.mediaAssets).where(and(eq(s.mediaAssets.businessId, id), eq(s.mediaAssets.purpose, "gallery"), eq(s.mediaAssets.accessLevel, "public"), isNull(s.mediaAssets.deletedAt))).orderBy(asc(s.mediaAssets.createdAt)).limit(30),
    db.select({ city: s.cities.name, district: s.districts.name }).from(s.serviceAreas).innerJoin(s.cities, eq(s.cities.id, s.serviceAreas.cityId)).leftJoin(s.districts, eq(s.districts.id, s.serviceAreas.districtId)).where(eq(s.serviceAreas.businessId, id)),
    getReviewSummary(id),
    listPublishedReviews(id, 20),
  ]);
  return { ...row, preview, gallery, areas, rating: summary ? { avg: summary.average, n: summary.count } : null, summary, reviews };
});

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const r = await load((await params).slug);
  if (!r) return { title: "İşletme bulunamadı" };
  return {
    title: `${r.b.displayName} – ${r.category.name}, ${r.district.name}/${r.city.name}`,
    description: firmMetaDescription({ name: r.b.displayName, category: r.category.name, district: r.district.name, city: r.city.name, description: r.b.description }),
    alternates: { canonical: `/firma/${r.b.slug}` },
    ...shareImage(r.image ?? r.b.logoAssetId),
    robots: r.b.isDemo || r.preview ? { index: false } : undefined,
  };
}

export default async function BusinessProfile({ params, searchParams }: P) {
  const r = await load((await params).slug);
  if (!r) notFound();
  const { b, city, district, category } = r;
  const askDate = (await searchParams)?.tarih;
  const validAsk = askDate && /^\d{4}-\d{2}-\d{2}$/.test(askDate) && askDate >= todayISO() && !Number.isNaN(Date.parse(askDate)) ? askDate : null;
  const available = validAsk ? await businessAvailableOn(b.id, validAsk) : null;
  const videos = readVideos(b.settings);
  const links = readFirmLinks(b);
  const viewer = await getViewer();
  const [responseHours, favRow, deals, stories, services, pkgs, models, partners] = await Promise.all([
    businessResponseHours(b.id),
    viewer?.accountType === "couple" ? db.select({ id: s.favorites.id }).from(s.favorites).where(and(eq(s.favorites.userId, viewer.id), eq(s.favorites.targetType, "business"), eq(s.favorites.targetId, b.id))) : Promise.resolve([]),
    liveDealsForBusiness(b.id),
    listPublishedRealWeddings({ businessId: b.id, limit: 4 }),
    listPublicServices(b.id),
    listPublicPackages({ businessId: b.id, limit: 12 }),
    listPublicModels({ businessId: b.id, limit: 12 }),
    getPublicPartners(b.id),
  ]);
  const isFav = favRow.length > 0;
  const modelFavs = models.length && viewer?.accountType === "couple" ? await favoriteModelIds([viewer.id]) : new Set<string>();
  const cc = viewer?.accountType === "couple" ? await loadCoupleContext(viewer) : null;
  const canRequest = Boolean(cc && hasCoupleScope(cc, "offers") && (cc.role === "partner" || cc.canEdit));
  const [cities, project] = canRequest
    ? await Promise.all([getCities(), cc!.projectId ? db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, cc!.projectId)).then((x) => x[0]) : Promise.resolve(undefined)])
    : [[], undefined];
  const livePartners = partners.filter((p) => isDemoEnv || !p.isDemo);
  // Kapak: işletmenin seçtiği galeri fotoğrafı, yoksa ilk galeri fotoğrafı, yoksa bir paket ya da model fotoğrafı
  const heroImg = r.image;
  const hasAbout = Boolean(b.description) || b.styleTags.length > 0 || Object.keys(b.attributes).length > 0;
  const minPkg = pkgs.filter((p) => p.price.amount && p.price.currency === "TRY").sort((a, z) => (a.price.amount ?? 0) - (z.price.amount ?? 0))[0];
  const facts = [
    minPkg ? { label: "Paketler başlangıç", value: formatMoney(minPkg.price.amount!, "TRY") } : b.priceFrom !== null ? { label: "Başlangıç fiyatı", value: formatTRY(b.priceFrom) } : null,
    pkgs.length ? { label: "Yayındaki paket", value: String(pkgs.length) } : services.length ? { label: "Hizmet", value: String(services.length) } : null,
    b.capacity !== null ? { label: "Kapasite", value: `${b.capacity.toLocaleString("tr-TR")} kişi` } : null,
    { label: "Hizmet bölgesi", value: r.areas.length ? `${r.areas.length} bölge` : city.name },
    { label: "Konum", value: `${district.name}, ${city.name}` },
  ].filter((x): x is { label: string; value: string } => Boolean(x)).slice(0, 4);
  const nav = [
    deals.length ? { id: "kampanyalar", label: "Kampanyalar" } : null,
    pkgs.length ? { id: "paketler", label: `Paketler (${pkgs.length})` } : null,
    models.length ? { id: "modeller", label: "Modeller" } : null,
    services.length ? { id: "hizmetler", label: "Hizmetler" } : null,
    hasAbout ? { id: "hakkinda", label: "Hakkında" } : null,
    r.gallery.length ? { id: "galeri", label: `Galeri (${r.gallery.length})` } : null,
    videos.length ? { id: "videolar", label: "Videolar" } : null,
    { id: "yorumlar", label: "Değerlendirmeler" },
    { id: "iletisim", label: "İletişim" },
  ].filter((x): x is { id: string; label: string } => Boolean(x));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: b.displayName,
    description: b.description ?? undefined,
    telephone: b.phone,
    image: heroImg ? `${env.APP_URL}/api/v1/media/${heroImg}` : undefined,
    url: links.find((l) => l.kind === "website")?.url,
    sameAs: links.some((l) => l.kind !== "website") ? links.filter((l) => l.kind !== "website").map((l) => l.url) : undefined,
    address: { "@type": "PostalAddress", streetAddress: b.address, addressLocality: district.name, addressRegion: city.name, addressCountry: "TR" },
    // Yalnızca gerçek, doğrulanmış değerlendirmeler varsa puan bildirilir
    ...(r.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: r.rating.avg.toFixed(1), reviewCount: r.rating.n } } : {}),
  };
  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 pt-8 pb-24 sm:px-6 md:pb-8 lg:px-10">
      {!b.isDemo && !r.preview && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      {r.preview && (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <strong>Önizleme.</strong> Bu sayfayı şu anda yalnızca siz ve ekibiniz görüyor. {b.status === "pending" ? "Başvurunuz onaylanınca herkese açılır." : "Profiliniz şu anda yayında değil."}{" "}
          <Link href="/isletme/ayarlar" className="font-semibold underline">Profili düzenle</Link>
        </p>
      )}
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: city.name, href: `/${city.slug}` }, { label: category.name, href: `/${city.slug}/${category.slug}` }, { label: b.displayName }]} />
      <Card className="overflow-hidden">
        <div className="relative h-36 bg-gradient-to-br from-plum via-plum-800 to-brand sm:h-52">
          {heroImg && (
            // eslint-disable-next-line @next/next/no-img-element
            <img {...mediaImg(heroImg, "(min-width: 1200px) 1160px, 100vw")} alt={`${b.displayName} kapak fotoğrafı`} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
          <div className="absolute top-3 right-3"><FavoriteButton businessId={b.id} active={isFav} canUse={viewer?.accountType === "couple"} loginHref={`/giris?next=/firma/${b.slug}`} /></div>
        </div>
        <div className="flex flex-col gap-5 px-5 pb-5 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:gap-5">
            {b.logoAssetId ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img {...mediaImg(b.logoAssetId, "112px")} alt={`${b.displayName} logosu`} className="relative z-10 -mt-12 size-24 shrink-0 rounded-2xl bg-white object-cover ring-4 ring-white shadow-md sm:-mt-14 sm:size-28" />
            ) : (
              <span className="relative z-10 -mt-12 grid size-24 shrink-0 place-items-center rounded-2xl bg-powder font-display text-4xl font-bold text-brand ring-4 ring-white shadow-md sm:-mt-14 sm:size-28">{b.displayName.slice(0, 1)}</span>
            )}
            <div className="min-w-0 pt-1">
              <h1 className="flex flex-wrap items-center gap-3 font-display text-2xl font-semibold text-plum sm:text-3xl">{b.displayName} {b.isDemo && <DemoBadge />}</h1>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-muted"><span className="inline-flex items-center gap-1"><Icon name={category.icon ?? "Store"} className="size-4 text-brand" />{category.name}</span><span aria-hidden>·</span><span className="inline-flex items-center gap-1"><Icon name="MapPin" className="size-4 text-brand" />{district.name}, {city.name}</span></p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {!r.preview && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-success"><Icon name="ShieldCheck" className="size-3.5" />Belgeleri doğrulanmış</span>}
                {r.rating ? <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 font-semibold text-amber-800"><Icon name="Star" className="size-3.5" />{r.rating.avg.toFixed(1)} · {r.rating.n} değerlendirme</span> : <span className="inline-flex items-center gap-1 rounded-full bg-ivory px-2.5 py-1 text-muted ring-1 ring-line">Henüz değerlendirme yok</span>}
                {responseHours !== null && <span className="inline-flex items-center gap-1 rounded-full bg-powder-50 px-2.5 py-1 text-plum"><Icon name="Clock" className="size-3.5" />Genellikle {responseHours < 1 ? "1 saat içinde" : `${responseHours} saatte`} yanıtlar</span>}
              </div>
            </div>
          </div>
          <div className="hidden shrink-0 gap-2 md:flex">
            <ButtonLink href="#teklif-al"><Icon name="Send" className="size-4" />Teklif al</ButtonLink>
            <ButtonLink href={`tel:${b.phone.replace(/\s/g, "")}`} variant="outline"><Icon name="Phone" className="size-4" />Ara</ButtonLink>
          </div>
        </div>
        {facts.length > 0 && (
          <dl className={`grid grid-cols-2 border-t border-line ${["", "sm:grid-cols-1", "sm:grid-cols-2", "sm:grid-cols-3", "sm:grid-cols-4"][facts.length]}`}>
            {facts.map((f, i) => (
              <div key={f.label} className={`px-5 py-3 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line sm:border-t-0" : ""} ${i > 0 ? "sm:border-l" : ""}`}>
                <dt className="text-xs text-muted">{f.label}</dt>
                <dd className="mt-0.5 truncate text-sm font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Card>
      {nav.length > 1 && (
        <nav aria-label="Bölümler" className="sticky top-16 z-20 -mx-4 overflow-x-auto border-y border-line bg-white/95 px-4 backdrop-blur sm:mx-0 sm:rounded-full sm:border sm:px-2">
          <ul className="flex gap-1 py-1.5 text-sm whitespace-nowrap">
            {nav.map((n) => <li key={n.id}><a href={`#${n.id}`} className="block rounded-full px-3.5 py-1.5 font-medium text-muted hover:bg-powder-50 hover:text-brand">{n.label}</a></li>)}
          </ul>
        </nav>
      )}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          {deals.length > 0 && (
            <Card id="kampanyalar">
              <CardHeader title="Güncel kampanyalar" icon="Tag" />
              <div className="grid gap-3 px-5 pb-5 sm:grid-cols-2">{deals.map((d) => <DealCard key={d.id} d={d} today={todayISO()} />)}</div>
            </Card>
          )}
          {pkgs.length > 0 && (
            <Card id="paketler">
              <CardHeader title="Paketler" icon="Gift" />
              <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2">{pkgs.map((p) => <PackageCard key={p.id} p={p} showBusiness={false} />)}</div>
            </Card>
          )}
          {models.length > 0 && (
            <Card id="modeller">
              <CardHeader title="Modeller" icon="Shirt" action={{ label: "Kataloğu gör", href: `/modeller?kategori=${models[0].attrs.catalog}` }} />
              <div className="grid grid-cols-2 gap-3 px-5 pb-5 md:grid-cols-3">{models.map((m) => <ModelCard key={m.id} m={m} fav={modelFavs.has(m.id)} canFav={viewer?.accountType === "couple"} loginHref={`/giris?next=/firma/${b.slug}%23modeller`} showStore={false} />)}</div>
            </Card>
          )}
          {hasAbout && (
          <Card id="hakkinda">
            <CardHeader title="Hakkında" icon="Info" />
            {b.description && <p className="px-5 pb-5 leading-7 whitespace-pre-line text-ink">{b.description}</p>}
            {(b.styleTags.length > 0 || Object.keys(b.attributes).length > 0) && (
              <div className="space-y-2 border-t border-line px-5 py-4 text-sm">
                {b.styleTags.length > 0 && (
                  <p className="flex flex-wrap items-center gap-1.5"><span className="mr-1 font-medium text-ink">Tarz:</span>
                    {b.styleTags.filter(isStyleTag).map((t) => <Link key={t} href={`/ara?stil=${t}`} className="rounded-full bg-powder-50 px-2.5 py-0.5 text-brand hover:underline">{STYLE_TAGS[t]}</Link>)}
                  </p>
                )}
                {(Object.keys(GELINLIK_ATTRIBUTES) as (keyof typeof GELINLIK_ATTRIBUTES)[]).filter((g) => b.attributes[g]?.length).map((g) => (
                  <p key={g}><span className="mr-1 font-medium text-ink">{GELINLIK_ATTRIBUTES[g].label}:</span>{b.attributes[g].map((v) => (GELINLIK_ATTRIBUTES[g].options as Record<string, string>)[v]).filter(Boolean).join(", ")}</p>
                ))}
              </div>
            )}
          </Card>
          )}
          {services.length > 0 && (
            <Card id="hizmetler">
              <CardHeader title="Hizmetler ve fiyatlar" icon="ListChecks" />
              <ul className="divide-y divide-line px-5 pb-3">
                {services.map((sv) => {
                  const weekend = (sv.priceRules as { kind?: string; amount?: number }[]).find((x) => x.kind === "weekend")?.amount;
                  return (
                    <li key={sv.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-ink">{sv.name}</p>
                        <p className="text-xs text-muted">{sv.category} · {PRICING_MODELS[sv.pricingModel as keyof typeof PRICING_MODELS] ?? ""}{sv.minGuests || sv.maxGuests ? ` · ${sv.minGuests ?? 1}–${sv.maxGuests ?? "∞"} kişi` : ""}</p>
                        {sv.description && <p className="mt-1 text-sm whitespace-pre-line text-ink">{sv.description}</p>}
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-plum">{sv.basePrice ? `${formatTRY(sv.basePrice)}${PRICE_SUFFIX[sv.pricingModel] ?? ""}` : "Teklifle"}</p>
                        {weekend ? <p className="text-xs text-muted">Hafta sonu {formatTRY(weekend)}</p> : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="border-t border-line px-5 py-3 text-xs text-muted">Fiyatlar işletme tarafından girilir; kesin fiyat tarihinize ve isteklerinize göre teklifte netleşir.</p>
            </Card>
          )}
          {r.gallery.length > 0 && (
            <Card id="galeri">
              <CardHeader title="Galeri" icon="Image" />
              <div className="grid grid-cols-2 gap-2 px-5 pb-5 sm:grid-cols-3">
                {r.gallery.map((g, i) => (
                  <a key={g.id} href={`/api/v1/media/${g.id}`} target="_blank" rel="noopener" className="block overflow-hidden rounded-xl focus-visible:ring-2 focus-visible:ring-brand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img {...mediaImg(g.id, "(min-width: 640px) 260px, 50vw")} alt={`${b.displayName} – fotoğraf ${i + 1}`} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover transition hover:scale-[1.02]" />
                  </a>
                ))}
              </div>
            </Card>
          )}
          {videos.length > 0 && (
            <Card id="videolar">
              <CardHeader title="Videolar" icon="Video" />
              <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2">
                {videos.map((v) => (
                  <figure key={`${v.provider}-${v.id}`} className="overflow-hidden rounded-xl bg-ink/5 ring-1 ring-line">
                    <iframe src={videoEmbedUrl(v)} title={v.title || `${b.displayName} videosu`} loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" className="aspect-video w-full" />
                    {v.title && <figcaption className="px-3 py-2 text-sm text-ink">{v.title}</figcaption>}
                  </figure>
                ))}
              </div>
            </Card>
          )}
          {stories.length > 0 && (
            <Card>
              <CardHeader title="Yer aldığı gerçek düğünler" icon="Camera" />
              <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2">{stories.map((r) => <RealWeddingCard key={r.id} r={r} />)}</div>
            </Card>
          )}
          {livePartners.length > 0 && (
            <Card>
              <CardHeader title="Birlikte çalıştığı işletmeler" icon="Handshake" />
              <ul className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
                {livePartners.map((p) => (
                  <li key={p.id}>
                    <Link href={`/firma/${p.slug}`} className="flex items-center gap-3 rounded-xl border border-line p-3 hover:border-brand/40 hover:bg-powder-50">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-powder font-display text-lg font-bold text-brand">{p.name.slice(0, 1)}</span>
                      <span className="min-w-0"><span className="block truncate font-medium text-ink">{p.name}</span><span className="text-xs text-muted">{p.category} · {p.city}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="border-t border-line px-5 py-3 text-xs text-muted">İki işletme de karşılıklı onay verdiğinde listelenir. Ücretli öne çıkarma değildir.</p>
            </Card>
          )}
          <Card id="yorumlar">
            <CardHeader title="Değerlendirmeler" icon="Star" />
            {r.reviews.length === 0 || !r.summary ? (
              <EmptyState compact icon="Star" title="Henüz değerlendirme yok" text="DüğünOS'ta yalnızca hizmeti gerçekten alan ve rezervasyonunu kendi hesabından onaylayan çiftler değerlendirme yazabilir." />
            ) : (
              <div className="px-5 pb-3">
                <ReviewSummary s={r.summary} />
                {b.reviewSummary && r.summary.count >= MIN_REVIEWS_FOR_SUMMARY && (
                  <div className="mt-4 rounded-xl bg-powder-50 p-4">
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-brand"><Icon name="Sparkles" className="size-3.5" /> Yapay zekâ özeti</p>
                    <p className="mt-1 text-sm leading-6 text-ink">{b.reviewSummary}</p>
                    <p className="mt-1 text-xs text-muted">Yayınlanmış doğrulanmış değerlendirmelerden otomatik oluşturuldu; yorumların yerini tutmaz. Firma bu metni değiştiremez.</p>
                  </div>
                )}
                <div className="mt-4 divide-y divide-line border-t border-line">
                  {r.reviews.map((rv) => <ReviewItem key={rv.id} r={rv} businessName={b.displayName} />)}
                </div>
                <p className="pt-3 text-xs text-muted">Değerlendirmeler yalnızca tamamlanmış ve çift tarafından onaylanmış rezervasyonlar için yazılabilir; yayından önce DüğünOS ekibi tarafından denetlenir. İşletmeler değerlendirmeleri silemez veya değiştiremez. <Link href="/yasal/kullanim-kosullari#6-degerlendirme-kurallari" className="underline">Değerlendirme kuralları</Link></p>
              </div>
            )}
          </Card>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <Card id="teklif-al" className="scroll-mt-28 border-t-4 border-t-brand p-5 text-sm">
            <p className="font-display text-xl font-semibold text-plum">Ücretsiz teklif alın</p>
            {canRequest ? (
              <div className="mt-3">
                <QuoteRequestForm
                  tree={[]}
                  cities={cities}
                  businessId={b.id}
                  fixedCategory={category}
                  defaults={{ cityId: project?.cityId ?? city.id, districtId: project?.cityId ? project.districtId : district.id, eventDate: project?.weddingDate, guestCount: project?.guestCount }}
                />
              </div>
            ) : viewer?.accountType === "couple" && !cc ? (
              <div className="mt-2 space-y-3">
                <p className="text-muted">Teklif istemeden önce kısa planınızı oluşturun; eşinizin adını yazmanız yeterli. Sonra buraya dönersiniz.</p>
                <ButtonLink href={`/panel/baslangic?next=/firma/${b.slug}%23teklif-al`} size="sm">Planımı oluştur</ButtonLink>
              </div>
            ) : viewer ? (
              <p className="mt-1 text-muted">Teklif talebini çift hesabıyla oluşturabilirsiniz.</p>
            ) : (
              <div className="mt-2 space-y-3">
                <p className="text-muted">Tarihinizi ve ihtiyacınızı yazın, {b.displayName} size platform üzerinden teklif göndersin. İletişim bilgileriniz siz kabul edene kadar paylaşılmaz.</p>
                <div className="flex flex-wrap gap-2">
                  <ButtonLink href={`/kayit/cift?next=/firma/${b.slug}%23teklif-al`} size="sm">Ücretsiz kayıt ol</ButtonLink>
                  <ButtonLink href={`/giris?next=/firma/${b.slug}%23teklif-al`} size="sm" variant="outline">Giriş yap</ButtonLink>
                </div>
              </div>
            )}
          </Card>
          <Card id="musaitlik" className="scroll-mt-28 p-5 text-sm">
            <p className="flex items-center gap-2 font-display text-lg font-semibold text-plum"><Icon name="CalendarCheck" className="size-5 text-brand" />Tarih müsaitliği</p>
            <form method="get" action={`/firma/${b.slug}#musaitlik`} className="mt-3 flex gap-2">
              <label className="sr-only" htmlFor="musaitlik-tarih">Düğün tarihi</label>
              <input id="musaitlik-tarih" type="date" name="tarih" min={todayISO()} defaultValue={validAsk ?? ""} required className="h-10 min-w-0 flex-1 rounded-xl border border-line bg-white px-3 text-sm text-ink" />
              <button className="h-10 shrink-0 rounded-xl bg-plum px-4 text-sm font-semibold text-white hover:bg-plum-800">Sorgula</button>
            </form>
            {validAsk && (
              <p role="status" className={`mt-3 flex items-start gap-2 rounded-xl px-3 py-2 ${available ? "bg-emerald-50 text-success" : "bg-amber-50 text-amber-900"}`}>
                <Icon name={available ? "CheckCircle2" : "CalendarX"} className="mt-0.5 size-4 shrink-0" />
                <span>{formatDate(validAsk)}: {available ? "işletmenin takviminde müsait görünüyor." : "bu tarih işletmenin takviminde dolu görünüyor. Farklı bir tarih ya da seans için teklif isteyebilirsiniz."}</span>
              </p>
            )}
            <p className="mt-2 text-xs text-muted">Sonuç işletmenin DüğünOS takvimindeki kapalı günler ve kesinleşmiş rezervasyonlara göre hesaplanır; kesin bilgi teklifte netleşir.</p>
          </Card>
          <Card id="iletisim">
            <CardHeader title="İletişim" icon="MapPin" />
            <ul className="space-y-3 px-5 pb-5 text-sm">
              <li className="flex gap-3"><Icon name="MapPin" className="mt-0.5 size-4 shrink-0 text-muted" /><span className="text-ink">{b.address}<span className="block text-xs text-muted">{district.name}, {city.name}</span></span></li>
              <li className="flex gap-3"><Icon name="Phone" className="mt-0.5 size-4 shrink-0 text-muted" /><a href={`tel:${b.phone.replace(/\s/g, "")}`} className="font-medium text-ink hover:text-brand">{b.phone}</a></li>
              <li className="flex gap-3"><Icon name="Mail" className="mt-0.5 size-4 shrink-0 text-muted" /><a href={`mailto:${b.email}`} className="truncate text-ink hover:text-brand">{b.email}</a></li>
            </ul>
            {links.length > 0 && (
              <div className="border-t border-line px-5 py-4">
                <p className="mb-2.5 text-xs font-semibold text-muted">Firmanın diğer sayfaları</p>
                <FirmLinkList businessId={b.id} businessName={b.displayName} links={links} counted={!r.preview} />
              </div>
            )}
          </Card>
          {r.areas.length > 0 && (
            <Card>
              <CardHeader title="Hizmet bölgeleri" icon="Map" />
              <ul className="flex flex-wrap gap-2 px-5 pb-5 text-sm">{r.areas.map((a, i) => <li key={i} className="rounded-full bg-powder-50 px-3 py-1">{a.district ? `${a.district}, ` : ""}{a.city}</li>)}</ul>
            </Card>
          )}
          <details className="rounded-2xl px-1 text-sm text-muted">
            <summary className="cursor-pointer text-xs font-semibold hover:text-brand">Bu işletmeyle ilgili bir sorun bildir</summary>
            {viewer ? (
              <ActionForm action={reportBusiness} resetOnSuccess className="mt-3 space-y-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                <input type="hidden" name="businessId" value={b.id} />
                <Field label="Konu" name="reason">
                  <Select name="reason" defaultValue="hizmet_sikayeti">{Object.entries(BUSINESS_REPORT_REASONS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
                </Field>
                <Field label="Açıklama" name="body" hint="Bildiriminizi yalnızca DüğünOS ekibi görür; kimliğiniz işletmeyle paylaşılmaz.">
                  <Textarea name="body" rows={3} required minLength={20} maxLength={3000} />
                </Field>
                <FormAlert />
                <SubmitButton size="sm" variant="outline">Bildir</SubmitButton>
              </ActionForm>
            ) : (
              <p className="mt-2">Bildirim göndermek için <Link href={`/giris?next=/firma/${b.slug}`} className="font-semibold text-brand">giriş yapın</Link>.</p>
            )}
          </details>
        </aside>
      </div>
      <div className="fixed inset-x-0 bottom-(--app-tabs) z-30 flex gap-2 border-t border-line bg-white/95 px-4 py-3 backdrop-blur md:hidden">
        <ButtonLink href={`tel:${b.phone.replace(/\s/g, "")}`} variant="outline" className="flex-1"><Icon name="Phone" className="size-4" />Ara</ButtonLink>
        <ButtonLink href="#teklif-al" className="flex-1"><Icon name="Send" className="size-4" />Teklif al</ButtonLink>
      </div>
    </div>
  );
}
