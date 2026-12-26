"use client";
import type { NativeApp } from "@/lib/native-app";
import { pushPath } from "@/lib/push-text";
import { App, Dugun, Filesystem, Messaging, Preferences, Share } from "./plugins";

/** Uygulamanın çevrimdışı ekranı (mobil/www/plan.js) bu anahtarı okur. */
export const OFFLINE_KEY = "cevrimdisi-plan";
export const PUSH_CHANGED = "dugunos:bildirim";
const PANEL = /^\/(panel|isletme|yonetim)(\/|$)/;

const quiet = (p: Promise<unknown>) => void p.catch(() => undefined);

/* ───────── Bildirim ───────── */

async function register(app: NativeApp, token?: string) {
  await fetch("/api/v1/uygulama/cihaz", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ platform: app.platform, version: app.version, token }) });
}

export type PushState = "unsupported" | "prompt" | "granted" | "denied";
export async function pushState(): Promise<PushState> {
  const { value } = await Dugun.pushConfigured().catch(() => ({ value: false }));
  if (!value) return "unsupported";
  const { receive } = await Messaging.checkPermissions();
  return receive === "granted" || receive === "denied" ? receive : "prompt";
}

/** İzin, kişi "Bildirimleri aç"a dokununca istenir; uygulama açılır açılmaz sorulmaz. */
export async function enablePush(app: NativeApp): Promise<PushState> {
  const { receive } = await Messaging.requestPermissions();
  if (receive !== "granted") return "denied";
  await registerDevice(app);
  return "granted";
}

async function registerDevice(app: NativeApp) {
  if (app.platform === "android") await Messaging.createChannel({ id: "genel", name: "DüğünOS bildirimleri", description: "Teklif, mesaj, randevu ve ödeme hatırlatmaları", importance: 4 });
  const { token } = await Messaging.getToken();
  await register(app, token);
}

/* ───────── Dosya ve paylaşım ───────── */

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });

async function toCache(blob: Blob, name: string) {
  const safe = name.replace(/[^\p{L}\p{N}._-]+/gu, "-").slice(-80) || "dugunos";
  return (await Filesystem.writeFile({ path: `paylas/${safe}`, data: await toBase64(blob), directory: "CACHE", recursive: true })).uri;
}

const nameFrom = (res: Response, url: URL, wanted: string) => wanted || res.headers.get("content-disposition")?.match(/filename="?([^";]+)"?/)?.[1] || url.pathname.split("/").pop() || "dugunos";

/** Uygulama içinde indirme klasörü yoktur: dosya hazırlanır ve telefonun kendi "kaydet / gönder" ekranı açılır. */
async function saveFile(href: string, wanted: string) {
  const url = new URL(href, location.href);
  const res = await fetch(href, { credentials: "same-origin" });
  if (!res.ok) throw new Error(String(res.status));
  await Share.share({ files: [await toCache(await res.blob(), nameFrom(res, url, wanted))] });
}

/** İndirme olarak dönen sayfalar (Content-Disposition). Uygulama penceresi bunları kendiliğinden kaydedemez. */
const FILE_PATH = /\.(csv|ics)$|^\/panel\/randevu-takvimi\/|^\/isletme\/disa-aktar\/|^\/api\/v1\/(hesap\/verilerim|eposta\/ek\/)/;

function onClick(e: MouseEvent) {
  if (e.defaultPrevented) return;
  const a = (e.target as Element | null)?.closest?.("a");
  if (!a?.href) return;
  const url = new URL(a.href, location.href);
  const local = url.protocol === "blob:" || url.protocol === "data:";
  if (local || url.origin === location.origin) {
    if (a.hasAttribute("download") || FILE_PATH.test(url.pathname)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      // Paylaşım ekranını kapatmak da hata sayılır; kullanıcıya gösterilecek bir şey yoktur
      quiet(saveFile(a.href, a.getAttribute("download") ?? ""));
    } else if (!local && a.target === "_blank") {
      // Yeni sekme olmadığı için aynı pencerede açılır; geri tuşu önceki sayfaya döner
      a.removeAttribute("target");
    }
  }
}

function patchBrowser(app: NativeApp) {
  window.print = () => quiet(Dugun.print({ title: document.title }));
  if (app.platform !== "android") return;
  // Android'in uygulama penceresinde navigator.share yoktur
  const share = async (d?: ShareData) => {
    const files = await Promise.all((d?.files ?? []).map((f) => toCache(f, f.name)));
    await Share.share({ title: d?.title, text: d?.text, url: d?.url, ...(files.length ? { files } : {}) });
  };
  Object.defineProperty(navigator, "share", { value: share, configurable: true });
  Object.defineProperty(navigator, "canShare", { value: () => true, configurable: true });
}

/* ───────── Başlangıç ───────── */

let app: NativeApp | null = null;

export type InAppNotice = { title: string; body: string; href: string };
const linkOf = (data: unknown) => pushPath((data as { link?: string } | undefined)?.link);

export function startNative(go: (href: string) => void, show: (n: InAppNotice) => void) {
  const handles: Promise<{ remove(): Promise<void> }>[] = [];
  const platform = document.documentElement.dataset.app === "ios" ? "ios" : "android";
  patchBrowser({ platform, version: "" });
  document.addEventListener("click", onClick, true);
  handles.push(
    App.addListener("backButton", ({ canGoBack }) => {
      // Açık pencere varsa (menü, sohbet) önce o kapanır
      const dialog = document.querySelector<HTMLElement>('[role="dialog"][aria-modal="true"]');
      if (dialog) return void document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      if (canGoBack && !["/panel", "/isletme", "/yonetim", "/uygulama"].includes(location.pathname)) history.back();
      else quiet(App.minimizeApp());
    }),
  );
  quiet(
    Dugun.pushConfigured().then(({ value }) => {
      if (!value) return;
      handles.push(
        Messaging.addListener("notificationActionPerformed", (e) => go(linkOf(e.notification.data))),
        // Android, uygulama ekranda açıkken gelen bildirimi kendisi göstermez; iPhone gösterir (presentationOptions)
        Messaging.addListener("notificationReceived", ({ notification: n }) => {
          if (platform === "android" && n.title) show({ title: n.title, body: n.body ?? "", href: linkOf(n.data) });
        }),
        Messaging.addListener("tokenReceived", ({ token }) => {
          if (app && PANEL.test(location.pathname)) quiet(register(app, token));
        }),
      );
      quiet(Messaging.removeAllDeliveredNotifications());
    }),
  );
  return () => {
    document.removeEventListener("click", onClick, true);
    for (const h of handles) quiet(h.then((x) => x.remove()));
  };
}

let registered = false;
let savedAt = 0;

/** Sayfa değişince: oturumu tazeler, telefonu kaydeder, çevrimdışı planı günceller. Çıkış yapılınca telefondaki plan silinir. */
export async function onPage(path: string, current: NativeApp) {
  app = current;
  const panel = PANEL.test(path);
  if (!panel) registered = false;
  if (panel && !registered) {
    registered = true;
    quiet(pushState().then((s) => (s === "granted" ? registerDevice(current) : register(current))));
  }
  const leaving = path === "/" || path === "/uygulama" || path === "/giris";
  if (!leaving && !(panel && Date.now() - savedAt > 60_000)) return;
  savedAt = Date.now();
  try {
    const res = await fetch("/api/v1/uygulama/ozet", { cache: "no-store" });
    if (res.ok) await Preferences.set({ key: OFFLINE_KEY, value: await res.text() });
    else if (res.status === 401) await Preferences.remove({ key: OFFLINE_KEY });
  } catch {}
}
