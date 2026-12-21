import { Card } from "@/components/ui/card";
import { LaunchEmpty } from "@/components/public/launch-empty";
import { GuideGrid } from "@/components/public/guide";
import { getGuide } from "@/content/rehber";
import { DemoBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/public/listing";
import { formatTRY } from "@/lib/money";
import { getHomePackages } from "@/server/queries/public";

export const metadata = { title: "Evlilik Paketleri", alternates: { canonical: "/paketler" } };

const guidesBySlug = (slugs: string[]) => slugs.map((s) => getGuide(s)).filter((g): g is NonNullable<ReturnType<typeof getGuide>> => Boolean(g));

export default async function PackagesPage() {
  const pkgs = await getHomePackages();
  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Evlilik Paketleri" }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">Evlilik Paketleri</h1>
      <p className="max-w-2xl text-muted">Paketler, doğrulanmış işletmelerin kendi hizmetlerinden veya iş ortaklarıyla birlikte oluşturduğu gerçek tekliflerdir.</p>
      {pkgs.length === 0 ? (
        <>
          <LaunchEmpty icon="Gift" title="Gerçek fiyatlı evlilik paketleri çok yakında" text="Paketler yalnızca doğrulanmış işletmeler yayımladığında listelenir; tahmini veya uydurma fiyat göstermeyiz. Paketler yayımlandığında planınıza uygun olanları size bildiririz." actions={<><ButtonLink href="/kayit/cift">Ücretsiz planımı oluştur</ButtonLink><ButtonLink href="/kayit/isletme" variant="outline">Paket yayımlamak istiyorum</ButtonLink></>} />
          <section aria-label="Paket seçmeden önce okuyun" className="space-y-4 pt-6">
            <h2 className="font-display text-2xl font-semibold text-plum">Paket seçmeden önce okuyun</h2>
            <GuideGrid items={guidesBySlug(["dugun-butcesi-nasil-hazirlanir", "dugun-sozlesmesi-nelere-dikkat", "dugun-firmalariyla-pazarlik"])} />
          </section>
        </>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {pkgs.map((p) => (
            <Card key={p.id} className="p-5">
              <h2 className="flex items-center gap-2 font-semibold">{p.name} {p.isDemo && <DemoBadge />}</h2>
              <p className="text-sm text-muted">{p.businessName}</p>
              <p className="mt-2 text-2xl font-bold text-brand">{p.total ? formatTRY(p.total) : "Fiyat için teklif alın"}{p.hasUnpriced && p.total ? "+" : ""}</p>
              {p.description && <p className="mt-2 text-sm">{p.description}</p>}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
