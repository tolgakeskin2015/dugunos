import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { PrintButton } from "@/components/ui/print-button";
import { BRAND } from "@/lib/brand";
import { formatDate } from "@/lib/dates";
import { sortPlan } from "@/lib/day-plan";
import { requireCouple } from "@/server/authz";
import { listDayPlan } from "@/server/queries/day-plan";

export const metadata = { title: "Düğün Günü Akışı (yazdır)" };

/** A4'e sığan, panelsiz yazdırma görünümü: kuaför, mekân ve aile için kâğıt kopya veya PDF. */
export default async function PrintDayPlan() {
  const ctx = await requireCouple("wedding_day");
  const [[p], items] = await Promise.all([
    db.select({ date: s.weddingProjects.weddingDate, time: s.weddingProjects.weddingTime }).from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId!)),
    listDayPlan(ctx.projectId!),
  ]);
  const sorted = sortPlan(items, p?.date ?? null);
  return (
    <main className="mx-auto max-w-3xl bg-white p-8 text-ink print:p-0">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Düğün günü akışı</p>
          <h1 className="font-display text-3xl font-semibold text-plum">{ctx.coupleName}</h1>
          {p?.date && <p className="text-muted">{formatDate(p.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}{p.time ? ` · Tören ${p.time}` : ""}</p>}
        </div>
        <PrintButton />
      </div>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b-2 border-plum text-left">
            <th className="w-28 py-2 pr-3">Saat</th>
            <th className="py-2 pr-3">Ne yapılacak</th>
            <th className="py-2 pr-3">Yer</th>
            <th className="py-2">Sorumlu</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((i, idx) => {
            const prevDay = idx > 0 ? (sorted[idx - 1].day ?? p?.date) : undefined;
            const thisDay = i.day ?? p?.date ?? null;
            return [
              idx > 0 && thisDay !== prevDay && thisDay ? (
                <tr key={`${i.id}-d`}><td colSpan={4} className="pt-4 pb-1 font-semibold">{formatDate(thisDay, { weekday: "long", day: "numeric", month: "long" })}</td></tr>
              ) : null,
              <tr key={i.id} className="border-b border-line align-top break-inside-avoid">
                <td className="py-2 pr-3 font-semibold whitespace-nowrap tabular-nums">{i.startTime}{i.endTime ? `–${i.endTime}` : ""}</td>
                <td className="py-2 pr-3">{i.title}{i.notes && <span className="block text-xs text-muted">{i.notes}</span>}</td>
                <td className="py-2 pr-3">{i.location ?? ""}</td>
                <td className="py-2">{[i.responsible, i.businessName].filter(Boolean).join(" · ")}</td>
              </tr>,
            ];
          })}
        </tbody>
      </table>
      <p className="mt-6 flex items-center gap-2 text-xs text-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={BRAND.assets.logo} alt={BRAND.name} className="h-5 w-auto" />
        ile hazırlandı · {formatDate(new Date())}
      </p>
    </main>
  );
}
