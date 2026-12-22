"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { inputClass } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import type { EditorColumn } from "@/lib/editor-columns";

/** Satır eklenip silinebilen küçük tablo. Değer, formla birlikte JSON olarak gider. */
export function RowsEditor({ name, columns, initial, addLabel = "Satır ekle", max = 60 }: { name: string; columns: EditorColumn[]; initial: Record<string, string>[]; addLabel?: string; max?: number }) {
  const empty = () => Object.fromEntries(columns.map((c) => [c.key, c.type === "select" ? (c.options?.[0] ?? "") : ""]));
  const [rows, setRows] = useState(initial.length ? initial : [empty()]);
  const set = (i: number, k: string, v: string) => setRows((r) => r.map((x, n) => (n === i ? { ...x, [k]: v } : x)));
  const grid = { gridTemplateColumns: `${columns.map((c) => (c.type === "time" ? "8rem" : c.type === "select" ? "9rem" : `minmax(0,${c.wide ? 2 : 1}fr)`)).join(" ")} 2.25rem` };
  // Çok sütunlu satırlar tek sıraya sığmaz; etiketli küçük kart olarak dizilir
  const isCard = columns.length > 5 || columns.some((c) => c.type === "date");
  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(rows)} />
      <div className="space-y-2 max-sm:space-y-3">
        {rows.map((r, i) => (
          <div key={i} style={isCard ? undefined : grid} className={isCard ? "relative grid grid-cols-2 items-end gap-3 rounded-xl border border-line p-3 pr-12 sm:grid-cols-4" : "grid items-center gap-2 max-sm:relative max-sm:!grid-cols-1 max-sm:rounded-xl max-sm:border max-sm:border-line max-sm:p-3 max-sm:pr-12"}>
            {columns.map((c) => {
              const input = c.type === "select" ? (
                <select key={c.key} value={r[c.key] ?? ""} onChange={(e) => set(i, c.key, e.target.value)} aria-label={`${i + 1}. satır ${c.label}`} className={cn(inputClass, "px-2.5 py-2 text-sm")}>
                  {c.options?.map((o) => <option key={o} value={o}>{o || "Seçin"}</option>)}
                </select>
              ) : (
                <input key={c.key} type={c.type ?? "text"} value={r[c.key] ?? ""} maxLength={200} onChange={(e) => set(i, c.key, e.target.value)} placeholder={c.placeholder ?? (isCard ? undefined : c.label)} aria-label={`${i + 1}. satır ${c.label}`} className={cn(inputClass, "px-2.5 py-2 text-sm")} />
              );
              return isCard ? <label key={c.key} className={cn("block min-w-0 text-xs text-muted", c.wide ? "col-span-2" : c.type === "date" && "max-sm:col-span-2")}><span className="mb-1 block">{c.label}</span>{input}</label> : input;
            })}
            <button type="button" onClick={() => setRows((x) => (x.length > 1 ? x.filter((_, n) => n !== i) : [empty()]))} aria-label={`${i + 1}. satırı sil`} className={cn("grid size-9 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700", isCard ? "absolute top-2 right-2" : "max-sm:absolute max-sm:top-2 max-sm:right-2")}>
              <Icon name="X" className="size-4" />
            </button>
          </div>
        ))}
      </div>
      {rows.length < max && (
        <button type="button" onClick={() => setRows((x) => [...x, empty()])} className="mt-2 inline-flex items-center gap-1 rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder">
          <Icon name="Plus" className="size-3.5" />
          {addLabel}
        </button>
      )}
    </div>
  );
}
