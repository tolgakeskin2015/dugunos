import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/public/listing";
import { LinkCloud, PlanCta } from "@/components/public/geo-content";
import { FaqSection, JsonLd, breadcrumbLd } from "@/components/public/geo-seo-blocks";
import { PlaceGuide } from "@/components/public/geo-rehber";
import { getCityBySlug } from "@/server/queries/listing";
import { getCityDistricts, getRegionCities } from "@/server/queries/geo-seo";
import { cityMarriage } from "@/lib/tuik";
import { geoRobots, isGeoIndexable } from "@/lib/seo-geo";
import { GELENEK } from "@/lib/yerel-rehber";
import { adetRehberi } from "@/lib/yerel-hizmet";

type P = { params: Promise<{ il: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const city = await getCityBySlug((await params).il);
  if (!city) return {};
  return {
    title: `${city.name} Düğün Adetleri, Yemekleri ve Oyunları`,
    description: `${city.name} düğün adetleri, yöresel düğün yemekleri, oyunları ve müziği; kına, sofra ve tarih planı için pratik notlar.`,
    alternates: { canonical: `/${city.slug}/dugun-adetleri` },
    robots: geoRobots(isGeoIndexable({ kind: "city", citySeo: city.seoEnabled, minFirms: 1 })),
  };
}

export default async function CityCustomsPage({ params }: P) {
  const city = await getCityBySlug((await params).il);
  const m = city ? cityMarriage(city.slug) : null;
  if (!city || !m) notFound();
  const [districts, region] = await Promise.all([getCityDistricts(city.id), getRegionCities(city.region, city.id)]);
  const g = adetRehberi({ il: city.name, slug: city.slug, region: city.region, gelenek: city.region ? GELENEK[city.region] : undefined, m, ilceAdlari: new Map(districts.map((d) => [d.slug, d.name])) });
  if (!g) notFound();
  const crumbs = [{ label: "Ana Sayfa", href: "/" }, { label: city.name, href: `/${city.slug}` }, { label: "Düğün adetleri" }];
  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-8 sm:px-6 lg:px-10">
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <h1 className="font-display text-4xl font-semibold text-plum">{city.name} Düğün Adetleri, Yemekleri ve Oyunları</h1>
      <PlaceGuide g={g} path={`/${city.slug}/dugun-adetleri`} />
      <FaqSection title={`${city.name} düğünleri hakkında sık sorulanlar`} items={g.sss} />
      <PlanCta />
      <LinkCloud title={`${city.region ?? "Yakın"} bölgesinde düğün adetleri`} items={region.map((c) => ({ label: `${c.name} düğün adetleri`, href: `/${c.slug}/dugun-adetleri` }))} />
    </div>
  );
}
