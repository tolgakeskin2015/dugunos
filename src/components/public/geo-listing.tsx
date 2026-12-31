import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs, BusinessGrid } from "./listing";
import type { loadListing } from "@/server/queries/listing";
import { FeaturedStrip } from "./featured-firms";
import { JsonLd, breadcrumbLd, siteUrl } from "./geo-seo-blocks";

type Listing = NonNullable<Awaited<ReturnType<typeof loadListing>>>;

export function GeoListing({ l, city, district, districts, title, intro, once, directory, children }: { l: Listing; city: { id: number; name: string; slug: string }; district?: { name: string; slug: string }; districts: { name: string; slug: string }[]; title?: string | null; intro?: ReactNode; once?: ReactNode; directory?: ReactNode; children?: ReactNode }) {
  const place = district ? `${district.name}, ${city.name}` : city.name;
  const crumbs = [
    { label: "Ana Sayfa", href: "/" },
    { label: city.name, href: `/${city.slug}` },
    ...(district ? [{ label: district.name, href: `/${city.slug}/${district.slug}` }] : []),
    { label: l.category.name },
  ];
  const json = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${place} ${l.category.name}`,
    itemListElement: l.businesses.slice(0, 30).map((b, i) => ({ "@type": "ListItem", position: i + 1, url: siteUrl(`/firma/${b.slug}`), name: b.displayName })),
  };
  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-8 sm:px-6 lg:px-10">
      {l.businesses.length > 0 && <JsonLd data={json} />}
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="font-display text-4xl font-semibold text-plum">{title || `${place} ${l.category.name}`}</h1>
      {intro}
      <form className="flex flex-wrap items-center gap-2" action={`/${city.slug}/${l.category.slug}`} method="get">
        <label htmlFor="ilce" className="text-sm text-muted">İlçe</label>
        <select id="ilce" name="ilce" defaultValue={district?.slug ?? ""} className="h-10 rounded-full border border-line bg-white px-4 text-sm">
          <option value="">Tüm {city.name}</option>
          {districts.map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
        </select>
        <button className="h-10 rounded-full bg-plum px-5 text-sm font-semibold text-white">Göster</button>
        <Link href={`/ara?kategori=${l.category.slug}&il=${city.slug}`} className="text-sm font-semibold text-brand hover:underline">Tarih, kapasite ve fiyata göre filtrele →</Link>
      </form>
      {l.siblings.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {l.siblings.map((c) => (
            <li key={c.id}><Link href={district ? `/${city.slug}/${district.slug}/${c.slug}` : `/${city.slug}/${c.slug}`} className={`inline-block rounded-full px-3 py-1.5 text-sm ${c.id === l.category.id ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line hover:text-brand"}`}>{c.name}</Link></li>
          ))}
        </ul>
      )}
      {once}
      <FeaturedStrip city={city} total={l.businesses.length} categoryIds={[l.category.id, ...(l.parent ? [] : l.siblings.map((c) => c.id))]} />
      {(l.businesses.length > 0 || !directory) && <BusinessGrid items={l.businesses} emptyTitle={`${place} için henüz doğrulanmış ${l.category.name.toLocaleLowerCase("tr")} işletmesi yok`} emptyText="Bu bölgede hizmet veren işletmeler doğrulandıkça burada listelenecek." />}
      {directory}
      {children}
    </div>
  );
}
