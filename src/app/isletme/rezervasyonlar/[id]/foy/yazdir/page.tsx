import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Icon } from "@/components/ui/icon";
import { PrintButton } from "@/components/ui/print-button";
import { formatDate, formatTime } from "@/lib/dates";
import { MEASURES, getJobSheet, materialNeed, perGuestFromSettings, sheetRows, sheetText } from "@/lib/job-sheets";
import { requireBusiness } from "@/server/authz";
import { getSheet } from "@/server/queries/job-sheets";
import { professionOf } from "@/server/queries/profession";

export const metadata = { title: "Föy çıktısı" };

/** Ekibe verilen çıktı: tutar, kapora ve telefon içermez. */
export default async function SheetPrint({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const sheet = getJobSheet((await professionOf(ctx.business)).key);
  if (!sheet) notFound();
  const [row] = await db
    .select({ r: s.reservations, resource: s.bookableResources.name, customer: s.customers.fullName, partner: s.customers.partnerName, couple: s.couples.displayName })
    .from(s.reservations)
    .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
    .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
    .leftJoin(s.couples, eq(s.couples.id, s.reservations.coupleId))
    .where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId)));
  if (!row) notFound();
  const { r } = row;
  const [saved, [m]] = await Promise.all([
    getSheet(ctx.businessId, id),
    sheet.measurements && r.customerId ? db.select().from(s.customerMeasurements).where(and(eq(s.customerMeasurements.customerId, r.customerId), eq(s.customerMeasurements.businessId, ctx.businessId))) : [],
  ]);
  const data = saved?.data ?? {};
  const materials = sheet.perGuest && r.guestCount ? perGuestFromSettings(ctx.business.settings) : [];
  const facts = [
    ["Tarih", formatDate(r.startsAt, { weekday: "long", day: "numeric", month: "long", year: "numeric" })],
    ["Saat", `${formatTime(r.startsAt)}–${formatTime(r.endsAt)}`],
    ["Müşteri", row.customer ? `${row.customer}${row.partner ? ` & ${row.partner}` : ""}` : row.couple],
    ["Yer / ekip", row.resource],
    ["Kişi sayısı", r.guestCount ? String(r.guestCount) : null],
  ].filter((x): x is [string, string] => !!x[1]);
  const sections = sheet.sections
    .map((x) => ({ ...x, fields: x.fields.filter((f) => !f.internal && (f.type === "rows" ? sheetRows(data, f.key).length : sheetText(data, f.key))) }))
    .filter((x) => x.fields.length);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between gap-2 print:hidden">
        <Link href={ctx.role === "accountant" ? `/isletme/rezervasyonlar/${id}` : `/isletme/rezervasyonlar/${id}/foy`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />Geri dön</Link>
        <PrintButton />
      </div>
      <article className="space-y-6 rounded-3xl bg-white p-6 text-[15px] ring-1 ring-line sm:p-10 print:rounded-none print:p-0 print:ring-0">
        <header className="border-b-2 border-ink pb-4">
          <p className="text-sm text-muted">{ctx.business.displayName} · {sheet.title} · {r.code}</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-ink">{r.title}</h1>
          <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">{facts.map(([k, v]) => <div key={k}><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
        </header>
        {sections.map((x) => (
          <section key={x.title} className="break-inside-avoid space-y-3">
            <h2 className="font-display text-lg font-semibold">{x.title}</h2>
            {x.fields.map((f) =>
              f.type === "rows" ? (
                <div key={f.key} className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <caption className="mb-1 text-left text-muted">{f.label}</caption>
                    <thead><tr className="border-b border-ink/40 text-left">{f.columns!.filter((c) => !c.internal).map((c) => <th key={c.key} className="py-1.5 pr-3 font-semibold">{c.label}</th>)}</tr></thead>
                    <tbody>{sheetRows(data, f.key).map((v, i) => <tr key={i} className="border-b border-line">{f.columns!.filter((c) => !c.internal).map((c) => <td key={c.key} className="py-1.5 pr-3 align-top">{v[c.key]}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              ) : (
                <div key={f.key} className="text-sm"><p className="text-muted">{f.label}</p><p className="font-medium whitespace-pre-line">{sheetText(data, f.key)}</p></div>
              ),
            )}
          </section>
        ))}
        {m && Object.keys(m.data).length > 0 && (
          <section className="break-inside-avoid space-y-2">
            <h2 className="font-display text-lg font-semibold">Ölçüler{m.takenOn ? ` (${formatDate(m.takenOn, { day: "numeric", month: "long" })})` : ""}</h2>
            <dl className="grid grid-cols-3 gap-2 text-sm">{MEASURES.filter((x) => m.data[x.key]).map((x) => <div key={x.key}><dt className="text-muted">{x.label}</dt><dd className="font-semibold">{m.data[x.key]}</dd></div>)}</dl>
            {m.data.not && <p className="text-sm whitespace-pre-line">{m.data.not}</p>}
          </section>
        )}
        {materials.length > 0 && (
          <section className="break-inside-avoid space-y-2">
            <h2 className="font-display text-lg font-semibold">Malzeme ihtiyacı ({r.guestCount} kişi)</h2>
            <ul className="grid grid-cols-2 gap-x-6 text-sm">{materials.map((p) => <li key={p.name} className="flex justify-between border-b border-line py-1.5"><span>{p.name}</span><span className="font-semibold">{materialNeed(p, r.guestCount!)}</span></li>)}</ul>
          </section>
        )}
        {!sections.length && !m && !materials.length && <p className="text-sm text-muted">Föy henüz doldurulmadı.</p>}
      </article>
    </div>
  );
}
