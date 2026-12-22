"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { NavItem } from "./nav-config";

export function SidebarNav({ items, badges = {}, root }: { items: NavItem[]; badges?: Record<string, number>; root: string }) {
  const path = usePathname();
  // Alt sayfası da menüde olan bölümlerde (Finans / Kasa) yalnızca en yakın eşleşme seçili görünür
  const current = items.filter((it) => (it.href === root ? path === root : path === it.href || path.startsWith(it.href + "/"))).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  return (
    <ul className="space-y-0.5">
      {items.map((it, i) => {
        const active = it.href === current;
        const badge = it.badgeKey ? badges[it.badgeKey] : 0;
        const showGroup = it.group && it.group !== items[i - 1]?.group;
        return (
          <li key={it.href}>
            {showGroup && (
              <p className={cn("px-3.5 pb-1.5 text-[11px] font-semibold tracking-[0.08em] text-white/55 uppercase", i > 0 && "mt-4 border-t border-white/10 pt-4")}>{it.group}</p>
            )}
            <Link
              href={it.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2 text-[14.5px] font-medium transition-colors",
                active ? "bg-brand text-white shadow-[0_6px_16px_-6px_rgb(0_0_0/0.35)]" : "text-white/85 hover:bg-white/10 hover:text-white",
              )}
            >
              <Icon name={it.icon} className="size-[18px] shrink-0" />
              <span className="flex-1 truncate">{it.label}</span>
              {badge > 0 && <span className={cn("rounded-full px-2 py-0.5 text-xs font-bold", active ? "bg-white text-brand" : "bg-brand text-white")}>{badge}</span>}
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
        const active = it.href === root || it.href === "/" ? path === it.href : path === it.href || path.startsWith(it.href + "/");
        return (
          <Link
            key={it.href}
            href={it.href}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold whitespace-nowrap",
              active ? "brand-gradient text-white shadow-[0_6px_16px_-8px_rgb(220_0_82/0.8)]" : "text-ink hover:bg-powder-50",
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
