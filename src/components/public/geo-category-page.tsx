import type { Metadata } from "next";
import { cache } from "react";
import { GeoListing } from "./geo-listing";
import { CategoryGuide, LinkCloud, LocalIntro, PlanCta } from "./geo-content";
import { CategoryArticle, FaqSection, JsonLd, PriceBlock, siteUrl } from "./geo-seo-blocks";
import type { loadListing } from "@/server/queries/listing";
import { DirectorySection } from "./directory";
import { countDirectoryIn, listDirectory } from "@/server/queries/directory";
import { getCategoryTree } from "@/server/queries/public";
import { getGeoSeoSettings, getSeoText, priceRows } from "@/server/queries/geo-seo";
import { geoRobots, isGeoIndexable, rehberliMi, seoPath } from "@/lib/seo-geo";
import { HIZMET_ACIKLAMA, HIZMET_BASLIK, hizmetRehberi } from "@/lib/yerel-hizmet";
import { PlaceGuide } from "./geo-rehber";
import { priceStats } from "@/lib/price-stats";
import { categoryFaq } from "@/lib/geo-faq";
import { kategoriYerel, yerlestir } from "@/content/yerel";
import { CATEGORY_GUIDES } from "@/db/seed/guides";
import { cityMarriage, districtMarriage, fmtInt, TUIK_YIL } from "@/lib/tuik";

type Listing = NonNullable<Awaited<ReturnType<typeof loadListing>>>;
type City = { id: number; name: string; slug: string; region: string | null; seoEnabled: boolean };
type District = { id: number; name: string; slug: string; seoEnabled: boolean };

const lower = (s: string) => s.toLocaleLowerCase("tr");

/** Kategori + alt kategorilerin kimlikleri (listeleme ile aynı kapsam). */
function categoryIds(l: Listing) {
  return l.parent ? [l.category.id] : [l.category.id, ...l.siblings.map((c) => c.id)];
}

const loadPrices = cache(async (idsKey: string, cityId: number, districtId?: number) => priceStats(await priceRows(idsKey.split(","), cityId, districtId)));

function names(city: City, district: District | null, l: Listing, hasPrices: boolean, rehberde: number) {
  const c = kategoriYerel(l.category.slug, l.parent?.slug);
  const baslik = c?.baslik ?? l.category.name;
  const suffix = hasPrices ? " ve Fiyatları" : "";
  const place = district ? `${district.name}, ${city.name}` : city.name;
  // Bu ilde listelenecek firma azken sayfa bir seçim rehberidir; başlık bunu açıkça söyler
  const slug = l.category.slug;
  if (!district && rehberliMi(slug) && l.businesses.length + rehberde < 3) {
    const rehber = HIZMET_BASLIK[slug](city.name);
    return { c, baslik, place, h1: rehber, title: rehber };
  }
  return {
    c,
    baslik,
    place,
    h1: `${district ? district.name : city.name} ${baslik}${suffix}`,
    title: district ? `${district.name} ${baslik}${suffix} | ${city.name}` : `${city.name} ${baslik}${suffix}`,
  };
}

export async function geoCategoryMetadata(city: City, district: District | null, l: Listing): Promise<Metadata> {
  const path = seoPath(city.slug, district?.slug, l.category.slug);
  const ids = categoryIds(l).join(",");
  const [text, cfg, prices, rehberde] = await Promise.all([getSeoText(path), getGeoSeoSettings(), loadPrices(ids, city.id, district?.id), countDirectoryIn(ids, city.id, district?.id)]);
  const n = names(city, district, l, prices.length > 0, rehberde);
  const indexable = isGeoIndexable({
    kind: district ? "district-category" : "city-category",
    citySeo: city.seoEnabled,
    districtSeo: district?.seoEnabled,
    firmCount: l.businesses.length,
    hasLocalText: Boolean(text?.intro.trim()),
    localGuide: !district && rehberliMi(l.category.slug),
    minFirms: cfg.minFirms,
  });
  const count = `${l.businesses.length > 0 ? `${l.businesses.length} doğrulanmış işletme, ` : ""}${rehberde > 0 ? `${fmtInt(rehberde)} firmanın adres ve telefonu, ` : ""}`;
  return {
    title: text?.title || n.title,
    description:
      text?.metaDescription ||
      (!district && rehberliMi(l.category.slug) && l.businesses.length + rehberde < 3 ? HIZMET_ACIKLAMA[l.category.slug](city.name) : null) ||
      `${n.place} ${lower(n.baslik)}: ${count}${prices.length ? "gerçek işletme fiyatlarından fiyat aralığı, " : ""}seçim rehberi, sık sorulan sorular ve ücretsiz teklif isteme.`,
    alternates: { canonical: `/${path}` },
    robots: geoRobots(indexable),
  };
}

export async function GeoCategoryPage({ city, district, l, districts, page = 1 }: { page?: number; city: City; district: District | null; l: Listing; districts: { id: number; name: string; slug: string }[] }) {
  const path = seoPath(city.slug, district?.slug, l.category.slug);
  const ids = categoryIds(l);
  const [text, prices, tree, rehberde, rehberFirmalari] = await Promise.all([
    getSeoText(path),
    loadPrices(ids.join(","), city.id, district?.id),
    getCategoryTree(),
    countDirectoryIn(ids.join(","), city.id, district?.id),
    listDirectory({ categoryIds: ids, cityId: city.id, districtId: district?.id, page }),
  ]);
  const { c, baslik, place, h1 } = names(city, district, l, prices.length > 0, rehberde);
  const n = l.businesses.length;
  const firmSentence =
    n > 0
      ? `Şu an ${place} bölgesine hizmet veren ${n} doğrulanmış işletme aşağıda listeleniyor; belgeleri ve hizmet bölgeleri DüğünOS ekibi tarafından kontrol edilir.`
      : `${place} için henüz doğrulanmış işletme bulunmuyor; ${rehberde > 0 ? `bölgedeki ${fmtInt(rehberde)} firmanın adres ve iletişim bilgisi aşağıda` : "işletmeler doğrulandıkça burada listelenecek"}${district && !rehberde ? `. Bu arada tüm ${city.name} sonuçlarına bakabilirsiniz` : ""}.`;
  const cm = cityMarriage(city.slug);
  const dm = district ? districtMarriage(city.slug, district.slug) : null;
  const marriageSentence = cm ? `TÜİK verilerine göre ${TUIK_YIL} yılında ${district ? district.name : city.name} için ${fmtInt(dm?.y2025 ?? cm.y2025)} evlenme kaydedildi.` : "";
  const fallback = [c ? yerlestir(c.ozet, place) : "", marriageSentence, firmSentence].filter(Boolean).join(" ");
  const localTiming = cm ? `TÜİK ${TUIK_YIL} verilerine göre ${city.name} ilinde en çok evlenmenin gerçekleştiği aylar ${cm.topMonths.join(", ")}. Bu aylarda tarih bulmak zorlaşabileceği için görüşmelere erken başlayın.` : null;
  // Yöneticinin yazdığı rehber, başlangıç (seed) metninden farklıysa ek not olarak gösterilir; aynıysa yeni içerikle tekrar olmasın diye gizlenir.
  const rawGuide = l.category.seoGuide || l.parent?.seoGuide || null;
  const seedGuides = new Set(Object.values(CATEGORY_GUIDES).map((g) => g.trim()));
  const adminGuide = rawGuide && !(c && seedGuides.has(rawGuide.trim())) ? rawGuide : null;
  const base = district ? `/${city.slug}/${district.slug}` : `/${city.slug}`;

  const slugName = new Map<string, string>();
  for (const p of tree) {
    slugName.set(p.slug, p.name);
    for (const ch of p.children) slugName.set(ch.slug, ch.name);
  }
  const related = (c?.ilgili ?? []).filter((s) => s !== l.category.slug && slugName.has(s)).map((s) => {
    const r = kategoriYerel(s, tree.find((p) => p.children.some((ch) => ch.slug === s))?.slug);
    const label = r?.baslik ?? slugName.get(s)!;
    return { label: `${district?.name ?? city.name} ${label}`, href: `${base}/${s}` };
  });

  const slug = l.category.slug;
  const rehber = !district && cm && rehberliMi(slug) ? hizmetRehberi({ hizmet: slug, il: city.name, slug: city.slug, region: city.region, m: cm, ilceAdlari: new Map(districts.map((d) => [d.slug, d.name])) }) : null;
  const rehberKutusu = rehber ? <PlaceGuide g={rehber} path={`/${path}`} /> : null;

  const faq = categoryFaq({
    place,
    title: baslik,
    firmCount: n,
    prices,
    priceFactors: c?.fiyat ?? [],
    extra: [...(rehber?.sss ?? []), ...(c?.sss ?? []).map((f) => ({ s: yerlestir(f.s, place), c: yerlestir(f.c, place) }))],
  });

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${place} ${baslik}`,
    serviceType: l.category.name,
    url: siteUrl(`/${path}`),
    areaServed: district
      ? { "@type": "AdministrativeArea", name: district.name, containedInPlace: { "@type": "AdministrativeArea", name: city.name } }
      : { "@type": "AdministrativeArea", name: city.name },
    ...(prices.length
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "TRY",
            lowPrice: Math.min(...prices.map((p) => p.min)) / 100,
            highPrice: Math.max(...prices.map((p) => p.max)) / 100,
            offerCount: prices.reduce((a, p) => a + p.firms, 0),
          },
        }
      : {}),
  };

  return (
    <GeoListing l={l} city={city} district={district ?? undefined} districts={districts} title={text?.title || h1} intro={<LocalIntro custom={text?.intro} fallback={fallback} />} once={n === 0 && !rehberde ? rehberKutusu : null}
      directory={rehberFirmalari.length > 0 ? <DirectorySection title={`${district ? district.name : city.name} bölgesindeki ${n ? "diğer " : ""}firmalar`} items={rehberFirmalari} total={rehberde} page={page} pageHref={(p) => `/${path}${p > 1 ? `?sayfa=${p}` : ""}#firmalar`} /> : null}
    >
      {(n > 0 || rehberde > 0) && rehberKutusu}
      <JsonLd data={serviceLd} />
      <PriceBlock place={place} title={baslik} stats={prices} />
      {c && <CategoryArticle c={c} place={place} localTiming={localTiming} />}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
        {adminGuide ? <CategoryGuide title={`${l.category.name} seçerken ek notlar`} guide={adminGuide} /> : null}
        <PlanCta />
      </div>
      <FaqSection title={`${place} ${lower(baslik)} hakkında sık sorulan sorular`} items={faq} />
      <LinkCloud title="İlgili aramalar" items={related} />
      {district ? (
        <LinkCloud
          title="Diğer bağlantılar"
          items={[
            { label: `Tüm ${city.name} ${lower(baslik)}`, href: `/${city.slug}/${l.category.slug}` },
            { label: `${district.name} düğün hizmetleri`, href: base },
          ]}
        />
      ) : (
        <LinkCloud title={`İlçelere göre ${city.name} ${lower(baslik)}`} items={districts.map((d) => ({ label: `${d.name} ${lower(baslik)}`, href: `/${city.slug}/${d.slug}/${l.category.slug}` }))} />
      )}
    </GeoListing>
  );
}
