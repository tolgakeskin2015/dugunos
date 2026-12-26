import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost" | "soft" | "danger" | "white";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex max-w-full items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:pointer-events-none";
const variants: Record<Variant, string> = {
  primary: "brand-gradient text-white shadow-[0_6px_16px_-6px_rgb(220_0_82/0.45)] hover:brightness-95",
  outline: "border border-brand/40 text-brand bg-white hover:bg-brand-50",
  ghost: "text-brand hover:bg-brand-50",
  soft: "bg-powder-50 text-brand hover:bg-powder",
  danger: "bg-red-600 text-white hover:bg-red-700",
  white: "bg-white text-brand hover:bg-powder-50 shadow-soft",
};
const sizes: Record<Size, string> = { sm: "h-8 px-3.5 text-[13px]", md: "h-10 px-5 text-sm", lg: "h-12 px-7 text-[15px]" };

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button({ variant = "primary", size = "md", className, ...props }: ComponentProps<"button"> & { variant?: Variant; size?: Size }) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}

export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link className={buttonClass(variant, size, className)} {...props} />;
}
