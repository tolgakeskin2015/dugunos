import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { ReservationHistory } from "@/components/reservations/history";
import { formatDate, formatTime, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { STATUS_LABELS, STATUS_TONES, allowedTransitions, canReschedule, type ReservationStatus } from "@/lib/reservation-flow";
import { changeReservationDate, changeReservationStatus } from "@/server/actions/business";
import { saveOptionUntil } from "@/server/actions/job-sheets";
import { DealSummary } from "@/components/business/deal-summary";
import { JobSteps } from "@/components/business/job-steps";
import { getJobSheet, stepStates } from "@/lib/job-sheets";
import { getSheet } from "@/server/queries/job-sheets";
import { professionOf, quoteFormOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { getReservationEvents } from "@/server/reservations";
import { getProfitability, getSchedules, isOverdue } from "@/server/queries/venue";
import { EditDialog, EditForm } from "@/components/ui/edit-dialog";
import { eventEnd } from "@/lib/venue";
import { editReservation } from "@/server/actions/business-edit";

export const metadata = { title: "Rezervasyon" };

const ACTION_LABEL: Partial<Record<ReservationStatus, string>> = {
  awaiting_deposit: "Onayla, kapora iste",
  confirmed: "Kesinleştir",
  completed: "Hizmet tamamlandı",
  cancelled: "İptal et",
  disputed: "Anlaşmazlık bildir",
};
const ACTION_HINT: Partial<Record<ReservationStatus, string>> = {
  awaiting_deposit: "Tarihi çift için ayırırsınız; kapora geldiğinde kesinleştirin.",
  confirmed: "Kapora alındıysa veya kapora istemiyorsanız rezervasyonu kesinleştirin. Aynı saate ikinci kesin rezervasyon alınamaz.",
  completed: "Hizmet verildikten sonra işaretleyin; çift doğrulanmış değerlendirme yazabilir.",
  cancelled: "Çift bilgilendirilir. İptal nedenini yazmanız önerilir.",
  disputed: "Ödeme veya hizmet konusunda çiftle anlaşamadıysanız DüğünOS ekibi inceler.",
};
const isoDay = (d: Date) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Istanbul" }).format(d);

export default async function BusinessReservationDetail({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [row] = await db
    .select({ r: s.reservations, resourceName: s.bookableResources.name, customerName: s.customers.fullName, couple: s.couples.displayName })
    .from(s.reservations)
    .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
    .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
    .leftJoin(s.couples, eq(s.couples.id, s.reservations.coupleId))
    .where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId)));
  if (!row) notFound();
  const { r } = row;
  const status = r.status as ReservationStatus;
  const prof = await professionOf(ctx.business);
  const profession = prof.key;
  const qf = await quoteFormOf(ctx.business);
  const sheet = getJobSheet(profession);
  const [saved, events, resources, customers] = await Promise.all([
    getSheet(ctx.businessId, r.id),
    getReservationEvents(r.id),
    db.select({ id: s.bookableResources.id, name: s.bookableResources.name }).from(s.bookableResources).where(and(eq(s.bookableResources.businessId, ctx.businessId), eq(s.bookableResources.isActive, true))).orderBy(asc(s.bookableResources.name)),
    db.select({ id: s.customers.id, fullName: s.customers.fullName }).from(s.customers).where(eq(s.customers.businessId, ctx.businessId)).orderBy(asc(s.customers.fullName)),
  ]);
  // Tek akşama sığan rezervasyonda bitiş saati de değişebilir; birden çok gün sürenlerde süre korunur
  const endEditable = eventEnd(isoDay(r.startsAt), formatTime(r.startsAt), formatTime(r.endsAt))?.getTime() === r.endsAt.getTime();
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const canFinance = canManage || ctx.role === "accountant";
  const [schedule, profitMap] = canFinance ? await Promise.all([getSchedules(ctx.businessId, { status: "all", reservationId: r.id }), getProfitability(ctx.businessId, [r.id])]) : [[], new Map()];
  const profit = profitMap.get(r.id);
  const actions = canManage ? allowedTransitions("business", status) : [];

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link href="/isletme/takvim" className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />Rezervasyon & Takvim</Link>
      <Card className="flex flex-wrap items-start justify-between gap-4 p-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-muted uppercase">Rezervasyon no · {r.code}</p>
          <h1 className="mt-1 font-display text-2xl font-semibold text-plum">{r.title}</h1>
          <p className="mt-1 text-sm text-muted">
            {formatDate(r.startsAt)} · {formatTime(r.startsAt)}–{formatTime(r.endsAt)}
            {r.guestCount ? ` · ${r.guestCount} ${qf.people?.unit ?? "kişi"}` : ""}
            {row.resourceName ? ` · ${row.resourceName}` : ""}
          </p>
          {canManage && status !== "cancelled" && (
            <div className="mt-3">
              <EditDialog title="Rezervasyon bilgileri" label="Bilgileri düzenle">
                <EditForm action={editReservation} id={r.id}>
                  <Field label="Başlık" name="title" className="col-span-2"><Input name="title" defaultValue={r.title} required /></Field>
                  {qf.people || r.guestCount ? (
                    <Field label={qf.people?.label ?? "Kişi sayısı"} name="guestCount"><Input name="guestCount" type="number" min={0} defaultValue={r.guestCount ?? ""} /></Field>
                  ) : null}
                  <Field label="Tutar (₺)" name="totalAmount"><Input name="totalAmount" inputMode="decimal" defaultValue={r.totalAmount ? (r.totalAmount / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2, useGrouping: false }) : ""} /></Field>
                  <Field label="Müşteri" name="customerId" className="col-span-2"><Select name="customerId" defaultValue={r.customerId ?? ""}><option value="">Seçilmedi</option>{customers.map((x) => <option key={x.id} value={x.id}>{x.fullName}</option>)}</Select></Field>
                  <Field label={prof.resourceLabel} name="resourceId" className="col-span-2">
                    <Select name="resourceId" defaultValue={r.resourceId ?? ""}>
                      <option value="">Seçilmedi</option>
                      {r.resourceId && !resources.some((x) => x.id === r.resourceId) && <option value={r.resourceId}>{row.resourceName} (kullanım dışı)</option>}
                      {resources.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                    </Select>
                  </Field>
                  {r.coupleId && <p className="col-span-2 text-xs text-muted">Tutarı değiştirirseniz çifte bildirim gider ve bütçesindeki tutar güncellenir.</p>}
                </EditForm>
              </EditDialog>
            </div>
          )}
          <p className="mt-1 text-sm">{row.couple ? `Çift: ${row.couple}` : row.customerName ? `Müşteri: ${row.customerName}` : "Müşteri bağlı değil"}</p>
        </div>
        <div className="space-y-1 text-right">
          <Badge tone={STATUS_TONES[status]}>{STATUS_LABELS[status]}</Badge>
          {r.totalAmount ? <p className="text-lg font-bold">{formatTRY(r.totalAmount)}</p> : null}
          {r.depositAmount ? <p className="text-xs text-muted">Kapora {formatTRY(r.depositAmount)}{r.depositReceivedAt ? " · alındı" : ""}</p> : null}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-5">
        {sheet && status !== "cancelled" && (
          <Card>
            <CardHeader title="İş adımları" icon="ListChecks" />
            {status === "pending" ? <p className="px-5 pb-4 text-sm text-muted">Rezervasyon kesinleşince adımlar burada izlenir.</p> : <JobSteps id={r.id} canEdit={ctx.role !== "accountant"} states={stepStates(sheet, saved?.steps ?? {}, isoDay(r.startsAt), isoDay(r.endsAt), todayISO(), isoDay(r.createdAt))} />}
            <div className="flex flex-wrap gap-2 px-5 pb-5">
              {ctx.role !== "accountant" && <Link href={`/isletme/rezervasyonlar/${r.id}/foy`} className="inline-flex items-center gap-1.5 rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder"><Icon name="PencilLine" className="size-3.5" />{sheet.title}nü doldur</Link>}
              <Link href={`/isletme/rezervasyonlar/${r.id}/foy/yazdir`} className="inline-flex items-center gap-1.5 rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder"><Icon name="FileText" className="size-3.5" />Çıktı al</Link>
              {profession === "fotograf" && ctx.role !== "accountant" && <Link href={`/isletme/rezervasyonlar/${r.id}/secim`} className="inline-flex items-center gap-1.5 rounded-full brand-gradient px-3 py-1.5 text-xs font-semibold text-white"><Icon name="Heart" className="size-3.5" />Fotoğraf seçimi ve albüm onayı</Link>}
              {sheet.materials && ctx.role !== "accountant" && <Link href={`/isletme/rezervasyonlar/${r.id}/malzeme`} className="inline-flex items-center gap-1.5 rounded-full brand-gradient px-3 py-1.5 text-xs font-semibold text-white"><Icon name="Boxes" className="size-3.5" />Malzeme listesi</Link>}
              {profession === "muzik" && ctx.role !== "accountant" && <Link href={`/isletme/rezervasyonlar/${r.id}/sarki`} className="inline-flex items-center gap-1.5 rounded-full brand-gradient px-3 py-1.5 text-xs font-semibold text-white"><Icon name="Music" className="size-3.5" />Çiftin şarkı listesi</Link>}
              {sheet.share && ctx.role !== "accountant" && <Link href={`/isletme/rezervasyonlar/${r.id}/paylas`} className="inline-flex items-center gap-1.5 rounded-full brand-gradient px-3 py-1.5 text-xs font-semibold text-white"><Icon name="Share2" className="size-3.5" />{sheet.share.title}</Link>}
              {sheet.design && ctx.role !== "accountant" && <Link href={`/isletme/rezervasyonlar/${r.id}/secim`} className="inline-flex items-center gap-1.5 rounded-full brand-gradient px-3 py-1.5 text-xs font-semibold text-white"><Icon name="Heart" className="size-3.5" />{sheet.design.title}</Link>}
            </div>
          </Card>
        )}
        {status !== "cancelled" && <DealSummary profession={profession} data={saved?.data ?? {}} settings={ctx.business.settings} endDay={isoDay(r.endsAt)} />}
        <Card>
          <CardHeader title="İşlem geçmişi" icon="Activity" />
          <div className="px-5 pb-5"><ReservationHistory events={events} /></div>
        </Card>
        </div>
        <div className="min-w-0 space-y-5">
          {(status === "pending" || status === "awaiting_deposit") && ctx.role !== "accountant" && (
            <Card>
              <CardHeader title="Opsiyon süresi" icon="Hourglass" />
              <ActionForm action={saveOptionUntil} keepValues className="space-y-3 px-5 pb-5">
                <input type="hidden" name="id" value={r.id} />
                <Field label="Hangi güne kadar tutulacak?" name="optionUntil"><Input name="optionUntil" type="date" defaultValue={saved?.optionUntil ?? ""} /></Field>
                <p className="text-xs text-muted">Süre dolmadan bir gün önce Bugün ekranında hatırlatılır. Rezervasyon kendiliğinden iptal edilmez.</p>
                <FormAlert />
                <SubmitButton size="sm" variant="outline">Kaydet</SubmitButton>
              </ActionForm>
            </Card>
          )}
          <Card>
            <CardHeader title="Belgeler ve ödeme" icon="Files" />
            <div className="space-y-3 px-5 pb-5 text-sm">
              <div className="flex flex-wrap gap-2">
                <Link href={`/isletme/rezervasyonlar/${r.id}/sozlesme`} className="inline-flex items-center gap-1.5 rounded-full brand-gradient px-3 py-1.5 text-xs font-semibold text-white"><Icon name="ScrollText" className="size-3.5" />Sözleşme çıktısı</Link>
                {canFinance && <Link href={`/isletme/finans/odeme-plani?rezervasyon=${r.id}#yeni`} className="inline-flex items-center gap-1.5 rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder"><Icon name="CalendarPlus" className="size-3.5" />Ödeme planı</Link>}
              </div>
              {profit && (
                <dl className="grid grid-cols-2 gap-2 rounded-xl bg-powder-50 p-3 text-xs">
                  <div><dt className="text-muted">Tahsil edilen</dt><dd className="font-semibold">{formatTRY(profit.collected)}</dd></div>
                  <div><dt className="text-muted">Kalan</dt><dd className="font-semibold">{formatTRY(Math.max(0, profit.revenue - profit.collected))}</dd></div>
                  <div><dt className="text-muted">Gider + stok</dt><dd className="font-semibold">{formatTRY(profit.expenses + profit.stockCost)}</dd></div>
                  <div><dt className="text-muted">Tahmini kâr</dt><dd className={`font-semibold ${profit.profit < 0 ? "text-red-700" : "text-success"}`}>{formatTRY(profit.profit)}</dd></div>
                </dl>
              )}
              {schedule.length > 0 && (
                <ul className="divide-y divide-line rounded-xl ring-1 ring-line">
                  {schedule.map((x) => (
                    <li key={x.id} className="flex items-center gap-2 px-3 py-2 text-xs">
                      <span className="min-w-0 flex-1 break-words">
                        {x.label}
                        <span className="block text-muted">{formatDate(x.dueDate, { day: "numeric", month: "short" })}</span>
                      </span>
                      {x.status === "paid" ? <Badge tone="success">Ödendi</Badge> : x.status === "cancelled" ? <Badge tone="neutral">İptal</Badge> : isOverdue(x.dueDate) ? <Badge tone="danger">Gecikti</Badge> : <Badge tone="warning">Bekliyor</Badge>}
                      <span className="shrink-0 text-right font-semibold">{formatTRY(x.amount)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Card>
          {actions.length > 0 && (
            <Card>
              <CardHeader title="Sonraki adım" icon="ListChecks" />
              <div className="space-y-4 px-5 pb-5">
                {actions.map((to) => (
                  <ActionForm key={to} action={changeReservationStatus} className="space-y-2 rounded-xl border border-line p-3">
                    <input type="hidden" name="id" value={r.id} />
                    <input type="hidden" name="status" value={to} />
                    <p className="text-xs text-muted">{ACTION_HINT[to]}</p>
                    {to === "awaiting_deposit" && <Field label="Kapora (₺)" name="depositAmount"><Input name="depositAmount" inputMode="decimal" placeholder="25.000" /></Field>}
                    {(to === "awaiting_deposit" || to === "confirmed") && !r.resourceId && resources.length > 0 && (
                      <Field label="Kaynak" name="resourceId" hint="Salon veya ekip seçerseniz çakışma kontrolü o kaynak üzerinden yapılır">
                        <Select name="resourceId" defaultValue=""><option value="">Kaynak seçilmedi</option>{resources.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select>
                      </Field>
                    )}
                    {(to === "cancelled" || to === "disputed") && (
                      <Field label={to === "disputed" ? "Açıklama" : "Neden (isteğe bağlı)"} name="note"><Textarea name="note" rows={2} maxLength={1000} required={to === "disputed"} minLength={to === "disputed" ? 10 : undefined} /></Field>
                    )}
                    <FormAlert />
                    <SubmitButton size="sm" variant={to === "cancelled" || to === "disputed" ? "outline" : "primary"}>{ACTION_LABEL[to]}</SubmitButton>
                  </ActionForm>
                ))}
              </div>
            </Card>
          )}
          {canManage && canReschedule(status) && (
            <Card>
              <CardHeader title="Tarih ve saat değişikliği" icon="CalendarClock" />
              <ActionForm action={changeReservationDate} className="grid grid-cols-2 gap-3 px-5 pb-5">
                <input type="hidden" name="id" value={r.id} />
                <Field label="Yeni tarih" name="date" className={endEditable ? "col-span-2" : undefined}><Input name="date" type="date" required defaultValue={isoDay(r.startsAt)} /></Field>
                <Field label={endEditable ? "Başlangıç" : "Saat"} name="start"><Input name="start" type="time" required defaultValue={formatTime(r.startsAt)} /></Field>
                {endEditable && <Field label="Bitiş" name="end"><Input name="end" type="time" required defaultValue={formatTime(r.endsAt)} /></Field>}
                <Field label="Not (çifte iletilir)" name="note" className="col-span-2"><Textarea name="note" rows={2} maxLength={1000} /></Field>
                <p className="col-span-2 text-xs text-muted">{endEditable ? "Bitiş gece yarısını geçebilir." : "Süre aynı kalır."} Çakışma kontrolleri yeni tarih için yeniden uygulanır.</p>
                <div className="col-span-2"><FormAlert /></div>
                <SubmitButton size="sm" variant="outline" className="col-span-2">Tarihi değiştir</SubmitButton>
              </ActionForm>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
