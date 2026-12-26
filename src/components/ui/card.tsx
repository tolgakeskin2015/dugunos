import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icon";

export function Card({ className, children, id }: { className?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} className={cn("rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)]", className)}>
      {children}
    </section>
  );
}

export function CardHeader({ title, icon, action, className }: { title: ReactNode; icon?: string; action?: { label: string; href: string }; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-5 pt-4 pb-3", className)}>
      <h2 className="flex min-w-0 flex-[1_1_11rem] items-center gap-2.5 text-[17px] font-semibold text-ink">
        {icon && <Icon name={icon} className="size-5 shrink-0 text-brand" />}
        {title}
      </h2>
      {action && (
        <Link href={action.href} className="flex shrink-0 items-center gap-1 text-[13px] font-medium whitespace-nowrap text-brand hover:underline">
          {action.label} <Icon name="ArrowRight" className="size-3.5" />
        </Link>
      )}
    </div>
  );
}
