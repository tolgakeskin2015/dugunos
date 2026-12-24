"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { parseNativeApp } from "@/lib/native-app";

const COOKIE = "dos_cookie_pref";

export function readCookiePref(): { analytics: boolean; marketing: boolean } | null {
  // Telefon uygulamasında zorunlu olmayan çerez hiç kullanılmaz; bu yüzden izin de sorulmaz (KVKK metni, "Telefon uygulaması")
  if (parseNativeApp(navigator.userAgent)) return { analytics: false, marketing: false };
  const m = document.cookie.match(new RegExp(`${COOKIE}=([^;]+)`));
  if (!m) return null;
  try {
    return JSON.parse(decodeURIComponent(m[1]));
  } catch {
    return null;
  }
}

export function writeCookiePref(pref: { analytics: boolean; marketing: boolean }) {
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify(pref))}; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`;
  window.dispatchEvent(new Event("dos:cerez"));
  fetch("/api/v1/consent/cookies", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(pref) }).catch(() => {});
}

/** KVKK uyumlu çerez bildirimi: zorunlu çerezler dışındakiler varsayılan olarak kapalıdır. */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    // Tercih yoksa bildirimi göster (yalnızca istemcide bilinebilir)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(readCookiePref() === null);
  }, []);
  if (!open) return null;
  const choose = (all: boolean) => {
    writeCookiePref({ analytics: all, marketing: all });
    setOpen(false);
  };
  return (
    <div role="dialog" aria-label="Çerez tercihleri" className="fixed inset-x-3 bottom-[calc(0.75rem+var(--app-tabs))] z-50 mx-auto max-w-3xl rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
      <p className="text-sm text-ink">
        Sitemizin çalışması için zorunlu çerezleri kullanıyoruz. Analiz ve pazarlama çerezleri yalnızca izin verirseniz etkinleşir. Ayrıntılar için{" "}
        <Link href="/yasal/cerez-politikasi" className="font-medium text-brand underline">
          Çerez Politikası
        </Link>
        .
      </p>
      {/* Kabul ve ret düğmeleri eşit görünür: KVKK çerez rehberi, ret seçeneğinin geri planda kalmamasını ister */}
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={() => choose(false)} className="h-9 rounded-full border border-brand/40 px-4 text-sm font-semibold text-brand">
          Yalnızca zorunlu
        </button>
        <button onClick={() => choose(true)} className="h-9 rounded-full border border-brand/40 px-4 text-sm font-semibold text-brand">
          Tümünü kabul et
        </button>
        <Link href="/cerez-tercihleri" className="h-9 px-2 text-sm leading-9 font-medium text-muted underline">
          Tercihleri yönet
        </Link>
      </div>
    </div>
  );
}
