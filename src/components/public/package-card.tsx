import Link from "next/link";
import { Card } from "@/components/ui/card";
import { DemoBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { PACKAGE_TIERS } from "@/lib/catalog";
import { formatTRY } from "@/lib/money";
import type { PublicPackage } from "@/server/queries/catalog";

/** Yayındaki bir işletme paketinin kartı (paketler sayfası ve firma profili). */
export function PackageCard({ p, showBusiness = true }: { p: PublicPackage; showBusiness?: boolean }) {
  const shown = p.items.slice(0, 6);
  return (
    <Card className="flex flex-col p-5">
      <p className="text-xs font-semibold tracking-wide text-brand uppercase">{PACKAGE_TIERS[p.tier as keyof typeof PACKAGE_TIERS] ?? "Paket"}</p>
      <h3 className="mt-0.5 flex flex-wrap items-center gap-2 font-display text-lg font-semibold text-ink">{p.name} {p.isDemo && <DemoBadge />}</h3>
      {showBusiness && (
        <Link href={`/firma/${p.businessSlug}`} className="text-sm text-muted hover:text-brand">{p.businessName} · {p.category}, {p.city}</Link>
      )}
      <p className="mt-2 text-2xl font-bold text-plum">{p.total ? formatTRY(p.total) : "Fiyat için teklif alın"}{p.total && p.hasUnpriced ? " +" : ""}</p>
      {p.description && <p className="mt-1 text-sm text-muted">{p.description}</p>}
      <ul className="mt-3 flex-1 space-y-1.5 text-sm text-ink">
        {shown.map((it, i) => (
          <li key={i} className="flex gap-2"><Icon name="Check" className="mt-0.5 size-4 shrink-0 text-brand" />{it.description}</li>
        ))}
        {p.items.length > shown.length && <li className="pl-6 text-muted">+{p.items.length - shown.length} kalem daha</li>}
      </ul>
      <Link href={`/firma/${p.businessSlug}#teklif-al`} className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600">
        Bu paket için teklif iste <Icon name="ArrowRight" className="size-4" />
      </Link>
    </Card>
  );
}
