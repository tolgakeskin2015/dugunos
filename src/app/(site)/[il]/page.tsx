import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Breadcrumbs } from "@/components/public/listing";
import { getCategoryTree } from "@/server/queries/public";
import { getCityBySlug } from "@/server/queries/listing";

type P = { params: Promise<{ il: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const city = await getCityBySlug((await params).il);
  if (!city) return {};
  return { title: `${city.name} Düğün ve Evlilik Hizmetleri`, alternates: { canonical: `/${city.slug}` }, robots: city.seoEnabled ? undefined : { index: false, follow: true } };
}

export default async function CityPage({ params }: P) {
  const { il } = await params;
  const city = await getCityBySlug(il);
  if (!city) notFound();
  const tree = await getCategoryTree();
  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: city.name }]} />
      <h1 className="font-serif text-4xl font-semibold text-plum">{city.name} Düğün ve Evlilik Hizmetleri</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tree.map((p) => (
          <Card key={p.id} className="p-5">
            <Link href={`/${city.slug}/${p.slug}`} className="flex items-center gap-3 font-semibold hover:text-brand"><Icon name={p.icon ?? "Tag"} className="size-5 text-brand" />{city.name} {p.name}</Link>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
              {p.children.map((c) => <li key={c.id}><Link href={`/${city.slug}/${c.slug}`} className="hover:text-brand">{c.name}</Link></li>)}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
}
