import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Breadcrumbs } from "@/components/public/listing";
import { ModelCard, ModelFavoriteButton } from "@/components/public/model-card";
import { Card } from "@/components/ui/card";
import { DemoBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { CATALOG_CATEGORIES, offerLabel, sizeRange } from "@/lib/model-catalog";
import { styleLabel } from "@/lib/model-styles";
import { formatTRY } from "@/lib/money";
import { getViewer } from "@/server/authz";
import { favoriteModelIds, getPublicModel, listPublicModels } from "@/server/queries/models";
import { shareImage } from "@/lib/share-image";
import { mediaImg } from "@/lib/media-variants";

type P = { params: Promise<{ id: string }> };
const load = cache((id: string) => getPublicModel(id));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const m = await load((await params).id);
  if (!m) return { title: "Model bulunamadı" };
  const cat = CATALOG_CATEGORIES[m.attrs.catalog].label;
  return {
    title: `${m.name} – ${m.businessName}`,
    description: (m.description ?? `${m.businessName} (${m.city}) ${cat.toLocaleLowerCase("tr")} modeli: ${offerLabel(m).toLocaleLowerCase("tr")}${sizeRange(m.attrs.sizes) ? `, beden ${sizeRange(m.attrs.sizes)}` : ""}.`).slice(0, 160),
    alternates: { canonical: `/modeller/${m.id}` },
    ...shareImage(m.attrs.photos[0]?.id),
    robots: m.isDemo ? { index: false } : undefined,
  };
}

export default async function ModelPage({ params }: P) {
  const m = await load((await params).id);
  if (!m) notFound();
  const viewer = await getViewer();
  const canFav = viewer?.accountType === "couple";
  const [favs, sameStore] = await Promise.all([canFav ? favoriteModelIds([viewer!.id]) : Promise.resolve(new Set<string>()), listPublicModels({ businessId: m.businessId, catalog: m.attrs.catalog, limit: 9 })]);
  const others = sameStore.filter((x) => x.id !== m.id).slice(0, 4);
  const cat = CATALOG_CATEGORIES[m.attrs.catalog];
  const [cover, ...rest] = m.attrs.photos;
  const styles = m.attrs.styles.map((slug) => ({ slug, label: styleLabel(m.attrs.catalog, slug) })).filter((x): x is { slug: string; label: string } => Boolean(x.label));
  const facts = [
    ["Kategori", cat.label],
    ["Satış / kiralama", offerLabel(m)],
    ["Beden", sizeRange(m.attrs.sizes)],
    ["Kumaş", m.attrs.fabrics.join(", ") || null],
    ["Renk", m.attrs.color ?? null],
    ["Tasarımcı / marka", m.brand],
    ["Model kodu", m.model],
    ["Koleksiyon", m.attrs.collection ?? null],
    ["Hazırlık süresi", m.attrs.leadTimeDays ? `${m.attrs.leadTimeDays} gün` : null],
    ["Kiralama süresi", m.isForRent && m.attrs.rentalDays ? `${m.attrs.rentalDays} gün` : null],
  ].filter((x): x is [string, string] => Boolean(x[1]));
  const loginHref = `/giris?next=/modeller/${m.id}`;

  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Model Kataloğu", href: "/modeller" }, { label: cat.plural, href: `/modeller?kategori=${m.attrs.catalog}` }, { label: m.name }]} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="space-y-2">
          {cover ? (
            <a href={`/api/v1/media/${cover.id}`} target="_blank" rel="noopener" className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-powder-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...mediaImg(cover.id, "(min-width: 1024px) 560px, 100vw")} alt={`${m.name} – ${cover.label}`} className="absolute inset-0 size-full object-cover" />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-ink">{cover.label}</span>
            </a>
          ) : (
            <div className="grid aspect-[3/4] place-items-center rounded-2xl bg-powder-50"><Icon name="Shirt" className="size-12 text-brand/60" /></div>
          )}
          {rest.length > 0 && (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {rest.map((ph) => (
                <a key={ph.id} href={`/api/v1/media/${ph.id}`} target="_blank" rel="noopener" className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-powder-50" title={ph.label}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...mediaImg(ph.id, "(min-width: 1024px) 280px, 50vw")} alt={`${m.name} – ${ph.label}`} loading="lazy" className="absolute inset-0 size-full object-cover" />
                  <span className="absolute inset-x-1 bottom-1 truncate rounded bg-white/90 px-1.5 py-0.5 text-center text-[10px] font-medium text-ink">{ph.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div>
            <p className="text-xs font-semibold tracking-wide text-brand uppercase">{cat.label} · {offerLabel(m)}</p>
            <h1 className="mt-1 flex flex-wrap items-center gap-3 font-display text-3xl font-semibold text-plum">{m.name} {m.isDemo && <DemoBadge />}</h1>
            <Link href={`/firma/${m.businessSlug}`} className="mt-1 inline-block text-muted hover:text-brand">{m.businessName} · {m.city}</Link>
          </div>

          <Card className="space-y-4 p-5">
            <div className="flex flex-wrap gap-6">
              {m.isForSale && <div><p className="text-xs text-muted">Satış fiyatı</p><p className="text-2xl font-bold text-plum">{m.price ? formatTRY(m.price) : "Teklifle"}</p></div>}
              {m.isForRent && (
                <div>
                  <p className="text-xs text-muted">Kiralama{m.attrs.rentalDays ? ` (${m.attrs.rentalDays} gün)` : ""}</p>
                  <p className="text-2xl font-bold text-plum">{m.rentalPrice ? formatTRY(m.rentalPrice) : "Teklifle"}</p>
                  {m.depositAmount ? <p className="text-xs text-muted">Depozito {formatTRY(m.depositAmount)}</p> : null}
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={`/firma/${m.businessSlug}#teklif-al`} className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Prova ve teklif iste <Icon name="ArrowRight" className="size-4" /></Link>
              <ModelFavoriteButton id={m.id} active={favs.has(m.id)} canUse={canFav} loginHref={loginHref} size="lg" />
            </div>
            <p className="text-xs text-muted">Fiyatlar mağaza tarafından girilir; kesin fiyat beden, tadilat ve tarihe göre mağazada netleşir. Talebinizde model adını ({m.model ?? m.name}) belirtin.</p>
          </Card>

          {m.description && <p className="text-[15px] leading-relaxed whitespace-pre-line text-ink">{m.description}</p>}

          <dl className="grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k} className="bg-white px-4 py-3"><dt className="text-xs text-muted">{k}</dt><dd className="mt-0.5 text-sm font-medium text-ink">{v}</dd></div>
            ))}
          </dl>

          {styles.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-ink">Stil</p>
              <ul className="flex flex-wrap gap-2">
                {styles.map((x) => (
                  <li key={x.slug}><Link href={`/stil/${m.attrs.catalog}/${x.slug}`} className="inline-flex items-center gap-1 rounded-full bg-powder-50 px-3 py-1 text-[13px] text-plum hover:bg-powder">{x.label}<Icon name="ChevronRight" className="size-3.5" /></Link></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {others.length > 0 && (
        <section className="space-y-4 pt-4">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-plum">{m.businessName} mağazasından diğer modeller</h2>
            <Link href={`/firma/${m.businessSlug}#modeller`} className="text-sm font-medium text-brand hover:underline">Tümü</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">{others.map((o) => <ModelCard key={o.id} m={o} fav={favs.has(o.id)} canFav={canFav} loginHref={loginHref} showStore={false} />)}</div>
        </section>
      )}

    </div>
  );
}
