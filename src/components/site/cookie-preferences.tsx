"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { readCookiePref, writeCookiePref } from "./cookie-consent";

export function CookiePreferences() {
  const [pref, setPref] = useState({ analytics: false, marketing: false });
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const p = readCookiePref();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (p) setPref(p);
  }, []);
  const row = (key: "analytics" | "marketing" | null, title: string, text: string) => (
    <label className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-white p-4">
      <span><span className="block font-semibold">{title}</span><span className="text-sm text-muted">{text}</span></span>
      <input type="checkbox" className="mt-1 size-5 accent-[#A82D60]" checked={key ? pref[key] : true} disabled={!key} onChange={(e) => key && (setSaved(false), setPref({ ...pref, [key]: e.target.checked }))} />
    </label>
  );
  return (
    <div className="space-y-3">
      {row(null, "Zorunlu çerezler", "Oturum, güvenlik ve tercihlerinizin hatırlanması için gereklidir; kapatılamaz.")}
      {row("analytics", "Analitik çerezler", "Siteyi nasıl kullandığınızı anonim olarak ölçmemize yardımcı olur.")}
      {row("marketing", "Pazarlama çerezleri", "Size uygun kampanya ve önerilerin gösterilmesi için kullanılır.")}
      <div className="flex items-center gap-3 pt-2">
        <button onClick={() => { writeCookiePref(pref); setSaved(true); }} className="brand-gradient h-10 rounded-full px-6 text-sm font-semibold text-white">Tercihleri kaydet</button>
        {saved && <span role="status" className="text-sm text-success">Kaydedildi.</span>}
      </div>
      <p className="text-sm text-muted">Ayrıntılar için <Link href="/yasal/cerez-politikasi" className="text-brand underline">Çerez Politikası</Link>.</p>
    </div>
  );
}
