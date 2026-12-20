import Image from "next/image";
import Link from "next/link";
import { AUDIENCES, TOPICS, readingMinutes, type Guide } from "@/content/rehber";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function GuideCard({ g, priority }: { g: Guide; priority?: boolean }) {
  return (
    <Link href={`/rehber/${g.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden transition hover:shadow-[var(--shadow-card)]">
        <div className="relative aspect-[16/9] bg-powder-50">
          <Image src={g.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition group-hover:scale-[1.02]" priority={priority} />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <div className="flex items-center gap-2 text-xs text-muted">
            <Badge tone="neutral">{AUDIENCES[g.audience].label}</Badge>
            <span className="inline-flex items-center gap-1"><Icon name="Clock" className="size-3.5" />{readingMinutes(g)} dk okuma</span>
          </div>
          <h3 className="font-semibold leading-snug text-ink group-hover:text-brand">{g.title}</h3>
          <p className="line-clamp-3 text-sm text-muted">{g.excerpt}</p>
        </div>
      </Card>
    </Link>
  );
}

export function GuideGrid({ items, priorityFirst }: { items: Guide[]; priorityFirst?: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g, i) => <GuideCard key={g.slug} g={g} priority={priorityFirst && i < 3} />)}
    </div>
  );
}

export function AudienceTabs({ active }: { active?: string }) {
  const items = [
    { href: "/rehber", label: "Tümü", key: "" },
    ...Object.values(AUDIENCES).map((a) => ({ href: `/rehber/${a.slug}`, label: `${a.label} rehberi`, key: a.slug })),
    ...Object.values(TOPICS).map((t) => ({ href: `/rehber/${t.slug}`, label: t.label.charAt(0).toUpperCase() + t.label.slice(1), key: t.slug })),
  ];
  return (
    <nav aria-label="Rehber bölümleri" className="flex flex-wrap gap-2">
      {items.map((it) => (
        <Link key={it.href} href={it.href} aria-current={(active ?? "") === it.key ? "page" : undefined} className={`rounded-full px-4 py-1.5 text-sm font-medium ring-1 ${(active ?? "") === it.key ? "bg-brand text-white ring-brand" : "bg-white text-ink ring-line hover:text-brand"}`}>
          {it.label}
        </Link>
      ))}
    </nav>
  );
}

export function PlanCtaBox() {
  return (
    <Card className="flex flex-col items-start gap-3 bg-powder-50 p-6 sm:flex-row sm:items-center">
      <div className="flex-1">
        <p className="font-display text-xl font-semibold text-plum">Düğün planınızı ücretsiz oluşturun</p>
        <p className="mt-1 text-sm text-muted">Kişisel görev listesi, ortak bütçe ve misafir listesi: gelin ve damat aynı hesapta. Çiftler için ücretsiz.</p>
      </div>
      <Link href="/kayit/cift" className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">
        Ücretsiz başla <Icon name="ArrowRight" className="size-4" />
      </Link>
    </Card>
  );
}
