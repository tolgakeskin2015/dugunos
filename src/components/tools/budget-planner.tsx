"use client";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { BUDGET_GROUPS, defaultLines, formatMoney, parseAmount, summarize, type BudgetLine } from "@/content/araclar/butce";
import { inputClass, Label } from "@/components/ui/form";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const KEY = "dugunos-butce-planlayici-v1";

type Saved = { budget: number; lines: BudgetLine[] };

function loadSaved(): Saved | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Saved;
    const lines = Array.isArray(s.lines) ? s.lines.filter((l) => typeof l?.label === "string" && typeof l?.amount === "number" && typeof l?.id === "string") : null;
    return { budget: typeof s.budget === "number" ? s.budget : 0, lines: lines ?? defaultLines() };
  } catch {
    return null;
  }
}

const noop = () => () => {};

/** Kayıt tarayıcıda tutulduğu için planlayıcı yalnızca istemcide açılır. */
export function BudgetPlanner() {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return <div className="h-96 animate-pulse rounded-2xl border border-line bg-white" aria-hidden />;
  return <Planner />;
}

function Planner() {
  const [initial] = useState(loadSaved);
  const [budget, setBudget] = useState(initial?.budget ?? 0);
  const [lines, setLines] = useState<BudgetLine[]>(initial?.lines ?? defaultLines());
  const [newLabel, setNewLabel] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ budget, lines } satisfies Saved));
    } catch {
      /* depolama kapalı olabilir */
    }
  }, [budget, lines]);

  const sum = useMemo(() => summarize(lines, budget), [lines, budget]);
  const groups = [...BUDGET_GROUPS.map((g) => g.group), ...new Set(lines.map((l) => l.group).filter((g) => !BUDGET_GROUPS.some((b) => b.group === g)))];
  const usedRatio = budget > 0 ? Math.min(1, sum.planned / budget) : 0;

  const setAmount = (id: string, raw: string) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, amount: parseAmount(raw) } : l)));
  const remove = (id: string) => setLines((ls) => ls.filter((l) => l.id !== id));
  const add = () => {
    const label = newLabel.trim().slice(0, 60);
    if (!label) return;
    setLines((ls) => [...ls, { id: `ozel-${Date.now()}`, group: "Diğer", label, amount: 0 }]);
    setNewLabel("");
  };
  const reset = () => {
    setLines(defaultLines());
    setBudget(0);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-5">
        <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
          <Label htmlFor="toplam-butce" hint="(isteğe bağlı)">
            Toplam bütçeniz
          </Label>
          <input id="toplam-butce" inputMode="numeric" placeholder="Tutar girin" value={budget ? budget.toLocaleString("tr-TR") : ""} onChange={(e) => setBudget(parseAmount(e.target.value))} className={cn(inputClass, "max-w-xs")} />
        </div>
        {groups.map((g) => {
          const items = lines.filter((l) => l.group === g);
          if (items.length === 0) return null;
          return (
            <section key={g} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
              <h2 className="mb-3 font-semibold text-plum">{g}</h2>
              <ul className="divide-y divide-line">
                {items.map((l) => (
                  <li key={l.id} className="flex items-center gap-3 py-2">
                    <label htmlFor={`kalem-${l.id}`} className="flex-1 text-[15px] text-ink">
                      {l.label}
                    </label>
                    <input id={`kalem-${l.id}`} inputMode="numeric" placeholder="Tahmini tutar" value={l.amount ? l.amount.toLocaleString("tr-TR") : ""} onChange={(e) => setAmount(l.id, e.target.value)} className={cn(inputClass, "w-36 text-right sm:w-44")} />
                    <button type="button" onClick={() => remove(l.id)} aria-label={`${l.label} kalemini kaldır`} className="rounded-full px-2 text-lg text-muted hover:text-brand">
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <div className="flex flex-wrap items-end gap-2 rounded-2xl border border-dashed border-line bg-white p-5">
          <div className="flex-1">
            <Label htmlFor="yeni-kalem">Kendi kaleminizi ekleyin</Label>
            <input id="yeni-kalem" value={newLabel} maxLength={60} onChange={(e) => setNewLabel(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="Örneğin: Kuaför bahşişleri" className={inputClass} />
          </div>
          <button type="button" onClick={add} className={buttonClass("outline")}>
            Ekle
          </button>
        </div>
      </div>
      <aside className="h-fit space-y-4 rounded-2xl border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-24">
        <h2 className="font-semibold text-plum">Özet</h2>
        <dl className="space-y-2 text-[15px]">
          <div className="flex justify-between gap-3"><dt className="text-muted">Planlanan toplam</dt><dd className="font-semibold text-ink">{formatMoney(sum.planned)}</dd></div>
          {budget > 0 && (
            <>
              <div className="flex justify-between gap-3"><dt className="text-muted">Toplam bütçe</dt><dd className="text-ink">{formatMoney(budget)}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-muted">{sum.over ? "Bütçe aşımı" : "Kalan"}</dt><dd className={cn("font-semibold", sum.over ? "text-red-700" : "text-success")}>{formatMoney(Math.abs(sum.remaining))}</dd></div>
            </>
          )}
        </dl>
        {budget > 0 && (
          <div className="h-2 overflow-hidden rounded-full bg-powder-50" role="presentation">
            <div className={cn("h-full rounded-full", sum.over ? "bg-red-600" : "bg-brand")} style={{ width: `${usedRatio * 100}%` }} />
          </div>
        )}
        <ul className="space-y-1 border-t border-line pt-3 text-sm">
          {sum.byGroup.filter((g) => g.total > 0).map((g) => (
            <li key={g.group} className="flex justify-between gap-3"><span className="text-muted">{g.group}</span><span className="text-ink">{formatMoney(g.total)}</span></li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 border-t border-line pt-3">
          <button type="button" onClick={() => window.print()} className={buttonClass("soft", "sm")}>
            Yazdır
          </button>
          <button type="button" onClick={reset} className={buttonClass("ghost", "sm")}>
            Sıfırla
          </button>
        </div>
        <p className="text-xs text-muted">Tutarlar yalnızca bu tarayıcıda saklanır. Gerçek fiyatlar için firmalardan teklif alın.</p>
      </aside>
    </div>
  );
}
