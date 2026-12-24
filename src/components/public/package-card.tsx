import Link from "next/link";
import { Card } from "@/components/ui/card";
import { DemoBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { PACKAGE_TIERS } from "@/lib/catalog";
import { formatMoney, getKind } from "@/lib/package-kinds";
import type { PublicPackage } from "@/server/queries/catalog";
import { mediaImg } from "@/lib/media-variants";

/** Paket fiyatı: "₺45.000'den başlayan · kişi başı" ya da "Fiyat için teklif alın". */
export function PackagePrice({
  p,
  size = "md",
}: {
  p: PublicPackage;
  size?: "md" | "lg";
}) {
  if (!p.price.amount)
    return (
      <p
        className={
          size === "lg"
            ? "text-xl font-bold text-plum"
            : "text-base font-bold text-plum"
        }
      >
        Fiyat için teklif alın
      </p>
    );
  return (
    <p className="leading-tight">
      {p.price.from && (
        <span className="block text-xs text-muted">başlayan fiyatlarla</span>
      )}
      <span
        className={
          size === "lg"
            ? "text-3xl font-bold text-plum"
            : "text-2xl font-bold text-plum"
        }
      >
        {formatMoney(p.price.amount, p.price.currency)}
      </span>
      {p.price.basis && (
        <span
          className={
            size === "lg"
              ? "ml-1 text-sm text-muted"
              : "block text-xs text-muted"
          }
        >
          {size === "lg" ? "/ " : ""}
          {p.price.basis.toLocaleLowerCase("tr")}
        </span>
      )}
    </p>
  );
}

/** Yayındaki bir işletme paketinin kartı (paketler sayfası ve firma profili). */
export function PackageCard({
  p,
  showBusiness = true,
}: {
  p: PublicPackage;
  showBusiness?: boolean;
}) {
  const kind = getKind(p.kind);
  const included =
    p.kind && !kind.itemized
      ? (p.details.lists.included ?? [])
      : p.items.map((i) => i.description);
  const shown = included.slice(0, 4);
  return (
    <Card className="group flex flex-col overflow-hidden">
      {p.image && (
        <Link
          href={`/paketler/${p.id}`}
          className="relative block overflow-hidden"
          aria-label={`${p.name} paketini incele`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...mediaImg(p.image, "(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw")}
            alt={p.cover ? `${p.name} – ${p.details.photos[0].label}` : p.businessName}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-plum shadow-sm">
            <Icon name={kind.icon} className="size-3.5" />
            {p.kind
              ? kind.label
              : (PACKAGE_TIERS[p.tier as keyof typeof PACKAGE_TIERS] ??
                "Paket")}
          </span>
          {p.details.photos.length > 1 && (
            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-ink/70 px-2 py-0.5 text-[11px] text-white">
              <Icon name="Image" className="size-3" />
              {p.details.photos.length}
            </span>
          )}
        </Link>
      )}
      <div className="flex flex-1 flex-col p-5">
        {!p.image && (
          <p className="mb-2 inline-flex w-fit items-center gap-1 rounded-full bg-powder-50 px-2.5 py-1 text-[11px] font-semibold text-plum">
            <Icon name={kind.icon} className="size-3.5" />
            {p.kind
              ? kind.label
              : (PACKAGE_TIERS[p.tier as keyof typeof PACKAGE_TIERS] ??
                "Paket")}
          </p>
        )}
        <h3 className="flex flex-wrap items-center gap-2 font-display text-lg leading-snug font-semibold text-ink">
          <Link href={`/paketler/${p.id}`} className="hover:text-brand">
            {p.name}
          </Link>{" "}
          {p.isDemo && <DemoBadge />}
        </h3>
        {showBusiness && (
          <Link
            href={`/firma/${p.businessSlug}`}
            className="mt-0.5 text-sm text-muted hover:text-brand"
          >
            {p.businessName} · {p.city}
          </Link>
        )}
        {p.highlights.length > 0 && (
          <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-xl bg-ivory p-3 text-[13px]">
            {p.highlights.slice(0, 4).map((h) => (
              <div key={h.label} className="min-w-0">
                <dt className="text-[11px] tracking-wide text-muted uppercase">
                  {h.label}
                </dt>
                <dd className="truncate font-medium text-ink" title={h.value}>
                  {h.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
        {shown.length > 0 && (
          <ul className="mt-3 space-y-1.5 text-sm text-ink">
            {shown.map((it, i) => (
              <li key={i} className="flex gap-2">
                <Icon
                  name="Check"
                  className="mt-0.5 size-4 shrink-0 text-brand"
                />
                <span className="line-clamp-1">{it}</span>
              </li>
            ))}
            {included.length > shown.length && (
              <li className="pl-6 text-muted">
                +{included.length - shown.length} hizmet daha
              </li>
            )}
          </ul>
        )}
        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-3 border-t border-line pt-4">
            <div className="min-w-0">
              <PackagePrice p={p} />
            </div>
            <Link
              href={`/paketler/${p.id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
            >
              İncele <Icon name="ArrowRight" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
