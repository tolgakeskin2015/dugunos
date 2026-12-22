import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";

/** Modül başlığı: ikon, başlık, kısa açıklama ve sağda işlemler. */
export function ModuleHeader({ icon, title, text, children }: { icon: string; title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-powder-50 text-brand ring-1 ring-powder"><Icon name={icon} className="size-5" /></span>
        <div>
          <h1 className="font-display text-2xl font-semibold text-plum sm:text-3xl">{title}</h1>
          {text && <p className="text-sm text-muted">{text}</p>}
        </div>
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

/** Modül içi sekmeler (masaüstü yazılımlardaki sekme çubuğu gibi). */
export function ModuleTabs({ tabs, active }: { tabs: { href: string; label: string; icon: string; count?: number; alert?: boolean }[]; active: string }) {
  return (
    <nav aria-label="Modül sekmeleri" className="-mx-1 flex gap-1 overflow-x-auto rounded-2xl bg-white p-1 ring-1 ring-line print:hidden">
      {tabs.map((t) => {
        const on = t.href === active;
        return (
          <Link
            key={t.href}
            href={t.href}
            aria-current={on ? "page" : undefined}
            className={cn("flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition", on ? "brand-gradient text-white shadow-sm" : "text-ink hover:bg-powder-50")}
          >
            <Icon name={t.icon} className="size-4" />
            {t.label}
            {t.count !== undefined && t.count > 0 && (
              <span className={cn("rounded-full px-1.5 text-[11px] leading-5", on ? "bg-white/25" : t.alert ? "bg-red-50 text-red-700" : "bg-stone-100 text-stone-600")}>{t.count}</span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

/** Küçük gösterge kartı. */
export function Stat({ label, value, icon, tone = "brand", hint }: { label: string; value: ReactNode; icon: string; tone?: "brand" | "danger" | "success" | "neutral"; hint?: string }) {
  const toneCls = { brand: "text-brand bg-powder-50", danger: "text-red-700 bg-red-50", success: "text-success bg-green-50", neutral: "text-stone-600 bg-stone-100" }[tone];
  return (
    <div className="@container flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
      <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl @max-[180px]:hidden", toneCls)}><Icon name={icon} className="size-5" /></span>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-muted">{label}</p>
        <p className="truncate text-xl font-bold @max-[180px]:text-lg text-ink">{value}</p>
        {hint && <p className="text-[11px] leading-snug text-muted">{hint}</p>}
      </div>
    </div>
  );
}

export const FINANCE_TABS = [
  { href: "/isletme/finans/kasa", label: "Kasa", icon: "Coins" },
  { href: "/isletme/finans", label: "Tahsilatlar", icon: "Wallet" },
  { href: "/isletme/finans/odeme-plani", label: "Ödeme planı & vadeler", icon: "CalendarClock" },
  { href: "/isletme/finans/giderler", label: "Giderler", icon: "Receipt" },
  { href: "/isletme/finans/faturalar", label: "Fatura takibi", icon: "FileText" },
  { href: "/isletme/finans/karlilik", label: "Etkinlik kârlılığı", icon: "TrendingUp" },
];
