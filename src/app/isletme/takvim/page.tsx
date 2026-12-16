import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate, formatTime } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { addAppointment, addResource, createReservation, setReservationStatus } from "@/server/actions/business";
import { inviteCoupleToReservation } from "@/server/actions/reviews";
import { requireBusiness } from "@/server/authz";
import { getCalendarItems } from "@/server/queries/business";

export const metadata = { title: "Rezervasyon & Takvim" };

const STATUS: Record<string, { label: string; tone: "success" | "warning" | "neutral" | "brand" }> = {
  pending: { label: "Onay bekliyor", tone: "warning" },
  confirmed: { label: "Onaylandı", tone: "success" },
  cancelled: { label: "İptal", tone: "neutral" },
  completed: { label: "Tamamlandı", tone: "brand" },
};
const KINDS = { hall: "Salon / alan", dress: "Gelinlik / kıyafet", vehicle: "Araç", team: "Ekip", equipment: "Ekipman", room: "Oda" } as const;
const APPT = { meeting: "Görüşme", fitting: "Prova", tasting: "Tadım", signing: "Sözleşme imzası", shoot: "Çekim" } as const;

function parseMonth(v: string | undefined) {
  const m = /^(\d{4})-(\d{2})$/.exec(v ?? "");
  const now = new Date();
  const y = m ? Number(m[1]) : now.getFullYear();
  const mo = m ? Number(m[2]) - 1 : now.getMonth();
  return { from: new Date(Date.UTC(y, mo, 1, -3)), to: new Date(Date.UTC(y, mo + 1, 1, -3)), y, mo };
}
const key = (y: number, mo: number) => `${new Date(Date.UTC(y, mo, 1)).getUTCFullYear()}-${String(new Date(Date.UTC(y, mo, 1)).getUTCMonth() + 1).padStart(2, "0")}`;

export default async function CalendarPage({ searchParams }: { searchParams: Promise<{ ay?: string }> }) {
  const ctx = await requireBusiness();
  const { ay } = await searchParams;
  const { from, to, y, mo } = parseMonth(ay);
  const [cal, resources, customers] = await Promise.all([
    getCalendarItems(ctx.businessId, from, to),
    db.select().from(s.bookableResources).where(eq(s.bookableResources.businessId, ctx.businessId)).orderBy(asc(s.bookableResources.name)),
    db.select({ id: s.customers.id, fullName: s.customers.fullName }).from(s.customers).where(eq(s.customers.businessId, ctx.businessId)).orderBy(asc(s.customers.fullName)),
  ]);
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const monthLabel = formatDate(new Date(Date.UTC(y, mo, 15)), { month: "long", year: "numeric" });

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-serif text-3xl font-semibold text-plum">Rezervasyon & Takvim</h1>
        <div className="flex items-center gap-2">
          <Link href={`?ay=${key(y, mo - 1)}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Önceki ay"><Icon name="ChevronLeft" className="size-4" /></Link>
          <span className="min-w-36 text-center font-semibold capitalize">{monthLabel}</span>
          <Link href={`?ay=${key(y, mo + 1)}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Sonraki ay"><Icon name="ChevronRight" className="size-4" /></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5">
          <Card>
            <CardHeader title={`Rezervasyonlar (${cal.res.length})`} icon="CalendarCheck" />
            {cal.res.length === 0 ? (
              <EmptyState icon="CalendarX" title="Bu ay rezervasyon yok" text="Sağdaki formdan rezervasyon oluşturun. Aynı kaynak için çakışan saatlere sistem izin vermez." />
            ) : (
              <div className="overflow-x-auto px-5 pb-4">
                <table className="w-full min-w-[720px] text-sm">
                  <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Tarih</th><th className="font-medium">Başlık</th><th className="font-medium">Kaynak</th><th className="font-medium">Müşteri</th><th className="font-medium">Tutar</th><th className="font-medium">Durum</th><th /></tr></thead>
                  <tbody>
                    {cal.res.map((r) => (
                      <tr key={r.id} className="border-b border-line/60 align-top">
                        <td className="py-2.5 whitespace-nowrap">{formatDate(r.startsAt, { day: "numeric", month: "short" })}<span className="block text-xs text-muted">{formatTime(r.startsAt)}–{formatTime(r.endsAt)}</span></td>
                        <td className="font-medium">{r.title}</td>
                        <td>{r.resourceName ?? "—"}</td>
                        <td>
                          {r.customerName ?? "—"}
                          {r.coupleId ? (
                            <span className="mt-1 flex items-center gap-1 text-xs text-success"><Icon name="ShieldCheck" className="size-3.5" />Çift hesabından onaylandı</span>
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
                        <td>{r.totalAmount ? formatTRY(r.totalAmount) : "—"}</td>
                        <td><Badge tone={STATUS[r.status]?.tone ?? "neutral"}>{STATUS[r.status]?.label ?? r.status}</Badge></td>
                        <td className="text-right">
                          {canManage && r.status !== "cancelled" && r.status !== "completed" && (
                            <form action={setReservationStatus} className="flex justify-end gap-1">
                              <input type="hidden" name="id" value={r.id} />
                              {r.status === "pending" && <button name="status" value="confirmed" className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success hover:bg-success/20">Onayla</button>}
                              {r.status === "confirmed" && <button name="status" value="completed" className="rounded-full bg-powder-50 px-2.5 py-1 text-xs font-semibold text-brand hover:bg-powder">Tamamlandı</button>}
                              <button name="status" value="cancelled" className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600 hover:bg-stone-200">İptal</button>
                            </form>
                          )}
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
              <EmptyState compact icon="CalendarClock" title="Bu ay randevu yok" text="Görüşme, prova, tadım veya sözleşme imzası randevularınızı ekleyin." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {cal.appts.map((a) => (
                  <li key={a.id} className="flex items-center gap-3 py-2.5 text-sm">
                    <span className="w-24 shrink-0 text-muted">{formatDate(a.startsAt, { day: "numeric", month: "short" })} {formatTime(a.startsAt)}</span>
                    <span className="font-medium">{a.title}</span>
                    <Badge tone="neutral">{APPT[a.kind as keyof typeof APPT] ?? a.kind}</Badge>
                    {a.customerName && <span className="ml-auto text-muted">{a.customerName}</span>}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          <Card id="yeni">
            <CardHeader title="Yeni rezervasyon" icon="CalendarPlus" />
            <ActionForm action={createReservation} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
              <div className="col-span-2"><FormAlert /></div>
              <Field label="Başlık" name="title" className="col-span-2"><Input name="title" placeholder="Ayşe & Mehmet düğünü" required /></Field>
              <Field label="Kaynak" name="resourceId" hint={resources.length === 0 ? "Önce kaynak ekleyin" : undefined}>
                <Select name="resourceId" defaultValue=""><option value="">Kaynak yok</option>{resources.filter((r) => r.isActive).map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</Select>
              </Field>
              <Field label="Müşteri" name="customerId">
                <Select name="customerId" defaultValue=""><option value="">Seçilmedi</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.fullName}</option>)}</Select>
              </Field>
              <Field label="Başlangıç tarihi" name="date"><Input name="date" type="date" required /></Field>
              <Field label="Saat" name="start"><Input name="start" type="time" defaultValue="19:00" required /></Field>
              <Field label="Bitiş tarihi" name="endDate" hint="Aynı gün ise boş bırakın"><Input name="endDate" type="date" /></Field>
              <Field label="Bitiş saati" name="end"><Input name="end" type="time" defaultValue="23:59" required /></Field>
              <Field label="Kişi sayısı" name="guestCount"><Input name="guestCount" type="number" min={0} /></Field>
              <Field label="Tutar (₺)" name="totalAmount"><Input name="totalAmount" inputMode="decimal" placeholder="150.000" /></Field>
              <Field label="Durum" name="status" className="col-span-2">
                <Select name="status" defaultValue="pending"><option value="pending">Onay bekliyor (opsiyon)</option><option value="confirmed">Onaylandı</option></Select>
              </Field>
              <SubmitButton className="col-span-2">Rezervasyon oluştur</SubmitButton>
            </ActionForm>
          </Card>
          <Card>
            <CardHeader title="Randevu ekle" icon="CalendarClock" />
            <ActionForm action={addAppointment} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
              <div className="col-span-2"><FormAlert /></div>
              <Field label="Başlık" name="title" className="col-span-2"><Input name="title" required /></Field>
              <Field label="Tür" name="kind"><Select name="kind">{Object.entries(APPT).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Müşteri" name="customerId"><Select name="customerId" defaultValue=""><option value="">Seçilmedi</option>{customers.map((c) => <option key={c.id} value={c.id}>{c.fullName}</option>)}</Select></Field>
              <Field label="Tarih" name="date"><Input name="date" type="date" required /></Field>
              <Field label="Saat" name="start"><Input name="start" type="time" defaultValue="14:00" required /></Field>
              <SubmitButton variant="outline" className="col-span-2">Randevu ekle</SubmitButton>
            </ActionForm>
          </Card>
          <Card>
            <CardHeader title="Kaynaklar" icon="Layers" />
            <div className="px-5 pb-5">
              {resources.length === 0 ? (
                <p className="mb-3 text-sm text-muted">Salon, gelinlik, araç veya ekip gibi rezerve edilebilir kaynaklarınızı tanımlayın. Doluluk oranı ve çift rezervasyon koruması bu kaynaklar üzerinden çalışır.</p>
              ) : (
                <ul className="mb-4 space-y-1.5 text-sm">
                  {resources.map((r) => (
                    <li key={r.id} className="flex justify-between"><span className="font-medium">{r.name}</span><span className="text-muted">{KINDS[r.kind as keyof typeof KINDS] ?? r.kind}{r.capacity ? ` · ${r.capacity} kişi` : ""}{r.bufferHours ? ` · ${r.bufferHours} sa tampon` : ""}</span></li>
                  ))}
                </ul>
              )}
              {canManage && (
                <ActionForm action={addResource} resetOnSuccess className="grid grid-cols-2 gap-3">
                  <div className="col-span-2"><FormAlert /></div>
                  <Field label="Ad" name="name" className="col-span-2"><Input name="name" placeholder="Kristal Salon" required /></Field>
                  <Field label="Tür" name="kind"><Select name="kind">{Object.entries(KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                  <Field label="Kapasite" name="capacity"><Input name="capacity" type="number" min={0} /></Field>
                  <Field label="Tampon süre (saat)" name="bufferHours" hint="Temizlik/hazırlık" className="col-span-2"><Input name="bufferHours" type="number" min={0} defaultValue={0} /></Field>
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
