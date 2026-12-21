"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";

/**
 * Açılır menüler için <details>: sayfa değişince, dışarı tıklanınca veya Esc ile kapanır.
 * (Yerleşik <details> istemci tarafı gezinmede açık kalıyordu.)
 */
export function MenuDetails({ children, ...props }: ComponentProps<"details">) {
  const ref = useRef<HTMLDetailsElement>(null);
  const path = usePathname();

  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [path]);

  useEffect(() => {
    const close = (e: Event) => {
      const el = ref.current;
      if (!el?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key === "Escape") el.open = false;
        return;
      }
      if (!el.contains(e.target as Node)) el.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <details
      ref={ref}
      {...props}
      onClick={(e) => {
        props.onClick?.(e);
        if ((e.target as Element).closest("a") && ref.current) ref.current.open = false;
      }}
    >
      {children}
    </details>
  );
}
