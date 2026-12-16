import Link from "next/link";
import { cn } from "@/lib/cn";

export function LogoMark({ className, light }: { className?: string; light?: boolean }) {
  return (
    <svg viewBox="0 0 48 44" className={className} aria-hidden>
      <defs>
        <linearGradient id={light ? "lg-l" : "lg-d"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light ? "#ffffff" : "#c2407a"} />
          <stop offset="1" stopColor={light ? "#f4dce5" : "#a82d60"} />
        </linearGradient>
      </defs>
      <path d="M24 40C12 31 4 24 4 14.5 4 8.6 8.6 4 14.3 4c4 0 7.4 2.3 9.7 5.8C26.3 6.3 29.7 4 33.7 4 39.4 4 44 8.6 44 14.5 44 24 36 31 24 40Z" fill="none" stroke={`url(#${light ? "lg-l" : "lg-d"})`} strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M24 33c-7.6-5.9-12.5-10.4-12.5-16.3 0-3.6 2.8-6.4 6.3-6.4 2.6 0 4.8 1.6 6.2 3.9" fill="none" stroke={light ? "#f4dce5" : "#e9a6c1"} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ subtitle = "Evlilik Sektörünün Dijital İşletim Sistemi", light = false, href = "/", className }: { subtitle?: string; light?: boolean; href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)} aria-label="DüğünOS ana sayfa">
      <LogoMark className="h-10 w-11 shrink-0" light={light} />
      <span className="leading-none">
        <span className={cn("block font-serif text-[26px] font-bold tracking-tight", light ? "text-white" : "text-brand")}>DüğünOS</span>
        {subtitle && <span className={cn("mt-1 hidden text-[11px] sm:block font-medium whitespace-nowrap", light ? "text-white/85" : "text-plum/80")}>{subtitle}</span>}
      </span>
    </Link>
  );
}
