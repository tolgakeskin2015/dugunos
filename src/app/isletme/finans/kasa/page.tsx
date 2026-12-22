import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { FINANCE_TABS, ModuleHeader, ModuleTabs, Stat } from "@/components/panel/module-tabs";
import { ACCOUNTS, accountOf, monthRange, openingFromSettings, type Account } from "@/lib/cashbook";
import { cn } from "@/lib/cn";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { EXPENSE_CATEGORY, PAY_METHOD } from "@/lib/venue";
import { recordBusinessPayment } from "@/server/actions/business";
import { saveCashOpening } from "@/server/actions/program";
import { addExpense } from "@/server/actions/venue";
import { requireBusiness } from "@/server/authz";
import { cashBalances, cashMovements, unpostedStaffPayments } from "@/server/queries/cashbook";
import { professionOf } from "@/server/queries/profession";
import { reservationOptions } from "@/server/queries/venue";

export const metadata = { title: "Kasa" };
const tl = (k: number) => (k / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2, useGrouping: false });

export default async function CashPage({ searchParams }: { searchParams: Promise<{ ay?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const { ay } = await searchParams;
  const today = todayISO();
  const r = monthRange(ay, today);
  const opening = openingFromSettings(ctx.business.settings);
  const [rows, balances, unposted, reservations, prof] = await Promise.all([
    cashMovements(ctx.businessId, r.from, r.to),
    opening ? cashBalances(ctx.businessId, opening) : null,
    unpostedStaffPayments(ctx.businessId, r.from, r.to),
    reservationOptions(ctx.businessId),
    professionOf(ctx.business),
  ]);
  const sum = (t: "in" | "out", f: (x: (typeof rows)[number]) => boolean = () => true) => rows.filter((x) => x.type === t && f(x)).reduce((a, x) => a + x.amount, 0);
  const income = sum("in");
  const outcome = sum("out");
  const net = income - outcome;
  const days = [...new Set(rows.map((x) => x.day))];
  const thisMonth = r.key === today.slice(0, 7);
  const tIn = sum("in", (x) => x.day === today);
  const tOut = sum("out", (x) => x.day === today);

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="Coins" title="Kasa" text="Ne girdi, ne çıktı, elde ne kaldı: tahsilat ve giderleriniz tek listede.">
        <Link href={`?ay=${r.prev}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Önceki ay"><Icon name="ChevronLeft" className="size-4" /></Link>
        <span className="min-w-32 text-center font-semibold capitalize">{formatDate(r.from, { month: "long", year: "numeric" })}</span>
        <Link href={`?ay=${r.next}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Sonraki ay"><Icon name="ChevronRight" className="size-4" /></Link>
      </ModuleHeader>
      <ModuleTabs tabs={FINANCE_TABS} active="/isletme/finans/kasa" />

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Bu ay giren" value={formatTRY(income)} hint={thisMonth ? `Bugün ${formatTRY(tIn)}` : undefined} icon="ArrowDown" tone="success" />
        <Stat label="Bu ay çıkan" value={formatTRY(outcome)} hint={thisMonth ? `Bugün ${formatTRY(tOut)}` : undefined} icon="ArrowUp" tone="danger" />
        <Stat label="Bu ay kalan" value={formatTRY(net)} hint="Giren − çıkan" icon="TrendingUp" tone={net < 0 ? "danger" : "brand"} />
        <Stat label="Bugün elde olan" value={balances ? formatTRY(balances.cash + balances.bank + balances.other) : "—"} hint={balances ? `Nakit ${formatTRY(balances.cash)} · Banka ${formatTRY(balances.bank)}` : "Açılış bakiyesi girin"} icon="Wallet" tone="neutral" />
      </div>

      {unposted > 0 && (
        <p className="flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <Icon name="Info" className="mt-0.5 size-4 shrink-0" />
          <span>Bu ay {formatTRY(unposted)} personel ödemesi giderlere işlenmemiş, bu yüzden kasada görünmüyor. Eklemek için aşağıdan &quot;Para çıktı&quot; formunu kullanın; sonraki personel ödemelerinde &quot;Giderlere de işle&quot; kutusunu işaretli bırakın.</span>
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card className="order-2 xl:order-1">
          <CardHeader title={`Hareketler (${rows.length})`} icon="Receipt" />
          {rows.length === 0 ? (
            <EmptyState icon="Coins" title="Bu ay hareket yok" text="Tahsilat ve giderleri kaydettikçe burada gün gün görünür. Başka ekranlarda girdiğiniz tahsilat ve giderler de kendiliğinden buraya düşer." />
          ) : (
            <div className="space-y-4 px-5 pb-5">
              {days.map((d) => {
                const list = rows.filter((x) => x.day === d);
                const dayNet = list.reduce((a, x) => a + (x.type === "in" ? x.amount : -x.amount), 0);
                return (
                  <section key={d}>
                    <h3 className="flex items-center justify-between border-b border-line pb-1.5 text-sm font-semibold text-ink">
                      <span>{formatDate(d, { weekday: "long", day: "numeric", month: "long" })}{d === today ? " · Bugün" : ""}</span>
                      <span className={dayNet < 0 ? "text-red-700" : "text-success"}>{dayNet > 0 ? "+" : ""}{formatTRY(dayNet)}</span>
                    </h3>
                    <ul className="divide-y divide-line/60">
                      {list.map((x) => (
                        <li key={x.type + x.id} className="flex items-center gap-3 py-2 text-sm">
                          <span className={cn("grid size-8 shrink-0 place-items-center rounded-full", x.type === "in" ? "bg-green-50 text-success" : "bg-red-50 text-red-700")}><Icon name={x.type === "in" ? "ArrowDown" : "ArrowUp"} className="size-4" /></span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-medium text-ink">{x.title}</span>
                            <span className="block truncate text-xs text-muted">{[x.method ? (PAY_METHOD[x.method as keyof typeof PAY_METHOD] ?? x.method) : "Yöntem yazılmadı", x.detail === x.title ? null : x.detail].filter(Boolean).join(" · ")}</span>
                          </span>
                          <span className={cn("shrink-0 font-semibold", x.type === "in" ? "text-success" : "text-red-700")}>{x.type === "in" ? "+" : "−"}{formatTRY(x.amount)}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          )}
        </Card>

        <div className="order-1 space-y-5 xl:order-2">
          <Card id="giren">
            <CardHeader title="Para girdi" icon="ArrowDown" />
            <ActionForm action={recordBusinessPayment} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
              <div className="col-span-2"><FormAlert /></div>
              <Field label="Tutar (₺)" name="amount"><Input name="amount" id="giren-tutar" inputMode="decimal" required /></Field>
              <Field label="Nasıl alındı" name="method"><Select name="method" id="giren-yontem">{Object.entries(PAY_METHOD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Kimden / ne için" name="payerLabel" className="col-span-2"><Input name="payerLabel" id="giren-kim" maxLength={80} placeholder={prof.titlePlaceholder} /></Field>
              <Field label="Hangi iş" name="reservationId" className="col-span-2" hint="isteğe bağlı">
                <Select name="reservationId" id="giren-is" defaultValue=""><option value="">Rezervasyonsuz</option>{reservations.map((x) => <option key={x.id} value={x.id}>{formatDate(x.startsAt, { day: "numeric", month: "short" })} · {x.title}</option>)}</Select>
              </Field>
              <Field label="Tarih" name="paidAt"><Input name="paidAt" id="giren-tarih" type="date" defaultValue={today} required /></Field>
              <Field label="Tür" name="kind"><Select name="kind" id="giren-tur" defaultValue="full"><option value="full">Tam ödeme</option><option value="deposit">Kapora</option><option value="installment">Taksit</option><option value="refund">Müşteriye iade</option></Select></Field>
              <SubmitButton className="col-span-2">Girişi kaydet</SubmitButton>
            </ActionForm>
          </Card>
          <Card id="cikan">
            <CardHeader title="Para çıktı" icon="ArrowUp" />
            <ActionForm action={addExpense} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
              <div className="col-span-2"><FormAlert /></div>
              <Field label="Tutar (₺)" name="amount"><Input name="amount" id="cikan-tutar" inputMode="decimal" required /></Field>
              <Field label="Nasıl ödendi" name="method"><Select name="method" id="cikan-yontem">{Object.entries(PAY_METHOD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Ne için" name="title" className="col-span-2"><Input name="title" id="cikan-ne" placeholder={prof.expensePlaceholder} required /></Field>
              <Field label="Gider türü" name="category"><Select name="category" id="cikan-tur">{Object.entries(EXPENSE_CATEGORY).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Tarih" name="spentOn"><Input name="spentOn" id="cikan-tarih" type="date" defaultValue={today} required /></Field>
              <input type="hidden" name="supplierId" value="" />
              <Field label="Hangi iş için" name="reservationId" className="col-span-2" hint="isteğe bağlı">
                <Select name="reservationId" id="cikan-is" defaultValue=""><option value="">Genel gider</option>{reservations.map((x) => <option key={x.id} value={x.id}>{formatDate(x.startsAt, { day: "numeric", month: "short" })} · {x.title}</option>)}</Select>
              </Field>
              <SubmitButton variant="outline" className="col-span-2">Çıkışı kaydet</SubmitButton>
            </ActionForm>
          </Card>
          <Card id="acilis">
            <CardHeader title="Hesaplar" icon="Landmark" />
            <div className="space-y-3 px-5 pb-5">
              <ul className="divide-y divide-line text-sm">
                {(Object.keys(ACCOUNTS) as Account[]).map((a) => {
                  const mIn = sum("in", (x) => accountOf(x.method) === a);
                  const mOut = sum("out", (x) => accountOf(x.method) === a);
                  if (a === "other" && !mIn && !mOut && !balances?.other) return null;
                  return (
                    <li key={a} className="flex items-center gap-3 py-2">
                      <span className="min-w-0 flex-1"><span className="block font-medium text-ink">{ACCOUNTS[a]}</span><span className="text-xs text-muted">Bu ay giren {formatTRY(mIn)}, çıkan {formatTRY(mOut)}</span></span>
                      {balances && <span className="font-semibold">{formatTRY(balances[a])}</span>}
                    </li>
                  );
                })}
              </ul>
              <details open={!opening}>
                <summary className="cursor-pointer text-sm font-semibold text-brand">{opening ? "Açılış bakiyesini değiştir" : "Açılış bakiyesi gir"}</summary>
                <ActionForm action={saveCashOpening} className="mt-3 grid grid-cols-2 gap-3">
                  <p className="col-span-2 text-xs text-muted">Seçtiğiniz günün sabahında kasada ve bankada ne kadar vardı? Elde kalan tutar bu günden itibaren hesaplanır.</p>
                  <Field label="Tarih" name="date" className="col-span-2"><Input name="date" type="date" defaultValue={opening?.date ?? today} required /></Field>
                  <Field label="Nakit (₺)" name="cash"><Input name="cash" inputMode="decimal" defaultValue={opening ? tl(opening.cash) : ""} placeholder="0" /></Field>
                  <Field label="Banka (₺)" name="bank"><Input name="bank" inputMode="decimal" defaultValue={opening ? tl(opening.bank) : ""} placeholder="0" /></Field>
                  <div className="col-span-2"><FormAlert /></div>
                  <SubmitButton size="sm" variant="outline" className="col-span-2">Kaydet</SubmitButton>
                </ActionForm>
              </details>
              <a href={`/isletme/disa-aktar/kasa?ay=${r.key}`} className={buttonClass("soft", "sm", "w-full")}><Icon name="Download" className="size-4" />Bu ayı Excel için indir</a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
