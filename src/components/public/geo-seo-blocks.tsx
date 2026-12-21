import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { formatTRY } from "@/lib/money";
import { PRICE_UNIT_LABEL } from "@/lib/search";
import type { PriceStat } from "@/lib/price-stats";
import type { Faq } from "@/lib/geo-faq";
import { yerlestir, type KategoriYerel } from "@/content/yerel";

export const siteUrl = (path: string) => new URL(path, process.env.APP_URL ?? "https://dugunos.com").toString();

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function breadcrumbLd(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.label, ...(it.href ? { item: siteUrl(it.href) } : {}) })),
  };
}

/** Sık sorulan sorular + FAQPage yapılandırılmış verisi. */
export function FaqSection({ title, items }: { title: string; items: Faq[] }) {
  if (!items.length) return null;
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.s, acceptedAnswer: { "@type": "Answer", text: f.c } })),
  };
  return (
    <section aria-labelledby="sss">
      <JsonLd data={ld} />
      <h2 id="sss" className="mb-3 font-display text-2xl font-semibold text-plum">{title}</h2>
      <div className="divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-line">
        {items.map((f, i) => (
          <details key={i} className="group p-4 sm:px-6" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold text-ink">
              <h3 className="text-[15px] leading-6">{f.s}</h3>
              <Icon name="ChevronDown" className="mt-1 size-4 shrink-0 text-muted transition group-open:rotate-180" />
            </summary>
            <p className="mt-2 text-sm leading-6 text-ink/80">{f.c}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Gerçek işletme fiyatlarından hesaplanan aralık. Veri yetersizse hiç gösterilmez. */
export function PriceBlock({ place, title, stats }: { place: string; title: string; stats: PriceStat[] }) {
  if (!stats.length) return null;
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-plum"><Icon name="Wallet" className="size-5 text-brand" />{place} {title.toLocaleLowerCase("tr")} fiyatları</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((p) => (
          <div key={p.unit} className="rounded-xl bg-ivory p-4 ring-1 ring-line">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">{PRICE_UNIT_LABEL[p.unit] ?? p.unit} · {p.firms} işletme</p>
            <p className="mt-1 text-lg font-semibold text-ink">{formatTRY(p.min)} – {formatTRY(p.max)}</p>
            <p className="text-sm text-muted">Ortanca başlangıç fiyatı: {formatTRY(p.median)}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">
        Bu aralık, DüğünOS&apos;ta bu bölgeye hizmet veren işletmelerin kendi girdiği &quot;başlayan&quot; fiyatlardan anlık olarak hesaplanır; tahmin içermez. Her işletme en düşük fiyatıyla bir kez sayılır ve en az 3 işletmenin fiyat paylaştığı birimler gösterilir. Kesin fiyat tarih, kişi sayısı ve paket içeriğine göre değişir.
      </p>
    </Card>
  );
}

/** Kategoriye özgü kalıcı rehber yazısı. */
export function CategoryArticle({ c, place, localTiming, yer }: { c: KategoriYerel; place: string; localTiming?: string | null; yer?: string }) {
  const y = (s: string) => yerlestir(s, yer ?? place).replaceAll("Türkiye bölgesinde", "Türkiye genelinde");
  const t = c.baslik.toLocaleLowerCase("tr");
  return (
    <article className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Card className="p-5 sm:p-6">
        <h2 className="mb-3 font-display text-2xl font-semibold text-plum">{place ? `${place} ${t}` : c.baslik} seçerken nelere dikkat edilmeli?</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink/80">{c.dikkat.map((d) => <li key={d}>{y(d)}</li>)}</ul>
      </Card>
      <Card className="p-5 sm:p-6">
        <h2 className="mb-3 font-display text-2xl font-semibold text-plum">Fiyatı neler belirler?</h2>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink/80">{c.fiyat.map((d) => <li key={d}>{y(d)}</li>)}</ul>
        <h3 className="mt-5 mb-1 font-semibold text-ink">Ne zaman ayırmalı?</h3>
        <p className="text-sm leading-6 text-ink/80">{y(c.zaman)}</p>
        {localTiming && <p className="mt-2 rounded-lg bg-powder/50 px-3 py-2 text-sm leading-6 text-ink/80">{localTiming}</p>}
      </Card>
      <Card className="p-5 sm:p-6 lg:col-span-2">
        <h2 className="mb-3 font-display text-2xl font-semibold text-plum">İşletmeyle görüşürken sorulacak sorular</h2>
        <ol className="grid list-decimal grid-cols-1 gap-x-10 gap-y-1.5 pl-5 text-sm leading-6 text-ink/80 md:grid-cols-2">{c.sorular.map((d) => <li key={d}>{y(d)}</li>)}</ol>
      </Card>
    </article>
  );
}

export type PopularLink = { label: string; href: string };

/** İl/ilçe sayfalarında en çok aranan hizmetlere bağlantı (iç bağlantı ağı). */
export function PopularSearches({ title, items }: { title: string; items: PopularLink[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className="mb-3 font-display text-2xl font-semibold text-plum">{title}</h2>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-medium text-ink ring-1 ring-line hover:text-brand">
              {i.label}
              <Icon name="ChevronRight" className="size-4 text-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
