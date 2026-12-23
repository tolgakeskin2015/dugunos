"use client";
import { useEffect, useState } from "react";
import { isCountedPath, type RawSource } from "@/lib/traffic";
import { readCookiePref } from "./cookie-consent";

const KEY = "dos_kaynak";
const KEEP_MS = 30 * 864e5;

// Sayfa yenilenmeden gezildiği sürece bellekte kalır; cihaza bir şey yazılmaz.
let current: RawSource | null | undefined;
let sent = false;

/** Bu ziyaretin kaynağı; site içinden geçişte ya da sayfa yenilendiyse null. */
function readSource(): RawSource | null {
  if (current !== undefined) return current;
  const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  let refHost = "";
  try {
    // Android uygulamaları "android-app://com.instagram.android" biçiminde bildirir
    refHost = document.referrer ? new URL(document.referrer).hostname || document.referrer.replace(/^android-app:\/\//, "").split("/")[0] : "";
  } catch {}
  if (nav?.type === "reload" || nav?.type === "back_forward" || refHost.replace(/^www\./, "") === location.hostname.replace(/^www\./, "")) return (current = null);
  const q = new URLSearchParams(location.search);
  const v = (k: string) => q.get(k)?.slice(0, 120) || undefined;
  current = { k: v("k"), us: v("utm_source"), um: v("utm_medium"), uc: v("utm_campaign"), g: q.has("gclid") || q.has("gbraid") || q.has("wbraid") || undefined, r: refHost.slice(0, 120) || undefined, p: location.pathname };
  return current;
}

const isDirect = (s: RawSource) => !s.k && !s.us && !s.g && !s.r;

/** Yalnızca analitik izni verildiyse kaynak 30 gün hatırlanır; izin yoksa varsa eskisi de silinir. */
function rememberSource() {
  try {
    if (!readCookiePref()?.analytics) return localStorage.removeItem(KEY);
    const s = readSource();
    if (s && !isDirect(s)) localStorage.setItem(KEY, JSON.stringify({ ...s, t: Date.now() }));
  } catch {}
}

/** Kayıt formuna yazılacak kaynak: önce bu ziyaret, doğrudan geldiyse (izin varsa) hatırlanan. */
function signupSource(): RawSource | null {
  const now = readSource();
  if (now && !isDirect(now)) return now;
  try {
    const { t, ...saved } = JSON.parse(localStorage.getItem(KEY) ?? "null") ?? {};
    if (t && Date.now() - t < KEEP_MS && readCookiePref()?.analytics) return saved;
  } catch {}
  return now;
}

/** Ziyareti bir kez sayar. Sayfa açılışını yavaşlatmamak için arka planda gönderilir. */
export function VisitTracker() {
  useEffect(() => {
    const s = readSource();
    rememberSource();
    window.addEventListener("dos:cerez", rememberSource);
    const off = () => window.removeEventListener("dos:cerez", rememberSource);
    if (!s || sent || navigator.webdriver || !isCountedPath(s.p ?? "/")) return off;
    sent = true;
    fetch("/api/v1/ziyaret", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(s), keepalive: true }).catch(() => {});
    return off;
  }, []);
  return null;
}

/** Kayıt formundaki gizli alan */
export function SourceField() {
  const [value, setValue] = useState("");
  useEffect(() => {
    const s = signupSource();
    // Kaynak yalnızca tarayıcıda bilinir
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (s) setValue(JSON.stringify(s));
  }, []);
  return <input type="hidden" name="kaynak" value={value} />;
}
