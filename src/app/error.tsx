"use client";
import Link from "next/link";
import { useEffect } from "react";
import { safeMessage, safeRoute } from "@/lib/error-report";

/** Beklenmeyen hata ekranı. Hata ayrıntısı kullanıcıya gösterilmez; destek için yalnızca kısa iz kodu. */
export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    // Kodu olan hatalar sunucuda zaten kaydedildi (src/instrumentation.ts)
    if (error.digest) return;
    void fetch("/api/v1/hata", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path: safeRoute(location.pathname), message: safeMessage(`${error.name}: ${error.message}`) }),
    }).catch(() => undefined);
  }, [error]);
  return (
    <main className="flex flex-1 items-center justify-center bg-ivory px-4 py-20">
      <div className="max-w-lg text-center">
        <Link href="/" className="font-display text-2xl font-semibold text-brand">DüğünOS</Link>
        <h1 className="mt-8 font-display text-3xl font-semibold text-plum">Bir şeyler ters gitti</h1>
        <p className="mt-3 text-muted">İşleminiz tamamlanamadı. Lütfen tekrar deneyin; sorun sürerse destek ekibimize aşağıdaki kodu iletin.</p>
        {error.digest && <p className="mt-2 font-mono text-xs text-muted">Kod: {error.digest}</p>}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => retry()} className="brand-gradient rounded-full px-5 py-2.5 text-sm font-semibold text-white">Tekrar dene</button>
          <Link href="/" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-line hover:bg-powder-50">Ana sayfa</Link>
        </div>
      </div>
    </main>
  );
}
