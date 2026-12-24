"use client";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { parseNativeApp } from "@/lib/native-app";

const LATER = "dos_bildirim_sonra";

/** Uygulamada, bildirim izni henüz sorulmadıysa ne işe yaradığını anlatır; izin ancak düğmeye basınca istenir. */
export function PushPrompt({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!parseNativeApp(navigator.userAgent)) return;
    const later = Number(localStorage.getItem(LATER) ?? 0);
    if (Date.now() - later < 14 * 864e5) return;
    void import("./native-client").then((m) => m.pushState()).then((s) => setShow(s === "prompt"), () => undefined);
  }, []);
  if (!show) return null;
  const enable = async () => {
    setBusy(true);
    const app = parseNativeApp(navigator.userAgent);
    if (app) await import("./native-client").then((m) => m.enablePush(app)).catch(() => undefined);
    setShow(false);
  };
  const later = () => {
    localStorage.setItem(LATER, String(Date.now()));
    setShow(false);
  };
  return (
    <section aria-label="Bildirimler" className="mb-5 rounded-2xl border border-brand/20 bg-white p-4 shadow-[var(--shadow-card)]">
      <div className="flex gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-powder text-brand"><Icon name="Bell" className="size-5" /></span>
        <div>
          <p className="font-semibold text-ink">Bildirimleri açın</p>
          <p className="text-sm text-muted">{text}</p>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={enable} disabled={busy} className={buttonClass("primary", "sm")}>Bildirimleri aç</button>
        <button type="button" onClick={later} className={buttonClass("soft", "sm")}>Daha sonra</button>
      </div>
    </section>
  );
}
