import Link from "next/link";
import { BusinessBand, FreeTools, GuidesTeaser, HowItWorks, PlanBand, PopularCities } from "@/components/home/home-sections";
import { ButtonLink } from "@/components/ui/button";
import { DemoBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { SearchPanel } from "@/components/home/search-panel";
import { HeroShowcase } from "@/components/home/hero-showcase";
import { formatMoney } from "@/lib/package-kinds";
import { packageBadge, packageStockImage } from "@/lib/package-stock";
import { responsiveImg } from "@/lib/responsive-image";
import { getCities, getPublicStats, getSiteContent } from "@/server/queries/public";
import { getHomePackages } from "@/server/queries/catalog";
import { JsonLd } from "@/components/public/guide";
import { env } from "@/lib/env";
import { BRAND } from "@/lib/brand";
import { mediaImg } from "@/lib/media-variants";

export const metadata = { alternates: { canonical: "/" } };

type Hero = { eyebrow: string; titleLine1: string; titleLine2: string; subtitle: string; imageUrl: string; badge: string };
type Tile = { label: string; slug: string; image: string; icon: string };
type Feature = { icon: string; title: string; text: string; href: string; status: "live" | "planned" };

const TIER_STYLE: Record<string, { label: string; icon: string; image: string }> = {
  ekonomik: { label: "Ekonomik Paket", icon: "Heart", image: "/images/paket/ekonomik.webp" },
  premium: { label: "Premium Paket", icon: "Crown", image: "/images/paket/premium.webp" },
  luks: { label: "Lüks Paket", icon: "Crown", image: "/images/paket/luks.webp" },
};

/** Henüz yayında paket yokken gösterilen paket türleri: fiyat uydurulmaz, yalnızca kapsam anlatılır. */
const EMPTY_TIERS = [
  { tier: "ekonomik", title: "Başlangıç Paketi", items: "Salon · Organizasyon · Fotoğraf" },
  { tier: "premium", title: "Premium Paket", items: "Salon · Organizasyon · Fotoğraf · Gelinlik" },
  { tier: "luks", title: "Lüks Paket", items: "Salon · Organizasyon · Fotoğraf & Video · Gelin arabası" },
] as const;

/**
 * Eski içerikte "planned" olarak kayıtlı, artık yayında olan özellikler. Yönetici paneli kaydı güncellemese de
 * ana sayfada "Yakında" görünmesin diye bilinen bağlantılar canlı sayılır; eski başlıklar güncel adla gösterilir.
 */
const LIVE_FEATURES: Record<string, Partial<Feature>> = {
  "/cozumler#yapay-zeka": { icon: "Sparkles", title: "Akıllı Asistan", text: "Planınıza bakıp sıradaki adımları gösterir." },
  "/cozumler#salon-tasarimi": { icon: "LayoutGrid", title: "Masa ve Oturma Planı", text: "Masaları kurun, misafirleri yerleştirin." },
  "/cozumler#ihale": {},
  "/isletmeler-icin#b2b": { title: "İşletmeler Arası İş Ortaklığı", text: "Ortaklıklar, karşılıklı öneriler ve paketler." },
};
const upgradeFeature = (f: Feature): Feature => (f.status === "planned" && f.href in LIVE_FEATURES ? { ...f, ...LIVE_FEATURES[f.href], status: "live" } : f);

export default async function HomePage() {
  const [hero, tiles, features, cities, pkgs, stats] = await Promise.all([
    getSiteContent<Hero>("home.hero"),
    getSiteContent<Tile[]>("home.categoryTiles"),
    getSiteContent<Feature[]>("home.features").then((list) => list.map(upgradeFeature)),
    getCities(),
    getHomePackages(),
    getPublicStats(),
  ]);

  const base = env.APP_URL;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Organization", "@id": `${base}/#organization`, name: BRAND.name, url: `${base}/`, logo: `${base}/og/logo-primary.png`, slogan: "Evliliğin akıllı hali." },
            {
              "@type": "WebSite",
              "@id": `${base}/#website`,
              name: BRAND.name,
              alternateName: ["Düğün OS", "Dugunos", "dugunos.com"],
              url: `${base}/`,
              inLanguage: "tr-TR",
              publisher: { "@id": `${base}/#organization` },
              potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${base}/ara?q={search_term_string}` }, "query-input": "required name=search_term_string" },
            },
          ],
        }}
      />
      {/* ───────── Hero: hareketli tanıtım ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-powder-50 via-ivory to-ivory">
        <HeroShowcase intro={hero} subtitle={renderBrand(hero.subtitle)} />
        <div className="relative mx-auto max-w-[1400px] px-4 pb-8 sm:px-6 lg:px-10">
          <div className="relative z-10 mt-8 lg:mt-10">
            <SearchPanel cities={cities} />
          </div>
        </div>
      </section>

      {/* ───────── Kategori karoları ───────── */}
      <section aria-label="Kategoriler" className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 xl:grid-cols-10">
          {tiles.map((t) => (
            <Link key={t.slug} href={`/kategori/${t.slug}`} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...responsiveImg(t.image, "(min-width: 1280px) 130px, (min-width: 640px) 20vw, 50vw")} alt="" width={600} height={360} className="aspect-[5/3] w-full object-cover" loading="lazy" decoding="async" />
              <span className="flex min-h-12 items-center justify-center gap-1.5 px-2 py-2 text-center text-[13px] leading-tight font-semibold text-ink group-hover:text-brand">
                <Icon name={t.icon} className="size-4 shrink-0 text-brand" />
                {t.label}
              </span>
            </Link>
          ))}
          <Link href="/kategoriler" className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-brand/30 bg-white p-4 text-center font-semibold text-ink hover:bg-powder-50">
            <Icon name="LayoutGrid" className="size-7 text-brand" />
            Tüm Kategoriler
            <Icon name="ArrowRight" className="size-4 text-brand" />
          </Link>
        </div>
      </section>

      {/* ───────── Düğününü Planla ───────── */}
      <PlanBand />

      {/* ───────── Özellik şeridi ───────── */}
      <section aria-label="DüğünOS çözümleri" className="mx-auto mt-10 max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:divide-x xl:divide-line">
          {features.map((f) => (
            <Link key={f.title} href={f.href} className="flex items-start gap-3 rounded-xl xl:px-5 xl:first:pl-0 hover:[&_.f-title]:text-brand">
              <Icon name={f.icon} className="size-10 shrink-0 text-brand" strokeWidth={1.4} />
              <span>
                <span className="f-title flex flex-wrap items-center gap-2 font-semibold text-ink transition-colors">
                  {f.title}
                  {f.status === "planned" && <span className="rounded-full bg-powder px-2 py-0.5 text-[10px] font-bold tracking-wide text-brand uppercase">Yakında</span>}
                </span>
                <span className="mt-0.5 block text-sm text-muted">{f.text}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── Paketler + istatistikler ───────── */}
      <section className="mx-auto mt-14 grid max-w-[1400px] gap-6 px-4 sm:px-6 lg:px-10 xl:grid-cols-[260px_1fr_320px]">
        <div className="self-center xl:pr-2">
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-brand uppercase">
            Özel seçimler <span className="h-px w-8 bg-brand/50" />
          </p>
          <h2 className="mt-2 font-display text-[32px] leading-tight font-semibold text-plum">Hazır Evlilik Paketleri</h2>
          <p className="mt-2 text-muted">Bütçenize ve tarzınıza uygun komple evlilik paketleri.</p>
          <ButtonLink href="/paketler" variant="outline" className="mt-5">
            Tüm Paketleri Gör <Icon name="ArrowRight" className="size-4" />
          </ButtonLink>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {pkgs.length === 0
            ? EMPTY_TIERS.map((t) => {
                const st = TIER_STYLE[t.tier];
                return (
                  <Link key={t.tier} href="/paketler" className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)]">
                    <div className="relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img {...responsiveImg(st.image, "(min-width: 1280px) 260px, (min-width: 640px) 30vw, 100vw")} alt="" width={900} height={600} className="aspect-[16/8] w-full object-cover" loading="lazy" decoding="async" />
                      <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                        <Icon name={st.icon} className="size-3" /> {st.label}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <p className="font-display font-semibold text-ink">{t.title}</p>
                      <p className="mt-1 text-[13px] leading-snug text-muted">{t.items}</p>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <span className="text-[13px] font-semibold text-plum">Teklif alın</span>
                        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-brand group-hover:bg-powder-50">
                          <Icon name="ArrowRight" className="size-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })
            : pkgs.map((p) => {
                const badge = packageBadge(p.kind, p.tier);
                return (
                  <Link key={p.id} href={`/paketler/${p.id}`} className="group overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)]">
                    <div className="relative">
                      {/* Firmanın kendi fotoğrafı; hazır görsel yalnızca firma hiç fotoğraf yüklemediyse */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img {...(p.image ? mediaImg(p.image, "(min-width: 1280px) 260px, (min-width: 640px) 30vw, 100vw") : responsiveImg(packageStockImage(p.kind, p.tier), "(min-width: 1280px) 260px, (min-width: 640px) 30vw, 100vw"))} alt={p.image ? p.name : ""} width={900} height={600} className="aspect-[16/10] w-full object-cover" loading="lazy" decoding="async" />
                      <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                        <Icon name={badge.icon} className="size-3" /> {badge.label}
                      </span>
                      {p.isDemo && (
                        <span className="absolute top-2 left-2">
                          <DemoBadge />
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="font-semibold text-ink">{p.name}</p>
                      <p className="truncate text-sm text-muted">{p.businessName}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xl font-bold text-plum">{p.price.amount ? formatMoney(p.price.amount, p.price.currency) : "Teklif alın"}</span>
                        <span className="grid size-8 place-items-center rounded-full border border-line text-brand group-hover:bg-powder-50">
                          <Icon name="ArrowRight" className="size-4" />
                        </span>
                      </div>
                      {p.price.amount && <p className="mt-1 text-[11px] text-muted">{[p.price.from ? "başlayan fiyatlarla" : "", p.price.basis.toLocaleLowerCase("tr")].filter(Boolean).join(" · ")}</p>}
                    </div>
                  </Link>
                );
              })}
        </div>

        {stats.show && (
          <div className="grid grid-cols-2 content-center gap-x-4 gap-y-6 rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-soft)] sm:grid-cols-4 xl:grid-cols-2">
            <Stat icon="Store" value={stats.businesses !== null ? stats.businesses.toLocaleString("tr-TR") : "Ücretsiz"} label={stats.businesses !== null ? "Doğrulanmış İşletme" : "İşletme Üyeliği"} />
            <Stat icon="Users" value={stats.couples !== null ? stats.couples.toLocaleString("tr-TR") : "Ortak"} label={stats.couples !== null ? "Kayıtlı Çift" : "Çift Hesabı"} />
            <Stat icon="MapPin" value={`${stats.cities} İl`} label="Türkiye Geneli" />
            <Stat icon="Tags" value={String(stats.categories)} label="Hizmet Kategorisi" />
          </div>
        )}
      </section>

      <HowItWorks />
      <FreeTools />
      <GuidesTeaser />
      <PopularCities cities={cities} />
      <BusinessBand />
    </>
  );
}

function Stat({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <div className="flex items-start gap-2.5">
      <Icon name={icon} className="mt-0.5 size-7 shrink-0 text-brand" strokeWidth={1.5} />
      <div>
        <p className="text-xl leading-tight font-bold text-plum">{value}</p>
        <p className="text-[13px] text-muted">{label}</p>
      </div>
    </div>
  );
}

function renderBrand(text: string) {
  const parts = text.split("DüğünOS");
  return parts.map((p, i) => (
    <span key={i}>
      {p}
      {i < parts.length - 1 && <strong className="font-semibold text-plum">DüğünOS</strong>}
    </span>
  ));
}
