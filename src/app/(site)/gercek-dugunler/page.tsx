import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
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
        <Card><EmptyState icon="Camera" title="Henüz yayında hikâye yok" text="Düğününüzü DüğünOS ile planladıysanız, panelinizdeki Gerçek Düğünümüz bölümünden hikâyenizi paylaşabilirsiniz." action={<ButtonLink href="/panel/gercek-dugunumuz" size="sm">Hikâyemi paylaş</ButtonLink>} /></Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((r) => <RealWeddingCard key={r.id} r={r} />)}</div>
      )}
    </div>
  );
}
