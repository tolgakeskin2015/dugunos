import Link from "next/link";
import { cn } from "@/lib/cn";
import { BRAND } from "@/lib/brand";

/** Yalnızca amblem (iki baş + sonsuzluk). Dosya: public/brand/brand-symbol(-white).svg */
export function LogoMark({ className, light }: { className?: string; light?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={light ? BRAND.assets.symbolWhite : BRAND.assets.symbol} alt="" aria-hidden className={cn("object-contain", className)} />;
}

/**
 * Onaylı DüğünOS logosu. Logo dosyası değiştirilmez/esnetilmez: yalnızca yüksekliği verilir, genişlik orandan gelir.
 * light: koyu (mürdüm) zeminler için beyaz logo.
 */
export function Logo({ subtitle, light = false, href = "/", className }: { subtitle?: string; light?: boolean; href?: string; className?: string }) {
  return (
    <Link href={href} className={cn("flex shrink-0 flex-col items-start", className)} aria-label={`${BRAND.name} ana sayfa`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light ? BRAND.assets.logoWhite : BRAND.assets.logo} alt={BRAND.name} width={166} height={40} className="h-9 w-auto sm:h-10" />
      {subtitle && <span className={cn("mt-1.5 hidden text-[11px] font-medium whitespace-nowrap sm:block", light ? "text-white/85" : "text-plum/80")}>{subtitle}</span>}
    </Link>
  );
}
