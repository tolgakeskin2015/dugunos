import Link from "next/link";
import type { Metadata } from "next";
import { Logo } from "@/components/ui/logo";

export const metadata: Metadata = { title: "Sayfa bulunamadı", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-ivory px-4 py-20">
      <div className="max-w-lg text-center">
        {/* Üst menüsü olan sayfalarda logo zaten yukarıda */}
        <div className="flex justify-center [body:has(header)_&]:hidden"><Logo /></div>
        <p className="mt-8 text-sm font-semibold tracking-widest text-muted uppercase">404</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-plum">Aradığınız sayfa bulunamadı</h1>
        <p className="mt-3 text-muted">Sayfa taşınmış, yayından kaldırılmış ya da adres hatalı yazılmış olabilir.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="brand-gradient rounded-full px-5 py-2.5 text-sm font-semibold text-white">Ana sayfa</Link>
          <Link href="/kategoriler" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-line hover:bg-powder-50">Kategoriler</Link>
          <Link href="/ara" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink ring-1 ring-line hover:bg-powder-50">Firma ara</Link>
        </div>
      </div>
    </main>
  );
}
