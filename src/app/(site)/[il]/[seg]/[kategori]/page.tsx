import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GeoCategoryPage, geoCategoryMetadata } from "@/components/public/geo-category-page";
import { pageOf } from "@/components/ui/pager";
import { getDistricts } from "@/server/queries/public";
import { getCityBySlug, getDistrictBySlug, loadListing } from "@/server/queries/listing";

type P = { params: Promise<{ il: string; seg: string; kategori: string }>; searchParams: Promise<{ sayfa?: string }> };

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
  return geoCategoryMetadata(r.city, r.district, r.l);
}

export default async function DistrictCategoryPage({ params, searchParams }: P) {
  const { il, seg, kategori } = await params;
  const r = await load(il, seg, kategori);
  if (!r) notFound();
  const districts = await getDistricts(r.city.id);
  return <GeoCategoryPage city={r.city} district={r.district} l={r.l} districts={districts} page={pageOf((await searchParams).sayfa)} />;
}
