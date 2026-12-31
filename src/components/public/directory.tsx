import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { DIRECTORY_PAGE, directoryHref, formatDirectoryPhone } from "@/lib/directory";
import type { DirectoryFirm } from "@/server/queries/directory";

/** Kaynağın istediği atıf ve üyelik ayrımı: rehber listesinin olduğu her yerde görünür. */
export function DirectoryNote() {
  return (
    <p className="text-xs leading-5 text-muted">
      Bu firmalar DüğünOS üyesi değildir; bilgileri açık harita verisinden alınmıştır ve doğrulanmamıştır. Gitmeden önce firmayı arayın. Veri: © Overture Maps Foundation katkıcıları (Meta, Microsoft, Foursquare ve diğerleri).{" "}
      <Link href="/yasal/kvkk-aydinlatma-metni#firma-rehberi" className="underline hover:text-brand">Firma rehberi hakkında</Link>
    </p>
  );
}

export function DirectoryCards({ items }: { items: DirectoryFirm[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <li key={f.slug}>
          <Card className="relative flex h-full flex-col p-4 transition-shadow hover:shadow-[var(--shadow-card)]">
            <h3 className="font-semibold text-ink">
              {/* Kartın tamamı kayda gider; telefon bağlantısı üstte kalır */}
              <Link href={directoryHref(f.slug)} prefetch={false} className="after:absolute after:inset-0 hover:text-brand">{f.name}</Link>
            </h3>
            <p className="text-sm text-muted">{f.category}</p>
            <p className="mt-2 flex items-start gap-1.5 text-sm text-muted"><Icon name="MapPin" className="mt-0.5 size-3.5 shrink-0" /><span className="min-w-0 break-words">{f.address ? `${f.address}, ` : ""}{f.district}/{f.city}</span></p>
            {f.phone && <p className="mt-1 flex items-center gap-1.5 text-sm"><Icon name="Phone" className="size-3.5 text-muted" /><a href={`tel:${f.phone}`} className="relative z-10 font-medium text-ink hover:text-brand">{formatDirectoryPhone(f.phone)}</a></p>}
            <p className="mt-auto pt-3"><Link href={`${directoryHref(f.slug)}#teklif-al`} prefetch={false} rel="nofollow" className="relative z-10 text-sm font-semibold text-brand hover:underline">Bu firmadan teklif iste</Link></p>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export function DirectorySection({ title, items, total, page = 1, pageHref, more, children }: { title: string; items: DirectoryFirm[]; total: number; page?: number; pageHref?: (p: number) => string; more?: { href: string; label: string }; children?: ReactNode }) {
  if (!items.length) return null;
  const pages = Math.ceil(total / DIRECTORY_PAGE);
  return (
    <section id="firmalar" aria-labelledby="rehber-firmalar" className="scroll-mt-24 space-y-4">
      <div>
        <h2 id="rehber-firmalar" className="font-display text-2xl font-semibold text-plum">{title}</h2>
        <p className="mt-1 text-sm text-muted">{total.toLocaleString("tr-TR")} firma, henüz DüğünOS üyesi değil. Adres ve telefon bilgisi dolu olanlar önce gelir, ücretli sıralama yoktur.</p>
      </div>
      <DirectoryCards items={items} />
      {pageHref && pages > 1 && (
        <nav className="flex items-center justify-center gap-2 text-sm" aria-label="Firma sayfaları">
          {page > 1 && <Link href={pageHref(page - 1)} className="rounded-full px-4 py-2 ring-1 ring-line hover:text-brand">Önceki</Link>}
          <span className="text-muted">{page} / {pages}</span>
          {page < pages && <Link href={pageHref(page + 1)} className="rounded-full px-4 py-2 ring-1 ring-line hover:text-brand">Sonraki</Link>}
        </nav>
      )}
      {more && <Link href={more.href} className="inline-block text-sm font-semibold text-brand hover:underline">{more.label}</Link>}
      {children}
      <DirectoryNote />
    </section>
  );
}
