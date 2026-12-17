"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";

/** Bağlantıyı panoya kopyalar. Pano izni yoksa metni seçili bir alanda gösterir. */
export function CopyButton({ value, label = "Bağlantıyı kopyala", className }: { value: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "done" | "manual">("idle");
  return (
    <span className="inline-flex items-center gap-1">
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(value);
            setState("done");
            setTimeout(() => setState("idle"), 1800);
          } catch {
            setState("manual");
          }
        }}
        className={className ?? "grid size-8 place-items-center rounded-full text-muted hover:bg-powder-50 hover:text-brand"}
      >
        <Icon name={state === "done" ? "Check" : "Copy"} className="size-4" />
      </button>
      {state === "manual" && <input readOnly value={value} autoFocus onFocus={(e) => e.currentTarget.select()} className="w-48 rounded border border-line px-1 text-xs" aria-label="Bağlantı" />}
    </span>
  );
}
