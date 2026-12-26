import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { PlannerChecklist, PlannerItemForm, PlannerRow } from "@/components/couple-tools/planner";
import { Card, CardHeader } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/charts";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatTRY } from "@/lib/money";
import { HOME_CHECKLIST, HOME_ROOMS, HOME_STATUS, plannerTotals, type HomeRoom, type PlannerData } from "@/lib/planner";
import { addHomeSuggestions, saveHomeInfo } from "@/server/actions/planner";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Ev Kurma Merkezim" };

export default async function HomeSetupPage({ searchParams }: { searchParams: Promise<{ oda?: string }> }) {
  const ctx = await requireCouple("trousseau");
  const projectId = ctx.projectId!;
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const { oda } = await searchParams;
  const [row] = await db.select().from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, projectId), eq(s.coupleToolData.key, "home")));
  const data = (row?.data ?? {}) as PlannerData;
  const items = data.items ?? [];
  const info = data.info ?? {};
  const checks = data.checks ?? {};
  const rooms = Object.keys(HOME_ROOMS) as HomeRoom[];
  const active: HomeRoom = rooms.includes(oda as HomeRoom) ? (oda as HomeRoom) : rooms[0];
  const totals = plannerTotals(items, ["done"]);
  const budget = typeof info.budget === "number" ? info.budget : null;
  const doneCount = items.filter((i) => i.status === "done").length;
  const doneChecks = HOME_CHECKLIST.filter((c) => checks[c.key]).length;
  const list = items.filter((i) => i.group === active).sort((a, b) => (a.priority === "nice" ? 1 : 0) - (b.priority === "nice" ? 1 : 0));
  const measure = info[`m_${active}`];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Ev Kurma Merkezim</h1>
          <p className="mt-1 text-sm text-muted">Yeni evinizi oda oda planlayın: ölçüleri not edin, mobilya ve beyaz eşyaları bütçeyle takip edin, taşınma ve abonelik işlerini unutmayın. Küçük ev tekstili ve mutfak eşyaları için <Link href="/panel/ceyiz" className="text-brand hover:underline">Çeyiz Listem</Link>&apos;i kullanın.</p>
        </div>
      </div>

      <div className="stat-grid grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs text-muted">Alınanlar</p>
          <p className="mt-1 text-lg font-bold text-ink">{doneCount} / {items.length}</p>
          <ProgressBar value={items.length ? (doneCount / items.length) * 100 : 0} className="mt-1 h-2" />
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">Harcanan / planlanan</p>
          <p className="mt-1 text-lg font-bold text-ink">{formatTRY(totals.done)} <span className="text-sm font-normal text-muted">/ {formatTRY(totals.total)}</span></p>
          <p className="text-xs text-muted">{budget ? `Ev bütçesi ${formatTRY(budget)}${totals.total > budget ? " · aşıldı" : ` · kalan ${formatTRY(budget - totals.total)}`}` : "Ev bütçesi belirlemediniz"}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">Taşınma işleri</p>
          <p className="mt-1 text-lg font-bold text-ink">{doneChecks} / {HOME_CHECKLIST.length}</p>
          <ProgressBar value={(doneChecks / HOME_CHECKLIST.length) * 100} className="mt-1 h-2" />
        </Card>
      </div>

      <nav className="flex flex-wrap gap-2" aria-label="Odalar">
        {rooms.map((r) => {
          const n = items.filter((i) => i.group === r).length;
          return (
            <Link key={r} href={`/panel/ev-kurma?oda=${r}`} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium ${active === r ? "bg-brand text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>
              <Icon name={HOME_ROOMS[r].icon} className="size-4" />{HOME_ROOMS[r].label}{n ? ` (${n})` : ""}
            </Link>
          );
        })}
      </nav>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5">
          <Card>
            <CardHeader title={HOME_ROOMS[active].label} icon={HOME_ROOMS[active].icon} />
            {measure ? <p className="-mt-1 px-5 text-sm text-muted"><Icon name="LayoutGrid" className="mr-1 inline size-4" />Oda ölçüsü: <strong className="text-ink">{String(measure)}</strong></p> : null}
            {list.length === 0 ? (
              <div className="px-5 pt-2 pb-5 text-sm text-muted">
                <p>Bu odada henüz eşya yok.</p>
                {canEdit && (
                  <form action={addHomeSuggestions} className="mt-3">
                    <input type="hidden" name="room" value={active} />
                    <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"><Icon name="Sparkles" className="size-4" />Önerilen listeyle başla</button>
                  </form>
                )}
              </div>
            ) : (
              <ul className="divide-y divide-line px-5 pb-2">
                {list.map((it) => (
                  <PlannerRow
                    key={it.id}
                    plannerKey="home"
                    item={it}
                    statuses={HOME_STATUS}
                    canEdit={canEdit}
                    editForm={<PlannerItemForm plannerKey="home" item={it} groups={HOME_ROOMS} groupLabel="Oda" statuses={HOME_STATUS} dateLabel="Teslim / alım tarihi" titlePlaceholder="" withMeasure withPriority submitLabel="Kaydet" />}
                  />
                ))}
              </ul>
            )}
          </Card>
          {canEdit && (
            <Card>
              <CardHeader title="Eşya ekle" icon="PlusCircle" />
              <div className="px-5 pb-5">
                <PlannerItemForm key={active} plannerKey="home" item={undefined} defaultGroup={active} groups={HOME_ROOMS} groupLabel="Oda" statuses={HOME_STATUS} dateLabel="Teslim / alım tarihi" titlePlaceholder="ör. Köşe koltuk" withMeasure withPriority />
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Oda ölçüleri ve bütçe" icon="LayoutGrid" />
            {canEdit ? (
              <ActionForm action={saveHomeInfo} className="grid grid-cols-2 gap-3 px-5 pb-5">
                {rooms.map((r) => (
                  <Field key={r} label={HOME_ROOMS[r].label} name={`m_${r}`}><Input name={`m_${r}`} maxLength={60} defaultValue={(info[`m_${r}`] as string) ?? ""} placeholder="ör. 4,2 × 5,1 m" /></Field>
                ))}
                <Field label="Ev kurma bütçesi (₺)" name="budget" className="col-span-2"><Input name="budget" inputMode="decimal" defaultValue={budget ? String(budget / 100) : ""} placeholder="ör. 400.000" /></Field>
                <div className="col-span-2 flex items-center gap-3"><SubmitButton size="sm">Kaydet</SubmitButton><FormAlert /></div>
              </ActionForm>
            ) : (
              <p className="px-5 pb-5 text-sm text-muted">Ölçüleri çift düzenleyebilir.</p>
            )}
            <p className="border-t border-line px-5 py-3 text-xs text-muted">Mobilya almadan önce kapı ve asansör genişliğini de ölçün; büyük parçalar çoğu zaman buradan geçmez.</p>
          </Card>
          <Card>
            <CardHeader title="Taşınma ve abonelikler" icon="ListChecks" />
            <div className="px-5 pb-3"><PlannerChecklist plannerKey="home" items={HOME_CHECKLIST} checks={checks} canEdit={canEdit} /></div>
          </Card>
        </div>
      </div>
    </div>
  );
}
