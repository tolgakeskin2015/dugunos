import Link from "next/link";
import { LaunchEmpty } from "@/components/public/launch-empty";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/breadcrumbs";
import { env } from "@/lib/env";
import { DemoBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";
import type { PublicBusinessCard } from "@/server/queries/public";
import { FeaturedBadge } from "@/components/public/featured-firms";
import { mediaImg } from "@/lib/media-variants";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Konum" className="text-sm text-muted">
      {items.length > 1 && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd(items, env.APP_URL)) }} />}
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <Icon name="ChevronRight" className="size-3.5" />}
            {it.href ? <Link href={it.href} className="hover:text-brand">{it.label}</Link> : <span className="text-ink">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function BusinessGrid({ items, emptyTitle, emptyText }: { items: PublicBusinessCard[]; emptyTitle: string; emptyText: string }) {
  if (items.length === 0)
    return (
      <LaunchEmpty
        icon="Store"
        title={emptyTitle}
        text={emptyText}
        actions={
          <>
            <ButtonLink href="/kayit/cift">Ücretsiz plan oluştur</ButtonLink>
            <ButtonLink href="/kayit/isletme" variant="outline">İşletmenizi ekleyin</ButtonLink>
          </>
        }
      />
    );
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((b) => (
        <Link key={b.id} href={`/firma/${b.slug}`} className="group">
          <Card className="flex h-full gap-4 p-4 transition-shadow group-hover:shadow-[var(--shadow-card)]">
            {b.thumbId ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img {...mediaImg(b.thumbId, "64px")} alt="" className="size-16 shrink-0 rounded-xl object-cover ring-1 ring-line" />
            ) : (
              <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-powder font-display text-xl font-bold text-brand">{b.displayName.slice(0, 1)}</span>
            )}
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2 font-semibold text-ink group-hover:text-brand">{b.displayName} {b.featured && <FeaturedBadge />} {b.isDemo && <DemoBadge />}</span>
              <span className="block text-sm text-muted">{b.categoryName}</span>
              <span className="mt-1 flex items-center gap-1 text-sm text-muted"><Icon name="MapPin" className="size-3.5" />{b.districtName}, {b.cityName}</span>
              <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-success"><Icon name="ShieldCheck" className="size-3.5" />Doğrulanmış işletme</span>
            </span>
          </Card>
        </Link>
      ))}
    </div>
  );
}

export function CityFilter({ action, cities, current }: { action: string; cities: { id: number; name: string; slug: string }[]; current?: string }) {
  return (
    <form action={action} method="get" className="flex flex-wrap gap-2">
      <select name="il" defaultValue={current ?? ""} aria-label="İl seçin" className="h-10 rounded-full border border-line bg-white px-4 text-sm">
        <option value="">Tüm Türkiye</option>
        {cities.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
      </select>
      <button className="h-10 rounded-full bg-plum px-5 text-sm font-semibold text-white">Filtrele</button>
    </form>
  );
}
