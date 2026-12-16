import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GeoListing } from "@/components/public/geo-listing";
import { getDistricts } from "@/server/queries/public";
import { getCityBySlug, getDistrictBySlug, loadListing } from "@/server/queries/listing";

type P = { params: Promise<{ il: string; seg: string; kategori: string }> };

async function load(il: string, ilce: string, kategori: string) {
  const city = await getCityBySlug(il);
  if (!city) return null;
  const district = await getDistrictBySlug(city.id, ilce);
  if (!district) return null;
  const l = await loadListing(kategori, city.id, district.id);
  if (!l) return null;
  return { city, district, l };
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { il, seg, kategori } = await params;
  const r = await load(il, seg, kategori);
  if (!r) return {};
  const indexable = r.city.seoEnabled && r.l.businesses.length > 0;
  return {
    title: `${r.district.name} ${r.l.category.name} | ${r.city.name}`,
    description: `${r.district.name}, ${r.city.name} bölgesinde hizmet veren doğrulanmış ${r.l.category.name.toLocaleLowerCase("tr")} işletmeleri.`,
    alternates: { canonical: `/${r.city.slug}/${r.district.slug}/${r.l.category.slug}` },
    robots: indexable ? undefined : { index: false, follow: true },
  };
}

export default async function DistrictCategoryPage({ params }: P) {
  const { il, seg, kategori } = await params;
  const r = await load(il, seg, kategori);
  if (!r) notFound();
  const districts = await getDistricts(r.city.id);
  return <GeoListing l={r.l} city={r.city} district={r.district} districts={districts} />;
}
