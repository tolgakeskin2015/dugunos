import type { Metadata } from "next";
import { GeoListing } from "./geo-listing";
import { CategoryGuide, LinkCloud, LocalIntro, PlanCta } from "./geo-content";
import type { loadListing } from "@/server/queries/listing";
import { getGeoSeoSettings, getSeoText } from "@/server/queries/geo-seo";
import { geoRobots, isGeoIndexable, seoPath } from "@/lib/seo-geo";

type Listing = NonNullable<Awaited<ReturnType<typeof loadListing>>>;
type City = { id: number; name: string; slug: string; seoEnabled: boolean };
type District = { id: number; name: string; slug: string; seoEnabled: boolean };

const lower = (s: string) => s.toLocaleLowerCase("tr");

export async function geoCategoryMetadata(city: City, district: District | null, l: Listing): Promise<Metadata> {
  const path = seoPath(city.slug, district?.slug, l.category.slug);
  const [text, cfg] = await Promise.all([getSeoText(path), getGeoSeoSettings()]);
  const place = district ? `${district.name}, ${city.name}` : city.name;
  const indexable = isGeoIndexable({
    kind: district ? "district-category" : "city-category",
    citySeo: city.seoEnabled,
    districtSeo: district?.seoEnabled,
    firmCount: l.businesses.length,
    hasLocalText: Boolean(text?.intro.trim()),
    minFirms: cfg.minFirms,
  });
  return {
    title: text?.title || (district ? `${district.name} ${l.category.name} | ${city.name}` : `${city.name} ${l.category.name}`),
    description: text?.metaDescription || `${place} bölgesinde hizmet veren doğrulanmış ${lower(l.category.name)} işletmeleri, seçim rehberi ve ücretsiz teklif isteme.`,
    alternates: { canonical: `/${path}` },
    robots: geoRobots(indexable),
  };
}

export async function GeoCategoryPage({ city, district, l, districts }: { city: City; district: District | null; l: Listing; districts: { id: number; name: string; slug: string }[] }) {
  const text = await getSeoText(seoPath(city.slug, district?.slug, l.category.slug));
  const place = district ? `${district.name}, ${city.name}` : city.name;
  const n = l.businesses.length;
  const cat = lower(l.category.name);
  const fallback =
    n > 0
      ? `${place} bölgesinde hizmet veren ${n} doğrulanmış ${cat} işletmesi aşağıda listeleniyor. İşletmelerin hizmet bölgesi, belgeleri ve paketleri DüğünOS ekibi tarafından kontrol edilir; ücretsiz hesabınızla teklif isteyebilir, karşılaştırabilirsiniz.`
      : `${place} için doğrulanmış ${cat} işletmesi henüz bulunmuyor. İşletmeler başvurup doğrulandıkça burada listelenecek; bu arada aşağıdaki seçim rehberinden yararlanabilir${district ? ` ya da tüm ${city.name} sonuçlarına bakabilirsiniz` : ""}.`;
  const guide = l.category.seoGuide || l.parent?.seoGuide || null;
  const base = district ? `/${city.slug}/${district.slug}` : `/${city.slug}`;
  return (
    <GeoListing l={l} city={city} district={district ?? undefined} districts={districts} title={text?.title} intro={<LocalIntro custom={text?.intro} fallback={fallback} />}>
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <CategoryGuide title={`${l.category.name} seçerken nelere dikkat edilmeli?`} guide={guide} />
        <PlanCta />
      </div>
      {district ? (
        <LinkCloud
          title="Diğer bağlantılar"
          items={[
            { label: `Tüm ${city.name} ${cat}`, href: `/${city.slug}/${l.category.slug}` },
            { label: `${district.name} düğün hizmetleri`, href: base },
          ]}
        />
      ) : (
        <LinkCloud title={`İlçelere göre ${city.name} ${cat}`} items={districts.map((d) => ({ label: `${d.name} ${cat}`, href: `/${city.slug}/${d.slug}/${l.category.slug}` }))} />
      )}
    </GeoListing>
  );
}
