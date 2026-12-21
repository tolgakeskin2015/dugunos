import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/logo";
import { Icon } from "@/components/ui/icon";
import { logout } from "@/server/actions/auth";
import { SidebarNav, TopNav } from "./sidebar-nav";
import type { NavItem } from "./nav-config";

export function PanelShell({
  root,
  subtitle,
  nav,
  topNav,
  badges,
  identity,
  sidebarFooter,
  user,
  unread,
  children,
}: {
  root: string;
  subtitle: string;
  nav: NavItem[];
  topNav: { href: string; label: string; icon: string }[];
  badges?: Record<string, number>;
  identity: ReactNode;
  sidebarFooter?: ReactNode;
  user: { name: string; role: string; initials: string };
  unread: number;
  children: ReactNode;
}) {
  const sidebar = (
    <div className="sidebar-surface flex h-full flex-col gap-5 px-4 py-5 text-white">
      <Logo light subtitle={subtitle} href={root} />
      {identity}
      <nav aria-label="Panel menüsü" className="-mx-1 flex-1 overflow-y-auto px-1">
        <SidebarNav items={nav} badges={badges} root={root} />
      </nav>
      {sidebarFooter}
    </div>
  );
  return (
    <div className="flex min-h-screen bg-[#fbf6f8] print:block print:bg-white">
      <aside className="sticky top-0 hidden h-screen w-[280px] shrink-0 lg:block print:hidden">{sidebar}</aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-white/95 px-4 backdrop-blur sm:px-6">
          <details className="relative lg:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full hover:bg-powder-50" aria-label="Menüyü aç">
              <Icon name="Menu" className="size-6" />
            </summary>
            <div className="fixed inset-y-0 left-0 z-50 w-[290px] shadow-2xl">{sidebar}</div>
          </details>
          <TopNav items={topNav} root={root} />
          <div className="ml-auto flex items-center gap-1.5">
            <Link href={`${root}/bildirimler`} className="relative grid size-10 place-items-center rounded-full text-ink hover:bg-powder-50" aria-label={`Bildirimler${unread ? ` (${unread} okunmamış)` : ""}`}>
              <Icon name="Bell" className="size-[22px]" />
              {unread > 0 && <span className="absolute top-2 right-2 size-2.5 rounded-full bg-brand ring-2 ring-white" />}
            </Link>
            <details className="relative">
              <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-full py-1 pr-2 pl-1 hover:bg-powder-50">
                <span className="brand-gradient grid size-10 place-items-center rounded-full text-sm font-bold text-white">{user.initials}</span>
                <span className="hidden text-left leading-tight sm:block">
                  <span className="block text-[15px] font-semibold text-ink">{user.name}</span>
                  <span className="block text-xs text-muted">{user.role}</span>
                </span>
                <Icon name="ChevronDown" className="size-4 text-ink" />
              </summary>
              <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-card)]">
                <Link href={`${root}/ayarlar`} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-powder-50">
                  <Icon name="Settings" className="size-4" /> Ayarlar
                </Link>
                <Link href="/" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-powder-50">
                  <Icon name="House" className="size-4" /> Ana sayfa
                </Link>
                <form action={logout}>
                  <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50">
                    <Icon name="LogOut" className="size-4" /> Çıkış yap
                  </button>
                </form>
              </div>
            </details>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 print:p-0">{children}</main>
      </div>
    </div>
  );
}

export function initials(name: string) {
  return name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toLocaleUpperCase("tr-TR"))
    .join("");
}
