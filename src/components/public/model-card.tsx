import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { DemoBadge } from "@/components/ui/badge";
import { CATALOG_CATEGORIES, offerLabel, sizeRange } from "@/lib/model-catalog";
import { styleLabel } from "@/lib/model-styles";
import { formatTRY } from "@/lib/money";
import { toggleModelFavorite } from "@/server/actions/models";
import type { PublicModel } from "@/server/queries/models";
import { mediaImg } from "@/lib/media-variants";

export function ModelFavoriteButton({ id, active, canUse, loginHref, size = "sm" }: { id: string; active: boolean; canUse: boolean; loginHref: string; size?: "sm" | "lg" }) {
  const cls = size === "lg" ? "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold ring-1 ring-brand/30 text-brand bg-white hover:bg-powder-50" : "grid size-9 place-items-center rounded-full bg-white/95 text-brand shadow-sm ring-1 ring-line hover:bg-powder-50";
  const label = active ? "Favorilerden çıkar" : "Favorilere ekle";
  if (!canUse)
    return (
      <Link href={loginHref} aria-label="Favorilere eklemek için giriş yapın" className={cls}>
        <Icon name="Heart" className="size-4.5" />{size === "lg" && "Favorilere ekle"}
      </Link>
    );
  return (
    <form action={toggleModelFavorite}>
      <input type="hidden" name="productId" value={id} />
      <button aria-label={label} aria-pressed={active} className={cls}>
        <Icon name="Heart" className={`size-4.5 ${active ? "fill-current" : ""}`} />{size === "lg" && label}
      </button>
    </form>
  );
}

/** Model fiyat satırı: satış ve/veya kiralama. */
export function ModelPrice({ m }: { m: PublicModel }) {
  const sale = m.isForSale && m.price ? m.price : null;
  const rent = m.isForRent && m.rentalPrice ? m.rentalPrice : null;
  if (!sale && !rent) return <p className="text-sm font-semibold text-plum">Fiyat için teklif alın</p>;
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
      {sale && <span className="text-lg font-bold text-plum">{formatTRY(sale)}</span>}
      {rent && <span className={sale ? "text-sm text-muted" : "text-lg font-bold text-plum"}>{formatTRY(rent)}<span className="text-xs font-normal text-muted"> kiralama</span></span>}
    </p>
  );
}

export function ModelCard({ m, fav, canFav, loginHref, showStore = true }: { m: PublicModel; fav: boolean; canFav: boolean; loginHref: string; showStore?: boolean }) {
  const cover = m.attrs.photos[0];
  const second = m.attrs.photos[1];
  const sizes = sizeRange(m.attrs.sizes);
  const firstStyle = m.attrs.styles.map((x) => styleLabel(m.attrs.catalog, x)).find(Boolean);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)]">
      <Link href={`/modeller/${m.id}`} className="relative block aspect-[3/4] overflow-hidden bg-powder-50" aria-label={m.name}>
        {cover ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...mediaImg(cover.id, "(min-width: 1024px) 280px, 50vw")} alt={`${m.name} – ${cover.label}`} loading="lazy" className="absolute inset-0 size-full object-cover transition-opacity duration-300" />
            {second && (
              // eslint-disable-next-line @next/next/no-img-element
              <img {...mediaImg(second.id, "(min-width: 1024px) 280px, 50vw")} alt="" loading="lazy" aria-hidden className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            )}
          </>
        ) : (
          <span className="absolute inset-0 grid place-items-center"><Icon name="Shirt" className="size-10 text-brand/60" /></span>
        )}
        <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-plum shadow-sm">{offerLabel(m)}</span>
      </Link>
      <div className="absolute top-3 right-3"><ModelFavoriteButton id={m.id} active={fav} canUse={canFav} loginHref={loginHref} /></div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold tracking-wide text-brand uppercase">{CATALOG_CATEGORIES[m.attrs.catalog].label}{firstStyle ? ` · ${firstStyle}` : ""}</p>
        <h3 className="mt-0.5 line-clamp-2 font-semibold text-ink"><Link href={`/modeller/${m.id}`} className="hover:text-brand">{m.name}</Link> {m.isDemo && <DemoBadge />}</h3>
        {showStore && <Link href={`/firma/${m.businessSlug}`} className="mt-0.5 truncate text-sm text-muted hover:text-brand">{m.businessName} · {m.city}</Link>}
        {sizes && <p className="mt-1 text-xs text-muted">Beden {sizes}</p>}
        <div className="mt-auto pt-3"><ModelPrice m={m} /></div>
      </div>
    </article>
  );
}
