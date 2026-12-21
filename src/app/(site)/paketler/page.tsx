import { LaunchEmpty } from "@/components/public/launch-empty";
import { GuideGrid } from "@/components/public/guide";
import { getGuide } from "@/content/rehber";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/public/listing";
import { listPublicPackages } from "@/server/queries/catalog";
import { PackageCard } from "@/components/public/package-card";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { getKind } from "@/lib/package-kinds";

export const metadata = { title: "Evlilik Paketleri", description: "Doğrulanmış işletmelerin gerçek fiyatlı balayı, düğün salonu, gelinlik, fotoğraf ve organizasyon paketleri.", alternates: { canonical: "/paketler" } };

const guidesBySlug = (slugs: string[]) => slugs.map((s) => getGuide(s)).filter((g): g is NonNullable<ReturnType<typeof getGuide>> => Boolean(g));

export default async function PackagesPage({ searchParams }: { searchParams: Promise<{ tur?: string }> }) {
  const { tur } = await searchParams;
  const all = await listPublicPackages({ limit: 120 });
  // Filtre yalnızca yayında paketi olan türler için gösterilir
  const counts = new Map<string, number>();
  for (const p of all) counts.set(p.kind ?? "genel", (counts.get(p.kind ?? "genel") ?? 0) + 1);
  const active = tur && counts.has(tur) ? tur : null;
  const pkgs = active ? all.filter((p) => (p.kind ?? "genel") === active) : all;
  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Evlilik Paketleri" }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">Evlilik Paketleri</h1>
      <p className="max-w-2xl text-muted">Paketler, doğrulanmış işletmelerin kendi hizmetlerinden veya iş ortaklarıyla birlikte oluşturduğu gerçek tekliflerdir.</p>
      {pkgs.length === 0 ? (
        <>
          <LaunchEmpty icon="Gift" title="Gerçek fiyatlı evlilik paketleri burada listelenir" text="Paketler yalnızca doğrulanmış işletmeler yayımladığında listelenir; tahmini veya uydurma fiyat göstermeyiz. Paketler yayımlandığında planınıza uygun olanları size bildiririz." actions={<><ButtonLink href="/kayit/cift">Ücretsiz planımı oluştur</ButtonLink><ButtonLink href="/kayit/isletme" variant="outline">Paket yayımlamak istiyorum</ButtonLink></>} />
          <section aria-label="Paket seçmeden önce okuyun" className="space-y-4 pt-6">
            <h2 className="font-display text-2xl font-semibold text-plum">Paket seçmeden önce okuyun</h2>
            <GuideGrid items={guidesBySlug(["dugun-butcesi-nasil-hazirlanir", "dugun-sozlesmesi-nelere-dikkat", "dugun-firmalariyla-pazarlik"])} />
          </section>
        </>
      ) : (
        <>
          {counts.size > 1 && (
            <nav aria-label="Paket türleri" className="flex flex-wrap gap-2">
              <Link href="/paketler" className={`rounded-full px-4 py-1.5 text-sm font-medium ${!active ? "bg-plum text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>Tümü ({all.length})</Link>
              {[...counts.entries()].map(([k, n]) => (
                <Link key={k} href={`/paketler?tur=${k}`} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium ${active === k ? "bg-plum text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>
                  <Icon name={getKind(k).icon} className="size-4" />{getKind(k).label} ({n})
                </Link>
              ))}
            </nav>
          )}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{pkgs.map((p) => <PackageCard key={p.id} p={p} />)}</div>
        </>
      )}
    </div>
  );
}
