import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { GeoCategoryPage, geoCategoryMetadata } from "@/components/public/geo-category-page";
import { DistrictLanding, districtMetadata } from "@/components/public/district-landing";
import { pageOf } from "@/components/ui/pager";
import { getDistricts } from "@/server/queries/public";
import { getCityBySlug, getDistrictById, getDistrictBySlug, loadListing } from "@/server/queries/listing";

type P = { params: Promise<{ il: string; seg: string }>; searchParams: Promise<{ ilce?: string; sayfa?: string }> };

/** /{il}/{seg}: seg bir kategori ise il+kategori listesi, değilse ilçe ana sayfası. */
async function load(il: string, seg: string) {
  const city = await getCityBySlug(il);
  if (!city) return null;
  const l = await loadListing(seg, city.id);
  if (l) return { kind: "category" as const, city, l };
  const district = await getDistrictBySlug(city.id, seg);
  if (district) return { kind: "district" as const, city, district };
  return null;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { il, seg } = await params;
  const r = await load(il, seg);
  if (!r) return {};
  return r.kind === "category" ? geoCategoryMetadata(r.city, null, r.l) : districtMetadata(r.city, r.district);
}

export default async function CitySegmentPage({ params, searchParams }: P) {
  const { il, seg } = await params;
  const { ilce, sayfa } = await searchParams;
  const r = await load(il, seg);
  if (!r) notFound();
  if (r.kind === "district") return <DistrictLanding city={r.city} district={r.district} />;
  if (ilce) {
    const d = /^\d+$/.test(ilce) ? await getDistrictById(Number(ilce)) : await getDistrictBySlug(r.city.id, ilce);
    if (d && d.cityId === r.city.id) redirect(`/${r.city.slug}/${d.slug}/${r.l.category.slug}`);
  }
  const districts = await getDistricts(r.city.id);
  return <GeoCategoryPage city={r.city} district={null} l={r.l} districts={districts} page={pageOf(sayfa)} />;
}
