import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/charts";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate, relativeDue } from "@/lib/dates";
import { addTask, deleteTask, toggleTask } from "@/server/actions/couple";
import { requireCouple } from "@/server/authz";
import { getTasks, readiness } from "@/server/queries/couple";

export const metadata = { title: "Planlama Adımları" };

export default async function TasksPage() {
  const base = await requireCouple("tasks");
  const ctx = { ...base, projectId: base.projectId! };
  const tasks = await getTasks(ctx);
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const open = tasks.filter((t) => t.status !== "done");
  const done = tasks.filter((t) => t.status === "done");
  const pct = readiness(tasks);
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <h1 className="font-serif text-3xl font-semibold text-plum">Planlama Adımları</h1>
      <Card className="p-5">
        <div className="flex items-baseline justify-between">
          <span className="font-semibold">Hazırlık durumunuz</span>
          <span className="text-2xl font-bold text-brand">%{pct}</span>
        </div>
        <ProgressBar value={pct} className="mt-2" />
      </Card>
      {canEdit && (
        <Card className="p-5">
          <ActionForm action={addTask} resetOnSuccess className="grid gap-3 sm:grid-cols-[1fr_180px_auto] sm:items-end">
            <Field label="Yeni adım" name="title">
              <Input name="title" placeholder="Örn. Nikâh şekeri siparişi" required />
            </Field>
            <Field label="Tarih" name="dueDate">
              <Input name="dueDate" type="date" />
            </Field>
            <SubmitButton>Ekle</SubmitButton>
            <label className="flex items-center gap-2 text-sm text-muted sm:col-span-3">
              <input type="checkbox" name="private" className="size-4 accent-[#A82D60]" /> Yalnızca ben göreyim (ör. sürpriz hazırlık)
            </label>
            <div className="sm:col-span-3"><FormAlert /></div>
          </ActionForm>
        </Card>
      )}
      <Card>
        <CardHeader title={`Yapılacaklar (${open.length})`} icon="ListChecks" />
        {open.length === 0 ? (
          <EmptyState compact icon="CheckCircle2" title="Tüm adımlar tamamlandı" />
        ) : (
          <TaskList tasks={open} canEdit={canEdit} />
        )}
      </Card>
      {done.length > 0 && (
        <Card>
          <CardHeader title={`Tamamlananlar (${done.length})`} icon="CheckCircle2" />
          <TaskList tasks={done} canEdit={canEdit} />
        </Card>
      )}
    </div>
  );
}

function TaskList({ tasks, canEdit }: { tasks: Awaited<ReturnType<typeof getTasks>>; canEdit: boolean }) {
  return (
    <ul className="divide-y divide-line px-5 pb-2">
      {tasks.map((t) => {
        const rel = t.status === "done" ? null : relativeDue(t.dueDate);
        return (
          <li key={t.id} className="flex items-center gap-3 py-3">
            {canEdit ? (
              <form action={toggleTask}>
                <input type="hidden" name="id" value={t.id} />
                <button aria-label="Durumu değiştir" className="grid">
                  <Icon name={t.status === "done" ? "CheckCircle2" : "Circle"} className={`size-6 ${t.status === "done" ? "text-success" : "text-brand"}`} />
                </button>
              </form>
            ) : (
              <Icon name={t.status === "done" ? "CheckCircle2" : "Circle"} className="size-6 text-brand" />
            )}
            <span className="flex-1">
              <span className={t.status === "done" ? "text-muted line-through" : "text-ink"}>{t.title}</span>
              {t.visibility === "private" && <Badge tone="neutral" className="ml-2">Yalnızca siz</Badge>}
              {t.dueDate && <span className="block text-xs text-muted">{formatDate(t.dueDate)}</span>}
            </span>
            {rel && <Badge tone={rel.tone}>{rel.label}</Badge>}
            {canEdit && (
              <form action={deleteTask}>
                <input type="hidden" name="id" value={t.id} />
                <button aria-label="Adımı sil" className="grid size-8 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700">
                  <Icon name="Trash2" className="size-4" />
                </button>
              </form>
            )}
          </li>
        );
      })}
    </ul>
  );
}
