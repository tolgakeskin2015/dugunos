import type { Metadata } from "next";
import { LaunchEmpty } from "@/components/public/launch-empty";
import { GuideGrid } from "@/components/public/guide";
import { getGuide } from "@/content/rehber";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/public/listing";
import { RealWeddingCard } from "@/components/public/real-wedding-card";
import { getCities } from "@/server/queries/public";
import { listPublishedRealWeddings } from "@/server/queries/real-weddings";

type P = { searchParams: Promise<{ il?: string }> };

export async function generateMetadata({ searchParams }: P): Promise<Metadata> {
  const { il } = await searchParams;
  const any = il ? [] : await listPublishedRealWeddings({ limit: 1 });
  return {
    title: "Gerçek Düğünler: Çiftlerin Hikâyeleri ve Çalıştıkları Firmalar",
    description: "Türkiye'nin dört bir yanından gerçek düğün hikâyeleri, fotoğraflar ve çiftlerin gerçekten çalıştığı doğrulanmış firmalar.",
    alternates: { canonical: "/gercek-dugunler" },
    robots: il || any.length === 0 ? { index: false, follow: true } : undefined,
  };
}

const guidesBySlug = (slugs: string[]) => slugs.map((s) => getGuide(s)).filter((g): g is NonNullable<ReturnType<typeof getGuide>> => Boolean(g));

export default async function RealWeddingsPage({ searchParams }: P) {
  const { il } = await searchParams;
  const cities = await getCities();
  const city = cities.find((c) => c.slug === il);
  const list = await listPublishedRealWeddings({ cityId: city?.id });
  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Gerçek Düğünler" }]} />
      <div>
        <h1 className="font-display text-4xl font-semibold text-plum">Gerçek Düğünler</h1>
        <p className="mt-2 max-w-2xl text-muted">Çiftlerin kendi anlattığı düğün hikâyeleri. Etiketlenen firmalar, çiftin DüğünOS üzerinde kesinleşmiş rezervasyonu olan firmalardır; reklam değildir.</p>
      </div>
      <form method="get" className="flex flex-wrap items-end gap-3">
        <label className="text-sm">
          <span className="mb-1 block font-medium">İl</span>
          <select name="il" defaultValue={city?.slug ?? ""} className="h-10 rounded-xl border border-line bg-white px-3">
            <option value="">Tüm Türkiye</option>
            {cities.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
          </select>
        </label>
        <button className="h-10 rounded-full brand-gradient px-5 text-sm font-semibold text-white">Filtrele</button>
      </form>
      {list.length === 0 ? (
        <>
          <LaunchEmpty icon="Camera" title="İlk gerçek düğün hikâyeleri yolda" text="Burada yalnızca DüğünOS ile planlanmış gerçek düğünler, çiftin izniyle yayımlanır. Düğününüzü DüğünOS ile planladıysanız hikâyenizi panelinizden paylaşabilirsiniz." actions={<><ButtonLink href="/panel/gercek-dugunumuz">Hikâyemi paylaş</ButtonLink><ButtonLink href="/kayit/cift" variant="outline">Ücretsiz plan oluştur</ButtonLink></>} />
          <section aria-label="İlham veren rehberler" className="space-y-4 pt-6">
            <h2 className="font-display text-2xl font-semibold text-plum">İlham veren rehberler</h2>
            <GuideGrid items={guidesBySlug(["dugun-gunu-akisi", "dugun-fotografcisi-nasil-secilir", "balayi-planlama-rehberi"])} />
          </section>
        </>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((r) => <RealWeddingCard key={r.id} r={r} />)}</div>
      )}
    </div>
  );
}
