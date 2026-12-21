import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Card } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/public/listing";
import { getCategoryTree } from "@/server/queries/public";
import { responsiveImg } from "@/lib/responsive-image";

export const metadata = { title: "Tüm Kategoriler", description: "Düğün mekanından gelinliğe, kuyumcudan balayına evliliğe dair tüm hizmet ve ürün kategorileri.", alternates: { canonical: "/kategoriler" } };

export default async function CategoriesPage() {
  const tree = await getCategoryTree();
  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Kategoriler" }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">Tüm Kategoriler</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tree.map((p) => (
          <Card key={p.id} className="overflow-hidden transition hover:shadow-[var(--shadow-card)]">
            <Link href={`/kategori/${p.slug}`} tabIndex={-1} aria-hidden>
              {p.imageUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img {...responsiveImg(p.imageUrl, "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw")} alt="" loading="lazy" decoding="async" className="aspect-[5/2] w-full object-cover" />
              ) : (
                <span className="relative grid aspect-[5/2] w-full place-items-center overflow-hidden bg-powder-50">
                  <span aria-hidden className="absolute -top-10 -right-8 size-40 rounded-full bg-powder" />
                  <span aria-hidden className="absolute -bottom-12 -left-6 size-32 rounded-full bg-brand-50" />
                  <span className="relative grid size-20 place-items-center rounded-3xl bg-white shadow-[var(--shadow-soft)]">
                    <Icon name={p.icon ?? "Tag"} className="size-10 text-brand" strokeWidth={1.4} />
                  </span>
                </span>
              )}
            </Link>
            <div className="p-5">
            <Link href={`/kategori/${p.slug}`} className="flex items-center gap-3 text-lg font-semibold text-ink hover:text-brand">
              <Icon name={p.icon ?? "Tag"} className="size-6 text-brand" /> {p.name}
            </Link>
            {p.children.length > 0 && (
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.children.map((c) => (
                  <li key={c.id}><Link href={`/kategori/${c.slug}`} className="inline-block rounded-full bg-powder-50 px-3 py-1 text-sm text-ink hover:bg-powder hover:text-brand">{c.name}</Link></li>
                ))}
              </ul>
            )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
