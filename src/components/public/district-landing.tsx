import type { Metadata } from "next";
import { Breadcrumbs, BusinessGrid } from "./listing";
import { CategorySummary, LinkCloud, LocalIntro, NikahInfo, PlanCta } from "./geo-content";
import { getCategoryTree, listPublicBusinesses } from "@/server/queries/public";
import { firmCountsByParentCategory, firmTotal, getCityDistricts, getSeoText } from "@/server/queries/geo-seo";
import { DirectorySection } from "./directory";
import { directoryCountsByParent, listDirectory } from "@/server/queries/directory";
import { FeaturedStrip } from "./featured-firms";
import { PlaceExtras } from "./geo-place-extras";
import { DistrictMarriageCard, marriageFaq } from "./geo-tuik";
import { loadPlaceGuide, PlaceGuide } from "./geo-rehber";
import { cityMarriage, districtMarriage, fmtInt, TUIK_YIL } from "@/lib/tuik";
import { geoRobots, isGeoIndexable, seoPath } from "@/lib/seo-geo";

type City = { id: number; name: string; slug: string; region: string | null; seoEnabled: boolean };
type District = { id: number; name: string; slug: string; seoEnabled: boolean };

/** "Merkez" tek başına bir yer adı değildir: başlıkta il adıyla yazılır. */
const tamAd = (city: City, d: District) => (d.slug === "merkez" ? `${city.name} Merkez` : d.name);

export async function districtMetadata(city: City, district: District): Promise<Metadata> {
  const t = await getSeoText(seoPath(city.slug, district.slug));
  return {
    title: t?.title || `${tamAd(city, district)} Düğün Salonu, Kuaför ve Gelinlik Rehberi${district.slug === "merkez" ? "" : ` | ${city.name}`}`,
    description: t?.metaDescription || `${district.name} (${city.name}) için düğün rehberi: salon, gelinlik, kuaför ve fotoğrafçı seçimi, dış çekim yerleri, yoğun aylar ve nikâh başvurusu.`,
    alternates: { canonical: `/${city.slug}/${district.slug}` },
    robots: geoRobots(isGeoIndexable({ kind: "district", citySeo: city.seoEnabled, districtSeo: district.seoEnabled, minFirms: 1 })),
  };
}

export async function DistrictLanding({ city, district }: { city: City; district: District }) {
  const [tree, counts, firms, siblings, text, total, listed, rehberFirmalari] = await Promise.all([
    getCategoryTree(),
    firmCountsByParentCategory(city.id, district.id),
    listPublicBusinesses({ cityId: city.id, districtId: district.id, limit: 12 }),
    getCityDistricts(city.id),
    getSeoText(seoPath(city.slug, district.slug)),
    firmTotal(city.id, district.id),
    directoryCountsByParent(city.id, district.id),
    listDirectory({ cityId: city.id, districtId: district.id, limit: 12 }),
  ]);
  const rehberde = [...listed.values()].reduce((a, b) => a + b, 0);
  const cm = cityMarriage(city.slug);
  const dm = districtMarriage(city.slug, district.slug);
  const fallback =
    `${district.name}, ${city.name} iline bağlı bir ilçedir. ` +
    (dm ? `TÜİK verilerine göre ${TUIK_YIL} yılında ${district.name} için ${fmtInt(dm.y2025)} evlenme kaydedildi. ` : "") +
    (total > 0
      ? `DüğünOS'ta ${district.name} bölgesine hizmet veren doğrulanmış işletmeler aşağıda kategori kategori listeleniyor.`
      : `${district.name} için ${rehberde ? `${fmtInt(rehberde)} düğün firmasının adres ve iletişim bilgisi aşağıda` : "işletme doğrulamaları sürüyor"}. ${city.name} genelindeki işletmelere göz atabilir, nikâh başvurusu bilgilerini ve ücretsiz planlama araçlarını kullanabilirsiniz.`);
  const guide = cm ? await loadPlaceGuide({ kind: "district", city, district, tree, counts, firmTotal: total, m: cm, d: dm, districtNames: new Map(siblings.map((x) => [x.slug, x.name])) }) : null;
  const name = `${tamAd(city, district)} Düğün Salonu, Kuaför ve Gelinlik Rehberi`;
  const crumbs = [{ label: "Ana Sayfa", href: "/" }, { label: city.name, href: `/${city.slug}` }, { label: district.name }];
  return (
    <div className="mx-auto max-w-[1400px] space-y-8 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={crumbs} />
      <header className="space-y-3">
        <h1 className="font-display text-4xl font-semibold text-plum">{text?.title || name}</h1>
        <LocalIntro custom={text?.intro} fallback={fallback} />
      </header>
      {total + rehberde === 0 && guide && <PlaceGuide g={guide} path={`/${city.slug}/${district.slug}`} />}
      <CategorySummary tree={tree} counts={counts} listed={listed} base={`/${city.slug}/${district.slug}`} />
      <DirectorySection title={`${tamAd(city, district)} düğün firmaları`} items={rehberFirmalari} total={rehberde} />
      {cm && dm && <DistrictMarriageCard name={district.name} cityName={city.name} d={dm} m={cm} />}
      <FeaturedStrip city={city} total={total} />
      {firms.length > 0 && (
        <section>
          <h2 className="mb-3 font-display text-2xl font-semibold text-plum">{district.name} bölgesindeki işletmeler</h2>
          <BusinessGrid items={firms} emptyTitle="" emptyText="" />
        </section>
      )}
      {total + rehberde > 0 && guide && <PlaceGuide g={guide} path={`/${city.slug}/${district.slug}`} />}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <NikahInfo place={district.name} />
        <PlanCta />
      </div>
      <PlaceExtras place={`${district.name}, ${city.name}`} shortName={district.name} base={`/${city.slug}/${district.slug}`} tree={tree} counts={counts} firmTotal={total} crumbs={crumbs} extraFaq={[...(guide?.sss ?? []), ...(cm ? marriageFaq({ place: district.name, cityName: city.name, m: cm, d: dm }) : [])]} />
      <LinkCloud title={`${city.name} ilindeki diğer ilçeler`} items={siblings.filter((d) => d.id !== district.id).map((d) => ({ label: d.name, href: `/${city.slug}/${d.slug}` }))} />
    </div>
  );
}
