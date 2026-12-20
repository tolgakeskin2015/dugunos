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
import { formatDate, formatTime } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { STATUS_LABELS, STATUS_TONES, allowedTransitions, canReschedule, type ReservationStatus } from "@/lib/reservation-flow";
import { changeReservationDate, changeReservationStatus } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";
import { getReservationEvents } from "@/server/reservations";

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
  const [events, resources] = await Promise.all([
    getReservationEvents(r.id),
    db.select({ id: s.bookableResources.id, name: s.bookableResources.name }).from(s.bookableResources).where(and(eq(s.bookableResources.businessId, ctx.businessId), eq(s.bookableResources.isActive, true))).orderBy(asc(s.bookableResources.name)),
  ]);
  const canManage = ctx.role === "owner" || ctx.role === "manager";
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
            {r.guestCount ? ` · ${r.guestCount} kişi` : ""}
            {row.resourceName ? ` · ${row.resourceName}` : ""}
          </p>
          <p className="mt-1 text-sm">{row.couple ? `Çift: ${row.couple}` : row.customerName ? `Müşteri: ${row.customerName}` : "Müşteri bağlı değil"}</p>
        </div>
        <div className="space-y-1 text-right">
          <Badge tone={STATUS_TONES[status]}>{STATUS_LABELS[status]}</Badge>
          {r.totalAmount ? <p className="text-lg font-bold">{formatTRY(r.totalAmount)}</p> : null}
          {r.depositAmount ? <p className="text-xs text-muted">Kapora {formatTRY(r.depositAmount)}{r.depositReceivedAt ? " · alındı" : ""}</p> : null}
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card>
          <CardHeader title="İşlem geçmişi" icon="Activity" />
          <div className="px-5 pb-5"><ReservationHistory events={events} /></div>
        </Card>
        <div className="space-y-5">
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
              <CardHeader title="Tarih değişikliği" icon="CalendarClock" />
              <ActionForm action={changeReservationDate} className="grid grid-cols-2 gap-3 px-5 pb-5">
                <input type="hidden" name="id" value={r.id} />
                <Field label="Yeni tarih" name="date"><Input name="date" type="date" required defaultValue={isoDay(r.startsAt)} /></Field>
                <Field label="Saat" name="start"><Input name="start" type="time" required defaultValue={formatTime(r.startsAt)} /></Field>
                <Field label="Not (çifte iletilir)" name="note" className="col-span-2"><Textarea name="note" rows={2} maxLength={1000} /></Field>
                <p className="col-span-2 text-xs text-muted">Süre aynı kalır. Çakışma kontrolleri yeni tarih için yeniden uygulanır.</p>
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
