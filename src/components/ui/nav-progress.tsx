"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { opensPage } from "@/lib/nav-target";
import { BrandLoader } from "./brand-loader";

/** Sayfa hiç açılmazsa gösterge en geç bu sürede kalkar (sunucunun süre sınırı 20 sn). */
const GIVE_UP_MS = 20_000;

/**
 * Bağlantıya tıklanınca veya arama formu gönderilince üstte ince çubuk hemen, ortada kurumsal
 * yükleniyor işareti kısa bir gecikmeyle görünür (hazır sayfalarda ekran yanıp sönmesin). Sayfa değişince kaybolur.
 */
function Bar() {
  const path = usePathname();
  const search = useSearchParams();
  const here = `${path}?${search}`;
  const [active, setActive] = useState(false);
  const [shownFor, setShownFor] = useState(here);
  if (shownFor !== here) {
    setShownFor(here);
    setActive(false);
  }

  useEffect(() => {
    // Yakalama aşamasında dinlenir: Next bağlantıları tıklamayı kendisi işleyip varsayılanı iptal eder.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.hasAttribute("href") || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      if (opensPage(a.href, location.href)) setActive(true);
    };
    // Arama ve filtre formları (method="get") sayfayı baştan yükler; diğer formların düğmesi kendi bekleme yazısını gösterir.
    const onSubmit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement;
      if (e.defaultPrevented || f.getAttribute("method")?.toLowerCase() !== "get" || (f.target && f.target !== "_self")) return;
      setActive(true);
    };
    // Geri tuşuyla bellekten açılan sayfada gösterge ekranda kalmasın
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) setActive(false);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  useEffect(() => {
    if (!active) return;
    const t = setTimeout(() => setActive(false), GIVE_UP_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <>
      {active && (
        <div role="progressbar" aria-label="Sayfa yükleniyor" className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px] overflow-hidden bg-powder-50 print:hidden">
          <div className="nav-progress-bar h-full w-1/3 bg-brand" />
        </div>
      )}
      {/* Hep sayfada durur: amblem önceden iner, tıklanınca beklemeden görünür */}
      <div aria-hidden data-nav-loader={active ? "on" : "off"} className={cn("nav-loader pointer-events-none fixed inset-0 z-[190] grid place-items-center bg-white/70 print:hidden", active && "nav-loader-on")}>
        <BrandLoader />
      </div>
    </>
  );
}

export function NavProgress() {
  return (
    <Suspense fallback={null}>
      <Bar />
    </Suspense>
  );
}
