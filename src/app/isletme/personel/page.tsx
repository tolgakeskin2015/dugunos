import Link from "next/link";
import { and, asc, desc, eq, gte, lt } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { ModuleHeader, Stat } from "@/components/panel/module-tabs";
import { cn } from "@/lib/cn";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { PAY_METHOD, STAFF_PAYMENT_KIND, STAFF_STATUS, STAFF_STATUS_SHORT, WAGE_TYPE, monthDays, staffEarned, type StaffStatus } from "@/lib/venue";
import { commissionOf, feeRows, feesOf, nameKey, workRows } from "@/lib/staff-day";
import { jobsBetween } from "@/server/queries/job-sheets";
import { professionOf } from "@/server/queries/profession";
import { saveCommissionRates } from "@/server/actions/booking";
import { addLeave, addStaff, addStaffPayment, saveAttendance, setStaffActive } from "@/server/actions/venue";
import { requireBusiness } from "@/server/authz";
import { reservationOptions } from "@/server/queries/venue";
import { DeleteDialog, EditDialog, EditForm } from "@/components/ui/edit-dialog";
import { deleteStaffPayment, updateStaff } from "@/server/actions/business-edit";

export const metadata = { title: "Personel & Puantaj" };

const TONE: Record<StaffStatus, string> = {
  present: "bg-green-50 text-success",
  half: "bg-amber-50 text-amber-700",
  absent: "bg-red-50 text-red-700",
  leave: "bg-powder text-plum",
  sick: "bg-stone-200 text-stone-700",
  off: "bg-stone-100 text-stone-500",
};

export default async function StaffPage({ searchParams }: { searchParams: Promise<{ ay?: string; gun?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const prof = await professionOf(ctx.business);
  const { ay, gun } = await searchParams;
  const t = todayISO();
  const m = /^(\d{4})-(\d{2})$/.exec(ay ?? "");
  const y = m ? Number(m[1]) : Number(t.slice(0, 4));
  const mo = m ? Number(m[2]) - 1 : Number(t.slice(5, 7)) - 1;
  const iso = (yy: number, mm: number) => new Date(Date.UTC(yy, mm, 1)).toISOString().slice(0, 10);
  const from = iso(y, mo);
  const to = iso(y, mo + 1);
  const days = monthDays(y, mo);
  const day = gun && /^\d{4}-\d{2}-\d{2}$/.test(gun) ? gun : t >= from && t < to ? t : from;
  const canEdit = ctx.role === "owner" || ctx.role === "manager";

  const hasCommission = prof.key === "kuafor";
  const hasFees = prof.key === "muzik" || prof.key === "ulasim";
  // Prim yalnızca yapılmış (günü gelmiş) işlerden hesaplanır
  const tomorrow = new Date(Date.parse(`${t}T12:00:00Z`) + 864e5).toISOString().slice(0, 10);
  const [staff, att, pays, reservations, jobs] = await Promise.all([
    db.select().from(s.businessStaff).where(eq(s.businessStaff.businessId, ctx.businessId)).orderBy(desc(s.businessStaff.isActive), asc(s.businessStaff.fullName)),
    db.select().from(s.staffAttendance).where(and(eq(s.staffAttendance.businessId, ctx.businessId), gte(s.staffAttendance.workDate, from), lt(s.staffAttendance.workDate, to))),
    db.select().from(s.staffPayments).where(and(eq(s.staffPayments.businessId, ctx.businessId), gte(s.staffPayments.paidOn, from), lt(s.staffPayments.paidOn, to))).orderBy(desc(s.staffPayments.paidOn)),
    reservationOptions(ctx.businessId),
    (hasCommission || hasFees) && from < tomorrow ? jobsBetween(ctx.businessId, from, to < tomorrow ? to : tomorrow) : [],
  ]);
  const work = hasCommission ? workRows(jobs) : [];
  const fees = hasFees ? feeRows(jobs) : [];
  const cards = new Set(staff.map((x) => nameKey(x.fullName)));
  const outside = fees.filter((x) => !cards.has(nameKey(x.staff)));
  const active = staff.filter((x) => x.isActive);
  const A = new Map(att.map((a) => [`${a.staffId}|${a.workDate}`, a]));
  const summary = staff.map((st) => {
    const counts: Partial<Record<StaffStatus, number>> = {};
    let ot = 0;
    for (const a of att) if (a.staffId === st.id) {
      counts[a.status as StaffStatus] = (counts[a.status as StaffStatus] ?? 0) + 1;
      ot += a.overtimeHours;
    }
    const com = commissionOf(work, st.fullName, st.commissionRate);
    const earned = staffEarned(st.wageType, st.wageAmount, counts) + com.commission + feesOf(fees, st.fullName).reduce((a, x) => a + x.amount, 0);
    const paid = pays.filter((p) => p.staffId === st.id).reduce((a, p) => a + p.amount, 0);
    const bonus = pays.filter((p) => p.staffId === st.id && p.kind === "bonus").reduce((a, p) => a + p.amount, 0);
    return { st, counts, ot, com, bonus, earned, paid, balance: earned - paid };
  });
  const totalEarned = summary.reduce((a, x) => a + x.earned, 0);
  const totalPaid = summary.reduce((a, x) => a + x.paid, 0);
  const todayPresent = att.filter((a) => a.workDate === t && (a.status === "present" || a.status === "half")).length;
  const monthKey = (d: number) => iso(y, mo + d).slice(0, 7);
  const dayRes = reservations.filter((r) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(r.startsAt) === day);

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="UsersRound" title={prof.nav["/isletme/personel"] ?? "Personel & Puantaj"} text="Personel kartları, günlük puantaj, izinler ve personel ödemeleri.">
        <Link href={`?ay=${monthKey(-1)}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Önceki ay"><Icon name="ChevronLeft" className="size-4" /></Link>
        <span className="min-w-32 text-center font-semibold capitalize">{formatDate(from, { month: "long", year: "numeric" })}</span>
        <Link href={`?ay=${monthKey(1)}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Sonraki ay"><Icon name="ChevronRight" className="size-4" /></Link>
      </ModuleHeader>
      <div className="stat-grid grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Aktif personel" value={active.length} icon="UsersRound" />
        <Stat label="Bugün çalışan" value={todayPresent} hint={formatDate(t)} icon="CheckCircle2" tone="success" />
        <Stat label="Bu ay hak ediş" value={formatTRY(totalEarned)} icon="Coins" tone="neutral" />
        <Stat label="Bu ay ödenen" value={formatTRY(totalPaid)} hint={`Kalan ${formatTRY(totalEarned - totalPaid)}`} icon="HandCoins" tone="neutral" />
      </div>

      <Card>
        <CardHeader title="Aylık puantaj çizelgesi" icon="Table" />
        {staff.length === 0 ? (
          <EmptyState icon="UserPlus" title="Henüz personel kartı yok" text={prof.staffText} />
        ) : (
          <>
            <div className="flex flex-wrap gap-x-3 gap-y-1 px-5 pb-3 text-xs text-muted">
              {(Object.keys(STAFF_STATUS) as StaffStatus[]).map((k) => (
                <span key={k} className="flex items-center gap-1"><span className={cn("grid size-5 place-items-center rounded font-bold", TONE[k])}>{STAFF_STATUS_SHORT[k]}</span>{STAFF_STATUS[k]}</span>
              ))}
              <span className="ml-auto">Bir güne tıklayarak o günün puantajını girin.</span>
            </div>
            <div className="overflow-x-auto border-t border-line">
              <table className="w-full border-separate border-spacing-0 text-xs">
                <thead>
                  <tr>
                    <th className="sticky left-0 z-10 min-w-44 border-b border-line bg-white px-3 py-2 text-left font-semibold text-muted">Personel</th>
                    {days.map((d) => {
                      const wd = new Date(`${d}T12:00:00Z`).getUTCDay();
                      return (
                        <th key={d} className={cn("min-w-7 border-b border-l border-line p-0 text-center font-medium", (wd === 0 || wd === 6) && "bg-powder-50", d === day && "bg-brand-50")}>
                          <Link href={`?ay=${from.slice(0, 7)}&gun=${d}#puantaj`} className={cn("block px-1 py-1.5 hover:text-brand", d === t && "font-bold text-brand")}>{Number(d.slice(8))}</Link>
                        </th>
                      );
                    })}
                    <th className="border-b border-l border-line px-2 text-right font-semibold text-muted">Gün</th>
                    <th className="border-b border-l border-line px-2 text-right font-semibold text-muted">İzin</th>
                    <th className="border-b border-l border-line px-2 text-right font-semibold text-muted">Mesai</th>
                    <th className="border-b border-l border-line px-2 text-right font-semibold text-muted">Hak ediş</th>
                    <th className="border-b border-l border-line px-2 text-right font-semibold text-muted">Ödenen</th>
                    <th className="border-b border-l border-line px-2 text-right font-semibold text-muted">Bakiye</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.map(({ st, counts, ot, earned, paid, balance }) => (
                    <tr key={st.id} className={cn(!st.isActive && "opacity-50")}>
                      <th className="sticky left-0 z-[5] border-b border-line bg-white px-3 py-1.5 text-left font-semibold">
                        {st.fullName}
                        <span className="block text-[11px] font-normal text-muted">{st.title ?? WAGE_TYPE[st.wageType as keyof typeof WAGE_TYPE]}{st.wageAmount ? ` · ${formatTRY(st.wageAmount)}${st.wageType === "daily" ? "/gün" : "/ay"}` : ""}</span>
                      </th>
                      {days.map((d) => {
                        const a = A.get(`${st.id}|${d}`);
                        const k = a?.status as StaffStatus | undefined;
                        return (
                          <td key={d} className={cn("border-b border-l border-line p-0.5 text-center", d === day && "bg-brand-50")}>
                            {k ? <span title={`${STAFF_STATUS[k]}${a!.overtimeHours ? ` · ${a!.overtimeHours} sa mesai` : ""}${a!.note ? ` · ${a!.note}` : ""}`} className={cn("grid h-6 place-items-center rounded font-bold", TONE[k])}>{STAFF_STATUS_SHORT[k]}</span> : <span className="block h-6" />}
                          </td>
                        );
                      })}
                      <td className="border-b border-l border-line px-2 text-right font-semibold">{(counts.present ?? 0) + (counts.half ?? 0) * 0.5}</td>
                      <td className="border-b border-l border-line px-2 text-right">{(counts.leave ?? 0) + (counts.sick ?? 0)}</td>
                      <td className="border-b border-l border-line px-2 text-right">{ot ? `${ot} sa` : "—"}</td>
                      <td className="border-b border-l border-line px-2 text-right whitespace-nowrap">{formatTRY(earned)}</td>
                      <td className="border-b border-l border-line px-2 text-right whitespace-nowrap">{formatTRY(paid)}</td>
                      <td className={cn("border-b border-l border-line px-2 text-right font-semibold whitespace-nowrap", balance > 0 ? "text-brand" : "text-success")}>{formatTRY(balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="px-5 py-3 text-xs text-muted">Yevmiyeli personelde hak ediş = çalışılan gün × yevmiye (yarım gün 0,5). Aylık maaşlı personelde aylık maaş esas alınır. {hasCommission && "Prim hak edişe eklenir. "}{hasFees && "İş başı ücretler hak edişe eklenir. "}Mesai saatleri bilgi amaçlıdır.</p>
          </>
        )}
      </Card>

      {hasFees && (
        <Card id="is-ucretleri">
          <CardHeader title="İş başı ücretler" icon="Coins" />
          {fees.length === 0 ? (
            <EmptyState compact icon="Coins" title="Bu ay ücret yazılmış iş yok" text={`${prof.key === "muzik" ? "Sahne föyündeki" : "İş emri föyündeki"} kadroya kişiyi ve iş başı ücretini yazın; hak ediş burada kendiliğinden toplanır.`} />
          ) : (
            <div className="space-y-4 px-5 pb-5 text-sm">
              <p className="text-muted">Föylerdeki kadrodan alınır, bugüne kadar yapılan işler sayılır. Aynı iş için hem puantaj hem iş başı ücret yazarsanız ikisi de hak edişe eklenir.</p>
              <ul className="divide-y divide-line rounded-2xl ring-1 ring-line">
                {fees.map((x, i) => (
                  <li key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-2.5">
                    <span className="w-16 shrink-0 text-muted">{formatDate(x.day, { day: "numeric", month: "short" })}</span>
                    <span className="min-w-0 flex-1"><span className="font-semibold text-ink">{x.staff}</span>{x.role && <span className="text-muted"> · {x.role}</span>}<Link href={`/isletme/rezervasyonlar/${x.reservationId}`} className="block truncate text-xs text-muted hover:text-brand">{x.title}</Link></span>
                    <span className="font-semibold">{x.amount ? formatTRY(x.amount) : "Ücret yazılmadı"}</span>
                  </li>
                ))}
              </ul>
              {outside.length > 0 && <p className="rounded-xl bg-amber-50 p-3 text-amber-800">Personel kartı olmayanlar: {[...new Set(outside.map((x) => x.staff))].join(", ")}. Ödemelerini ve kalanlarını izlemek için aynı adla personel kartı açın.</p>}
              {canEdit && active.length > 0 && <a href="#odeme" className="inline-block font-semibold text-brand">Ödeme gir</a>}
            </div>
          )}
        </Card>
      )}

      {hasCommission && active.length > 0 && (
        <Card id="prim">
          <CardHeader title="Prim hesabı" icon="Coins" />
          <ActionForm action={saveCommissionRates} keepValues className="space-y-3 px-5 pb-5">
            <p className="text-sm text-muted">Randevu föyünde &quot;Yapacak kişi&quot; ve &quot;Ücret&quot; yazılan işlerden hesaplanır. Bu ay bugüne kadar yapılan işler sayılır.</p>
            <div className="divide-y divide-line rounded-2xl ring-1 ring-line">
              {summary.filter((x) => x.st.isActive).map(({ st, com, bonus }) => (
                <div key={st.id} className="grid grid-cols-2 items-center gap-x-4 gap-y-2 px-4 py-3 text-sm sm:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))]">
                  <span className="font-semibold max-sm:col-span-2">{st.fullName}</span>
                  <span><span className="block text-xs text-muted">Yaptığı iş</span>{com.count} · {formatTRY(com.revenue)}</span>
                  <label className="text-xs text-muted">Prim oranı (%)<Input name={`rate_${st.id}`} type="number" min={0} max={100} defaultValue={st.commissionRate} disabled={!canEdit} className="mt-1 h-9 w-20 px-2.5 py-1 text-sm" /></label>
                  <span><span className="block text-xs text-muted">Hak ettiği prim</span><span className="font-semibold">{formatTRY(com.commission)}</span></span>
                  <span><span className="block text-xs text-muted">Ödenen prim</span>{formatTRY(bonus)}</span>
                </div>
              ))}
            </div>
            <FormAlert />
            {canEdit && <div className="flex flex-wrap items-center gap-3"><SubmitButton size="sm" variant="outline">Oranları kaydet</SubmitButton><a href="#odeme" className="text-sm font-semibold text-brand">Prim ödemesi gir</a></div>}
          </ActionForm>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5">
          {canEdit && active.length > 0 && (
            <Card id="puantaj">
              <CardHeader title={`Günlük puantaj · ${formatDate(day)}`} icon="ListChecks" />
              <ActionForm key={day} action={saveAttendance} className="space-y-3 px-5 pb-5">
                <FormAlert />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Tarih" name="workDate"><Input name="workDate" type="date" defaultValue={day} required /></Field>
                  <Field label="Etkinlik (isteğe bağlı)" name="reservationId" hint={dayRes.length ? `Bu gün ${dayRes.length} etkinlik var` : undefined}>
                    <Select name="reservationId" defaultValue={dayRes.length === 1 ? dayRes[0].id : ""}>
                      <option value="">Bağlama</option>
                      {(dayRes.length ? dayRes : reservations.slice(0, 40)).map((r) => <option key={r.id} value={r.id}>{formatDate(r.startsAt, { day: "numeric", month: "short" })} · {r.title}</option>)}
                    </Select>
                  </Field>
                </div>
                <div className="divide-y divide-line rounded-2xl ring-1 ring-line">
                  {active.map((st) => {
                    const a = A.get(`${st.id}|${day}`);
                    return (
                      <div key={st.id} className="flex flex-wrap items-center gap-2 px-3 py-2">
                        <span className="min-w-40 flex-1 text-sm font-medium">{st.fullName}<span className="block text-xs font-normal text-muted">{st.title ?? ""}</span></span>
                        <div className="flex flex-wrap gap-1" role="radiogroup" aria-label={`${st.fullName} durumu`}>
                          {(["", ...Object.keys(STAFF_STATUS)] as ("" | StaffStatus)[]).map((k) => (
                            <label key={k || "none"} className="cursor-pointer">
                              <input type="radio" name={`st_${st.id}`} value={k} defaultChecked={(a?.status ?? "") === k} className="peer sr-only" />
                              <span className={cn("block rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-line peer-checked:ring-2 peer-checked:ring-brand peer-focus-visible:outline-2", k ? TONE[k] : "bg-white text-muted")}>{k ? STAFF_STATUS[k] : "Boş"}</span>
                            </label>
                          ))}
                        </div>
                        <div className="w-28 shrink-0"><Input name={`ot_${st.id}`} type="number" min={0} max={24} defaultValue={a?.overtimeHours || ""} placeholder="Mesai sa" aria-label={`${st.fullName} fazla mesai saati`} className="h-9 px-2.5 py-1 text-xs" /></div>
                      </div>
                    );
                  })}
                </div>
                <SubmitButton>Puantajı kaydet</SubmitButton>
              </ActionForm>
            </Card>
          )}
          <Card>
            <CardHeader title="Personel ödemeleri (bu ay)" icon="HandCoins" />
            {pays.length === 0 ? (
              <EmptyState compact icon="HandCoins" title="Bu ay ödeme kaydı yok" text="Maaş, yevmiye, avans ve primleri kaydedin; bakiye çizelgede otomatik düşer." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3 text-sm">
                {pays.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 py-2 max-sm:flex-wrap max-sm:gap-y-0.5">
                    <span className="w-20 shrink-0 text-muted max-sm:order-1 max-sm:w-auto">{formatDate(p.paidOn, { day: "numeric", month: "short" })}</span>
                    <span className="font-medium max-sm:min-w-0 max-sm:flex-1 max-sm:basis-[calc(100%-9rem)]">{staff.find((x) => x.id === p.staffId)?.fullName}</span>
                    <span className="text-muted max-sm:order-1 max-sm:min-w-0 max-sm:flex-1 [overflow-wrap:anywhere]">{STAFF_PAYMENT_KIND[p.kind as keyof typeof STAFF_PAYMENT_KIND] ?? p.kind}{p.note ? ` · ${p.note}` : ""}</span>
                    <span className="ml-auto font-semibold">{formatTRY(p.amount)}</span>
                    <DeleteDialog action={deleteStaffPayment} id={p.id} title="Ödeme kaydını sil" text={`${formatTRY(p.amount)} tutarındaki ödeme silinir ve personelin kalan alacağı yeniden hesaplanır. Aynı ödemeyi giderlere de işlediyseniz onu Giderler sayfasından silin.`} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card>
            <CardHeader title={`Personel listesi (${staff.length})`} icon="UsersRound" />
            {staff.length === 0 ? (
              <EmptyState compact icon="UsersRound" title="Personel yok" text="Personel ekle formundan ilk personelinizi ekleyin." />
            ) : (
              <div className="overflow-x-auto px-5 pb-4">
                <table className="card-table w-full min-w-[600px] text-sm [&_td]:pr-3 [&_th]:pr-3 [&_th]:whitespace-nowrap">
                  <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Ad soyad</th><th className="font-medium">Görev</th><th className="font-medium">Telefon</th><th className="font-medium">Ücret</th><th className="font-medium">Başlangıç</th><th /></tr></thead>
                  <tbody>
                    {staff.map((st) => (
                      <tr key={st.id} className={cn("border-b border-line/60", !st.isActive && "text-muted")}>
                        <td className="py-2.5 font-medium">{st.fullName}</td>
                        <td data-label="Görev">{st.title ?? "—"}</td>
                        <td data-label="Telefon">{st.phone ? <a href={`tel:${st.phone}`} className="hover:text-brand">{st.phone}</a> : "—"}</td>
                        <td data-label="Ücret">{st.wageAmount ? `${formatTRY(st.wageAmount)} ${st.wageType === "daily" ? "/ gün" : "/ ay"}` : "—"}</td>
                        <td data-label="Başlangıç">{st.startDate ? formatDate(st.startDate, { day: "numeric", month: "short", year: "numeric" }) : "—"}</td>
                        <td className="text-right">
                          {canEdit && (
                            <span className="flex items-center justify-end gap-1.5">
                            <EditDialog title={st.fullName}>
                              <EditForm action={updateStaff} id={st.id}>
                                <Field label="Ad soyad" name="fullName" className="col-span-2"><Input name="fullName" defaultValue={st.fullName} required /></Field>
                                <Field label="Görev" name="title"><Input name="title" defaultValue={st.title ?? ""} /></Field>
                                <Field label="Telefon" name="phone"><Input name="phone" type="tel" defaultValue={st.phone ?? ""} /></Field>
                                <Field label="Ücret türü" name="wageType"><Select name="wageType" defaultValue={st.wageType}>{Object.entries(WAGE_TYPE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                                <Field label="Ücret (₺)" name="wageAmount"><Input name="wageAmount" inputMode="decimal" defaultValue={st.wageAmount ? (st.wageAmount / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2, useGrouping: false }) : ""} /></Field>
                                <Field label="İşe başlama" name="startDate" className="col-span-2"><Input name="startDate" type="date" defaultValue={st.startDate ?? ""} /></Field>
                              </EditForm>
                            </EditDialog>
                            <form action={setStaffActive}>
                              <input type="hidden" name="id" value={st.id} />
                              <input type="hidden" name="active" value={st.isActive ? "0" : "1"} />
                              <button className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-powder-50">{st.isActive ? "Pasife al" : "Aktif et"}</button>
                            </form>
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          {canEdit && (
            <Card id="yeni">
              <CardHeader title="Personel ekle" icon="UserPlus" />
              <ActionForm action={addStaff} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
                <div className="col-span-2"><FormAlert /></div>
                <Field label="Ad soyad" name="fullName" className="col-span-2"><Input name="fullName" required /></Field>
                <Field label="Görev" name="title"><Input name="title" placeholder={prof.staffPlaceholder} /></Field>
                <Field label="Telefon" name="phone"><Input name="phone" type="tel" /></Field>
                <Field label="Ücret türü" name="wageType"><Select name="wageType">{Object.entries(WAGE_TYPE).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                <Field label="Ücret (₺)" name="wageAmount"><Input name="wageAmount" inputMode="decimal" placeholder="1.500" /></Field>
                <Field label="İşe başlama" name="startDate" className="col-span-2"><Input name="startDate" type="date" /></Field>
                <SubmitButton className="col-span-2">Personel ekle</SubmitButton>
              </ActionForm>
            </Card>
          )}
          {canEdit && active.length > 0 && (
            <Card>
              <CardHeader title="İzin / rapor gir" icon="Palmtree" />
              <ActionForm action={addLeave} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
                <div className="col-span-2"><FormAlert /></div>
                <Field label="Personel" name="staffId" className="col-span-2"><Select name="staffId" defaultValue=""><option value="">Seçin</option>{active.map((x) => <option key={x.id} value={x.id}>{x.fullName}</option>)}</Select></Field>
                <Field label="Başlangıç" name="from"><Input name="from" type="date" required /></Field>
                <Field label="Bitiş" name="to"><Input name="to" type="date" required /></Field>
                <Field label="Tür" name="status"><Select name="status"><option value="leave">Yıllık izin</option><option value="sick">Rapor</option><option value="off">Hafta tatili</option></Select></Field>
                <Field label="Not" name="note"><Input name="note" /></Field>
                <SubmitButton variant="outline" className="col-span-2">Kaydet</SubmitButton>
              </ActionForm>
            </Card>
          )}
          {active.length > 0 && (
            <Card id="odeme">
              <CardHeader title="Personel ödemesi" icon="HandCoins" />
              <ActionForm action={addStaffPayment} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
                <div className="col-span-2"><FormAlert /></div>
                <Field label="Personel" name="staffId" className="col-span-2"><Select name="staffId" defaultValue=""><option value="">Seçin</option>{active.map((x) => <option key={x.id} value={x.id}>{x.fullName}</option>)}</Select></Field>
                <Field label="Tür" name="kind"><Select name="kind">{Object.entries(STAFF_PAYMENT_KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                <Field label="Tutar (₺)" name="amount"><Input name="amount" inputMode="decimal" required /></Field>
                <Field label="Tarih" name="paidOn"><Input name="paidOn" type="date" defaultValue={t} required /></Field>
                <Field label="Yöntem" name="method"><Select name="method">{Object.entries(PAY_METHOD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                <Field label="Not" name="note" className="col-span-2"><Input name="note" /></Field>
                <label className="col-span-2 flex items-center gap-2 text-sm"><input type="checkbox" name="asExpense" value="1" defaultChecked className="size-4 accent-[var(--color-brand)]" />Giderlere de &quot;Personel&quot; olarak işle</label>
                <SubmitButton variant="outline" className="col-span-2">Ödemeyi kaydet</SubmitButton>
              </ActionForm>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
