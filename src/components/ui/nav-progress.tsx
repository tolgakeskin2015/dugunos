"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

/** Bağlantıya tıklanınca anında ince bir ilerleme çubuğu gösterir; sayfa değişince kaybolur. */
function Bar() {
  const path = usePathname();
  const search = useSearchParams();
  const here = `${path}?${search}`;
  // Tıklamanın yapıldığı sayfa; adres değişince çubuk kendiliğinden kaybolur.
  const [from, setFrom] = useState<string | null>(null);
  const active = from === here;
  const setActive = (v: boolean) => setFrom(v ? here : null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      setActive(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  });

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setFrom(null), 15000);
    return () => clearTimeout(t);
  }, [active]);

  if (!active) return null;
  return (
    <div role="progressbar" aria-label="Sayfa yükleniyor" className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px] overflow-hidden bg-powder-50 print:hidden">
      <div className="nav-progress-bar h-full w-1/3 bg-brand" />
    </div>
  );
}

export function NavProgress() {
  return (
    <Suspense fallback={null}>
      <Bar />
    </Suspense>
  );
}
