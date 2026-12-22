import type { Metadata } from "next";
import Link from "next/link";
import { SharedSheet } from "@/components/business/shared-sheet";
import { Icon } from "@/components/ui/icon";
import { PrintButton } from "@/components/ui/print-button";
import { formatDate } from "@/lib/dates";
import { sharedSheet } from "@/server/sheet-links";

export const metadata: Metadata = { title: "Müşteri özeti", robots: { index: false, follow: false }, referrer: "no-referrer" };
const day = (d: Date) => formatDate(d, { day: "numeric", month: "long", year: "numeric" });

/** Firmanın müşterisine gönderdiği özet: gezi planı veya sipariş durumu. */
export default async function SharedSheetPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const v = await sharedSheet(token);
  if (!v)
    return (
      <main className="grid min-h-screen place-items-center bg-ivory px-5 text-center">
        <div className="max-w-sm space-y-2">
          <Icon name="FileText" className="mx-auto size-8 text-brand" />
          <h1 className="font-display text-2xl font-semibold text-plum">Bu bağlantı açık değil</h1>
          <p className="text-muted">Bağlantı kapatılmış veya yenilenmiş olabilir. Firmanızdan güncel bağlantıyı isteyin.</p>
        </div>
      </main>
    );
  const [a, b] = [day(v.startsAt), day(v.endsAt)];
  return (
    <main className="min-h-screen bg-ivory pb-16 print:bg-white print:pb-0">
      <header className="border-b border-line bg-white px-5 py-8 text-center">
        <p className="text-sm font-semibold text-brand">{v.business}</p>
        <h1 className="mx-auto mt-1 max-w-2xl font-display text-2xl font-semibold text-plum sm:text-3xl">{v.share.heading}</h1>
        <p className="mt-2 text-muted">{v.title} · {a === b ? a : `${a} - ${b}`}</p>
      </header>
      <div className="mx-auto max-w-2xl space-y-4 px-4 py-8 sm:px-6">
        <div className="rounded-2xl bg-white p-5 ring-1 ring-line sm:p-8 print:p-0 print:ring-0"><SharedSheet sheet={v.sheet} data={v.data} empty="Bilgiler hazırlanıyor. Firmanız ekledikçe bu sayfada görünecek." /></div>
        <div className="flex flex-wrap items-center justify-center gap-3 print:hidden">
          {v.phone && <a href={`tel:${v.phone.replace(/[^\d+]/g, "")}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"><Icon name="Phone" className="size-4" />Firmayı ara</a>}
          <PrintButton />
        </div>
      </div>
      <p className="px-5 text-center text-xs text-muted">Bu sayfa size özeldir. <Link href="/" className="font-semibold text-brand">DüğünOS</Link></p>
    </main>
  );
}
