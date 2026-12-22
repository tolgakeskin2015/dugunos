import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/dates";
import type { StepState } from "@/lib/job-sheets";
import { setJobStep } from "@/server/actions/job-sheets";

const short = (d: string) => formatDate(d, { day: "numeric", month: "short" });

export function StepButton({ id, step, to, children, className, label }: { id: string; step: string; to: "done" | "skip" | "open"; children: React.ReactNode; className?: string; label?: string }) {
  return (
    <form action={setJobStep} className="contents">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="step" value={step} />
      <input type="hidden" name="to" value={to} />
      <button className={className} aria-label={label}>{children}</button>
    </form>
  );
}

/** Rezervasyondaki iş adımları: işaretle, geri al ya da "gerekmiyor" de. */
export function JobSteps({ id, states, canEdit }: { id: string; states: StepState[]; canEdit: boolean }) {
  return (
    <ol className="space-y-1 px-5 pb-5">
      {states.map((x) => {
        const closed = !!x.done || x.skipped;
        const mark = (
          <span className={cn("grid size-7 shrink-0 place-items-center rounded-full border-2", x.done ? "border-success bg-success text-white" : x.skipped ? "border-line bg-stone-100 text-muted" : x.late ? "border-red-300 text-red-700" : "border-line text-muted")}>
            <Icon name={x.skipped ? "X" : "Check"} className={cn("size-4", !closed && "opacity-30")} />
          </span>
        );
        return (
          <li key={x.key} className="flex items-center gap-3 py-1.5 text-sm">
            {canEdit ? <StepButton id={id} step={x.key} to={closed ? "open" : "done"} label={closed ? `${x.label}: geri al` : `${x.label}: tamamlandı`}>{mark}</StepButton> : mark}
            <span className="min-w-0 flex-1">
              <span className={cn("block font-medium", x.skipped ? "text-muted line-through" : "text-ink")}>{x.label}</span>
              <span className={cn("block text-xs", x.late ? "font-semibold text-red-700" : "text-muted")}>{x.done ? `${short(x.done)} tamamlandı` : x.skipped ? "Bu işte gerekmiyor" : x.late ? `Gecikti, hedef ${short(x.due)}` : `Hedef ${short(x.due)}`}</span>
            </span>
            {canEdit && !closed && <StepButton id={id} step={x.key} to="skip" className="shrink-0 text-xs font-semibold text-muted hover:text-brand">Gerekmiyor</StepButton>}
          </li>
        );
      })}
    </ol>
  );
}
