import Link from "next/link";
import { DemoBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { dealBadge, dealEndsLabel } from "@/lib/deals";

type Deal = { id: string; title: string; description: string | null; kind: string; value: number | null; terms: string | null; validUntil: string };

export function DealCard({ d, today, business }: { d: Deal; today: string; business?: { name: string; slug: string; place: string; category: string; isDemo: boolean } }) {
  const ends = dealEndsLabel(d.validUntil, today);
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full brand-gradient px-3 py-1 text-sm font-bold text-white"><Icon name="Tag" className="size-4" />{dealBadge(d.kind, d.value)}</span>
        {ends && <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">{ends}</span>}
      </div>
      <h3 className="mt-3 font-semibold text-ink">{d.title}</h3>
      {business && (
        <div className="mt-1 text-sm">
          <Link href={`/firma/${business.slug}`} className="font-medium text-brand hover:underline">{business.name}</Link> {business.isDemo && <DemoBadge />}
          <p className="text-muted">{business.category} · {business.place}</p>
        </div>
      )}
      {d.description && <p className="mt-2 text-sm text-ink/80">{d.description}</p>}
      {d.terms && <p className="mt-2 text-xs text-muted">Koşullar: {d.terms}</p>}
      <p className="mt-auto pt-3 text-xs text-muted">Son gün: {formatDate(d.validUntil)}</p>
    </article>
  );
}
