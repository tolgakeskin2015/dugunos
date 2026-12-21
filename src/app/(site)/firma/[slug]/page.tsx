import Link from "next/link";
import type { Metadata } from "next";
import { cache } from "react";
import { notFound } from "next/navigation";
import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { DemoBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { ActionForm, Field, FormAlert, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { reportBusiness } from "@/server/actions/trust";
import { BUSINESS_REPORT_REASONS } from "@/lib/trust";
import { Breadcrumbs } from "@/components/public/listing";
import { isDemoEnv } from "@/lib/env";
import { ReviewItem, ReviewSummary } from "@/components/reviews/review-ui";
import { getReviewSummary, listPublishedReviews } from "@/server/queries/reviews";
import { QuoteRequestForm } from "@/components/quotes/request-form";
import { FavoriteButton } from "@/components/search/result-card";
import { formatTRY } from "@/lib/money";
import { PRICE_UNIT_LABEL } from "@/lib/search";
import { PackageCard } from "@/components/public/package-card";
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

type P = { params: Promise<{ slug: string }> };

const load = cache(async (slug: string) => {
  const [row] = await db
    .select({ b: s.businesses, city: s.cities, district: s.districts, category: s.categories })
    .from(s.businesses)
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.districts, eq(s.districts.id, s.businesses.districtId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(and(eq(s.businesses.slug, slug), eq(s.businesses.status, "approved"), isDemoEnv ? undefined : eq(s.businesses.isDemo, false)))
    .limit(1);
  if (!row) return null;
  const id = row.b.id;
  const [gallery, areas, summary, reviews] = await Promise.all([
    db.select({ id: s.mediaAssets.id }).from(s.mediaAssets).where(and(eq(s.mediaAssets.businessId, id), eq(s.mediaAssets.purpose, "gallery"), eq(s.mediaAssets.accessLevel, "public"), isNull(s.mediaAssets.deletedAt))).limit(12),
    db.select({ city: s.cities.name, district: s.districts.name }).from(s.serviceAreas).innerJoin(s.cities, eq(s.cities.id, s.serviceAreas.cityId)).leftJoin(s.districts, eq(s.districts.id, s.serviceAreas.districtId)).where(eq(s.serviceAreas.businessId, id)),
    getReviewSummary(id),
    listPublishedReviews(id, 20),
  ]);
  return { ...row, gallery, areas, rating: summary ? { avg: summary.average, n: summary.count } : null, summary, reviews };
});

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const r = await load((await params).slug);
  if (!r) return { title: "İşletme bulunamadı" };
  return {
    title: `${r.b.displayName} – ${r.category.name}, ${r.district.name}/${r.city.name}`,
    description: r.b.description?.slice(0, 160) ?? `${r.b.displayName}: ${r.city.name} ${r.category.name.toLocaleLowerCase("tr")} hizmeti.`,
    alternates: { canonical: `/firma/${r.b.slug}` },
    robots: r.b.isDemo ? { index: false } : undefined,
  };
}

export default async function BusinessProfile({ params }: P) {
  const r = await load((await params).slug);
  if (!r) notFound();
  const { b, city, district, category } = r;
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: b.displayName,
    description: b.description ?? undefined,
    telephone: b.phone,
    url: b.website ?? undefined,
    address: { "@type": "PostalAddress", streetAddress: b.address, addressLocality: district.name, addressRegion: city.name, addressCountry: "TR" },
    // Yalnızca gerçek, doğrulanmış değerlendirmeler varsa puan bildirilir
    ...(r.rating ? { aggregateRating: { "@type": "AggregateRating", ratingValue: r.rating.avg.toFixed(1), reviewCount: r.rating.n } } : {}),
  };
  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6 lg:px-10">
      {!b.isDemo && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />}
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: city.name, href: `/${city.slug}` }, { label: category.name, href: `/${city.slug}/${category.slug}` }, { label: b.displayName }]} />
      <Card className="flex flex-wrap items-center gap-5 p-6">
        {b.logoAssetId ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/api/v1/media/${b.logoAssetId}`} alt={`${b.displayName} logosu`} className="size-24 rounded-2xl object-cover ring-1 ring-line" />
        ) : (
          <span className="grid size-24 place-items-center rounded-2xl bg-powder font-display text-4xl font-bold text-brand">{b.displayName.slice(0, 1)}</span>
        )}
        <div className="min-w-0 flex-1">
          <h1 className="flex flex-wrap items-center gap-3 font-display text-3xl font-semibold text-plum">{b.displayName} {b.isDemo && <DemoBadge />}</h1>
          <p className="text-muted">{category.name} · {district.name}, {city.name}</p>
          <div className="mt-2 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-1 font-semibold text-success"><Icon name="ShieldCheck" className="size-4" />Belgeleri doğrulanmış işletme</span>
            {r.rating ? <span className="inline-flex items-center gap-1"><Icon name="Star" className="size-4 text-warning" />{r.rating.avg.toFixed(1)} · {r.rating.n} doğrulanmış değerlendirme</span> : <span className="text-muted">Henüz değerlendirme yok</span>}
            {b.priceFrom !== null && <span>{formatTRY(b.priceFrom)}&apos;den başlayan{b.priceUnit ? ` (${PRICE_UNIT_LABEL[b.priceUnit] ?? b.priceUnit})` : ""}</span>}
            {b.capacity !== null && <span>{b.capacity.toLocaleString("tr-TR")} kişiye kadar</span>}
            {responseHours !== null && <span>Genellikle {responseHours < 1 ? "1 saatten kısa sürede" : `${responseHours} saatte`} teklif verir</span>}
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <FavoriteButton businessId={b.id} active={isFav} canUse={viewer?.accountType === "couple"} loginHref={`/giris?next=/firma/${b.slug}`} />
          <ButtonLink href={`tel:${b.phone.replace(/\s/g, "")}`}><Icon name="Phone" className="size-4" />Ara</ButtonLink>
          <ButtonLink href={`mailto:${b.email}`} variant="outline"><Icon name="Mail" className="size-4" />E-posta gönder</ButtonLink>
        </div>
      </Card>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          {deals.length > 0 && (
            <Card>
              <CardHeader title="Güncel kampanyalar" icon="Tag" />
              <div className="grid gap-3 px-5 pb-5 sm:grid-cols-2">{deals.map((d) => <DealCard key={d.id} d={d} today={todayISO()} />)}</div>
            </Card>
          )}
          <Card>
            <CardHeader title="Hakkında" icon="Info" />
            <p className="px-5 pb-5 whitespace-pre-line text-ink">{b.description || "İşletme henüz tanıtım metni eklemedi."}</p>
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
              <p className="border-t border-line px-5 py-3 text-xs text-muted">Fiyatlar işletme tarafından girilir; kesin fiyat tarih, kişi sayısı ve kapsama göre teklifte netleşir.</p>
            </Card>
          )}
          {r.gallery.length > 0 && (
            <Card>
              <CardHeader title="Galeri" icon="Image" />
              <div className="grid grid-cols-2 gap-2 px-5 pb-5 sm:grid-cols-3">
                {r.gallery.map((g) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={g.id} src={`/api/v1/media/${g.id}`} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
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
          {partners.filter((p) => isDemoEnv || !p.isDemo).length > 0 && (
            <Card>
              <CardHeader title="Birlikte çalıştığı işletmeler" icon="Handshake" />
              <ul className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
                {partners.filter((p) => isDemoEnv || !p.isDemo).map((p) => (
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
                <p className="pt-3 text-xs text-muted">Değerlendirmeler yalnızca tamamlanmış ve çift tarafından onaylanmış rezervasyonlar için yazılabilir; yayından önce DüğünOS ekibi tarafından denetlenir. İşletmeler değerlendirmeleri silemez veya değiştiremez.</p>
              </div>
            )}
          </Card>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader title="İletişim" icon="MapPin" />
            <dl className="space-y-2 px-5 pb-5 text-sm">
              <div><dt className="text-muted">Adres</dt><dd>{b.address}</dd></div>
              <div><dt className="text-muted">Telefon</dt><dd>{b.phone}</dd></div>
              {b.website && <div><dt className="text-muted">Web</dt><dd><a href={b.website} rel="nofollow noopener" target="_blank" className="text-brand hover:underline">{b.website.replace(/^https?:\/\//, "")}</a></dd></div>}
            </dl>
          </Card>
          {r.areas.length > 0 && (
            <Card>
              <CardHeader title="Hizmet bölgeleri" icon="Map" />
              <ul className="flex flex-wrap gap-2 px-5 pb-5 text-sm">{r.areas.map((a, i) => <li key={i} className="rounded-full bg-powder-50 px-3 py-1">{a.district ? `${a.district}, ` : ""}{a.city}</li>)}</ul>
            </Card>
          )}
          <Card id="teklif-al" className="p-5 text-sm">
            <p className="font-display text-xl font-semibold text-plum">Ücretsiz teklif alın</p>
            {canRequest ? (
              <div className="mt-3">
                <QuoteRequestForm
                  tree={[]}
                  cities={cities}
                  businessId={b.id}
                  fixedCategory={{ id: category.id, name: category.name }}
                  defaults={{ cityId: project?.cityId ?? city.id, districtId: project?.cityId ? project.districtId : district.id, eventDate: project?.weddingDate, guestCount: project?.guestCount }}
                />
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
        </div>
      </div>
    </div>
  );
}
