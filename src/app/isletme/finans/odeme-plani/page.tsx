import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { FINANCE_TABS, ModuleHeader, ModuleTabs, Stat } from "@/components/panel/module-tabs";
import { formatDate, relativeDue, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { PAY_METHOD, fillTemplate, isoInDays, waLink, waTemplatesFromSettings } from "@/lib/venue";
import { cancelSchedule, createPaymentPlan, markSchedulePaid } from "@/server/actions/venue";
import { requireBusiness } from "@/server/authz";
import { getSchedules, isOverdue, reservationOptions } from "@/server/queries/venue";

export const metadata = { title: "Ödeme planı & vadeler" };

export default async function PaymentPlanPage({ searchParams }: { searchParams: Promise<{ filtre?: string; rezervasyon?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const { filtre, rezervasyon } = await searchParams;
  const [open, reservations] = await Promise.all([getSchedules(ctx.businessId), reservationOptions(ctx.businessId)]);
  const today = todayISO();
  const in30 = isoInDays(30);
  const overdue = open.filter((r) => isOverdue(r.dueDate));
  const upcoming = open.filter((r) => !isOverdue(r.dueDate) && r.dueDate <= in30);
  const list = filtre === "geciken" ? overdue : filtre === "yaklasan" ? upcoming : open;
  const sum = (rows: typeof open) => rows.reduce((a, r) => a + r.amount, 0);
  const tpl = waTemplatesFromSettings(ctx.business.settings).payment;
  const chip = (k: string | undefined, label: string, n: number) => (
    <Link href={k ? `?filtre=${k}` : "?"} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${filtre === k ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line hover:bg-powder-50"}`}>
      {label} ({n})
    </Link>
  );

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="Wallet" title="Ödeme & Finans" text="Taksit vadelerini planlayın, gecikenleri tek tıkla hatırlatın." />
      <ModuleTabs tabs={FINANCE_TABS.map((t) => (t.href === "/isletme/finans/odeme-plani" ? { ...t, count: overdue.length, alert: true } : t))} active="/isletme/finans/odeme-plani" />
      <div className="stat-grid grid gap-3 sm:grid-cols-3">
        <Stat label="Vadesi geçmiş" value={formatTRY(sum(overdue))} hint={`${overdue.length} taksit`} icon="TriangleAlert" tone={overdue.length ? "danger" : "neutral"} />
        <Stat label="30 gün içinde vadesi gelen" value={formatTRY(sum(upcoming))} hint={`${upcoming.length} taksit`} icon="CalendarClock" />
        <Stat label="Toplam açık vade" value={formatTRY(sum(open))} hint={`${open.length} taksit`} icon="Hourglass" tone="neutral" />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Card>
          <CardHeader title="Açık vadeler" icon="CalendarClock" />
          <div className="flex flex-wrap gap-2 px-5 pb-3">
            {chip(undefined, "Tümü", open.length)}
            {chip("geciken", "Geciken", overdue.length)}
            {chip("yaklasan", "30 gün içinde", upcoming.length)}
          </div>
          {list.length === 0 ? (
            <EmptyState icon="CalendarCheck" title={open.length ? "Bu filtrede vade yok" : "Henüz ödeme planı yok"} text="Bir rezervasyon seçip kapora sonrası kalan tutarı taksitlere bölün. Vadesi gelen ve geçen ödemeler burada ve WhatsApp merkezinde listelenir." />
          ) : (
            <div className="overflow-x-auto px-5 pb-4">
              <table className="card-table w-full min-w-[860px] text-sm [&_td]:pr-3 [&_th]:pr-3">
                <thead>
                  <tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Vade</th><th className="font-medium">Taksit</th><th className="font-medium">Rezervasyon</th><th className="font-medium">Müşteri</th><th className="text-right font-medium">Tutar</th><th className="text-right font-medium">İşlem</th></tr>
                </thead>
                <tbody>
                  {list.map((r) => {
                    const due = relativeDue(r.dueDate);
                    const text = fillTemplate(tpl, { musteri: r.customerName, isletme: ctx.business.displayName, etkinlik: r.resTitle, vade: formatDate(r.dueDate), tutar: formatTRY(r.amount) });
                    return (
                      <tr key={r.id} className="border-b border-line/60 align-middle">
                        <td className="py-2.5 whitespace-nowrap">{formatDate(r.dueDate, { day: "numeric", month: "short", year: "numeric" })} {due && <Badge tone={due.tone} className="ml-1">{due.label}</Badge>}</td>
                        <td data-label="Taksit">{r.label}</td>
                        <td data-label="Rezervasyon">{r.reservationId ? <Link href={`/isletme/rezervasyonlar/${r.reservationId}`} className="font-medium hover:text-brand">{r.resTitle}</Link> : "—"}</td>
                        <td data-label="Müşteri">{r.customerName ?? "—"}</td>
                        <td data-label="Tutar" className="text-right font-semibold">{formatTRY(r.amount)}</td>
                        <td data-label="İşlem" className="py-2">
                          <div className="flex items-center justify-end gap-1.5">
                            <a href={waLink(r.customerPhone, text)} target="_blank" rel="noopener noreferrer" className="grid size-7 place-items-center rounded-full bg-green-50 text-success hover:bg-green-100" aria-label="WhatsApp ile hatırlat" title={r.customerPhone ? "WhatsApp ile hatırlat" : "Müşteri telefonu kayıtlı değil; WhatsApp'ta kişi seçerek gönderin"}>
                              <Icon name="Send" className="size-3.5" />
                            </a>
                            <form action={markSchedulePaid} className="flex items-center gap-1">
                              <input type="hidden" name="id" value={r.id} />
                              <select name="method" aria-label="Ödeme yöntemi" className="h-7 w-24 rounded-full border border-line bg-white px-2 text-xs">
                                {Object.entries(PAY_METHOD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                              </select>
                              <button className="rounded-full brand-gradient px-2.5 py-1 text-xs font-semibold text-white">Ödendi</button>
                            </form>
                            <form action={cancelSchedule}>
                              <input type="hidden" name="id" value={r.id} />
                              <button className="grid size-7 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700" aria-label="Vadeyi iptal et" title="Vadeyi iptal et"><Icon name="X" className="size-4" /></button>
                            </form>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card id="yeni">
          <CardHeader title="Ödeme planı oluştur" icon="CalendarPlus" />
          <ActionForm action={createPaymentPlan} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
            <div className="col-span-2"><FormAlert /></div>
            <Field label="Rezervasyon" name="reservationId" className="col-span-2">
              <Select name="reservationId" defaultValue={rezervasyon ?? ""} required>
                <option value="">Seçin</option>
                {reservations.map((r) => <option key={r.id} value={r.id}>{formatDate(r.startsAt, { day: "numeric", month: "short", year: "numeric" })} · {r.title}{r.totalAmount ? ` · ${formatTRY(r.totalAmount)}` : ""}</option>)}
              </Select>
            </Field>
            <Field label="Bölünecek tutar (₺)" name="amount" hint="Kapora sonrası kalan" className="col-span-2"><Input name="amount" inputMode="decimal" placeholder="120.000" required /></Field>
            <Field label="Taksit sayısı" name="count"><Input name="count" type="number" min={1} max={36} defaultValue={3} required /></Field>
            <Field label="İlk vade" name="firstDue"><Input name="firstDue" type="date" defaultValue={today} required /></Field>
            <Field label="Etiket" name="label" hint="Örn. Taksit, Bakiye" className="col-span-2"><Input name="label" placeholder="Taksit" /></Field>
            <SubmitButton className="col-span-2">Planı oluştur</SubmitButton>
            <p className="col-span-2 text-xs text-muted">Tutar eşit taksitlere bölünür ve vadeler aylık ilerler. &quot;Ödendi&quot; dediğiniz taksit tahsilat kaydına otomatik eklenir.</p>
          </ActionForm>
        </Card>
      </div>
    </div>
  );
}
