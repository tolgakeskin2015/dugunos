import Link from "next/link";
import { AccountingHeader } from "@/components/accounting/header";
import { MonthNav } from "@/components/accounting/month-nav";
import { Stat } from "@/components/panel/module-tabs";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { categoryLabel } from "@/lib/accounting";
import { monthRange } from "@/lib/cashbook";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { sendMonthToAccountant } from "@/server/actions/accounting";
import { requireAdmin } from "@/server/authz";
import { expenseByCategory, getAccountingSettings, monthTotals, monthlySeries, openWork } from "@/server/queries/accounting";

export const metadata = { title: "Muhasebe ve Fatura" };
const ROOT = "/yonetim/muhasebe";

export default async function AccountingHome({ searchParams }: { searchParams: Promise<{ ay?: string }> }) {
  await requireAdmin("admin.accounting.manage");
  const today = todayISO();
  const r = monthRange((await searchParams).ay, today);
  const [t, work, series, byCategory, settings] = await Promise.all([monthTotals(r.from, r.to), openWork(today), monthlySeries(today), expenseByCategory(r.from, r.to), getAccountingSettings()]);
  const net = t.income - t.expense;
  const vat = t.invoiceVat - t.expenseVat;
  const max = Math.max(...series.flatMap((m) => [m.income, m.expense]), 1);
  const empty = series.every((m) => !m.income && !m.expense);
  const todo = [
    work.failed > 0 && { href: `${ROOT}/faturalar?liste=taslak`, icon: "TriangleAlert", text: `${work.failed} fatura kesilemedi`, danger: true },
    work.overdue > 0 && { href: `${ROOT}/faturalar?liste=tahsilat`, icon: "Hourglass", text: `${work.overdue} faturanın ödeme günü geçti`, danger: true },
    work.unconfirmed > 0 && { href: `${ROOT}/hareketler?durum=bekleyen`, icon: "Repeat", text: `${work.unconfirmed} düzenli gider onayınızı bekliyor` },
    work.drafts > 0 && { href: `${ROOT}/faturalar?liste=taslak`, icon: "FileText", text: `${work.drafts} taslak fatura kesilmeyi bekliyor` },
    work.missingDocs > 0 && { href: `${ROOT}/hareketler?durum=belgesiz`, icon: "Paperclip", text: `${work.missingDocs} giderin faturası ya da fişi eklenmemiş` },
  ].filter((x) => !!x);

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <AccountingHeader active={ROOT}><MonthNav range={r} /></AccountingHeader>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <Stat label="Gelen para" value={formatTRY(t.income)} icon="ArrowDown" tone="success" hint={t.invoices ? `Bu ay ${t.invoices} fatura kesildi` : undefined} />
        <Stat label="Giden para" value={formatTRY(t.expense)} icon="ArrowUp" tone="danger" />
        <Stat label="Ay sonucu" value={formatTRY(net)} icon="TrendingUp" tone={net < 0 ? "danger" : "brand"} hint="Gelen − giden" />
        <Stat label="Tahsil edilecek" value={formatTRY(work.unpaidTotal)} icon="Hourglass" tone="neutral" hint={work.unpaid ? `${work.unpaid} fatura` : "Bekleyen yok"} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <Card>
          <CardHeader title="Son 12 ay" icon="BarChart3" />
          <div className="px-5 pb-5">
            {empty ? (
              <p className="grid h-44 place-items-center rounded-xl border border-dashed border-line px-4 text-center text-sm text-muted">Gelir ve giderleri kaydettikçe aylık karşılaştırma burada oluşur.</p>
            ) : (
              <>
                <div className="mb-3 flex gap-4 text-xs text-muted"><span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-success" />Gelen</span><span className="flex items-center gap-1.5"><i className="size-2.5 rounded-sm bg-brand" />Giden</span></div>
                <div className="flex h-44 items-end gap-1 sm:gap-2" role="img" aria-label={series.map((m) => `${formatDate(`${m.month}-01`, { month: "long", year: "numeric" })}: gelen ${formatTRY(m.income)}, giden ${formatTRY(m.expense)}`).join("; ")}>
                  {series.map((m) => (
                    <div key={m.month} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1" title={`Gelen ${formatTRY(m.income)} · Giden ${formatTRY(m.expense)}`}>
                      <div className="flex min-h-0 flex-1 items-end justify-center gap-0.5">
                        <span className="w-1/2 max-w-5 rounded-t bg-success" style={{ height: `${(m.income / max) * 100}%`, minHeight: m.income ? 2 : 0 }} />
                        <span className="w-1/2 max-w-5 rounded-t bg-brand" style={{ height: `${(m.expense / max) * 100}%`, minHeight: m.expense ? 2 : 0 }} />
                      </div>
                      <span className="text-center text-[11px] text-muted">{formatDate(`${m.month}-01`, { month: "short" })}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </Card>

        <Card>
          <CardHeader title="Yapılacaklar" icon="ListChecks" />
          <div className="space-y-2 px-5 pb-5">
            {todo.length === 0 && <p className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-3 text-sm text-success"><Icon name="CircleCheck" className="size-4" /> Bekleyen muhasebe işi yok.</p>}
            {todo.map((x) => (
              <Link key={x.text} href={x.href} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${x.danger ? "bg-red-50 text-red-800 hover:bg-red-100" : "bg-ivory hover:bg-powder-50"}`}>
                <Icon name={x.icon} className="size-4 shrink-0" /><span className="flex-1">{x.text}</span><Icon name="ChevronRight" className="size-4 shrink-0" />
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <ButtonLink href={`${ROOT}/hareketler`} variant="outline" size="sm">Gelir gider yaz</ButtonLink>
              <ButtonLink href={`${ROOT}/faturalar/yeni`} size="sm">Yeni fatura</ButtonLink>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title="Bu ay nereye harcandı" icon="Wallet" />
          <div className="px-5 pb-5">
            {byCategory.length === 0 ? <p className="text-sm text-muted">Bu ay gider kaydı yok.</p> : (
              <ul className="space-y-3">
                {byCategory.map((c) => (
                  <li key={c.category}>
                    <div className="flex justify-between gap-3 text-sm"><span>{categoryLabel("out", c.category)}</span><span className="font-semibold">{formatTRY(c.amount)}</span></div>
                    <div className="mt-1 h-2 rounded-full bg-powder/60"><div className="h-full rounded-full bg-brand" style={{ width: `${(c.amount / t.expense) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>

        <Card>
          <CardHeader title="Mali müşavir ve KDV" icon="Files" />
          <div className="space-y-4 px-5 pb-5 text-sm">
            <dl className="grid grid-cols-[1fr_auto] gap-y-1">
              <dt className="text-muted">Kesilen faturalardaki KDV</dt><dd className="text-right">{formatTRY(t.invoiceVat, { decimals: true })}</dd>
              <dt className="text-muted">Belgeli giderlerdeki KDV</dt><dd className="text-right">{formatTRY(t.expenseVat, { decimals: true })}</dd>
              <dt className="font-semibold">{vat < 0 ? "Fark (devreden)" : "Fark"}</dt><dd className="text-right font-semibold">{formatTRY(Math.abs(vat), { decimals: true })}</dd>
            </dl>
            <p className="text-xs text-muted">Yaklaşık bir hesaptır. Kesin tutarı ve beyannameyi mali müşaviriniz hazırlar.</p>
            <div className="flex flex-wrap gap-2">
              <a href={`${ROOT}/dokum.csv?ay=${r.key}&dosya=hareketler`} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"><Icon name="Download" className="size-4" /> Gelir gider dökümü</a>
              <a href={`${ROOT}/dokum.csv?ay=${r.key}&dosya=faturalar`} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"><Icon name="Download" className="size-4" /> Fatura listesi</a>
            </div>
            {settings.accountantEmail ? (
              <ActionForm action={sendMonthToAccountant} className="space-y-2">
                <input type="hidden" name="ay" value={r.key} />
                <SubmitButton variant="soft" size="sm" pendingText="Gönderiliyor…">Bu ayı mali müşavire e-postayla gönder</SubmitButton>
                <FormAlert />
              </ActionForm>
            ) : <p>Tek tuşla göndermek için <Link href={`${ROOT}/ayarlar`} className="font-semibold text-brand hover:underline">mali müşavirinizin e-postasını ekleyin</Link>.</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}
