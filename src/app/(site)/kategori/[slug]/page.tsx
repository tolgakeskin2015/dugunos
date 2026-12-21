import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Breadcrumbs, BusinessGrid, CityFilter } from "@/components/public/listing";
import { getCities } from "@/server/queries/public";
import { loadListing } from "@/server/queries/listing";
import { guidesForCategory } from "@/content/rehber";
import { GuideGrid } from "@/components/public/guide";
import { MIN_INDEXABLE_FIRMS } from "@/lib/seo-geo";

type P = { params: Promise<{ slug: string }>; searchParams: Promise<{ il?: string }> };

export async function generateMetadata({ params, searchParams }: P): Promise<Metadata> {
  const { slug } = await params;
  const sp = await searchParams;
  const l = await loadListing(slug);
  if (!l) return {};
  // Üçten az gerçek (demo olmayan) onaylı firma varsa veya adres filtre parametresi taşıyorsa indekslenmez
  const real = l.businesses.filter((b) => !b.isDemo).length;
  const indexable = real >= MIN_INDEXABLE_FIRMS && Object.keys(sp).length === 0;
  return {
    title: `${l.category.name} | Türkiye`,
    description: l.category.description ?? `${l.category.name} hizmeti veren doğrulanmış işletmeler DüğünOS'ta.`,
    alternates: { canonical: `/kategori/${slug}` },
    robots: indexable ? undefined : { index: false, follow: true },
  };
}

export default async function CategoryPage({ params, searchParams }: P) {
  const { slug } = await params;
  const { il } = await searchParams;
  if (il && /^[a-z0-9-]+$/.test(il)) redirect(`/${il}/${slug}`);
  const [l, cities] = await Promise.all([loadListing(slug), getCities()]);
  if (!l) notFound();
  const guides = guidesForCategory([l.category.slug, ...(l.parent ? [l.parent.slug] : []), ...l.siblings.map((c) => c.slug)]);
  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Kategoriler", href: "/kategoriler" }, ...(l.parent ? [{ label: l.parent.name, href: `/kategori/${l.parent.slug}` }] : []), { label: l.category.name }]} />
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-5">
          {(l.category.imageUrl ?? l.parent?.imageUrl) && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={(l.category.imageUrl ?? l.parent?.imageUrl)!} alt="" className="hidden h-24 w-40 shrink-0 rounded-2xl object-cover shadow-[var(--shadow-soft)] sm:block" />
          )}
          <div>
          <h1 className="font-display text-4xl font-semibold text-plum">{l.category.name}</h1>
          {l.category.description && <p className="mt-1 max-w-2xl text-muted">{l.category.description}</p>}
          </div>
        </div>
        <CityFilter action={`/kategori/${slug}`} cities={cities} />
      </div>
      {l.siblings.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {l.siblings.map((c) => (
            <li key={c.id}><Link href={`/kategori/${c.slug}`} className={`inline-block rounded-full px-3 py-1.5 text-sm ${c.id === l.category.id ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line hover:text-brand"}`}>{c.name}</Link></li>
          ))}
        </ul>
      )}
      <BusinessGrid items={l.businesses} emptyTitle={`${l.category.name} kategorisindeki ilk işletmeler yolda`} emptyText="Yalnızca belgeleri doğrulanmış işletmeleri listeleriz. İhtiyacınızı ücretsiz planınıza ekleyin; uygun işletmeler katıldığında haberdar olun." />
      {guides.length > 0 && (
        <section aria-labelledby="kategori-rehber" className="space-y-4 pt-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="kategori-rehber" className="font-display text-2xl font-semibold text-plum">{l.category.name} için rehberler</h2>
            <Link href="/rehber" className="shrink-0 text-sm font-semibold text-brand hover:underline">Tüm rehberler</Link>
          </div>
          <GuideGrid items={guides} />
        </section>
      )}
    </div>
  );
}
