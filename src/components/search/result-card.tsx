import type { ReactNode } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { DemoBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { formatTRY } from "@/lib/money";
import { PRICE_UNIT_LABEL } from "@/lib/search";
import type { SearchResult } from "@/server/queries/search";
import { toggleFavorite } from "@/server/actions/favorites";
import { FeaturedBadge } from "@/components/public/featured-firms";
import { mediaImg } from "@/lib/media-variants";

export function FavoriteButton({ businessId, active, canUse, loginHref }: { businessId: string; active: boolean; canUse: boolean; loginHref: string }) {
  if (!canUse)
    return (
      <Link href={loginHref} aria-label="Favorilere eklemek için giriş yapın" className="grid size-9 shrink-0 place-items-center rounded-full bg-white/90 text-brand ring-1 ring-line hover:bg-powder-50">
        <Icon name="Heart" className="size-4.5" />
      </Link>
    );
  return (
    <form action={toggleFavorite} className="shrink-0">
      <input type="hidden" name="businessId" value={businessId} />
      <button aria-label={active ? "Favorilerden çıkar" : "Favorilere ekle"} aria-pressed={active} className="grid size-9 place-items-center rounded-full bg-white/90 text-brand ring-1 ring-line hover:bg-powder-50">
        <Icon name="Heart" className={`size-4.5 ${active ? "fill-current" : ""}`} />
      </button>
    </form>
  );
}

export function ResultCard({ r, date, fav, canFav, loginHref, extra }: { r: SearchResult; date?: string; fav: boolean; canFav: boolean; loginHref: string; extra?: ReactNode }) {
  return (
    <Card className="flex flex-col gap-3 p-4">
      <div className="flex items-start gap-3">
        <Link href={`/firma/${r.slug}`} className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-powder font-display text-xl font-semibold text-brand">
          {r.thumbId ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img {...mediaImg(r.thumbId, "56px")} alt="" className="size-full object-cover" />
          ) : (
            r.displayName.charAt(0)
          )}
        </Link>
        <div className="min-w-0 flex-1">
          <Link href={`/firma/${r.slug}`} className="line-clamp-2 font-semibold hover:text-brand">{r.displayName}</Link> {r.featured && <FeaturedBadge />} {r.isDemo && <DemoBadge />}
          <p className="text-sm text-muted">{r.categoryName} · {r.districtName}, {r.cityName}</p>
        </div>
        <FavoriteButton businessId={r.id} active={fav} canUse={canFav} loginHref={loginHref} />
      </div>
      <ul className="flex flex-wrap gap-1.5 text-xs">
        {r.rating !== null ? (
          <li className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-1 font-semibold text-amber-800"><Icon name="Star" className="size-3.5 fill-current" />{r.rating.toLocaleString("tr-TR")} ({r.reviewCount})</li>
        ) : (
          <li className="rounded-full bg-stone-100 px-2 py-1 text-stone-600">Henüz değerlendirme yok</li>
        )}
        {r.priceFrom !== null && <li className="rounded-full bg-powder-50 px-2 py-1 text-ink">{formatTRY(r.priceFrom)}&apos;den başlayan{r.priceUnit ? ` · ${PRICE_UNIT_LABEL[r.priceUnit] ?? r.priceUnit}` : ""}</li>}
        {r.capacity !== null && <li className="rounded-full bg-stone-100 px-2 py-1">{r.capacity.toLocaleString("tr-TR")} kişiye kadar</li>}
        {r.responseHours !== null && <li className="rounded-full bg-stone-100 px-2 py-1">Genellikle {r.responseHours < 1 ? "1 saatten kısa sürede" : `${r.responseHours} saatte`} yanıt</li>}
        {date && (r.hasCalendar ? <li className="rounded-full bg-green-50 px-2 py-1 font-semibold text-success">Seçtiğiniz tarihte takvimi boş</li> : <li className="rounded-full bg-stone-100 px-2 py-1 text-stone-600">Müsaitliği teklifle sorun</li>)}
      </ul>
      {extra}
      {r.description && <p className="line-clamp-2 text-sm text-ink/75">{r.description}</p>}
      <div className="mt-auto flex gap-2 pt-1">
        <Link href={`/firma/${r.slug}`} className="rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-line hover:text-brand">Profili gör</Link>
        <Link href={`/firma/${r.slug}#teklif-al`} className="brand-gradient rounded-full px-4 py-2 text-sm font-semibold text-white">Teklif iste</Link>
      </div>
    </Card>
  );
}
