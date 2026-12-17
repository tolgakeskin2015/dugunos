"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { NavItem } from "./nav-config";

export function SidebarNav({ items, badges = {}, root }: { items: NavItem[]; badges?: Record<string, number>; root: string }) {
  const path = usePathname();
  return (
    <ul className="space-y-0.5">
      {items.map((it) => {
        const active = it.href === root ? path === root : path === it.href || path.startsWith(it.href + "/");
        const badge = it.badgeKey ? badges[it.badgeKey] : 0;
        return (
          <li key={it.href}>
            <Link
              href={it.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] font-medium transition-colors",
                active ? "bg-gradient-to-r from-[#d94d8a] to-[#c2407a] text-white shadow-[0_6px_16px_-6px_rgb(0_0_0/0.35)] ring-1 ring-white/25" : "text-white/90 hover:bg-white/10",
              )}
            >
              <Icon name={it.icon} className="size-5 shrink-0" />
              <span className="flex-1 truncate">{it.label}</span>
              {badge > 0 && <span className="rounded-full bg-[#e8467f] px-2 py-0.5 text-xs font-bold text-white ring-1 ring-white/40">{badge}</span>}
              {it.soon && !badge && (
                <span title="Bu modül geliştirme aşamasında" className="flex items-center text-white/55">
                  <Icon name="Clock" className="size-3.5" />
                  <span className="sr-only">Yakında</span>
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function TopNav({ items, root }: { items: { href: string; label: string; icon: string }[]; root: string }) {
  const path = usePathname();
  return (
    <nav aria-label="Üst menü" className="hidden items-center gap-1 overflow-x-auto lg:flex">
      {items.map((it) => {
        const active = it.href === root ? path === root : path.startsWith(it.href);
        return (
          <Link
            key={it.href}
            href={it.href}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold whitespace-nowrap",
              active ? "brand-gradient text-white shadow-[0_6px_16px_-8px_rgb(168_45_96/0.8)]" : "text-ink hover:bg-powder-50",
            )}
          >
            <Icon name={it.icon} className="size-5" />
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
