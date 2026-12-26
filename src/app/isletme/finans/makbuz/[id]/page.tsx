import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Icon } from "@/components/ui/icon";
import { PrintButton } from "@/components/ui/print-button";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { PAY_METHOD } from "@/lib/venue";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Tahsilat makbuzu" };
const KIND = { deposit: "Kapora", installment: "Taksit", full: "Tam ödeme", refund: "İade" } as const;

export default async function ReceiptPage({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [row] = await db
    .select({ p: s.payments, resTitle: s.reservations.title, resCode: s.reservations.code, startsAt: s.reservations.startsAt, customer: s.customers.fullName })
    .from(s.payments)
    .leftJoin(s.reservations, eq(s.reservations.id, s.payments.reservationId))
    .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
    .where(and(eq(s.payments.id, id), eq(s.payments.businessId, ctx.businessId)));
  if (!row) notFound();
  const b = ctx.business;
  const { p } = row;
  const no = `${formatDate(p.paidAt, { year: "numeric" })}-${p.id.slice(0, 8).toUpperCase()}`;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between print:hidden">
        <Link href="/isletme/finans" className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />Tahsilatlar</Link>
        <PrintButton />
      </div>
      <article className="rounded-3xl bg-white p-8 ring-1 ring-line print:rounded-none print:p-0 print:ring-0">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="font-display text-2xl font-semibold text-plum">{b.displayName}</p>
            <p className="text-sm text-muted">{b.legalName}</p>
            <p className="text-sm text-muted">{b.taxOffice} V.D. · {b.taxNumber}</p>
            <p className="text-sm text-muted">{b.phone}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">{p.kind === "refund" ? "İade belgesi" : "Tahsilat makbuzu"}</p>
            <p className="font-mono text-sm">No: {no}</p>
            <p className="text-sm">{formatDate(p.paidAt)}</p>
          </div>
        </header>
        <dl className="grid grid-cols-1 gap-x-8 gap-y-3 py-6 text-sm sm:grid-cols-2">
          <div><dt className="text-muted">Ödeyen</dt><dd className="font-semibold">{p.payerLabel ?? row.customer ?? "—"}</dd></div>
          <div><dt className="text-muted">Ödeme türü</dt><dd className="font-semibold">{KIND[p.kind as keyof typeof KIND] ?? p.kind}</dd></div>
          <div><dt className="text-muted">Etkinlik</dt><dd className="font-semibold">{row.resTitle ? `${row.resTitle} (${row.resCode})` : "—"}</dd></div>
          <div><dt className="text-muted">Etkinlik tarihi</dt><dd className="font-semibold">{row.startsAt ? formatDate(row.startsAt) : "—"}</dd></div>
          <div><dt className="text-muted">Ödeme yöntemi</dt><dd className="font-semibold">{p.method ? PAY_METHOD[p.method as keyof typeof PAY_METHOD] : "—"}</dd></div>
          {p.note && <div><dt className="text-muted">Açıklama</dt><dd className="font-semibold">{p.note}</dd></div>}
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-x-4 rounded-2xl bg-powder-50 px-6 py-5 print:bg-white print:ring-1 print:ring-line">
          <span className="font-semibold">{p.kind === "refund" ? "İade edilen tutar" : "Alınan tutar"}</span>
          <span className="font-display text-3xl font-semibold text-plum max-sm:text-2xl">{formatTRY(p.amount, { decimals: true })}</span>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-10 text-center text-sm">
          <div className="border-t border-ink/40 pt-2">Teslim eden</div>
          <div className="border-t border-ink/40 pt-2">Teslim alan · {b.displayName}</div>
        </div>
        <p className="mt-8 text-[11px] text-muted">Bu belge işletmenin kendi tahsilat kaydıdır; mali değeri olan fatura veya e-arşiv belgesi yerine geçmez.</p>
      </article>
    </div>
  );
}
