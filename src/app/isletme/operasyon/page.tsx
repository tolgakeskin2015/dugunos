import { and, asc, eq, gte, ne } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, CopyableResult, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import Link from "next/link";
import { readInvites } from "@/lib/team";
import { inviteTeamMember, removeTeamMember, revokeTeamInvite, setTeamMemberRole } from "@/server/actions/team";
import { Icon } from "@/components/ui/icon";
import { formatDate, formatTime } from "@/lib/dates";
import { BUSINESS_ROLE_LABELS } from "@/lib/permissions";
import { addBusinessTask, toggleBusinessTask } from "@/server/actions/business";
import { professionOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { getBusinessTasks } from "@/server/queries/business";
import { listBusinessDayTasks } from "@/server/queries/day-plan";
import { DeleteDialog } from "@/components/ui/edit-dialog";
import { deleteBusinessTask } from "@/server/actions/business-edit";

export const metadata = { title: "Operasyon & Görevler" };

const yesterday = () => new Date(Date.now() - 86400_000);
const activeInvites = (settings: unknown) => {
  const now = Date.now();
  return readInvites(settings).filter((i) => Date.parse(i.expiresAt) > now);
};

export default async function OperationsPage({ searchParams }: { searchParams: Promise<{ kisi?: string }> }) {
  const ctx = await requireBusiness();
  const prof = await professionOf(ctx.business);
  const { kisi } = await searchParams;
  const [tasks, team, dayTasks, upcoming, [biz]] = await Promise.all([
    getBusinessTasks(ctx.businessId, 200),
    db.select({ id: s.businessMembers.userId, firstName: s.userProfiles.firstName, lastName: s.userProfiles.lastName, role: s.businessMembers.role, title: s.businessMembers.title }).from(s.businessMembers).innerJoin(s.userProfiles, eq(s.userProfiles.userId, s.businessMembers.userId)).where(eq(s.businessMembers.businessId, ctx.businessId)),
    listBusinessDayTasks(ctx.businessId),
    db.select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt }).from(s.reservations).where(and(eq(s.reservations.businessId, ctx.businessId), ne(s.reservations.status, "cancelled"), gte(s.reservations.startsAt, yesterday()))).orderBy(asc(s.reservations.startsAt)).limit(60),
    db.select({ settings: s.businesses.settings }).from(s.businesses).where(eq(s.businesses.id, ctx.businessId)),
  ]);
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const invites = activeInvites(biz?.settings);
  const who = new Map(team.map((m) => [m.id, `${m.firstName} ${m.lastName}`]));
  const resTitle = new Map(upcoming.map((r) => [r.id, r.title]));
  const filter = kisi === "ben" ? ctx.viewer.id : kisi && who.has(kisi) ? kisi : null;
  const scoped = filter ? tasks.filter((t) => t.assigneeUserId === filter) : tasks;
  const open = scoped.filter((t) => t.status !== "done");
  const done = scoped.filter((t) => t.status === "done");
  const openCount = (uid: string) => tasks.filter((t) => t.status !== "done" && t.assigneeUserId === uid).length;
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">{prof.nav["/isletme/operasyon"] ?? "Operasyon & Görevler"}</h1>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          {dayTasks.length > 0 && (
            <Card>
              <CardHeader title="Çiftlerin düğün günü akışındaki görevleriniz" icon="CalendarHeart" />
              <p className="px-5 text-sm text-muted">Rezervasyonu onaylı çiftler, düğün günü programlarında size bu adımları atadı. Saat değişirse burada güncel hâlini görürsünüz.</p>
              <ul className="divide-y divide-line px-5 pb-3">
                {dayTasks.map((d) => (
                  <li key={d.id} className="py-3 text-sm">
                    <p className="font-semibold text-ink"><span className="mr-2 tabular-nums text-brand">{d.startTime}{d.endTime ? `–${d.endTime}` : ""}</span>{d.title}</p>
                    <p className="text-muted">{d.couple} · {formatDate(d.day ?? d.weddingDate)}{d.location ? ` · ${d.location}` : ""}</p>
                    {d.notes && <p className="mt-0.5 text-ink/80">{d.notes}</p>}
                  </li>
                ))}
              </ul>
            </Card>
          )}
          <Card>
            <CardHeader title={`Açık görevler (${open.length})`} icon="ClipboardList" />
            <ActionForm action={addBusinessTask} resetOnSuccess className="grid gap-3 px-5 pb-4 sm:grid-cols-[1fr_150px_110px] sm:items-end">
              <Field label="Görev" name="title"><Input name="title" placeholder={prof.taskPlaceholder} required /></Field>
              <Field label="Tarih" name="date"><Input name="date" type="date" /></Field>
              <Field label="Saat" name="time"><Input name="time" type="time" /></Field>
              <Field label="Sorumlu" name="assignee">
                <Select name="assignee" defaultValue=""><option value="">Atanmamış</option>{team.map((m) => <option key={m.id} value={m.id}>{m.firstName} {m.lastName}{m.id === ctx.viewer.id ? " (ben)" : ""}</option>)}</Select>
              </Field>
              <Field label="Rezervasyon" name="reservationId" className="sm:col-span-1">
                <Select name="reservationId" defaultValue=""><option value="">Bağımsız görev</option>{upcoming.map((r) => <option key={r.id} value={r.id}>{formatDate(r.startsAt, { day: "numeric", month: "short" })} · {r.title}</option>)}</Select>
              </Field>
              <SubmitButton>Görev ekle</SubmitButton>
              <div className="sm:col-span-3"><FormAlert /></div>
            </ActionForm>
            <nav className="flex flex-wrap gap-2 border-t border-line px-5 py-3 text-sm" aria-label="Görev filtresi">
              {[["", "Tümü"], ["ben", "Bana atananlar"], ...team.filter((m) => m.id !== ctx.viewer.id).map((m) => [m.id, `${m.firstName} ${m.lastName[0]}.`])].map(([k, l]) => (
                <Link key={k || "all"} href={k ? `/isletme/operasyon?kisi=${k}` : "/isletme/operasyon"} className={`rounded-full px-3 py-1 font-medium ${(kisi ?? "") === k ? "bg-brand text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>{l}</Link>
              ))}
            </nav>
            {open.length === 0 ? (
              <EmptyState compact icon="CheckCircle2" title={filter ? "Bu kişiye atanmış açık görev yok" : "Açık görev yok"} text="Etkinlik hazırlıkları için görev ekleyin ve ekibinizden birine atayın; atanan kişiye bildirim gider." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {open.map((t) => (
                  <li key={t.id} className="flex items-center gap-3 py-2.5 text-sm">
                    <form action={toggleBusinessTask}><input type="hidden" name="id" value={t.id} /><button aria-label="Tamamlandı olarak işaretle" className="grid size-5 place-items-center rounded-full border-2 border-brand/60 hover:bg-powder-50" /></form>
                    <span className="min-w-0 flex-1">
                      <span className="font-medium">{t.title}</span>
                      <span className="block text-xs text-muted">
                        {t.assigneeUserId ? <><Icon name="UserRound" className="mr-0.5 inline size-3" />{who.get(t.assigneeUserId) ?? "Eski ekip üyesi"}</> : "Atanmamış"}
                        {t.reservationId && resTitle.get(t.reservationId) ? <> · <Icon name="CalendarCheck" className="mr-0.5 inline size-3" />{resTitle.get(t.reservationId)}</> : null}
                      </span>
                    </span>
                    {t.dueAt && <span className={`text-xs ${t.dueAt < new Date() ? "font-semibold text-red-700" : "text-muted"}`}>{formatDate(t.dueAt, { day: "numeric", month: "short" })} {formatTime(t.dueAt)}</span>}
                    {ctx.role !== "accountant" && <DeleteDialog action={deleteBusinessTask} id={t.id} title="Görevi sil" text={`“${t.title}” görevi listeden kaldırılır.`} />}
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {done.length > 0 && (
            <Card>
              <CardHeader title={`Tamamlananlar (${done.length})`} icon="CheckCircle2" />
              <ul className="divide-y divide-line px-5 pb-3">
                {done.slice(0, 30).map((t) => (
                  <li key={t.id} className="flex items-center gap-3 py-2 text-sm text-muted">
                    <form action={toggleBusinessTask}><input type="hidden" name="id" value={t.id} /><button aria-label="Yeniden aç" className="grid size-5 place-items-center rounded-full bg-success text-white"><Icon name="Check" className="size-3" /></button></form>
                    <span className="min-w-0 flex-1 line-through">{t.title}</span>
                    {ctx.role !== "accountant" && <DeleteDialog action={deleteBusinessTask} id={t.id} title="Görevi sil" text={`“${t.title}” görevi listeden kaldırılır.`} />}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
        <div className="space-y-5">
          <Card>
            <CardHeader title={`Ekip (${team.length})`} icon="Users" />
            <ul className="space-y-3 px-5 pb-4">
              {team.map((m) => (
                <li key={m.id} className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-powder text-sm font-semibold text-brand">{m.firstName[0]}{m.lastName[0]}</span>
                  <span className="min-w-0 flex-1 text-sm"><span className="block truncate font-medium">{m.firstName} {m.lastName}</span><span className="text-muted">{m.title ?? BUSINESS_ROLE_LABELS[m.role]} · {openCount(m.id)} açık görev</span></span>
                  {ctx.role === "owner" && m.role !== "owner" && (
                    <div className="flex items-center gap-1">
                      <form action={setTeamMemberRole} className="flex items-center gap-1">
                        <input type="hidden" name="userId" value={m.id} />
                        <select name="role" defaultValue={m.role} aria-label={`${m.firstName} rolü`} className="rounded-lg border border-line bg-white px-1.5 py-1 text-xs">
                          {(["manager", "staff", "accountant"] as const).map((r) => <option key={r} value={r}>{BUSINESS_ROLE_LABELS[r]}</option>)}
                        </select>
                        <button className="rounded-lg px-1.5 py-1 text-xs font-semibold text-brand hover:bg-brand-50">Kaydet</button>
                      </form>
                      <form action={removeTeamMember}>
                        <input type="hidden" name="userId" value={m.id} />
                        <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${m.firstName} ${m.lastName} ekipten çıkar`} title="Ekipten çıkar"><Icon name="Trash2" className="size-4" /></button>
                      </form>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            {invites.length > 0 && (
              <div className="border-t border-line px-5 py-3">
                <p className="text-xs font-semibold text-muted uppercase">Bekleyen davetler</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {invites.map((i) => (
                    <li key={i.id} className="flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate">{i.email} <span className="text-xs text-muted">· {BUSINESS_ROLE_LABELS[i.role]} · {formatDate(i.expiresAt, { day: "numeric", month: "short" })} tarihine kadar</span></span>
                      {canManage && <form action={revokeTeamInvite}><input type="hidden" name="id" value={i.id} /><button className="text-xs font-semibold text-red-700 hover:underline">İptal</button></form>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {canManage && (
              <div className="border-t border-line px-5 py-4">
                <p className="mb-2 text-sm font-semibold text-ink">Ekibe kişi davet et</p>
                <ActionForm action={inviteTeamMember} resetOnSuccess className="grid gap-2">
                  <Field label="E-posta" name="email"><Input name="email" type="email" placeholder="personel@firmaniz.com" required /></Field>
                  <div className="grid grid-cols-2 gap-2">
                    <Field label="Rol" name="role"><Select name="role" defaultValue="staff">{(ctx.role === "owner" ? (["staff", "manager", "accountant"] as const) : (["staff", "accountant"] as const)).map((r) => <option key={r} value={r}>{BUSINESS_ROLE_LABELS[r]}</option>)}</Select></Field>
                    <Field label="Unvan" name="title" hint="isteğe bağlı"><Input name="title" placeholder="ör. Fotoğrafçı" /></Field>
                  </div>
                  <FormAlert />
                  <CopyableResult field="link" label="Davet bağlantısı" />
                  <SubmitButton>Davet gönder</SubmitButton>
                </ActionForm>
                <p className="mt-2 text-xs text-muted">Bağlantı 7 gün geçerlidir. Personel takvim, görev ve mesajları; muhasebe finans ve raporları görür.</p>
              </div>
            )}
          </Card>
          <Card className="p-5 text-sm text-muted">
            <p className="font-semibold text-ink">Düğün günü operasyonu</p>
            <p className="mt-1">Rezervasyonu onaylı çiftler düğün günü programlarında size adım atadığında, saatleriyle birlikte bu sayfanın en üstünde görünür. Görevleri rezervasyonla ilişkilendirerek ekibinize dağıtabilirsiniz.</p>
            <Link href="/isletme/takvim" className="mt-2 inline-flex items-center gap-1 font-medium text-brand hover:underline">Takvime git <Icon name="ArrowRight" className="size-3.5" /></Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
