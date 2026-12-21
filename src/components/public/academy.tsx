import Image from "next/image";
import Link from "next/link";
import { ACADEMY_CATEGORIES, academyReadingMinutes, type AcademyArticle } from "@/content/akademi";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";

export function AcademyCard({ a, priority }: { a: AcademyArticle; priority?: boolean }) {
  return (
    <Link href={`/akademi/${a.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden transition hover:shadow-[var(--shadow-card)]">
        <div className="relative aspect-[16/9] bg-powder-50">
          <Image src={a.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition group-hover:scale-[1.02]" priority={priority} />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <div className="flex items-center gap-2 text-xs text-muted">
            <Badge tone="neutral">{ACADEMY_CATEGORIES[a.category].label}</Badge>
            <span className="inline-flex items-center gap-1"><Icon name="Clock" className="size-3.5" />{academyReadingMinutes(a)} dk okuma</span>
          </div>
          <h3 className="font-semibold leading-snug text-ink group-hover:text-brand">{a.title}</h3>
          <p className="line-clamp-3 text-sm text-muted">{a.excerpt}</p>
        </div>
      </Card>
    </Link>
  );
}

export function AcademyGrid({ items, priorityFirst }: { items: AcademyArticle[]; priorityFirst?: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((a, i) => <AcademyCard key={a.slug} a={a} priority={priorityFirst && i < 3} />)}
    </div>
  );
}

export function BusinessCtaBox() {
  return (
    <Card className="flex flex-col items-start gap-3 bg-powder-50 p-6 sm:flex-row sm:items-center">
      <div className="flex-1">
        <p className="font-display text-xl font-semibold text-plum">İşletmenizi DüğünOS&apos;ta listeleyin</p>
        <p className="mt-1 text-sm text-muted">Teklif talepleri, mesajlar, takvim, müşteri yönetimi ve yorumlar tek panelde. İşletme kaydı ücretsiz.</p>
      </div>
      <Link href="/kayit/isletme" className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">
        Ücretsiz kayıt ol <Icon name="ArrowRight" className="size-4" />
      </Link>
    </Card>
  );
}
