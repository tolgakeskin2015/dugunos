import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { PlannerChecklist, PlannerItemForm, PlannerRow } from "@/components/couple-tools/planner";
import { Card, CardHeader } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/charts";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { HONEYMOON_CHECKLIST, HONEYMOON_GROUPS, HONEYMOON_STATUS, plannerTotals, type PlannerData } from "@/lib/planner";
import { saveHoneymoonInfo } from "@/server/actions/planner";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Balayı Planım" };

const daysBetween = (a: string, b: string) => Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 86400_000);

export default async function HoneymoonPage() {
  const ctx = await requireCouple("honeymoon");
  const projectId = ctx.projectId!;
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const [row] = await db.select().from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, projectId), eq(s.coupleToolData.key, "honeymoon")));
  const data = (row?.data ?? {}) as PlannerData;
  const items = data.items ?? [];
  const info = data.info ?? {};
  const checks = data.checks ?? {};
  const budget = typeof info.budget === "number" ? info.budget : null;
  const totals = plannerTotals(items, ["paid"]);
  const today = todayISO();
  const start = typeof info.startDate === "string" ? info.startDate : null;
  const end = typeof info.endDate === "string" ? info.endDate : null;
  const countdown = start && start >= today ? daysBetween(today, start) : null;
  const doneChecks = HONEYMOON_CHECKLIST.filter((c) => checks[c.key]).length;
  const groups = Object.keys(HONEYMOON_GROUPS) as (keyof typeof HONEYMOON_GROUPS)[];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Balayı Planım</h1>
          <p className="mt-1 text-sm text-muted">Rotanızı, uçuş ve otel rezervasyonlarınızı, bütçenizi ve yolculuk öncesi hazırlıklarınızı tek yerde toplayın. Eşinizle birlikte düzenleyebilirsiniz.</p>
        </div>
        <Link href="/kategori/balayi-ve-seyahat" className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"><Icon name="Store" className="size-4" />Balayı firmalarını incele</Link>
      </div>

      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        <Card className="p-4">
          <p className="text-xs text-muted">Rota</p>
          <p className="mt-1 truncate text-lg font-bold text-ink">{(info.destination as string) || "Henüz seçilmedi"}</p>
          <p className="text-xs text-muted">{start ? `${formatDate(start, { day: "numeric", month: "short" })}${end ? ` – ${formatDate(end, { day: "numeric", month: "short", year: "numeric" })}` : ""}` : "Tarih eklenmedi"}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">Yola çıkmaya</p>
          <p className="mt-1 text-lg font-bold text-ink">{countdown !== null ? (countdown === 0 ? "Bugün!" : `${countdown} gün`) : start ? "Tamamlandı" : "—"}</p>
          <p className="text-xs text-muted">{start && end ? `${daysBetween(start, end)} gece` : "Gidiş ve dönüş tarihini ekleyin"}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">Planlanan harcama</p>
          <p className="mt-1 text-lg font-bold text-ink">{formatTRY(totals.total)}</p>
          <p className="text-xs text-muted">{budget ? `Bütçe ${formatTRY(budget)}${totals.total > budget ? " · aşıldı" : ` · kalan ${formatTRY(budget - totals.total)}`}` : "Bütçe belirlemediniz"}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">Hazırlık</p>
          <p className="mt-1 text-lg font-bold text-ink">{doneChecks}/{HONEYMOON_CHECKLIST.length}</p>
          <ProgressBar value={(doneChecks / HONEYMOON_CHECKLIST.length) * 100} className="mt-1 h-2" />
        </Card>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5">
          {canEdit && (
            <Card>
              <CardHeader title="Rezervasyon veya plan ekle" icon="PlusCircle" />
              <div className="px-5 pb-5">
                <PlannerItemForm plannerKey="honeymoon" groups={HONEYMOON_GROUPS} groupLabel="Tür" statuses={HONEYMOON_STATUS} dateLabel="Tarih" titlePlaceholder="ör. İstanbul – Bodrum uçuşu, 5 gece otel" />
              </div>
            </Card>
          )}
          {items.length === 0 ? (
            <Card><EmptyState icon="Plane" title="Balayı planınız boş" text="Uçuş, otel, transfer ve turları ekleyin; her birinin tarihi, tutarı ve durumu (araştırılıyor, rezerve edildi, ödendi) burada görünür." /></Card>
          ) : (
            groups.map((g) => {
              const list = items.filter((i) => i.group === g).sort((a, b) => (a.date ?? "9").localeCompare(b.date ?? "9"));
              if (!list.length) return null;
              return (
                <Card key={g}>
                  <CardHeader title={`${HONEYMOON_GROUPS[g].label} (${list.length})`} icon={HONEYMOON_GROUPS[g].icon} />
                  <ul className="divide-y divide-line px-5 pb-2">
                    {list.map((it) => (
                      <PlannerRow
                        key={it.id}
                        plannerKey="honeymoon"
                        item={it}
                        statuses={HONEYMOON_STATUS}
                        canEdit={canEdit}
                        editForm={<PlannerItemForm plannerKey="honeymoon" item={it} groups={HONEYMOON_GROUPS} groupLabel="Tür" statuses={HONEYMOON_STATUS} dateLabel="Tarih" titlePlaceholder="" submitLabel="Kaydet" />}
                      />
                    ))}
                  </ul>
                </Card>
              );
            })
          )}
        </div>

        <div className="space-y-5">
          <Card>
            <CardHeader title="Rota ve bütçe" icon="Map" />
            {canEdit ? (
              <ActionForm action={saveHoneymoonInfo} className="grid grid-cols-2 gap-3 px-5 pb-5">
                <Field label="Nereye?" name="destination" className="col-span-2"><Input name="destination" maxLength={120} defaultValue={(info.destination as string) ?? ""} placeholder="ör. Kapadokya + Bodrum" /></Field>
                <Field label="Gidiş" name="startDate"><Input name="startDate" type="date" defaultValue={start ?? ""} /></Field>
                <Field label="Dönüş" name="endDate"><Input name="endDate" type="date" defaultValue={end ?? ""} /></Field>
                <Field label="Balayı bütçesi (₺)" name="budget" className="col-span-2"><Input name="budget" inputMode="decimal" defaultValue={budget ? String(budget / 100) : ""} placeholder="ör. 120.000" /></Field>
                <div className="col-span-2 flex items-center gap-3"><SubmitButton size="sm">Kaydet</SubmitButton><FormAlert /></div>
              </ActionForm>
            ) : (
              <p className="px-5 pb-5 text-sm text-muted">Rota ve bütçeyi çift düzenleyebilir.</p>
            )}
          </Card>
          <Card>
            <CardHeader title="Yolculuk öncesi hazırlık" icon="ListChecks" />
            <div className="px-5 pb-3"><PlannerChecklist plannerKey="honeymoon" items={HONEYMOON_CHECKLIST} checks={checks} canEdit={canEdit} /></div>
          </Card>
          <Card className="p-5 text-sm">
            <p className="font-semibold text-ink">Rota fikri mi arıyorsunuz?</p>
            <ul className="mt-2 space-y-1.5">
              {[["yurt-ici-balayi-rotalari", "Yurt içi balayı rotaları"], ["yurt-disi-balayi-planlama", "Yurt dışı balayı planlama"], ["balayi-valizi-listesi", "Balayı valizi listesi"]].map(([slug, label]) => (
                <li key={slug}><Link href={`/rehber/${slug}`} className="inline-flex items-center gap-1 font-medium text-brand hover:underline"><Icon name="ArrowRight" className="size-3.5" />{label}</Link></li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
