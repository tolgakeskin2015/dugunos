"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { parseNativeApp } from "@/lib/native-app";

/** Yalnızca telefon uygulamasında çalışır: telefon özelliklerinin kodu (native-client) sitede hiç indirilmez. */
export function NativeBridge() {
  const path = usePathname();
  const router = useRouter();
  const go = useRef(router.push);
  useEffect(() => {
    go.current = router.push;
  }, [router]);
  useEffect(() => {
    if (!parseNativeApp(navigator.userAgent)) return;
    let stop: (() => void) | undefined;
    let gone = false;
    void import("./native-client").then((m) => {
      if (!gone) stop = m.startNative((href) => go.current(href));
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, []);
  useEffect(() => {
    const app = parseNativeApp(navigator.userAgent);
    if (app) void import("./native-client").then((m) => m.onPage(path, app));
  }, [path]);
  return null;
}
