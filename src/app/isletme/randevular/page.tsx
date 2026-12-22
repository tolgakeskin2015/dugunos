import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, eq, gte, lt } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { RowsEditor } from "@/components/business/rows-editor";
import { ModuleHeader } from "@/components/panel/module-tabs";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { PrintButton } from "@/components/ui/print-button";
import { CopyButton } from "@/components/wedding/copy-button";
import { BOOKING, bookingFromSettings } from "@/lib/booking";
import { formatDate, formatTime, todayISO } from "@/lib/dates";
import { editorColumns } from "@/lib/editor-columns";
import { env } from "@/lib/env";
import { getJobSheet } from "@/lib/job-sheets";
import { formatTRY } from "@/lib/money";
import { byStaff, workRows } from "@/lib/staff-day";
import { waLink } from "@/lib/venue";
import { acceptAsAppointment, createGroupBooking, declineRequest, saveBooking } from "@/server/actions/booking";
import { requireBusiness } from "@/server/authz";
import { jobsBetween, staffNames } from "@/server/queries/job-sheets";
import { professionOf } from "@/server/queries/profession";

export const metadata = { title: "Randevular" };
const next = (day: string, n = 1) => new Date(Date.parse(`${day}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const validDay = (v?: string) => (v && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : "");
const plusHours = (t: string, n: number) => `${String(Math.min(23, Number(t.slice(0, 2)) + n)).padStart(2, "0")}:${t.slice(3)}`;

export default async function BookingsPage({ searchParams }: { searchParams: Promise<{ gun?: string; talep?: string }> }) {
  const ctx = await requireBusiness();
  const prof = await professionOf(ctx.business);
  const kind = BOOKING[prof.key];
  if (!kind) notFound();
  const { gun, talep } = await searchParams;
  const day = validDay(gun) || todayISO();
  const canEdit = ctx.role !== "accountant";
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const isJob = kind.target === "job";
  const from = new Date(`${day}T00:00:00+03:00`);
  const [requests, jobs, meetings, staff, resources] = await Promise.all([
    db.select().from(s.appointmentRequests).where(and(eq(s.appointmentRequests.businessId, ctx.businessId), eq(s.appointmentRequests.status, "new"))).orderBy(asc(s.appointmentRequests.preferredDate), asc(s.appointmentRequests.createdAt)).limit(100),
    isJob ? jobsBetween(ctx.businessId, day, next(day)) : [],
    db.select({ id: s.appointments.id, title: s.appointments.title, startsAt: s.appointments.startsAt, phone: s.customers.phone }).from(s.appointments).leftJoin(s.customers, eq(s.customers.id, s.appointments.customerId)).where(and(eq(s.appointments.businessId, ctx.businessId), eq(s.appointments.status, "scheduled"), gte(s.appointments.startsAt, from), lt(s.appointments.startsAt, new Date(from.getTime() + 864e5)))).orderBy(asc(s.appointments.startsAt)),
    staffNames(ctx.businessId),
    isJob ? db.select({ id: s.bookableResources.id, name: s.bookableResources.name }).from(s.bookableResources).where(and(eq(s.bookableResources.businessId, ctx.businessId), eq(s.bookableResources.isActive, true))).orderBy(asc(s.bookableResources.name)) : [],
  ]);
  const booking = bookingFromSettings(ctx.business.settings, prof.key);
  const url = `${env.APP_URL}/randevu/${ctx.business.slug}`;
  const picked = requests.find((x) => x.id === talep);
  // Onay sonrası talep listeden düşer; sonucu aynı adreste göster
  const [closed] = !picked && talep && /^[0-9a-f-]{36}$/.test(talep) ? await db.select({ name: s.appointmentRequests.fullName, reservationId: s.appointmentRequests.reservationId }).from(s.appointmentRequests).where(and(eq(s.appointmentRequests.id, talep), eq(s.appointmentRequests.businessId, ctx.businessId), eq(s.appointmentRequests.status, "accepted"))) : [];
  const rows = workRows(jobs);
  const groups = byStaff(rows, staff).filter((g) => g.name || g.rows.length);
  const columns = getJobSheet(prof.key)?.sections.flatMap((x) => x.fields).find((f) => f.key === "kisiler")?.columns ?? [];
  const start = picked?.preferredTime ?? "10:00";
  const initial = picked
    ? Array.from({ length: Math.min(picked.people, 20) }, (_, i) => ({ saat: i ? "" : start, ad: i ? "" : picked.fullName, hizmet: i ? "" : picked.service, personel: "", tutar: "" }))
    : [{ saat: "", ad: "Gelin", hizmet: "", personel: "", tutar: "" }];

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="CalendarHeart" title="Randevular" text={isJob ? "Bağlantınızdan gelen talepler, günün personel listesi ve grup randevuları." : "Bağlantınızdan gelen prova talepleri ve günün randevuları."} />

      {closed && (
        <p role="status" className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-success print:hidden">
          <span><span className="font-semibold">{closed.name}</span> için randevu açıldı ve takvime yazıldı.</span>
          {closed.reservationId && <Link href={`/isletme/rezervasyonlar/${closed.reservationId}`} className="font-semibold underline">Randevuyu gör</Link>}
        </p>
      )}

      {requests.length > 0 && (
        <Card id="talepler" className="print:hidden">
          <CardHeader title={`Onay bekleyen talepler (${requests.length})`} icon="Inbox" />
          <ul className="divide-y divide-line px-5 pb-3">
            {requests.map((q) => (
              <li key={q.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-sm">
                <span className="min-w-0 flex-1 basis-full sm:basis-60">
                  <span className="font-semibold text-ink">{q.fullName}</span> <a href={`tel:${q.phone}`} className="text-muted hover:text-brand">{q.phone}</a>
                  <span className="block text-muted">{q.service} · {q.people} kişi</span>
                  {q.note && <span className="block text-xs whitespace-pre-line text-muted">{q.note}</span>}
                </span>
                <span className="font-medium">{formatDate(q.preferredDate, { day: "numeric", month: "long", weekday: "short" })}{q.preferredTime ? ` · ${q.preferredTime}` : ""}{q.preferredDate < todayISO() && <Badge tone="danger" className="ml-2">Tarihi geçti</Badge>}</span>
                {canEdit && (
                  <span className="flex flex-wrap items-center gap-2">
                    <a href={waLink(q.phone, `Merhaba ${q.fullName}, ${formatDate(q.preferredDate)}${q.preferredTime ? ` ${q.preferredTime}` : ""} için ${q.service} talebinizi aldık.`)} target="_blank" rel="noreferrer" className={buttonClass("soft", "sm")}>WhatsApp</a>
                    <Link href={`?gun=${q.preferredDate}&talep=${q.id}#onay`} className={buttonClass("primary", "sm")}>Onayla</Link>
                    <form action={declineRequest}><input type="hidden" name="id" value={q.id} /><button className={buttonClass("ghost", "sm")}>Kapat</button></form>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 pb-3">
              <h2 className="text-[17px] font-semibold text-ink">{formatDate(day, { weekday: "long", day: "numeric", month: "long" })}</h2>
              <div className="flex items-center gap-2 print:hidden">
                <Link href={`?gun=${next(day, -1)}`} aria-label="Önceki gün" className="rounded-full border border-line bg-white p-2 hover:bg-powder-50"><Icon name="ChevronLeft" className="size-4" /></Link>
                {day !== todayISO() && <Link href="/isletme/randevular" className={buttonClass("soft", "sm")}>Bugün</Link>}
                <Link href={`?gun=${next(day)}`} aria-label="Sonraki gün" className="rounded-full border border-line bg-white p-2 hover:bg-powder-50"><Icon name="ChevronRight" className="size-4" /></Link>
                {rows.length > 0 && <PrintButton label="Yazdır" />}
              </div>
            </div>
            <div className="space-y-5 px-5 pb-5">
              {!rows.length && !meetings.length && <EmptyState compact icon="CalendarHeart" title="Bu gün randevu yok" text={isJob ? "Aşağıdan gelin ve yakınları için tek seferde grup randevusu açabilirsiniz." : "Onayladığınız prova talepleri burada görünür."} />}
              {rows.length > 0 && (
                <div className="grid gap-4 md:grid-cols-2">
                  {groups.map((g) => (
                    <section key={g.name || "bos"} className={`break-inside-avoid rounded-2xl p-4 ring-1 ${g.name ? "ring-line" : "bg-amber-50 ring-amber-200"}`}>
                      <h3 className="flex items-center justify-between gap-2 font-semibold text-ink">{g.name || "Personel yazılmamış"}<span className="text-xs font-normal text-muted">{g.rows.length ? `${g.rows.length} iş` : "Boş"}</span></h3>
                      {g.rows.length > 0 && (
                        <ul className="mt-2 divide-y divide-line text-sm">
                          {g.rows.map((r, i) => (
                            <li key={i} className="flex gap-3 py-2">
                              <span className="w-11 shrink-0 font-semibold text-brand">{r.time}</span>
                              <Link href={`/isletme/rezervasyonlar/${r.reservationId}${canEdit ? "/foy" : ""}`} className="min-w-0 flex-1 hover:text-brand"><span className="font-medium">{r.who}</span>{r.service && <span className="block text-xs text-muted">{r.service}</span>}</Link>
                              {r.amount > 0 && <span className="text-xs text-muted print:hidden">{formatTRY(r.amount)}</span>}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>
              )}
              {meetings.length > 0 && (
                <section>
                  <h3 className="font-semibold text-ink">{isJob ? "Deneme ve görüşmeler" : "Prova ve görüşmeler"}</h3>
                  <ul className="mt-2 divide-y divide-line text-sm">
                    {meetings.map((m) => <li key={m.id} className="flex gap-3 py-2"><span className="w-11 shrink-0 font-semibold text-brand">{formatTime(m.startsAt)}</span><span className="min-w-0 flex-1 font-medium">{m.title}</span>{m.phone && <a href={`tel:${m.phone}`} className="text-muted hover:text-brand">{m.phone}</a>}</li>)}
                  </ul>
                </section>
              )}
            </div>
          </Card>

          {canEdit && isJob && (
            <Card id="onay" className="print:hidden">
              <CardHeader title={picked ? `Talebi onayla · ${picked.fullName}` : "Grup randevusu aç"} icon="UsersRound" />
              <ActionForm key={picked?.id ?? "yeni"} action={createGroupBooking} keepValues className="space-y-4 px-5 pb-5">
                <p className="text-sm text-muted">Gelin ve yakınlarını tek randevuda yazın. Ücretlerin toplamı randevu tutarı olur, prim hesabı da bu satırlardan çıkar.</p>
                <input type="hidden" name="requestId" value={picked?.id ?? ""} />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <Field label="Müşteri" name="fullName"><Input name="fullName" required defaultValue={picked?.fullName} /></Field>
                  <Field label="Telefon" name="phone"><Input name="phone" type="tel" required defaultValue={picked?.phone} placeholder="05XX XXX XX XX" /></Field>
                  <Field label="Tarih" name="date"><Input name="date" type="date" required defaultValue={picked?.preferredDate ?? day} /></Field>
                  <Field label="Başlangıç" name="start"><Input name="start" type="time" required defaultValue={start} /></Field>
                  <Field label="Bitiş" name="end"><Input name="end" type="time" required defaultValue={plusHours(start, 3)} /></Field>
                  {resources.length > 0 && <Field label={prof.resourceLabel} name="resourceId"><Select name="resourceId" defaultValue=""><option value="">Seçilmedi</option>{resources.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</Select></Field>}
                </div>
                <Field label="Kişiler" name="kisiler"><RowsEditor name="kisiler" addLabel="Kişi ekle" columns={editorColumns(columns, staff, [])} initial={initial} /></Field>
                {!staff.length && <p className="text-xs text-muted">Personelinizi <Link href="/isletme/personel" className="font-semibold text-brand">{prof.nav["/isletme/personel"]}</Link> sayfasına eklerseniz burada listeden seçersiniz.</p>}
                <FormAlert />
                <SubmitButton>{picked ? "Onayla ve randevuyu aç" : "Randevuyu aç"}</SubmitButton>
              </ActionForm>
            </Card>
          )}
          {canEdit && !isJob && picked && (
            <Card id="onay">
              <CardHeader title={`Talebi onayla · ${picked.fullName}`} icon="CalendarCheck" />
              <ActionForm key={picked.id} action={acceptAsAppointment} keepValues className="grid gap-4 px-5 pb-5 sm:grid-cols-2">
                <input type="hidden" name="requestId" value={picked.id} />
                <Field label="Tarih" name="date"><Input name="date" type="date" required defaultValue={picked.preferredDate} /></Field>
                <Field label="Saat" name="start"><Input name="start" type="time" required defaultValue={start} /></Field>
                <div className="space-y-3 sm:col-span-2"><FormAlert /><SubmitButton>Onayla ve takvime yaz</SubmitButton></div>
              </ActionForm>
            </Card>
          )}
        </div>

        <div className="space-y-5 print:hidden">
          <Card id="baglanti">
            <CardHeader title={<>Randevu bağlantınız <Badge tone={booking.enabled ? "success" : "neutral"}>{booking.enabled ? "Açık" : "Kapalı"}</Badge></>} icon="Share2" />
            <div className="space-y-4 px-5 pb-5 text-sm">
              <p className="text-muted">Bu bağlantıyı Instagram profilinize veya WhatsApp durumunuza koyun. Müşteri gün ve hizmet seçip talep bırakır, siz onaylayınca takvime yazılır.</p>
              <p className="flex items-center gap-1 rounded-xl bg-ivory py-1 pr-1 pl-3"><span className="min-w-0 flex-1 truncate">{url}</span><CopyButton value={url} /></p>
              {ctx.business.status !== "approved" && <p className="rounded-xl bg-amber-50 p-3 text-amber-800">Firma hesabınız onaylanınca bağlantı çalışmaya başlar.</p>}
              {booking.enabled && ctx.business.status === "approved" && <a href={url} target="_blank" rel="noreferrer" className={buttonClass("outline", "sm", "w-full")}><Icon name="Eye" className="size-4" />Sayfayı gör</a>}
              {canManage && (
                <ActionForm action={saveBooking} keepValues className="space-y-4 border-t border-line pt-4">
                  <label className="flex items-center gap-2 font-medium"><input type="checkbox" name="enabled" value="1" defaultChecked={booking.enabled} className="size-4 accent-brand" />Bağlantıdan randevu talebi al</label>
                  <Field label="Hizmetler" name="services" hint="her satıra bir tane"><Textarea name="services" rows={6} defaultValue={booking.services.join("\n")} /></Field>
                  <Field label="Sayfada görünecek not" name="note" hint="isteğe bağlı"><Textarea name="note" rows={2} maxLength={500} defaultValue={booking.note} placeholder="Pazartesi kapalıyız. Gelin randevuları için deneme günü ayrıca verilir." /></Field>
                  <FormAlert />
                  <SubmitButton size="sm">Kaydet</SubmitButton>
                </ActionForm>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
