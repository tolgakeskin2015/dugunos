import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate, formatTime } from "@/lib/dates";
import { BUSINESS_ROLE_LABELS } from "@/lib/permissions";
import { addBusinessTask, toggleBusinessTask } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";
import { getBusinessTasks } from "@/server/queries/business";
import { listBusinessDayTasks } from "@/server/queries/day-plan";

export const metadata = { title: "Operasyon & Görevler" };

export default async function OperationsPage() {
  const ctx = await requireBusiness();
  const [tasks, team, dayTasks] = await Promise.all([
    getBusinessTasks(ctx.businessId, 200),
    db.select({ id: s.businessMembers.userId, firstName: s.userProfiles.firstName, lastName: s.userProfiles.lastName, role: s.businessMembers.role, title: s.businessMembers.title }).from(s.businessMembers).innerJoin(s.userProfiles, eq(s.userProfiles.userId, s.businessMembers.userId)).where(eq(s.businessMembers.businessId, ctx.businessId)),
    listBusinessDayTasks(ctx.businessId),
  ]);
  const open = tasks.filter((t) => t.status !== "done");
  const done = tasks.filter((t) => t.status === "done");
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Operasyon & Görevler</h1>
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
            <ActionForm action={addBusinessTask} resetOnSuccess className="grid gap-3 px-5 pb-4 sm:grid-cols-[1fr_160px_120px_auto] sm:items-end">
              <Field label="Görev" name="title"><Input name="title" placeholder="Salon çiçek düzenini kontrol et" required /></Field>
              <Field label="Tarih" name="date"><Input name="date" type="date" /></Field>
              <Field label="Saat" name="time"><Input name="time" type="time" /></Field>
              <SubmitButton>Ekle</SubmitButton>
              <div className="sm:col-span-4"><FormAlert /></div>
            </ActionForm>
            {open.length === 0 ? (
              <EmptyState compact icon="CheckCircle2" title="Açık görev yok" text="Etkinlik hazırlıkları için görev ekleyin." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {open.map((t) => (
                  <li key={t.id} className="flex items-center gap-3 py-2.5 text-sm">
                    <form action={toggleBusinessTask}><input type="hidden" name="id" value={t.id} /><button aria-label="Tamamlandı olarak işaretle" className="grid size-5 place-items-center rounded-full border-2 border-brand/60 hover:bg-powder-50" /></form>
                    <span className="font-medium">{t.title}</span>
                    {t.dueAt && <span className={`ml-auto text-xs ${t.dueAt < new Date() ? "font-semibold text-red-700" : "text-muted"}`}>{formatDate(t.dueAt, { day: "numeric", month: "short" })} {formatTime(t.dueAt)}</span>}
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
                    <span className="line-through">{t.title}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
        <div className="space-y-5">
          <Card>
            <CardHeader title={`Ekip (${team.length})`} icon="Users" />
            <ul className="space-y-3 px-5 pb-5">
              {team.map((m) => (
                <li key={m.id} className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-powder text-sm font-semibold text-brand">{m.firstName[0]}{m.lastName[0]}</span>
                  <span className="text-sm"><span className="block font-medium">{m.firstName} {m.lastName}</span><span className="text-muted">{m.title ?? BUSINESS_ROLE_LABELS[m.role]}</span></span>
                </li>
              ))}
            </ul>
            <p className="border-t border-line px-5 py-3 text-xs text-muted"><Icon name="Clock" className="mr-1 inline size-3.5" />Personel daveti, vardiya planı ve görev atama Faz 2&apos;de eklenecek.</p>
          </Card>
          <Card className="p-5 text-sm text-muted">
            <p className="font-semibold text-ink">Düğün günü operasyonu</p>
            <p className="mt-1">Çift ve tüm firmaların aynı ekranda takip ettiği düğün günü akışı (Bekliyor → Hazırlanıyor → Yolda → Teslim edildi) Faz 3 kapsamındadır.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
