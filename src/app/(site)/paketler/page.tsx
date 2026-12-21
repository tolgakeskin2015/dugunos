import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/public/listing";
import { listPublicPackages } from "@/server/queries/catalog";
import { PackageCard } from "@/components/public/package-card";

export const metadata = { title: "Evlilik Paketleri", alternates: { canonical: "/paketler" } };

export default async function PackagesPage() {
  const pkgs = await listPublicPackages();
  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Evlilik Paketleri" }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">Evlilik Paketleri</h1>
      <p className="max-w-2xl text-muted">Paketler, doğrulanmış işletmelerin kendi hizmetlerinden veya iş ortaklarıyla birlikte oluşturduğu gerçek tekliflerdir.</p>
      {pkgs.length === 0 ? (
        <Card><EmptyState icon="Gift" title="Henüz yayında paket yok" text="İşletmeler paket yayınladıkça burada listelenecek. İşletmeyseniz paketlerinizi panelinizdeki Paket & Hizmet Yönetimi'nden yayınlayabilirsiniz." action={<ButtonLink href="/kayit/cift" size="sm">Planımı oluştur</ButtonLink>} /></Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{pkgs.map((p) => <PackageCard key={p.id} p={p} />)}</div>
      )}
    </div>
  );
}
