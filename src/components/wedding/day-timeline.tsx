import type { ReactNode } from "react";
import { formatDate } from "@/lib/dates";
import { sortPlan } from "@/lib/day-plan";

export type DayItem = { id: string; day: string | null; startTime: string; endTime: string | null; title: string; location: string | null; responsible: string | null; notes: string | null; businessId: string | null; businessName: string | null };

/** Düğün günü akışı: güne göre gruplanmış dikey zaman çizelgesi. actions her maddenin sağına eklenir (panelde). */
export function DayTimeline({ items, weddingDate, actions, highlight }: { items: DayItem[]; weddingDate: string | null; actions?: (i: DayItem) => ReactNode; highlight?: Set<string> }) {
  const sorted = sortPlan(items, weddingDate);
  const days = [...new Set(sorted.map((i) => i.day ?? weddingDate ?? ""))];
  return (
    <div className="space-y-6">
      {days.map((d) => (
        <section key={d || "gun"}>
          {(days.length > 1 || d) && <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">{d ? formatDate(d, { weekday: "long", day: "numeric", month: "long" }) : "Düğün günü"}</h3>}
          <ol className="relative space-y-3 border-l-2 border-powder pl-5">
            {sorted.filter((i) => (i.day ?? weddingDate ?? "") === d).map((i) => (
              <li key={i.id} className="relative">
                <span aria-hidden className="absolute -left-[27px] top-1.5 size-3 rounded-full bg-brand ring-4 ring-white" />
                <div className={`flex flex-wrap items-start justify-between gap-2 rounded-xl bg-white p-3 ring-1 ${highlight?.has(i.id) ? "ring-[#E9A23B]" : "ring-line"}`}>
                  <div className="min-w-0">
                    <p className="font-semibold text-ink"><span className="mr-2 tabular-nums text-brand">{i.startTime}{i.endTime ? `–${i.endTime}` : ""}</span>{i.title}</p>
                    <p className="text-sm text-muted">
                      {[i.location, i.responsible && `Sorumlu: ${i.responsible}`, i.businessName && `Firma: ${i.businessName}`].filter(Boolean).join(" · ")}
                    </p>
                    {i.notes && <p className="mt-1 whitespace-pre-line text-sm text-ink/80">{i.notes}</p>}
                    {highlight?.has(i.id) && <p className="mt-1 text-xs font-medium text-amber-700">Bu firmaya aynı saatlerde başka bir görev de verilmiş.</p>}
                  </div>
                  {actions?.(i)}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
