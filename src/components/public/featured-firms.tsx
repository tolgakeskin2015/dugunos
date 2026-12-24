import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { mediaImg } from "@/lib/media-variants";
import { ek } from "@/lib/tr-ek";
import { featuredFirms } from "@/server/firm-referral";

const WHY = "DüğünOS'a yeni firma kazandıran üyelere verilir. Ücretli reklam değildir, sıralamayı değiştirmez.";

/** Firma kartındaki küçük etiket (davet ödülü süren firma). */
export function FeaturedBadge() {
  return (
    <span title={WHY} className="inline-flex items-center gap-1 rounded-full bg-powder px-2 py-0.5 text-[11px] font-semibold text-plum">
      <Icon name="Gift" className="size-3" />Öne çıkan
    </span>
  );
}

/** Listeden ayrı "Öne çıkan" bölümü. Az firmalı ilde aynı firmayı iki kez göstermemek için en az 4 sonuç varken çıkar. */
export async function FeaturedStrip({ city, total, categoryIds }: { city: { id: number; name: string }; total: number; categoryIds?: string[] }) {
  if (total < 4) return null;
  const firms = await featuredFirms({ cityId: city.id, categoryIds });
  if (!firms.length) return null;
  return (
    <section aria-label={`${ek(city.name, "de")} öne çıkan firmalar`} className="rounded-[var(--radius-card)] bg-powder-50 p-4 ring-1 ring-powder sm:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="flex items-center gap-2 font-semibold text-plum"><Icon name="Gift" className="size-4.5 text-brand" />{ek(city.name, "de")} öne çıkanlar</h2>
        <p className="text-xs text-muted">{WHY}</p>
      </div>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {firms.map((f) => (
          <li key={f.id}>
            <Link href={`/firma/${f.slug}`} className="group flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line hover:shadow-[var(--shadow-soft)]">
              {f.logoId ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img {...mediaImg(f.logoId, "48px")} alt="" className="size-12 shrink-0 rounded-xl object-cover ring-1 ring-line" />
              ) : (
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-powder font-display text-lg font-bold text-brand">{f.name.slice(0, 1)}</span>
              )}
              <span className="min-w-0 text-sm">
                <span className="block truncate font-semibold text-ink group-hover:text-brand">{f.name}</span>
                <span className="block truncate text-muted">{f.category} · {f.district}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
