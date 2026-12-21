import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Card } from "@/components/ui/card";
import { Stars } from "@/components/reviews/review-ui";
import { DealCard } from "@/components/public/deal-card";
import { stilGorsel, tumModeller, type KategoriModelleri, type Model } from "@/content/modeller";
import { formatDate } from "@/lib/dates";
import type { CategoryReview } from "@/server/queries/kategori-icerik";

/** Modelin gerçek işletme sayısı için anahtar ("etek:balik", "stil:bohem"). Alt kategoriye yönlenen modellerde yoktur. */
export function modelCountKey(m: Model): string | null {
  if (m.kategori) return null;
  const f = Object.entries(m.filtre ?? {}).find(([, v]) => v);
  if (f) return `${f[0]}:${f[1]}`;
  return m.stil ? `stil:${m.stil}` : null;
}

/** "En çok sunulan" bloğu için en az bu kadar işletme veri girmiş olmalı; aksi hâlde blok hiç gösterilmez. */
export const OFFERED_MIN_FIRMS = 3;

export const modelHref = (k: KategoriModelleri, m: Model) => `/stil/${k.kategori}/${m.slug}`;

/** Kategori sayfasındaki tanıtım: model adları, kısa tanım ve rehbere bağlantı. */
export function ModelTeaser({ k }: { k: KategoriModelleri }) {
  const all = tumModeller(k);
  // Kartlar dengeli görünsün: görseller yalnızca gösterilen tüm modellerin görseli varsa çıkar
  const withImages = all.slice(0, 8).every((m) => stilGorsel(k.kategori, m.slug));
  return (
    <section aria-labelledby={`modeller-${k.kategori}`} className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id={`modeller-${k.kategori}`} className="font-display text-2xl font-semibold text-plum">{k.baslik}</h2>
          <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">{k.ozet}</p>
        </div>
        <Link href={`/stil/${k.kategori}`} className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:underline">
          Tüm {k.kisa} <Icon name="ArrowRight" className="size-4" />
        </Link>
      </div>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {all.slice(0, 8).map((m) => (
          <li key={m.slug}>
            <Link href={modelHref(k, m)} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:border-brand/40 hover:shadow-[var(--shadow-soft)]">
              {withImages && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={stilGorsel(k.kategori, m.slug)!} alt={m.ad} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              )}
              <span className="px-4 pt-4 font-semibold text-ink group-hover:text-brand">{m.ad}</span>
              <span className="mt-1 line-clamp-3 px-4 pb-4 text-sm leading-6 text-ink/70">{m.ozet}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Rehber sayfasındaki ayrıntılı model kartı. */
export function ModelCard({ k, m, count, showImage = true }: { k: KategoriModelleri; m: Model; count?: number | null; showImage?: boolean }) {
  return (
    <article id={m.slug} className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
      {showImage && stilGorsel(k.kategori, m.slug) && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={stilGorsel(k.kategori, m.slug)!} alt={m.ad} loading="lazy" className="-mx-5 -mt-5 mb-4 aspect-[4/3] w-[calc(100%+2.5rem)] max-w-none rounded-t-2xl object-cover" />
      )}
      <h3 className="font-display text-xl font-semibold text-plum">
        <Link href={modelHref(k, m)} className="hover:text-brand">{m.ad}</Link>
      </h3>
      <p className="mt-2 text-sm leading-6 text-ink/80">{m.ozet}</p>
      <h4 className="mt-4 text-sm font-semibold text-ink">Kimlere ve hangi düğüne yakışır?</h4>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-6 text-ink/80">{m.uygun.map((u) => <li key={u}>{u}</li>)}</ul>
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 text-sm">
        <Link href={modelHref(k, m)} className="font-semibold text-brand hover:underline">İpuçları ve firmalar</Link>
        {count ? <span className="rounded-full bg-powder px-2.5 py-0.5 text-xs font-semibold text-plum">{count} işletme sunuyor</span> : null}
      </div>
    </article>
  );
}

/**
 * Gerçek veriye dayalı "en çok sunulan" listesi: işletmelerin profilinde işaretlediği modellerden sayılır.
 * Yeterli veri yoksa hiçbir şey göstermez; tahmini ya da örnek sayı kullanılmaz.
 */
export function OfferedModels({ k, counts, total }: { k: KategoriModelleri; counts: Map<string, number>; total: number }) {
  if (total < OFFERED_MIN_FIRMS) return null;
  const rows = tumModeller(k)
    .map((m) => ({ m, n: (modelCountKey(m) && counts.get(modelCountKey(m)!)) || 0 }))
    .filter((r) => r.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 6);
  if (rows.length < 3) return null;
  const max = rows[0].n;
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="font-display text-2xl font-semibold text-plum">DüğünOS&apos;taki işletmelerde en çok sunulan {k.kisa}</h2>
      <p className="mt-1 text-sm text-muted">Bu kategorideki {total} doğrulanmış işletmenin kendi profilinde işaretlediği modellere göre hesaplanır; satış ya da tercih sıralaması değildir.</p>
      <ol className="mt-4 space-y-2.5">
        {rows.map(({ m, n }) => (
          <li key={m.slug}>
            <Link href={modelHref(k, m)} className="group block">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-ink group-hover:text-brand">{m.ad}</span>
                <span className="text-muted">{n} işletme</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-powder">
                <div className="h-2 rounded-full bg-brand" style={{ width: `${Math.max(8, Math.round((n / max) * 100))}%` }} />
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </Card>
  );
}

/** Vücut tipi / seçim önerileri. */
export function SelectionTips({ k }: { k: KategoriModelleri }) {
  if (!k.secim) return null;
  return (
    <section aria-labelledby="secim" className="space-y-4">
      <h2 id="secim" className="font-display text-2xl font-semibold text-plum">{k.secim.baslik}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {k.secim.maddeler.map((x) => (
          <div key={x.ad} className="rounded-2xl bg-white p-4 ring-1 ring-line">
            <h3 className="font-semibold text-ink">{x.ad}</h3>
            <p className="mt-1 text-sm leading-6 text-ink/80">{x.metin}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

type DealRow = { deal: Parameters<typeof DealCard>[0]["d"]; businessName: string; businessSlug: string; district: string; city: string; category: string; businessIsDemo: boolean };

/** Kategorideki yayında kampanyalar (yalnızca gerçek, süresi geçmemiş kampanyalar). */
export function CategoryDeals({ title, deals, today, moreHref }: { title: string; deals: DealRow[]; today: string; moreHref: string }) {
  if (!deals.length) return null;
  return (
    <section aria-labelledby="kategori-kampanya" className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <h2 id="kategori-kampanya" className="font-display text-2xl font-semibold text-plum">{title}</h2>
        <Link href={moreHref} className="shrink-0 text-sm font-semibold text-brand hover:underline">Tüm kampanyalar</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {deals.map((r) => (
          <DealCard key={r.deal.id} d={r.deal} today={today} business={{ name: r.businessName, slug: r.businessSlug, place: `${r.district}, ${r.city}`, category: r.category, isDemo: r.businessIsDemo }} />
        ))}
      </div>
    </section>
  );
}

/** Kategoride öne çıkan çift yorumları: yalnızca rezervasyonu doğrulanmış, moderasyondan geçmiş değerlendirmeler. */
export function CategoryReviews({ title, items }: { title: string; items: CategoryReview[] }) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="kategori-yorum" className="space-y-4">
      <h2 id="kategori-yorum" className="font-display text-2xl font-semibold text-plum">{title}</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((r) => (
          <figure key={r.id} className="flex h-full flex-col rounded-2xl border border-line bg-white p-5">
            <Stars value={r.rating} />
            {r.title && <figcaption className="mt-2 font-semibold text-ink">{r.title}</figcaption>}
            <blockquote className="mt-1 line-clamp-5 text-sm leading-6 text-ink/80">{r.body}</blockquote>
            <div className="mt-auto pt-4 text-xs text-muted">
              {r.author} · <Link href={`/firma/${r.businessSlug}#yorumlar`} className="font-medium text-brand hover:underline">{r.businessName}</Link>
              {r.publishedAt && <> · {formatDate(r.publishedAt)}</>}
            </div>
          </figure>
        ))}
      </div>
      <p className="text-xs text-muted">Yorumlar yalnızca DüğünOS üzerinden hizmet almış çiftlerden gelir ve yayından önce incelenir.</p>
    </section>
  );
}

