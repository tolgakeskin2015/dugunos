import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import type { PlannerItem, PlannerKey } from "@/lib/planner";
import { savePlannerItem, setPlannerItemStatus, togglePlannerCheck } from "@/server/actions/planner";

type Opt = Record<string, { label: string; tone?: string; icon?: string }>;

/** Plan kalemi formu: ekleme ve düzenleme (sunucu bileşeni, istemci JS gerekmez). */
export function PlannerItemForm({
  plannerKey,
  item,
  groups,
  groupLabel,
  groupPlaceholder,
  statuses,
  dateLabel,
  titlePlaceholder,
  withMeasure = false,
  withPriority = false,
  submitLabel = "Ekle",
  defaultGroup,
}: {
  plannerKey: PlannerKey;
  item?: PlannerItem;
  groups?: Opt;
  groupLabel: string;
  groupPlaceholder?: string;
  statuses: Opt;
  dateLabel: string;
  titlePlaceholder: string;
  withMeasure?: boolean;
  withPriority?: boolean;
  submitLabel?: string;
  defaultGroup?: string;
}) {
  return (
    <ActionForm action={savePlannerItem} resetOnSuccess={!item} className="grid grid-cols-1 gap-3 sm:grid-cols-6">
      <input type="hidden" name="key" value={plannerKey} />
      <input type="hidden" name="id" value={item?.id ?? ""} />
      <Field label="Ad" name="title" className="sm:col-span-3"><Input name="title" maxLength={160} required defaultValue={item?.title ?? ""} placeholder={titlePlaceholder} /></Field>
      <Field label={groupLabel} name="group" className="sm:col-span-3">
        {groups ? (
          <Select name="group" defaultValue={item?.group ?? defaultGroup ?? Object.keys(groups)[0]}>{Object.entries(groups).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select>
        ) : (
          <Input name="group" maxLength={80} required defaultValue={item?.group ?? ""} placeholder={groupPlaceholder} />
        )}
      </Field>
      <Field label={dateLabel} name="date" className="sm:col-span-2"><Input name="date" type="date" defaultValue={item?.date ?? ""} /></Field>
      <Field label="Tutar (₺)" name="amount" className="sm:col-span-2"><Input name="amount" inputMode="decimal" defaultValue={item?.amount ? String(item.amount / 100) : ""} placeholder="isteğe bağlı" /></Field>
      <Field label="Durum" name="status" className="sm:col-span-2">
        <Select name="status" defaultValue={item?.status ?? Object.keys(statuses)[0]}>{Object.entries(statuses).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select>
      </Field>
      {withMeasure && <Field label="Ölçü / model" name="measure" className="sm:col-span-2"><Input name="measure" maxLength={60} defaultValue={item?.measure ?? ""} placeholder="ör. 220 × 95 cm" /></Field>}
      {withPriority && (
        <Field label="Öncelik" name="priority" className="sm:col-span-2">
          <Select name="priority" defaultValue={item?.priority ?? "must"}><option value="must">Hemen gerekli</option><option value="nice">Sonra da olur</option></Select>
        </Field>
      )}
      <Field label="Not" name="note" className={withMeasure || withPriority ? "sm:col-span-2" : "sm:col-span-6"}><Input name="note" maxLength={500} defaultValue={item?.note ?? ""} placeholder="Rezervasyon no, bağlantı, renk…" /></Field>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-6"><SubmitButton size="sm">{submitLabel}</SubmitButton><FormAlert /></div>
    </ActionForm>
  );
}

/** Kalem satırı: durum değiştirme, düzenleme ve silme. */
export function PlannerRow({
  plannerKey,
  item,
  statuses,
  canEdit,
  sub,
  editForm,
  overdue,
}: {
  plannerKey: PlannerKey;
  item: PlannerItem;
  statuses: Opt;
  canEdit: boolean;
  sub?: string;
  editForm?: ReactNode;
  overdue?: boolean;
}) {
  const st = statuses[item.status];
  const keys = Object.keys(statuses);
  const next = keys[(keys.indexOf(item.status) + 1) % keys.length];
  return (
    <li className="py-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 font-medium text-ink">
            {item.title}
            {st && <Badge tone={(st.tone as "brand") ?? "neutral"}>{st.label}</Badge>}
            {item.priority === "nice" && <Badge tone="neutral">Sonra da olur</Badge>}
            {overdue && <Badge tone="danger">Gecikti</Badge>}
          </p>
          <p className="text-xs text-muted">
            {[sub, item.date ? formatDate(item.date, { day: "numeric", month: "short", year: "numeric" }) : null, item.measure, item.note].filter(Boolean).join(" · ")}
          </p>
        </div>
        {item.amount ? <span className="text-sm font-semibold text-ink">{formatTRY(item.amount)}</span> : null}
        {canEdit && (
          <div className="flex items-center gap-1">
            {keys.length > 1 && (
              <form action={setPlannerItemStatus}>
                <input type="hidden" name="key" value={plannerKey} />
                <input type="hidden" name="id" value={item.id} />
                <input type="hidden" name="status" value={next} />
                <button className="rounded-full px-2.5 py-1 text-xs font-semibold text-brand ring-1 ring-brand/30 hover:bg-brand-50" title="Durumu ilerlet">{statuses[next]?.label}</button>
              </form>
            )}
            <form action={setPlannerItemStatus}>
              <input type="hidden" name="key" value={plannerKey} />
              <input type="hidden" name="id" value={item.id} />
              <input type="hidden" name="status" value="__delete" />
              <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${item.title} sil`}><Icon name="Trash2" className="size-4" /></button>
            </form>
          </div>
        )}
      </div>
      {canEdit && editForm && (
        <details className="mt-2 rounded-xl border border-line p-3">
          <summary className="cursor-pointer text-xs text-muted">Düzenle</summary>
          <div className="mt-3">{editForm}</div>
        </details>
      )}
    </li>
  );
}

/** Kontrol listesi (işaretle / geri al). */
export function PlannerChecklist({ plannerKey, items, checks, canEdit }: { plannerKey: PlannerKey; items: readonly { key: string; label: string; detail: string }[]; checks: Record<string, boolean>; canEdit: boolean }) {
  return (
    <ul className="divide-y divide-line">
      {items.map((c) => {
        const done = Boolean(checks[c.key]);
        return (
          <li key={c.key} className="flex items-start gap-3 py-3">
            <form action={togglePlannerCheck}>
              <input type="hidden" name="key" value={plannerKey} />
              <input type="hidden" name="check" value={c.key} />
              <button disabled={!canEdit} aria-label={done ? `${c.label}: geri al` : `${c.label}: tamamlandı`} className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2 ${done ? "border-success bg-success text-white" : "border-line hover:border-brand"} disabled:cursor-default`}>
                {done && <Icon name="Check" className="size-3.5" strokeWidth={3} />}
              </button>
            </form>
            <div className="min-w-0">
              <p className={`text-sm font-medium ${done ? "text-muted line-through" : "text-ink"}`}>{c.label}</p>
              <p className="text-xs text-muted">{c.detail}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
