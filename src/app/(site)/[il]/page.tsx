import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/public/listing";
import { CategorySummary, LinkCloud, LocalIntro, NikahInfo, PlanCta } from "@/components/public/geo-content";
import { getCategoryTree } from "@/server/queries/public";
import { getCityBySlug } from "@/server/queries/listing";
import { firmCountsByDistrict, firmCountsByParentCategory, firmTotal, getCityDistricts, getRegionCities, getSeoText } from "@/server/queries/geo-seo";
import { directoryCountsByParent } from "@/server/queries/directory";
import { FeaturedStrip } from "@/components/public/featured-firms";
import { PlaceExtras } from "@/components/public/geo-place-extras";
import { CityMarriageCard, marriageFaq } from "@/components/public/geo-tuik";
import { loadPlaceGuide, PlaceGuide } from "@/components/public/geo-rehber";
import { cityMarriage, fmtInt, TUIK_YIL } from "@/lib/tuik";
import { geoRobots, isGeoIndexable, seoPath } from "@/lib/seo-geo";

type P = { params: Promise<{ il: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const city = await getCityBySlug((await params).il);
  if (!city) return {};
  const t = await getSeoText(seoPath(city.slug));
  return {
    title: t?.title || `${city.name} Düğün Salonu, Kuaför ve Gelinlik Rehberi`,
    description: t?.metaDescription || `${city.name} için düğün rehberi: salon, gelinlik, kuaför ve fotoğrafçı seçimi, dış çekim yerleri, en yoğun düğün ayları ve nikâh başvurusu bilgileri.`,
    alternates: { canonical: `/${city.slug}` },
    robots: geoRobots(isGeoIndexable({ kind: "city", citySeo: city.seoEnabled, minFirms: 1 })),
  };
}

export default async function CityPage({ params }: P) {
  const { il } = await params;
  const city = await getCityBySlug(il);
  if (!city) notFound();
  const [tree, counts, total, districts, byDistrict, region, text, listed] = await Promise.all([
    getCategoryTree(),
    firmCountsByParentCategory(city.id),
    firmTotal(city.id),
    getCityDistricts(city.id),
    firmCountsByDistrict(city.id),
    getRegionCities(city.region, city.id),
    getSeoText(seoPath(city.slug)),
    directoryCountsByParent(city.id),
  ]);
  const rehberde = [...listed.values()].reduce((a, b) => a + b, 0);
  const marriage = cityMarriage(city.slug);
  const fallback =
    `${city.name}${city.region ? `, ${city.region} Bölgesi'nde yer alan ve` : ""} ${districts.length} ilçeden oluşan bir ilimizdir. ` +
    (marriage ? `TÜİK verilerine göre ${TUIK_YIL} yılında ${city.name} için ${fmtInt(marriage.y2025)} evlenme kaydedildi; en yoğun aylar ${marriage.topMonths.join(", ")}. ` : "") +
    (total > 0
      ? `DüğünOS'ta ${city.name} için şu an ${total} doğrulanmış işletme listeleniyor. Aşağıdan kategori ve ilçe seçerek karşılaştırabilir, teklif isteyebilirsiniz.`
      : `${city.name} için ${rehberde ? `${fmtInt(rehberde)} düğün firmasının adres ve iletişim bilgisi kategori kategori listeleniyor` : "işletme doğrulamaları sürüyor"}. Bu sayfada ilçe ilçe hizmet kategorilerini, nikâh başvurusu bilgilerini ve ücretsiz planlama araçlarını bulabilirsiniz.`);
  const crumbs = [{ label: "Ana Sayfa", href: "/" }, { label: city.name }];
  const districtNames = new Map(districts.map((d) => [d.slug, d.name]));
  const guide = marriage ? await loadPlaceGuide({ kind: "city", city, tree, counts, firmTotal: total, m: marriage, districtNames }) : null;
  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={crumbs} />
      <header className="space-y-3">
        <h1 className="font-display text-4xl font-semibold text-plum">{text?.title || `${city.name} Düğün Salonu, Kuaför ve Gelinlik Rehberi`}</h1>
        <LocalIntro custom={text?.intro} fallback={fallback} />
      </header>
      {total + rehberde === 0 && guide && <PlaceGuide g={guide} path={`/${city.slug}`} />}
      <CategorySummary tree={tree} counts={counts} listed={listed} base={`/${city.slug}`} />
      <FeaturedStrip city={city} total={total} />
      {marriage && <CityMarriageCard m={marriage} citySlug={city.slug} districtNames={districtNames} />}
      <LinkCloud
        title={`${city.name} ilçeleri`}
        items={districts.map((d) => ({ label: d.name, href: `/${city.slug}/${d.slug}`, note: byDistrict.get(d.id) ? `(${byDistrict.get(d.id)})` : undefined }))}
      />
      {total + rehberde > 0 && guide && <PlaceGuide g={guide} path={`/${city.slug}`} />}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <NikahInfo place={city.name} />
        <PlanCta />
      </div>
      <PlaceExtras place={city.name} shortName={city.name} base={`/${city.slug}`} tree={tree} counts={counts} firmTotal={total} crumbs={crumbs} extraFaq={[...(guide?.sss ?? []), ...(marriage ? marriageFaq({ place: city.name, cityName: city.name, m: marriage }) : [])]} />
      <LinkCloud title={`${city.region ?? "Yakın"} bölgesindeki diğer iller`} items={region.map((c) => ({ label: c.name, href: `/${c.slug}` }))} />
    </div>
  );
}
