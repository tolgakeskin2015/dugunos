import type { Metadata } from "next";
import { LaunchEmpty } from "@/components/public/launch-empty";
import { GuideGrid } from "@/components/public/guide";
import { getGuide } from "@/content/rehber";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/public/listing";
import { DealCard } from "@/components/public/deal-card";
import { todayISO } from "@/lib/dates";
import { getCategoryTree, getCities } from "@/server/queries/public";
import { listLiveDeals } from "@/server/queries/deals";

type P = { searchParams: Promise<{ il?: string; kategori?: string }> };

export async function generateMetadata({ searchParams }: P): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = !!(sp.il || sp.kategori);
  const deals = filtered ? [] : await listLiveDeals({ limit: 1 });
  return {
    title: "Düğün Kampanyaları ve İndirimleri",
    description: "Doğrulanmış düğün firmalarının güncel indirim ve hediye kampanyaları: düğün salonu, gelinlik, fotoğrafçı, organizasyon ve daha fazlası.",
    alternates: { canonical: "/kampanyalar" },
    // Filtreli sürümler ve boş sayfa dizine eklenmez (ince içerik olmasın)
    robots: filtered || deals.length === 0 ? { index: false, follow: true } : undefined,
  };
}

const guidesBySlug = (slugs: string[]) => slugs.map((s) => getGuide(s)).filter((g): g is NonNullable<ReturnType<typeof getGuide>> => Boolean(g));

export default async function DealsPublic({ searchParams }: P) {
  const sp = await searchParams;
  const [cities, tree] = await Promise.all([getCities(), getCategoryTree()]);
  const city = cities.find((c) => c.slug === sp.il);
  const cats = tree.flatMap((p) => [p, ...p.children]);
  const cat = cats.find((c) => c.slug === sp.kategori);
  const deals = await listLiveDeals({ cityId: city?.id, categoryId: cat?.id });
  const today = todayISO();
  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Kampanyalar" }]} />
      <div>
        <h1 className="font-display text-4xl font-semibold text-plum">Düğün Kampanyaları</h1>
        <p className="mt-2 max-w-2xl text-muted">Doğrulanmış işletmelerin güncel indirim ve hediye kampanyaları. Her kampanyanın bitiş tarihi ve koşulları açıkça yazılıdır; süresi dolan kampanya otomatik olarak yayından kalkar.</p>
      </div>
      <form className="flex flex-wrap items-end gap-3" method="get">
        <label className="text-sm">
          <span className="mb-1 block font-medium">İl</span>
          <select name="il" defaultValue={city?.slug ?? ""} className="h-10 rounded-xl border border-line bg-white px-3">
            <option value="">Tüm Türkiye</option>
            {cities.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <label className="text-sm">
          <span className="mb-1 block font-medium">Kategori</span>
          <select name="kategori" defaultValue={cat?.slug ?? ""} className="h-10 rounded-xl border border-line bg-white px-3">
            <option value="">Tüm kategoriler</option>
            {cats.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <button className="h-10 rounded-full brand-gradient px-5 text-sm font-semibold text-white">Filtrele</button>
      </form>
      {deals.length === 0 ? (
        <>
          <LaunchEmpty icon="Tag" title="Bu seçimde yayında kampanya yok" text="Kampanyalar yalnızca doğrulanmış işletmeler yayımladığında, bitiş tarihi ve koşullarıyla listelenir. Dilerseniz filtreleri değiştirin ya da doğrudan teklif isteyerek fiyatları karşılaştırın." actions={<><ButtonLink href="/ara">Firma ara</ButtonLink><ButtonLink href="/kampanyalar" variant="outline">Filtreleri temizle</ButtonLink></>} />
          <section aria-label="Daha uygun fiyat için" className="space-y-4 pt-6">
            <h2 className="font-display text-2xl font-semibold text-plum">Daha uygun fiyat için</h2>
            <GuideGrid items={guidesBySlug(["dugun-firmalariyla-pazarlik", "dugun-iptalinde-kapora-iadesi", "dugun-sozlesmesi-nelere-dikkat"])} />
          </section>
        </>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((r) => (
            <DealCard key={r.deal.id} d={r.deal} today={today} business={{ name: r.businessName, slug: r.businessSlug, place: `${r.district}, ${r.city}`, category: r.category, isDemo: r.businessIsDemo }} />
          ))}
        </div>
      )}
    </div>
  );
}
