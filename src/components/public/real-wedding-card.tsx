import Link from "next/link";
import { DemoBadge } from "@/components/ui/badge";
import { formatDate } from "@/lib/dates";
import { STYLE_TAGS, isStyleTag } from "@/lib/styles";
import { mediaImg } from "@/lib/media-variants";

export type RealWeddingCardData = { slug: string; title: string; story: string; coverMediaId: string | null; weddingDate: string | null; styleTags: string[]; city: string | null; isDemo: boolean };

export function RealWeddingCard({ r }: { r: RealWeddingCardData }) {
  return (
    <Link href={`/gercek-dugunler/${r.slug}`} className="group block overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition hover:-translate-y-0.5">
      {r.coverMediaId ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img {...mediaImg(r.coverMediaId, "(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw")} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
      ) : (
        <div className="aspect-[4/3] w-full bg-powder-50" />
      )}
      <div className="p-4">
        <p className="text-xs text-muted">{[r.city, r.weddingDate ? formatDate(r.weddingDate, { month: "long", year: "numeric" }) : null].filter(Boolean).join(" · ")} {r.isDemo && <DemoBadge />}</p>
        <h3 className="mt-1 font-display text-lg font-semibold text-plum group-hover:text-brand">{r.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-ink/75">{r.story}</p>
        {r.styleTags.length > 0 && <p className="mt-2 flex flex-wrap gap-1">{r.styleTags.filter(isStyleTag).slice(0, 3).map((t) => <span key={t} className="rounded-full bg-powder-50 px-2 py-0.5 text-[11px] text-brand">{STYLE_TAGS[t]}</span>)}</p>}
      </div>
    </Link>
  );
}
