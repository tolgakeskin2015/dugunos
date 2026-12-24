import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Icon } from "@/components/ui/icon";
import { PrintButton } from "@/components/ui/print-button";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { QUOTE_FORMS, bidFields, quoteRows, readDetailsOf } from "@/lib/quote-forms";
import { QuoteFacts } from "@/components/quotes/quote-fields";
import { quoteFormOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Teklif" };

export default async function QuotePrint({ params }: { params: Promise<{ id: string; qid: string }> }) {
  const ctx = await requireBusiness();
  const { id, qid } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id) || !/^[0-9a-f-]{36}$/.test(qid)) notFound();
  const [row] = await db
    .select({ q: s.customerQuotes, c: s.customers })
    .from(s.customerQuotes)
    .innerJoin(s.customers, eq(s.customers.id, s.customerQuotes.customerId))
    .where(and(eq(s.customerQuotes.id, qid), eq(s.customerQuotes.customerId, id), eq(s.customerQuotes.businessId, ctx.businessId)));
  if (!row) notFound();
  const { q, c } = row;
  const b = ctx.business;
  const form = QUOTE_FORMS[readDetailsOf(q.details).form ?? ""] ?? (await quoteFormOf(b));
  const facts = quoteRows(bidFields(form), q.details);
  const subtotal = q.items.reduce((a, it) => a + Math.round(it.quantity * it.unitPrice), 0);
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between print:hidden">
        <Link href={`/isletme/musteriler/${c.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />{c.fullName}</Link>
        <PrintButton />
      </div>
      <article className="rounded-3xl bg-white p-8 ring-1 ring-line print:rounded-none print:p-0 print:ring-0">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-brand pb-5">
          <div>
            <p className="font-display text-2xl font-semibold text-plum">{b.displayName}</p>
            <p className="text-sm text-muted">{b.legalName}</p>
            <p className="text-sm text-muted">{b.phone}{b.email ? ` · ${b.email}` : ""}</p>
          </div>
          <div className="text-right">
            <p className="font-display text-xl font-semibold text-brand">FİYAT TEKLİFİ</p>
            <p className="font-mono text-sm">No: {q.number}-{q.variant} · Rev. {q.revision}</p>
            <p className="text-sm">{formatDate(q.createdAt)}</p>
          </div>
        </header>
        <div className="grid grid-cols-1 gap-4 py-5 text-sm sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">Sayın</p>
            <p className="font-semibold">{c.fullName}{c.partnerName ? ` & ${c.partnerName}` : ""}</p>
            {c.phone && <p className="text-muted">{c.phone}</p>}
          </div>
          <div className="sm:text-right">
            <p className="font-semibold">{q.title}</p>
            {q.eventDate && <p className="text-muted">{form.date.short ? `${form.date.short} tarihi` : form.date.label}: {formatDate(q.eventDate)}</p>}
            {q.guestCount ? <p className="text-muted">{form.people?.label ?? "Kişi sayısı"}: {q.guestCount}</p> : null}
          </div>
        </div>
        {facts.length > 0 && <QuoteFacts rows={facts} className="mb-5 rounded-2xl bg-powder-50 p-4 print:bg-white print:ring-1 print:ring-line" />}
        <table className="w-full text-sm">
          <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Kalem</th><th className="text-right font-medium">Miktar</th><th className="text-right font-medium">Birim fiyat</th><th className="text-right font-medium">Tutar</th></tr></thead>
          <tbody>
            {q.items.map((it, i) => (
              <tr key={i} className="border-b border-line/60">
                <td className="py-2.5">{it.description}</td>
                <td className="text-right">{it.quantity.toLocaleString("tr-TR")}</td>
                <td className="text-right">{formatTRY(it.unitPrice, { decimals: true })}</td>
                <td className="text-right font-semibold">{formatTRY(Math.round(it.quantity * it.unitPrice), { decimals: true })}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 ml-auto max-w-xs space-y-1 text-sm">
          <div className="flex justify-between"><span className="text-muted">Ara toplam</span><span>{formatTRY(subtotal, { decimals: true })}</span></div>
          {q.discount > 0 && <div className="flex justify-between"><span className="text-muted">İndirim</span><span>−{formatTRY(q.discount, { decimals: true })}</span></div>}
          <div className="flex justify-between border-t border-line pt-2"><span className="font-semibold">Genel toplam</span><span className="font-display text-2xl font-semibold text-plum">{formatTRY(q.total, { decimals: true })}</span></div>
        </div>
        {q.notes && <div className="mt-6 rounded-2xl bg-powder-50 p-4 text-sm whitespace-pre-line print:bg-white print:ring-1 print:ring-line">{q.notes}</div>}
        <p className="mt-6 text-xs text-muted">{q.validUntil ? `Bu teklif ${formatDate(q.validUntil)} tarihine kadar geçerlidir.` : "Teklif geçerlilik süresi için işletmeyle görüşünüz."}{form.date.role === "event" ? " Tarih, kapora ödemesiyle kesinleşir." : ""}</p>
      </article>
    </div>
  );
}
