"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/icon";

/**
 * Telefonda panel menüsü. Çekmece doğrudan <body>'ye taşınır; böylece üst çubuğun
 * backdrop-blur'u çekmeceyi 64px yüksekliğe hapsetmez (eski hata: beyaz yazılar beyaz zeminde kalıyordu).
 */
export function MobileDrawer({ children }: { children: ReactNode }) {
  const path = usePathname();
  // Çekmece açıldığı sayfaya bağlıdır; başka sayfaya geçilince kendiliğinden kapanır.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  const setOpen = (v: boolean) => setOpenAt(v ? path : null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenAt(null);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid size-10 place-items-center rounded-full hover:bg-powder-50 lg:hidden"
        aria-label="Menüyü aç"
        aria-expanded={open}
      >
        <Icon name="Menu" className="size-6" />
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-[100] lg:hidden" role="dialog" aria-modal="true" aria-label="Panel menüsü">
            <button type="button" aria-label="Menüyü kapat" className="absolute inset-0 bg-[#241B2B]/50" onClick={() => setOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-[290px] max-w-[85vw] shadow-2xl">
              {children}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Menüyü kapat"
                className="absolute top-4 right-3 grid size-9 place-items-center rounded-full text-white hover:bg-white/10"
              >
                <Icon name="X" className="size-5" />
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
