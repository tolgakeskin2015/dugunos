import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { FINANCE_TABS, ModuleHeader, ModuleTabs, Stat } from "@/components/panel/module-tabs";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { markInvoiced, unmarkInvoiced } from "@/server/actions/program";
import { requireBusiness } from "@/server/authz";
import { invoiceRows } from "@/server/queries/invoices";

export const metadata = { title: "Fatura takibi" };
const KIND: Record<string, string> = { invoice: "Fatura", receipt: "Yazar kasa fişi" };
const tl = (k: number) => (k / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2, useGrouping: false });

export default async function InvoicesPage({ searchParams }: { searchParams: Promise<{ yil?: string; liste?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const { yil, liste } = await searchParams;
  const today = todayISO();
  const year = yil && /^20\d\d$/.test(yil) ? Number(yil) : Number(today.slice(0, 4));
  const all = await invoiceRows(ctx.businessId, `${year}-01-01`, `${year + 1}-01-01`);
  const open = all.filter((r) => r.invoiced < r.amount);
  const done = all.filter((r) => r.invoiced >= r.amount);
  const tab = liste === "kesilen" ? "kesilen" : "bekleyen";
  const list = tab === "kesilen" ? done : open;
  const base = "/isletme/finans/faturalar";

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="FileText" title="Fatura takibi" text="Hangi işin faturası kesildi, hangisi bekliyor.">
        <Link href={`?yil=${year - 1}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Önceki yıl"><Icon name="ChevronLeft" className="size-4" /></Link>
        <span className="min-w-16 text-center font-semibold">{year}</span>
        <Link href={`?yil=${year + 1}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Sonraki yıl"><Icon name="ChevronRight" className="size-4" /></Link>
      </ModuleHeader>
      <ModuleTabs tabs={FINANCE_TABS} active={base} />
      <div className="stat-grid grid gap-3 sm:grid-cols-3">
        <Stat label="Fatura bekleyen iş" value={open.length} icon="Hourglass" tone={open.length ? "danger" : "success"} />
        <Stat label="Fatura bekleyen tutar" value={formatTRY(open.reduce((a, r) => a + r.amount - r.invoiced, 0))} icon="FileText" />
        <Stat label="Kesilen toplam" value={formatTRY(all.reduce((a, r) => a + r.invoiced, 0))} icon="CheckCircle2" tone="success" />
      </div>
      <div className="flex items-start gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-sm">
        <Icon name="Info" className="mt-0.5 size-4 shrink-0 text-brand" />
        <p>
          DüğünOS fatura kesmez, takibini tutar. Faturayı GİB&apos;in <a href="https://ebelge.gib.gov.tr/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">e-Belge sayfasındaki</a> ücretsiz portaldan veya kendi programınızdan kesip burada işaretleyin. 1 Ocak 2027&apos;den itibaren basit usul ve işletme hesabı esasındaki firmalar da faturayı tutarına bakılmaksızın e-Arşiv olarak düzenler. Sizin durumunuz için mali müşavirinize danışın.
        </p>
      </div>
      <Card>
        <div className="flex flex-wrap items-center gap-2 px-5 pt-4 pb-3">
          {([["bekleyen", `Bekleyen (${open.length})`], ["kesilen", `Kesilen (${done.length})`]] as const).map(([k, l]) => (
            <Link key={k} href={`${base}?yil=${year}&liste=${k}`} aria-current={tab === k ? "page" : undefined} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${tab === k ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line"}`}>{l}</Link>
          ))}
        </div>
        {list.length === 0 ? (
          <EmptyState icon="FileText" title={tab === "kesilen" ? "Kesildi olarak işaretlenen fatura yok" : "Fatura bekleyen iş yok"} text="Tarihi gelen veya ödemesi alınan işler ve rezervasyonsuz tahsilatlar burada kendiliğinden listelenir." />
        ) : (
          <ul className="divide-y divide-line px-5 pb-3">
            {list.map((r) => {
              const left = r.amount - r.invoiced;
              return (
                <li key={r.id} className="py-3 text-sm">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="w-full shrink-0 text-xs text-muted sm:w-24 sm:text-sm">{formatDate(r.day, { day: "numeric", month: "short", year: "numeric" })}</span>
                    <span className="min-w-0 flex-1 sm:basis-48">
                      {r.source === "reservation" ? <Link href={`/isletme/rezervasyonlar/${r.id}`} className="font-semibold text-ink hover:text-brand">{r.title}</Link> : <span className="font-semibold text-ink">{r.title}</span>}
                      <span className="block text-xs text-muted">{r.source === "payment" ? "Rezervasyonsuz tahsilat" : [r.customer, `Tahsil edilen ${formatTRY(r.collected)}`].filter(Boolean).join(" · ")}</span>
                    </span>
                    {r.invoiced > 0 && left > 0 && <Badge tone="warning">Kısmen kesildi</Badge>}
                    <span className="text-right font-semibold">{formatTRY(r.amount)}</span>
                  </div>
                  {r.documents.length > 0 && (
                    <ul className="mt-2 space-y-1 sm:pl-28">
                      {r.documents.map((d) => (
                        <li key={d.id} className="flex flex-wrap items-center gap-2 text-xs text-muted">
                          <Icon name="CheckCircle2" className="size-3.5 text-success" />
                          {KIND[d.kind] ?? d.kind}{d.number ? ` ${d.number}` : ""} · {formatDate(d.issuedOn, { day: "numeric", month: "short", year: "numeric" })} · {formatTRY(d.amount)}
                          <form action={unmarkInvoiced}><input type="hidden" name="id" value={d.id} /><button className="font-semibold text-brand hover:underline">Geri al</button></form>
                        </li>
                      ))}
                    </ul>
                  )}
                  {left > 0 && (
                    <details className="mt-2 sm:pl-28">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1 rounded-full bg-powder-50 px-3 py-1 text-xs font-semibold text-brand hover:bg-powder"><Icon name="Check" className="size-3.5" />Kesildi işaretle</summary>
                      <ActionForm action={markInvoiced} className="mt-3 grid grid-cols-2 items-end gap-3 rounded-2xl bg-ivory p-4 lg:grid-cols-5">
                        <input type="hidden" name="source" value={r.source} />
                        <input type="hidden" name="id" value={r.id} />
                        <Field label="Belge" name="kind"><Select name="kind" id={`k-${r.id}`}><option value="invoice">Fatura</option><option value="receipt">Yazar kasa fişi</option></Select></Field>
                        <Field label="Numarası" name="number"><Input name="number" id={`n-${r.id}`} maxLength={40} placeholder="isteğe bağlı" /></Field>
                        <Field label="Tarih" name="issuedOn"><Input name="issuedOn" id={`d-${r.id}`} type="date" defaultValue={today} required /></Field>
                        <Field label="Tutar (₺)" name="amount"><Input name="amount" id={`a-${r.id}`} inputMode="decimal" defaultValue={tl(left)} required /></Field>
                        <SubmitButton className="col-span-2 lg:col-span-1">Kaydet</SubmitButton>
                        <div className="col-span-2 lg:col-span-5"><FormAlert /></div>
                      </ActionForm>
                    </details>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
