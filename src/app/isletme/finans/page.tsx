import { and, desc, eq, gte, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { FINANCE_TABS, ModuleHeader, ModuleTabs } from "@/components/panel/module-tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { recordBusinessPayment } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";
import { monthStart } from "@/server/queries/business";
import { DeleteDialog } from "@/components/ui/edit-dialog";
import { deleteBusinessPayment } from "@/server/actions/business-edit";

export const metadata = { title: "Ödeme & Finans" };
const KIND = { deposit: "Kapora", installment: "Taksit", full: "Tam ödeme", refund: "İade" } as const;
const METHOD = { cash: "Nakit", transfer: "Havale/EFT", card: "Kart", other: "Diğer" } as const;

export default async function FinancePage() {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const id = ctx.businessId;
  const signed = sql<number>`coalesce(sum(case when ${s.payments.kind} = 'refund' then -${s.payments.amount} else ${s.payments.amount} end),0)`.mapWith(Number);
  const [list, [month], reservations, [contracted]] = await Promise.all([
    db
      .select({ p: s.payments, resTitle: s.reservations.title })
      .from(s.payments)
      .leftJoin(s.reservations, eq(s.reservations.id, s.payments.reservationId))
      .where(eq(s.payments.businessId, id))
      .orderBy(desc(s.payments.paidAt))
      .limit(100),
    db.select({ v: signed }).from(s.payments).where(and(eq(s.payments.businessId, id), gte(s.payments.paidAt, monthStart()))),
    db.select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt }).from(s.reservations).where(and(eq(s.reservations.businessId, id), ne(s.reservations.status, "cancelled"))).orderBy(desc(s.reservations.startsAt)).limit(100),
    db.select({ total: sql<number>`coalesce(sum(${s.reservations.totalAmount}),0)`.mapWith(Number) }).from(s.reservations).where(and(eq(s.reservations.businessId, id), ne(s.reservations.status, "cancelled"))),
  ]);
  const [allPaid] = await db
    .select({ v: signed })
    .from(s.payments)
    .innerJoin(s.reservations, eq(s.reservations.id, s.payments.reservationId))
    .where(and(eq(s.payments.businessId, id), ne(s.reservations.status, "cancelled")));
  const receivable = Math.max(0, contracted.total - allPaid.v);
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="Wallet" title="Ödeme & Finans" text="Tahsilat, vade, gider ve kârlılık takibi tek yerde." />
      <ModuleTabs tabs={FINANCE_TABS} active="/isletme/finans" />
      <div className="stat-grid grid gap-4 sm:grid-cols-3">
        {[
          ["Bu ay net tahsilat", formatTRY(month.v), "Wallet"],
          ["Rezervasyon toplamı", formatTRY(contracted.total), "CalendarCheck"],
          ["Bekleyen alacak", formatTRY(receivable), "Hourglass"],
        ].map(([l, v, i]) => (
          <Card key={l} className="flex items-center gap-4 p-5">
            <Icon name={i} className="size-8 text-brand" />
            <div><p className="text-sm text-muted">{l}</p><p className="text-2xl font-bold text-ink">{v}</p></div>
          </Card>
        ))}
      </div>
      <p className="rounded-xl bg-powder-50 px-4 py-3 text-sm text-ink"><Icon name="Info" className="mr-1 inline size-4 text-brand" />DüğünOS müşteri parası tutmaz. Burada kaydettiğiniz tahsilatlar sizin kayıtlarınızdır; DüğünOS üzerinden online ödeme alınmaz; kapora ve taksitleri kendi yöntemlerinizle tahsil edip burada kaydedin, alacaklarınız otomatik hesaplansın.</p>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Card>
          <CardHeader title="Tahsilat kayıtları" icon="Receipt" />
          {list.length === 0 ? (
            <EmptyState icon="Receipt" title="Henüz tahsilat kaydı yok" text="Kapora, taksit ve tam ödemeleri kaydedin; aylık ciro ve alacaklar otomatik hesaplanır." />
          ) : (
            <div className="overflow-x-auto px-5 pb-4">
              <table className="card-table w-full min-w-[640px] text-sm">
                <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Tarih</th><th className="font-medium">Tür</th><th className="font-medium">Rezervasyon</th><th className="font-medium">Ödeyen</th><th className="font-medium">Yöntem</th><th className="text-right font-medium">Tutar</th><th /></tr></thead>
                <tbody>
                  {list.map(({ p, resTitle }) => (
                    <tr key={p.id} className="border-b border-line/60">
                      <td className="py-2.5">{formatDate(p.paidAt, { day: "numeric", month: "short", year: "numeric" })}</td>
                      <td data-label="Tür">{KIND[p.kind as keyof typeof KIND] ?? p.kind}</td>
                      <td data-label="Rezervasyon">{resTitle ?? "—"}</td>
                      <td data-label="Ödeyen">{p.payerLabel ?? "—"}</td>
                      <td data-label="Yöntem">{p.method ? METHOD[p.method as keyof typeof METHOD] : "—"}</td>
                      <td data-label="Tutar" className={`text-right font-semibold ${p.kind === "refund" ? "text-red-700" : "text-ink"}`}>{p.kind === "refund" ? "−" : ""}{formatTRY(p.amount)}</td>
                      <td className="pl-3"><span className="flex items-center justify-end gap-1"><Link href={`/isletme/finans/makbuz/${p.id}`} className="rounded-full bg-powder-50 px-2.5 py-1 text-xs font-semibold text-brand hover:bg-powder">Makbuz</Link><DeleteDialog action={deleteBusinessPayment} id={p.id} title="Tahsilat kaydını sil" text={`${formatDate(p.paidAt)} tarihli ${formatTRY(p.amount)} tutarındaki kayıt silinir. Ödeme planındaysa taksit yeniden bekliyor durumuna döner. Doğrusunu yeniden kaydedebilirsiniz.`} /></span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
        <Card id="yeni">
          <CardHeader title="Tahsilat kaydet" icon="PlusCircle" />
          <ActionForm action={recordBusinessPayment} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
            <div className="col-span-2"><FormAlert /></div>
            <Field label="Rezervasyon" name="reservationId" className="col-span-2">
              <Select name="reservationId" defaultValue=""><option value="">Bağımsız kayıt</option>{reservations.map((r) => <option key={r.id} value={r.id}>{formatDate(r.startsAt, { day: "numeric", month: "short" })} · {r.title}</option>)}</Select>
            </Field>
            <Field label="Tutar (₺)" name="amount"><Input name="amount" inputMode="decimal" required /></Field>
            <Field label="Tarih" name="paidAt"><Input name="paidAt" type="date" defaultValue={todayISO()} required /></Field>
            <Field label="Tür" name="kind"><Select name="kind">{Object.entries(KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
            <Field label="Yöntem" name="method"><Select name="method">{Object.entries(METHOD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
            <Field label="Ödeyen" name="payerLabel" className="col-span-2"><Input name="payerLabel" /></Field>
            <Field label="Not" name="note" className="col-span-2"><Input name="note" /></Field>
            <SubmitButton className="col-span-2">Kaydet</SubmitButton>
          </ActionForm>
        </Card>
      </div>
    </div>
  );
}
