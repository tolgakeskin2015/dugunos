import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

export function EmptyState({ icon = "Inbox", title, text, action, className, compact }: { icon?: string; title: string; text?: string; action?: ReactNode; className?: string; compact?: boolean }) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center", compact ? "px-4 py-6" : "px-6 py-12", className)}>
      <div className={cn("mb-3 grid place-items-center rounded-2xl bg-powder-50 text-brand", compact ? "size-11" : "size-14")}>
        <Icon name={icon} className={compact ? "size-5" : "size-6"} />
      </div>
      <p className="font-semibold text-ink">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
