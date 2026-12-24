"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

export type AppTab = { href: string; label: string; icon: string; exact?: boolean; also?: string[] };

const under = (path: string, base: string) => path === base || path.startsWith(`${base}/`);

export function AppTabBar({ tabs }: { tabs: AppTab[] }) {
  const path = usePathname();
  return (
    <nav aria-label="Uygulama menüsü" className="app-tabs fixed inset-x-0 bottom-0 z-40 h-15 border-t border-line bg-white print:hidden">
      <ul className="mx-auto flex h-full max-w-xl">
        {tabs.map((t) => {
          const active = t.exact ? path === t.href : [t.href, ...(t.also ?? [])].some((b) => under(path, b));
          return (
            <li key={t.href} className="flex-1">
              <Link href={t.href} aria-current={active ? "page" : undefined} className={cn("flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium", active ? "text-brand" : "text-muted")}>
                <Icon name={t.icon} className="size-6" strokeWidth={active ? 2.1 : 1.75} />
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
