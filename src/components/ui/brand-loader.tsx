import { cn } from "@/lib/cn";
import { LogoMark } from "./logo";

/** Kurumsal yükleniyor işareti: amblem sabit durur, çevresinde pembe halka döner (stil: globals.css .brand-ring). */
export function BrandLoader({ label = "Yükleniyor…", className }: { label?: string; className?: string }) {
  return (
    <span className={cn("flex flex-col items-center gap-3", className)}>
      <span className="relative grid size-24 place-items-center rounded-full bg-white shadow-[var(--shadow-card)]">
        <LogoMark className="size-14" />
        <span aria-hidden className="brand-ring absolute inset-0 rounded-full border-4 border-powder border-t-brand" />
      </span>
      <span className="text-sm font-medium text-plum">{label}</span>
    </span>
  );
}
