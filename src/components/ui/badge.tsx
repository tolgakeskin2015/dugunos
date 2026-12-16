import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  brand: "bg-brand-50 text-brand",
  success: "bg-green-50 text-success",
  warning: "bg-amber-50 text-amber-700",
  neutral: "bg-stone-100 text-stone-600",
  danger: "bg-red-50 text-red-700",
  solid: "brand-gradient text-white",
};

export function Badge({ tone = "brand", children, className }: { tone?: keyof typeof tones; children: ReactNode; className?: string }) {
  return <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", tones[tone], className)}>{children}</span>;
}

/** Demo ortamı verilerini açıkça işaretler (Bölüm 2: demo veriler gerçek gibi gösterilmez). */
export function DemoBadge() {
  return (
    <span title="Bu kayıt demo verisidir; gerçek bir işletme veya fiyat değildir." className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold tracking-wide text-amber-800 uppercase">
      Demo
    </span>
  );
}
