import Link from "next/link";
import { and, desc, eq, gte, lt } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { FINANCE_TABS, ModuleHeader, ModuleTabs, Stat } from "@/components/panel/module-tabs";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { EXPENSE_CATEGORY, PAY_METHOD } from "@/lib/venue";
import { addExpense, deleteExpense } from "@/server/actions/venue";
import { professionOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { reservationOptions, supplierOptions } from "@/server/queries/venue";

export const metadata = { title: "Giderler" };

function monthRange(v?: string) {
  const m = /^(\d{4})-(\d{2})$/.exec(v ?? "");
  const t = todayISO();
  const y = m ? Number(m[1]) : Number(t.slice(0, 4));
  const mo = m ? Number(m[2]) - 1 : Number(t.slice(5, 7)) - 1;
  const iso = (yy: number, mm: number) => new Date(Date.UTC(yy, mm, 1)).toISOString().slice(0, 10);
  return { from: iso(y, mo), to: iso(y, mo + 1), prev: iso(y, mo - 1).slice(0, 7), next: iso(y, mo + 1).slice(0, 7), label: formatDate(`${iso(y, mo)}`, { month: "long", year: "numeric" }) };
}

export default async function ExpensesPage({ searchParams }: { searchParams: Promise<{ ay?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const prof = await professionOf(ctx.business);
  const { ay } = await searchParams;
  const r = monthRange(ay);
  const [list, reservations, suppliers] = await Promise.all([
    db
      .select({ e: s.businessExpenses, resTitle: s.reservations.title, supplier: s.businessSuppliers.name })
      .from(s.businessExpenses)
      .leftJoin(s.reservations, eq(s.reservations.id, s.businessExpenses.reservationId))
      .leftJoin(s.businessSuppliers, eq(s.businessSuppliers.id, s.businessExpenses.supplierId))
      .where(and(eq(s.businessExpenses.businessId, ctx.businessId), gte(s.businessExpenses.spentOn, r.from), lt(s.businessExpenses.spentOn, r.to)))
      .orderBy(desc(s.businessExpenses.spentOn), desc(s.businessExpenses.createdAt)),
    reservationOptions(ctx.businessId),
    supplierOptions(ctx.businessId),
  ]);
  const total = list.reduce((a, x) => a + x.e.amount, 0);
  const byCat = Object.entries(EXPENSE_CATEGORY)
    .map(([k, label]) => ({ k, label, v: list.filter((x) => x.e.category === k).reduce((a, x) => a + x.e.amount, 0) }))
    .filter((c) => c.v > 0)
    .sort((a, b) => b.v - a.v);
  const linked = list.filter((x) => x.e.reservationId).reduce((a, x) => a + x.e.amount, 0);

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="Wallet" title="Ödeme & Finans" text="Giderlerinizi kaydedin; etkinliğe bağladıklarınız kârlılık raporuna yansır.">
        <Link href={`?ay=${r.prev}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Önceki ay"><Icon name="ChevronLeft" className="size-4" /></Link>
        <span className="min-w-32 text-center font-semibold capitalize">{r.label}</span>
        <Link href={`?ay=${r.next}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Sonraki ay"><Icon name="ChevronRight" className="size-4" /></Link>
      </ModuleHeader>
      <ModuleTabs tabs={FINANCE_TABS} active="/isletme/finans/giderler" />
      <div className="stat-grid grid gap-3 sm:grid-cols-3">
        <Stat label="Bu ayın toplam gideri" value={formatTRY(total)} hint={`${list.length} kayıt`} icon="Receipt" />
        <Stat label="Etkinliğe bağlı gider" value={formatTRY(linked)} icon="CalendarCheck" tone="neutral" />
        <Stat label="En büyük kalem" value={byCat[0]?.label ?? "—"} hint={byCat[0] ? formatTRY(byCat[0].v) : undefined} icon="BarChart3" tone="neutral" />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          {byCat.length > 0 && (
            <Card>
              <CardHeader title="Kategori dağılımı" icon="BarChart3" />
              <ul className="space-y-2 px-5 pb-5">
                {byCat.map((c) => (
                  <li key={c.k} className="grid grid-cols-[160px_minmax(0,1fr)_110px] items-center gap-3 text-sm">
                    <span className="truncate">{c.label}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-powder-50"><span className="block h-full rounded-full brand-gradient" style={{ width: `${Math.max(3, Math.round((c.v / total) * 100))}%` }} /></span>
                    <span className="text-right font-semibold">{formatTRY(c.v)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
          <Card>
            <CardHeader title="Gider kayıtları" icon="Receipt" />
            {list.length === 0 ? (
              <EmptyState icon="Receipt" title="Bu ay gider kaydı yok" text="Malzeme alımı, personel, kira, fatura gibi giderleri kaydedin. Stok girişlerinde 'gider olarak da kaydet' seçerseniz burada kendiliğinden görünür." />
            ) : (
              <div className="overflow-x-auto px-5 pb-4">
                <table className="card-table w-full min-w-[760px] text-sm [&_td]:pr-3 [&_th]:pr-3 [&_th]:whitespace-nowrap">
                  <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Tarih</th><th className="font-medium">Açıklama</th><th className="font-medium">Kategori</th><th className="font-medium">Tedarikçi</th><th className="font-medium">Etkinlik</th><th className="text-right font-medium">Tutar</th><th /></tr></thead>
                  <tbody>
                    {list.map(({ e, resTitle, supplier }) => (
                      <tr key={e.id} className="border-b border-line/60">
                        <td className="py-2.5 whitespace-nowrap">{formatDate(e.spentOn, { day: "numeric", month: "short" })}</td>
                        <td data-label="Açıklama" className="font-medium">{e.title}{e.note && <span className="block text-xs font-normal text-muted">{e.note}</span>}</td>
                        <td data-label="Kategori">{EXPENSE_CATEGORY[e.category as keyof typeof EXPENSE_CATEGORY] ?? e.category}</td>
                        <td data-label="Tedarikçi">{supplier ?? "—"}</td>
                        <td data-label="Etkinlik">{e.reservationId ? <Link href={`/isletme/rezervasyonlar/${e.reservationId}`} className="hover:text-brand">{resTitle}</Link> : "—"}</td>
                        <td data-label="Tutar" className="text-right font-semibold">{formatTRY(e.amount)}</td>
                        <td className="text-right">
                          <form action={deleteExpense}>
                            <input type="hidden" name="id" value={e.id} />
                            <button className="grid size-7 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700" aria-label="Gideri sil" title="Gideri sil"><Icon name="Trash2" className="size-4" /></button>
                          </form>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>
        <Card id="yeni">
          <CardHeader title="Gider kaydet" icon="PlusCircle" />
          <ActionForm action={addExpense} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
            <div className="col-span-2"><FormAlert /></div>
            <Field label="Açıklama" name="title" className="col-span-2"><Input name="title" placeholder={prof.expensePlaceholder} required /></Field>
            <Field label="Tutar (₺)" name="amount"><Input name="amount" inputMode="decimal" required /></Field>
            <Field label="Tarih" name="spentOn"><Input name="spentOn" type="date" defaultValue={todayISO()} required /></Field>
            <Field label="Kategori" name="category"><Select name="category">{Object.entries(EXPENSE_CATEGORY).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
            <Field label="Ödeme yöntemi" name="method"><Select name="method">{Object.entries(PAY_METHOD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
            <Field label="Tedarikçi" name="supplierId" className="col-span-2" hint={suppliers.length ? undefined : "Tedarikçileri Stok & Satın Alma bölümünden ekleyin"}>
              <Select name="supplierId" defaultValue=""><option value="">Seçilmedi</option>{suppliers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select>
            </Field>
            <Field label="Etkinliğe bağla" name="reservationId" className="col-span-2" hint="Bağlarsanız etkinlik kârlılığına yansır">
              <Select name="reservationId" defaultValue=""><option value="">Genel gider</option>{reservations.map((x) => <option key={x.id} value={x.id}>{formatDate(x.startsAt, { day: "numeric", month: "short" })} · {x.title}</option>)}</Select>
            </Field>
            <Field label="Not" name="note" className="col-span-2"><Input name="note" /></Field>
            <SubmitButton className="col-span-2">Kaydet</SubmitButton>
          </ActionForm>
        </Card>
      </div>
    </div>
  );
}
