import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { GeoListing } from "@/components/public/geo-listing";
import { getDistricts } from "@/server/queries/public";
import { getCityBySlug, getDistrictById, getDistrictBySlug, loadListing } from "@/server/queries/listing";

type P = { params: Promise<{ il: string; seg: string }>; searchParams: Promise<{ ilce?: string }> };

async function load(il: string, seg: string) {
  const city = await getCityBySlug(il);
  if (!city) return null;
  const l = await loadListing(seg, city.id);
  if (!l) return null;
  return { city, l };
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { il, seg } = await params;
  const r = await load(il, seg);
  if (!r) return {};
  const indexable = r.city.seoEnabled && r.l.businesses.length > 0;
  return {
    title: `${r.city.name} ${r.l.category.name}`,
    description: `${r.city.name} bölgesinde hizmet veren doğrulanmış ${r.l.category.name.toLocaleLowerCase("tr")} işletmeleri.`,
    alternates: { canonical: `/${r.city.slug}/${r.l.category.slug}` },
    robots: indexable ? undefined : { index: false, follow: true },
  };
}

export default async function CityCategoryPage({ params, searchParams }: P) {
  const { il, seg } = await params;
  const { ilce } = await searchParams;
  const r = await load(il, seg);
  if (!r) notFound();
  if (ilce) {
    const d = /^\d+$/.test(ilce) ? await getDistrictById(Number(ilce)) : await getDistrictBySlug(r.city.id, ilce);
    if (d && d.cityId === r.city.id) redirect(`/${r.city.slug}/${d.slug}/${r.l.category.slug}`);
  }
  const districts = await getDistricts(r.city.id);
  return <GeoListing l={r.l} city={r.city} districts={districts} />;
}
