import Link from "next/link";
import { ImportSheet } from "@/components/business/import-sheet";
import { Card, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { ModuleHeader } from "@/components/panel/module-tabs";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Excel'den aktar" };

export default async function ImportPage({ searchParams }: { searchParams: Promise<{ tur?: string }> }) {
  await requireBusiness(["owner", "manager"]);
  const { tur } = await searchParams;
  const kind = tur === "rezervasyon" ? "reservations" : "customers";
  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <Link href="/isletme/musteriler" className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />Müşteri Yönetimi</Link>
      <ModuleHeader icon="FileUp" title="Excel'den aktar" text="Defterinizdeki veya eski programınızdaki kayıtları tek seferde taşıyın." />
      <div className="flex flex-wrap gap-2">
        {([["customers", "", "Müşteri listesi"], ["reservations", "?tur=rezervasyon", "Rezervasyon listesi"]] as const).map(([k, q, l]) => (
          <Link key={k} href={`/isletme/musteriler/aktar${q}`} aria-current={kind === k ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-semibold ${kind === k ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line"}`}>{l}</Link>
        ))}
      </div>
      <ImportSheet key={kind} kind={kind} />
      <Card>
        <CardHeader title="Kayıtlarınızı geri alın" icon="Download" />
        <div className="flex flex-wrap items-center gap-2 px-5 pb-5">
          <p className="w-full text-sm text-muted">Kayıtlar sizindir. İstediğiniz zaman Excel&apos;de açılan dosya olarak indirebilirsiniz.</p>
          <a download href="/isletme/disa-aktar/musteriler" className="rounded-full bg-powder-50 px-4 py-2 text-sm font-semibold text-brand hover:bg-powder">Müşterileri indir</a>
          <a download href="/isletme/disa-aktar/rezervasyonlar" className="rounded-full bg-powder-50 px-4 py-2 text-sm font-semibold text-brand hover:bg-powder">Rezervasyonları indir</a>
        </div>
      </Card>
    </div>
  );
}
