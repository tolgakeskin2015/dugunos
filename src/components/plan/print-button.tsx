"use client";
import { Icon } from "@/components/ui/icon";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-white/85 hover:bg-white/10 hover:text-white">
      <Icon name="FileText" className="size-4" /> Yazdır / PDF
    </button>
  );
}
