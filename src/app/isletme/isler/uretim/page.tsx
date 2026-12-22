import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input, Select } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { PrintButton } from "@/components/ui/print-button";
import { formatDate, todayISO } from "@/lib/dates";
import { sheetRows, sheetText } from "@/lib/job-sheets";
import { requireBusiness } from "@/server/authz";
import { jobsBetween } from "@/server/queries/job-sheets";
import { professionOf } from "@/server/queries/profession";

export const metadata = { title: "Üretim listesi" };
const RANGE = [["1", "Tek gün"], ["3", "3 gün"], ["7", "7 gün"], ["14", "14 gün"]] as const;

/** Atölyeye veya mutfağa asılan liste: teslim gününe göre hangi üründen kaç adet. Tutar içermez. */
export default async function ProductionPage({ searchParams }: { searchParams: Promise<{ gun?: string; sure?: string }> }) {
  const ctx = await requireBusiness();
  if ((await professionOf(ctx.business)).key !== "ikram") notFound();
  const { gun, sure } = await searchParams;
  const day = gun && /^20\d{2}-\d{2}-\d{2}$/.test(gun) && !Number.isNaN(Date.parse(gun)) ? gun : todayISO();
  const n = RANGE.some(([k]) => k === sure) ? Number(sure) : 7;
  const jobs = await jobsBetween(ctx.businessId, day, new Date(Date.parse(`${day}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10));
  const days = [...new Set(jobs.map((j) => j.day))];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href="/isletme/isler" className="inline-flex items-center gap-1 text-sm font-semibold text-brand print:hidden"><Icon name="ChevronLeft" className="size-4" />Sipariş takibi</Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="font-display text-2xl font-semibold text-plum">Üretim listesi</h1><p className="text-sm text-muted print:hidden">Teslim gününe göre hazırlanacak siparişler. Çıktısını atölyeye veya mutfağa asabilirsiniz.</p></div>
        <div className="print:hidden"><PrintButton /></div>
      </div>
      <form className="flex flex-wrap items-end gap-3 rounded-2xl bg-white p-4 ring-1 ring-line print:hidden">
        <label className="text-sm font-medium">Teslim günü<Input name="gun" type="date" defaultValue={day} className="mt-1" /></label>
        <label className="text-sm font-medium">Süre<Select name="sure" defaultValue={String(n)} className="mt-1">{RANGE.map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></label>
        <button className={buttonClass("primary", "md")}>Göster</button>
      </form>
      {days.length === 0 ? (
        <Card><EmptyState icon="Package" title="Bu günlerde teslim edilecek sipariş yok" text="Takvime eklediğiniz siparişler teslim gününe göre burada listelenir." /></Card>
      ) : (
        days.map((d) => (
          <Card key={d} className="p-5 print:p-0 print:shadow-none print:ring-0">
            <h2 className="font-display text-lg font-semibold text-plum">{formatDate(d, { weekday: "long", day: "numeric", month: "long" })}</h2>
            <ul className="divide-y divide-line">
              {jobs.filter((j) => j.day === d).map((j) => {
                const data = j.data ?? {};
                const rows = sheetRows(data, "urunler");
                const notes = [["Yazı", "yazi"], ["Özel istek", "alerji"], ["Teslim yeri", "adres"], ["Not", "not"]].filter(([, k]) => sheetText(data, k));
                return (
                  <li key={j.id} className="break-inside-avoid space-y-2 py-4 text-sm">
                    <p className="flex flex-wrap items-baseline gap-x-2"><span className="font-semibold text-brand">{j.time}</span><Link href={`/isletme/rezervasyonlar/${j.id}`} className="font-semibold text-ink hover:text-brand">{j.title}</Link></p>
                    {rows.length ? (
                      <ul className="space-y-1">{rows.map((x, i) => <li key={i} className="flex gap-3"><span className="w-16 shrink-0 text-right font-semibold">{x.adet || "1"} ×</span><span><span className="font-medium text-ink">{x.ne}</span>{x.detay && <span className="text-muted"> · {x.detay}</span>}</span></li>)}</ul>
                    ) : (
                      <p className="text-muted">Ürünler yazılmadı. {ctx.role !== "accountant" && <Link href={`/isletme/rezervasyonlar/${j.id}/foy`} className="font-semibold text-brand print:hidden">Föyü doldur</Link>}</p>
                    )}
                    {notes.map(([label, k]) => <p key={k} className="whitespace-pre-line text-muted"><span className="font-medium text-ink">{label}:</span> {sheetText(data, k)}</p>)}
                  </li>
                );
              })}
            </ul>
          </Card>
        ))
      )}
    </div>
  );
}
