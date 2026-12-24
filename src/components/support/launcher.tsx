"use client";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { MessageSquare } from "lucide-react";
import type { SupportState } from "@/lib/support";

const ChatPanel = dynamic(() => import("./chat-panel").then((m) => m.ChatPanel), { ssr: false });

export const OPEN_SUPPORT = "dugunos:destek-ac";

/** Ekipten yanıt bekleyen sohbet varsa saklanır; yalnızca o zaman sunucuya sorulur. */
export const WAIT_KEY = "dos_destek_bekliyor";
const store = {
  get: () => {
    try {
      return localStorage.getItem(WAIT_KEY);
    } catch {
      return null;
    }
  },
  set: (v: string | null) => {
    try {
      if (v === null) localStorage.removeItem(WAIT_KEY);
      else localStorage.setItem(WAIT_KEY, v);
    } catch {}
  },
};
const lastHuman = (s: SupportState) => s.messages.filter((m) => m.role === "human").at(-1)?.id ?? "";

export function SupportLauncher() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [news, setNews] = useState(false);

  // Pencere kapalıyken ekipten yanıt geldi mi (dakikada bir, yalnızca bekleyen sohbet varsa)
  useEffect(() => {
    if (open) return;
    const check = async () => {
      const seen = store.get();
      if (seen === null || document.hidden) return;
      const s = await fetch("/api/v1/destek").then((r) => (r.ok ? (r.json() as Promise<SupportState>) : null)).catch(() => null);
      if (!s) return;
      if (s.status !== "waiting" && s.status !== "human") return store.set(null);
      if (lastHuman(s) !== seen) setNews(true);
    };
    void check();
    const t = setInterval(check, 60_000);
    return () => clearInterval(t);
  }, [open]);

  // İletişim sayfası gibi başka yerlerden açmak için
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(OPEN_SUPPORT, show);
    return () => window.removeEventListener(OPEN_SUPPORT, show);
  }, []);

  const onState = useCallback((s: SupportState) => store.set(s.status === "waiting" || s.status === "human" ? lastHuman(s) : null), []);
  const close = useCallback(() => setOpen(false), []);
  // Firma profilinde telefonda altta sabit "Teklif al" çubuğu var; düğme onun üstünde durur
  const above = path.startsWith("/firma/");

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            setNews(false);
          }}
          className={cn("fixed right-4 z-40 flex h-13 items-center gap-2 rounded-full bg-plum px-4 text-sm font-semibold text-white shadow-[0_10px_30px_-8px_rgb(90_0_91/0.55)] transition hover:bg-plum-800 sm:right-6 print:hidden", above ? "bottom-[calc(5rem+var(--app-tabs))] md:bottom-6" : "bottom-[calc(1rem+var(--app-tabs))] sm:bottom-[calc(1.5rem+var(--app-tabs))]")}
          aria-label={news ? "Destek sohbetini aç, yeni yanıt var" : "Destek sohbetini aç"}
        >
          <MessageSquare className="size-5" aria-hidden />
          <span className="hidden sm:inline">Yardım</span>
          {news && <span className="absolute -top-0.5 -right-0.5 size-3.5 rounded-full bg-brand ring-2 ring-white" />}
        </button>
      )}
      {open && <ChatPanel page={path} onClose={close} onState={onState} />}
    </>
  );
}

/** Sayfa içinden destek sohbetini açan düğme. */
export function OpenSupportButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_SUPPORT))}>
      {children}
    </button>
  );
}
