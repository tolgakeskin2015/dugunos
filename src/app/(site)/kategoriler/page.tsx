import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Card } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/public/listing";
import { getCategoryTree } from "@/server/queries/public";

export const metadata = { title: "Tüm Kategoriler", description: "Düğün mekanından gelinliğe, kuyumcudan balayına evliliğe dair tüm hizmet ve ürün kategorileri.", alternates: { canonical: "/kategoriler" } };

export default async function CategoriesPage() {
  const tree = await getCategoryTree();
  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Kategoriler" }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">Tüm Kategoriler</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tree.map((p) => (
          <Card key={p.id} className="overflow-hidden">
            {p.imageUrl && (
              <Link href={`/kategori/${p.slug}`} tabIndex={-1} aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.imageUrl} alt="" loading="lazy" className="aspect-[5/2] w-full object-cover" />
              </Link>
            )}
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
