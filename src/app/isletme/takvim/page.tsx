import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate, formatTime, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { addAppointment, addResource, createReservation, saveParallelBookings } from "@/server/actions/business";
import { STATUS_LABELS, STATUS_TONES, parallelLimit, type ReservationStatus } from "@/lib/reservation-flow";
import { inviteCoupleToReservation } from "@/server/actions/reviews";
import { professionOf, quoteFormOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { getCalendarItems, getWaitingReservations } from "@/server/queries/business";
import { SessionBoard } from "@/components/business/session-board";
import { ModuleHeader } from "@/components/panel/module-tabs";
import { sessionsFromSettings } from "@/lib/venue";
import { saveSessions } from "@/server/actions/venue";
import { EditDialog, EditForm } from "@/components/ui/edit-dialog";
import { setAppointmentStatus, updateAppointment, updateResource } from "@/server/actions/business-edit";

export const metadata = { title: "Rezervasyon & Takvim" };

const KINDS = { hall: "Salon / alan", dress: "Gelinlik / kıyafet", vehicle: "Araç", team: "Ekip", equipment: "Ekipman", room: "Oda" } as const;
const APPT = { meeting: "Görüşme", fitting: "Prova", tasting: "Tadım", signing: "Sözleşme imzası", shoot: "Çekim" } as const;

function parseMonth(v: string | undefined) {
  const m = /^(\d{4})-(\d{2})$/.exec(v ?? "");
  // Varsayılan ay Türkiye saatine göre (sunucu UTC çalışır; ay sonu gece yarısı yanlış ay açılmasın)
  const [ty, tm] = todayISO().split("-").map(Number);
  const y = m ? Number(m[1]) : ty;
  const mo = m ? Number(m[2]) - 1 : tm - 1;
  return { from: new Date(Date.UTC(y, mo, 1, -3)), to: new Date(Date.UTC(y, mo + 1, 1, -3)), y, mo };
}
const isoDay = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(d);
const key = (y: number, mo: number) => `${new Date(Date.UTC(y, mo, 1)).getUTCFullYear()}-${String(new Date(Date.UTC(y, mo, 1)).getUTCMonth() + 1).padStart(2, "0")}`;

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ ay?: string; tarih?: string; seans?: string; kaynak?: string }> }) {
  const ctx = await requireBusiness();
  const { ay, tarih, seans, kaynak } = await searchParams;
  const { from, to, y, mo } = parseMonth(ay);
  const [cal, waiting, resources, customers] = await Promise.all([
    getCalendarItems(ctx.businessId, from, to),
    getWaitingReservations(ctx.businessId),
    db.select().from(s.bookableResources).where(eq(s.bookableResources.businessId, ctx.businessId)).orderBy(asc(s.bookableResources.name)),
    db.select({ id: s.customers.id, fullName: s.customers.fullName }).from(s.customers).where(eq(s.customers.businessId, ctx.businessId)).orderBy(asc(s.customers.fullName)),
  ]);
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const canWrite = ctx.role !== "accountant";
  const prof = await professionOf(ctx.business);
  const qf = await quoteFormOf(ctx.business);
  const sessions = sessionsFromSettings(ctx.business.settings, prof.sessions);
  const activeRes = resources.filter((r) => r.isActive);
  // Panoda mesleğin ana kaynağı gösterilir (salonda salonlar, gelinlikçide kıyafetler, fotoğrafçıda ekipler…)
  const halls = activeRes.filter((r) => r.kind === prof.resourceKind);
  const columns = (halls.length ? halls : activeRes).map((r) => ({ id: r.id as string | null, name: r.name }));
  if (!columns.length) columns.push({ id: null, name: "Tüm etkinlikler" });
  const pickDate = tarih && /^\d{4}-\d{2}-\d{2}$/.test(tarih) ? tarih : "";
  const pickSession = sessions.find((x) => x.key === seans);
  const pickResource = activeRes.some((r) => r.id === kaynak) ? kaynak! : "";
  const monthLabel = formatDate(new Date(Date.UTC(y, mo, 15)), { month: "long", year: "numeric" });

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ModuleHeader icon="CalendarCheck" title={prof.nav["/isletme/takvim"] ?? "Rezervasyon & Takvim"} text={prof.calendarText} />
        <div className="flex items-center gap-2">
          <Link href={`?ay=${key(y, mo - 1)}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Önceki ay"><Icon name="ChevronLeft" className="size-4" /></Link>
          <span className="min-w-36 text-center font-semibold capitalize">{monthLabel}</span>
          <Link href={`?ay=${key(y, mo + 1)}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Sonraki ay"><Icon name="ChevronRight" className="size-4" /></Link>
        </div>
      </div>

      {waiting.length > 0 && (
        <Card id="bekleyen" className="scroll-mt-24">
          <CardHeader title={`Sizden işlem bekleyen rezervasyonlar (${waiting.length})`} icon="Hourglass" />
          <ul className="divide-y divide-line px-5 pb-3 text-sm">
            {waiting.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
                <span className="w-28 shrink-0 text-muted">{formatDate(r.startsAt, { day: "numeric", month: "short", year: "numeric" })}</span>
                <Link href={`/isletme/rezervasyonlar/${r.id}`} className="order-first min-w-0 basis-full font-medium hover:text-brand sm:order-none sm:flex-1 sm:basis-0">{r.title}</Link>
                <Badge tone={STATUS_TONES[r.status as ReservationStatus] ?? "neutral"}>{STATUS_LABELS[r.status as ReservationStatus] ?? r.status}</Badge>
                <Link href={`/isletme/rezervasyonlar/${r.id}`} className="rounded-full bg-powder-50 px-2.5 py-1 text-xs font-semibold text-brand hover:bg-powder">{canManage ? "Yönet" : "Görüntüle"}</Link>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0 space-y-5">
          <Card>
            <CardHeader title={prof.boardTitle} icon="LayoutGrid" />
            <SessionBoard y={y} mo={mo} sessions={sessions} columns={columns} reservations={cal.res} monthKey={key(y, mo)} today={todayISO()} parallel={parallelLimit(ctx.business.settings)} />
          </Card>
          <Card>
            <CardHeader title={`Rezervasyonlar (${cal.res.length})`} icon="CalendarCheck" />
            {cal.res.length === 0 ? (
              <EmptyState icon="CalendarX" title="Bu ay rezervasyon yok" text="Yeni rezervasyon formunu doldurun ya da panoda boş bir güne dokunun. Aynı kaynak için çakışan saatlere sistem izin vermez." />
            ) : (
              <div className="overflow-x-auto px-5 pb-4">
                <table className="card-table w-full min-w-[720px] text-sm">
                  <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Tarih</th><th className="font-medium">Başlık</th><th className="font-medium">Kaynak</th><th className="font-medium">Müşteri</th><th className="font-medium">Tutar</th><th className="font-medium">Durum</th><th /></tr></thead>
                  <tbody>
                    {cal.res.map((r) => (
                      <tr key={r.id} className="border-b border-line/60 align-top">
                        <td className="py-2.5 whitespace-nowrap">{formatDate(r.startsAt, { day: "numeric", month: "short" })}<span className="block text-xs text-muted">{formatTime(r.startsAt)}–{formatTime(r.endsAt)}</span></td>
                        <td data-label="Başlık" className="font-medium"><Link href={`/isletme/rezervasyonlar/${r.id}`} className="hover:text-brand">{r.title}</Link><span className="block text-xs font-normal text-muted">{r.code}</span></td>
                        <td data-label="Kaynak">{r.resourceName ?? "—"}</td>
                        <td data-label="Müşteri">
                          {r.customerName ?? "—"}
                          {r.coupleId ? (
                            <span className="mt-1 flex items-center gap-1 text-xs text-success"><Icon name="ShieldCheck" className="size-3.5" />Çift hesabından onaylandı</span>
                          ) : canManage && r.status !== "cancelled" && r.customerCoupleId ? (
                            r.inviteEmail ? (
                              <span className="mt-1 block text-xs text-muted">Çiftin onayı bekleniyor</span>
                            ) : (
                              <ActionForm action={inviteCoupleToReservation} className="mt-1 max-w-64 space-y-1.5 text-xs">
                                <input type="hidden" name="id" value={r.id} />
                                <SubmitButton size="sm" variant="soft" pendingText="Gönderiliyor…">Çiftin hesabına bağla</SubmitButton>
                                <FormAlert />
                              </ActionForm>
                            )
                          ) : canManage && r.status !== "cancelled" ? (
                            <details className="mt-1 text-xs">
                              <summary className="cursor-pointer text-brand">{r.inviteEmail ? `Davet gönderildi (${r.inviteEmail})` : "Çifti DüğünOS hesabına bağla"}</summary>
                              <ActionForm action={inviteCoupleToReservation} className="mt-2 flex flex-wrap items-start gap-2">
                                <input type="hidden" name="id" value={r.id} />
                                <Input name="email" type="email" required defaultValue={r.inviteEmail ?? r.customerEmail ?? ""} placeholder="cift@ornek.com" className="h-9 w-52 text-xs" aria-label="Çiftin e-posta adresi" />
                                <SubmitButton size="sm" pendingText="Gönderiliyor…">Davet et</SubmitButton>
                                <div className="basis-full"><FormAlert /></div>
                              </ActionForm>
                              <p className="mt-1 max-w-64 text-muted">Çift onaylayınca rezervasyon hesabına eklenir; hizmet tamamlanınca doğrulanmış değerlendirme yazabilir.</p>
                            </details>
                          ) : null}
                        </td>
                        <td data-label="Tutar">{r.totalAmount ? formatTRY(r.totalAmount) : "—"}</td>
                        <td data-label="Durum"><Badge tone={STATUS_TONES[r.status as ReservationStatus] ?? "neutral"}>{STATUS_LABELS[r.status as ReservationStatus] ?? r.status}</Badge></td>
                        <td className="text-right">
                          <Link href={`/isletme/rezervasyonlar/${r.id}`} className="rounded-full bg-powder-50 px-2.5 py-1 text-xs font-semibold text-brand hover:bg-powder">{canManage ? "Yönet" : "Görüntüle"}</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
          <Card>
            <CardHeader title={`Randevular (${cal.appts.length})`} icon="Users" />
            {cal.appts.length === 0 ? (
              <EmptyState compact icon="CalendarClock" title="Bu ay randevu yok" text={prof.appointmentText} />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {cal.appts.map((a) => (
                  <li key={a.id} className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2.5 text-sm">
                    <span className="w-24 shrink-0 text-muted">{formatDate(a.startsAt, { day: "numeric", month: "short" })} {formatTime(a.startsAt)}</span>
                    <span className="min-w-0 flex-1 font-medium">{a.title}</span>
                    <Badge tone="neutral">{APPT[a.kind as keyof typeof APPT] ?? a.kind}</Badge>
                    {a.customerName && <span className="basis-full text-xs text-muted sm:basis-auto sm:text-sm">{a.customerName}</span>}
                    {a.status === "done" && <Badge tone="success">Yapıldı</Badge>}
                    {canWrite && (
                      <span className="flex items-center gap-1.5">
                        <EditDialog title="Randevuyu düzenle">
                          <EditForm action={updateAppointment} id={a.id}>
                            <Field label="Başlık" name="title" className="col-span-2"><Input name="title" defaultValue={a.title} required /></Field>
                            <Field label="Tür" name="kind"><Select name="kind" defaultValue={a.kind}>{Object.entries(APPT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                            <Field label="Müşteri" name="customerId"><Select name="customerId" defaultValue={a.customerId ?? ""}><option value="">Seçilmedi</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.fullName}</option>)}</Select></Field>
                            <Field label="Tarih" name="date"><Input name="date" type="date" defaultValue={isoDay(a.startsAt)} required /></Field>
                            <Field label="Saat" name="start"><Input name="start" type="time" defaultValue={formatTime(a.startsAt)} required /></Field>
                          </EditForm>
                        </EditDialog>
                        <form action={setAppointmentStatus} className="flex gap-1.5">
                          <input type="hidden" name="id" value={a.id} />
                          {a.status === "scheduled" ? (
                            <>
                              <button name="status" value="done" className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-success hover:bg-green-100">Yapıldı</button>
                              <button name="status" value="cancelled" className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-red-50 hover:text-red-700">İptal et</button>
                            </>
                          ) : (
                            <button name="status" value="scheduled" className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-powder-50">Geri al</button>
                          )}
                        </form>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          <Card id="yeni">
            <CardHeader title="Yeni rezervasyon" icon="CalendarPlus" />
            <ActionForm key={`${pickDate}-${pickSession?.key ?? ""}-${pickResource}`} action={createReservation} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
              <div className="col-span-2"><FormAlert /></div>
              {pickDate && (
                <p className="col-span-2 rounded-xl bg-powder-50 px-3 py-2 text-xs text-ink">
                  <Icon name="CalendarCheck" className="mr-1 inline size-3.5 text-brand" />
                  {formatDate(pickDate)} {pickSession ? `· ${pickSession.label} seansı` : ""} {pickResource ? `· ${activeRes.find((r) => r.id === pickResource)?.name}` : ""} için dolduruldu.
                </p>
              )}
              <Field label="Başlık" name="title" className="col-span-2"><Input name="title" placeholder={prof.titlePlaceholder} required /></Field>
              <Field label={prof.resourceLabel} name="resourceId" hint={resources.length === 0 ? "aşağıdan ekleyin" : undefined}>
                <Select name="resourceId" defaultValue={pickResource}><option value="">Seçilmedi</option>{resources.filter((r) => r.isActive).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</Select>
              </Field>
              <Field label="Müşteri" name="customerId">
                <Select name="customerId" defaultValue=""><option value="">Seçilmedi</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.fullName}</option>)}</Select>
              </Field>
              <Field label="Başlangıç tarihi" name="date"><Input name="date" type="date" defaultValue={pickDate} required /></Field>
              <Field label="Saat" name="start"><Input name="start" type="time" defaultValue={(pickSession ?? sessions[sessions.length - 1]).start} required /></Field>
              <Field label="Bitiş tarihi" name="endDate" hint="isteğe bağlı"><Input name="endDate" type="date" /></Field>
              <Field label="Bitiş saati" name="end"><Input name="end" type="time" defaultValue={(pickSession ?? sessions[sessions.length - 1]).end} required /></Field>
              {qf.people && <Field label={qf.people.label} name="guestCount"><Input name="guestCount" type="number" min={0} placeholder={qf.people.placeholder} /></Field>}
              <Field label="Tutar (₺)" name="totalAmount" className={qf.people ? undefined : "col-span-2"}><Input name="totalAmount" inputMode="decimal" placeholder="150.000" /></Field>
              <Field label="Durum" name="status" className="col-span-2">
                <Select name="status" defaultValue="pending"><option value="pending">Opsiyon (onay bekliyor)</option><option value="confirmed">Kesinleşti</option></Select>
              </Field>
              <p className="col-span-2 text-xs text-muted">Etkinlik gece yarısını geçiyorsa yalnızca bitiş saatini yazın (ör. 01:00). Bitiş tarihi, birden çok gün süren işler içindir.</p>
              <SubmitButton className="col-span-2">Rezervasyon oluştur</SubmitButton>
            </ActionForm>
          </Card>
          <Card>
            <CardHeader title="Randevu ekle" icon="CalendarClock" />
            <ActionForm action={addAppointment} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
              <div className="col-span-2"><FormAlert /></div>
              <Field label="Başlık" name="title" className="col-span-2"><Input name="title" required /></Field>
              <Field label="Tür" name="kind"><Select name="kind" defaultValue={prof.appointment}>{Object.entries(APPT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Müşteri" name="customerId"><Select name="customerId" defaultValue=""><option value="">Seçilmedi</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.fullName}</option>)}</Select></Field>
              <Field label="Tarih" name="date"><Input name="date" type="date" required /></Field>
              <Field label="Saat" name="start"><Input name="start" type="time" defaultValue="14:00" required /></Field>
              <SubmitButton variant="outline" className="col-span-2">Randevu ekle</SubmitButton>
            </ActionForm>
          </Card>
          {canManage && (
            <Card>
              <CardHeader title="Seanslar" icon="Clock" />
              <ActionForm action={saveSessions} className="space-y-2 px-5 pb-5">
                <FormAlert />
                <p className="text-xs text-muted">Günü seanslara bölün (ör. gündüz ve akşam). Doluluk panosu ve boş seans hesabı bu saatlere göre yapılır. Gece 01:00 gibi ertesi güne taşan bitiş yazabilirsiniz. Üçüncü satır isteğe bağlıdır.</p>
                {[0, 1, 2].map((i) => {
                  const x = sessions[i];
                  return (
                    <div key={i} className="grid grid-cols-[minmax(0,1fr)_92px_92px] gap-2">
                      <Field label={i === 0 ? "Seans adı" : ""} name={`label_${i}`}><Input name={`label_${i}`} defaultValue={x?.label ?? ""} placeholder={i === 2 ? "Örn. Öğle" : ""} aria-label="Seans adı" /></Field>
                      <Field label={i === 0 ? "Başlangıç" : ""} name={`start_${i}`}><Input name={`start_${i}`} type="time" defaultValue={x?.start ?? ""} aria-label="Başlangıç" /></Field>
                      <Field label={i === 0 ? "Bitiş" : ""} name={`end_${i}`}><Input name={`end_${i}`} type="time" defaultValue={x?.end ?? ""} aria-label="Bitiş" /></Field>
                    </div>
                  );
                })}
                <SubmitButton size="sm" variant="outline">Seansları kaydet</SubmitButton>
              </ActionForm>
            </Card>
          )}
          <Card id="kaynaklar" className="scroll-mt-24">
            <CardHeader title={`Kaynaklar (${prof.resourceLabel.toLocaleLowerCase("tr")})`} icon="Layers" />
            <div className="px-5 pb-5">
              {resources.length === 0 ? (
                <p className="mb-3 text-sm text-muted">{prof.resourceHint}</p>
              ) : (
                <ul className="mb-4 space-y-1.5 text-sm">
                  {resources.map((r) => (
                    <li key={r.id} className="flex items-center justify-between gap-2">
                      <span className={r.isActive ? "min-w-0" : "min-w-0 text-muted"}><span className="block font-medium">{r.name}</span><span className="block text-xs text-muted">{KINDS[r.kind as keyof typeof KINDS] ?? r.kind}{r.capacity ? ` · ${r.capacity} kişi` : ""}{r.bufferHours ? ` · ${r.bufferHours} saat hazırlık payı` : ""}{r.isActive ? "" : " · kullanım dışı"}</span></span>
                      {canManage && (
                        <EditDialog title={r.name}>
                          <EditForm action={updateResource} id={r.id}>
                            <Field label="Ad" name="name" className="col-span-2"><Input name="name" defaultValue={r.name} required /></Field>
                            <Field label="Tür" name="kind"><Select name="kind" defaultValue={r.kind}>{Object.entries(KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                            <Field label="Kapasite" name="capacity"><Input name="capacity" type="number" min={0} defaultValue={r.capacity ?? ""} /></Field>
                            <Field label="Hazırlık payı (saat)" name="bufferHours"><Input name="bufferHours" type="number" min={0} defaultValue={r.bufferHours} /></Field>
                            <Field label="Durum" name="active"><Select name="active" defaultValue={r.isActive ? "1" : "0"}><option value="1">Kullanımda</option><option value="0">Kullanım dışı</option></Select></Field>
                            <p className="col-span-2 text-xs text-muted">Kullanım dışı kayıt yeni rezervasyonlarda seçilemez, geçmişteki rezervasyonlar değişmez. Hazırlık payı bundan sonra açılan rezervasyonlara eklenir.</p>
                          </EditForm>
                        </EditDialog>
                      )}
                    </li>
                  ))}
                </ul>
              )}
              {canManage && (
                <ActionForm action={saveParallelBookings} className="mb-4 flex flex-wrap items-end gap-2 rounded-xl bg-powder-50 p-3">
                  <Field label="Aynı anda kaç etkinliğe hizmet verebilirsiniz?" name="parallelBookings" hint="Kaynak seçilmeyen rezervasyonlarda çifte rezervasyon koruması bu sayıya göre çalışır" className="min-w-0 flex-1">
                    <Input name="parallelBookings" type="number" min={1} max={50} defaultValue={parallelLimit(ctx.business.settings)} />
                  </Field>
                  <SubmitButton size="sm" variant="outline">Kaydet</SubmitButton>
                  <div className="basis-full"><FormAlert /></div>
                </ActionForm>
              )}
              {canManage && (
                <ActionForm action={addResource} resetOnSuccess className="grid grid-cols-2 gap-3">
                  <div className="col-span-2"><FormAlert /></div>
                  <Field label="Ad" name="name" className="col-span-2"><Input name="name" placeholder={prof.resourcePlaceholder} required /></Field>
                  <Field label="Tür" name="kind"><Select name="kind" defaultValue={prof.resourceKind}>{Object.entries(KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                  <Field label="Kapasite" name="capacity"><Input name="capacity" type="number" min={0} /></Field>
                  <Field label="Hazırlık payı (saat)" name="bufferHours" hint="İki iş arasında temizlik, hazırlık" className="col-span-2"><Input name="bufferHours" type="number" min={0} defaultValue={0} /></Field>
                  <SubmitButton variant="outline" className="col-span-2">Kaynak ekle</SubmitButton>
                </ActionForm>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
