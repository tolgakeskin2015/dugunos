"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { parseNativeApp } from "@/lib/native-app";
import type { InAppNotice } from "./native-client";

/** Yalnızca telefon uygulamasında çalışır: telefon özelliklerinin kodu (native-client) sitede hiç indirilmez. */
export function NativeBridge() {
  const path = usePathname();
  const router = useRouter();
  const go = useRef(router.push);
  const [notice, setNotice] = useState<InAppNotice | null>(null);
  useEffect(() => {
    go.current = router.push;
  }, [router]);
  useEffect(() => {
    if (!parseNativeApp(navigator.userAgent)) return;
    let stop: (() => void) | undefined;
    let gone = false;
    void import("./native-client").then((m) => {
      if (!gone) stop = m.startNative((href) => go.current(href), setNotice);
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, []);
  useEffect(() => {
    const app = parseNativeApp(navigator.userAgent);
    // "Bulunamadı" ve hata sayfalarında Next.js <html> etiketini tarayıcıda yeniden kurar; layout'taki işaret silinir
    if (app) document.documentElement.dataset.app = app.platform;
    if (app) void import("./native-client").then((m) => m.onPage(path, app));
  }, [path]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 8000);
    return () => clearTimeout(t);
  }, [notice]);
  if (!notice) return null;
  return (
    <div role="status" className="fixed inset-x-3 top-[calc(env(safe-area-inset-top,0px)+0.75rem)] z-[120] flex items-center gap-1 rounded-2xl border border-brand/20 bg-white p-2 shadow-[var(--shadow-card)] motion-safe:animate-[bildirim_.25s_ease-out]">
      <button
        type="button"
        className="flex min-w-0 flex-1 items-center gap-3 p-1 text-left"
        onClick={() => {
          setNotice(null);
          router.push(notice.href);
        }}
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-powder text-brand"><Icon name="Bell" className="size-5" /></span>
        <span className="min-w-0">
          <span className="line-clamp-2 text-sm font-semibold text-ink">{notice.title}</span>
          <span className="block truncate text-xs text-muted">{notice.body}</span>
        </span>
      </button>
      <button type="button" onClick={() => setNotice(null)} aria-label="Kapat" className="grid size-11 shrink-0 place-items-center rounded-full text-muted"><Icon name="X" className="size-5" /></button>
    </div>
  );
}
