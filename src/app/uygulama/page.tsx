import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { AppTabs } from "@/components/native/app-tabs";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { panelHref } from "@/lib/nav";
import { responsiveImg } from "@/lib/responsive-image";
import { getViewer } from "@/server/authz";

export const metadata: Metadata = { title: "Uygulama", robots: { index: false } };

/** Telefon uygulamasının ilk ekranı. Oturumu olan doğrudan paneline gider; olmayan üyelik açmadan da gezebilir. */
export default async function AppStart() {
  const viewer = await getViewer();
  if (viewer) redirect(panelHref(viewer));
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col bg-white">
      <div className="px-5 pt-6 pb-4"><Logo href="/uygulama" /></div>
      <div className="relative mx-5 h-52 overflow-hidden rounded-3xl sm:h-72">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...responsiveImg("/images/panel-cift.webp", "(min-width: 640px) 36rem, 100vw")} alt="" className="absolute inset-0 size-full object-cover" />
      </div>
      <div className="flex flex-1 flex-col px-5 pt-6 pb-8">
        <h1 className="font-display text-3xl leading-tight font-semibold text-plum">Düğününüzün planı cebinizde</h1>
        <p className="mt-2 text-muted">Bütçe, misafir listesi, teklifler ve düğün günü akışı tek yerde. Çiftler için ücretsiz.</p>
        <div className="mt-6 grid gap-3">
          <Link href="/kayit/cift" className={buttonClass("primary", "lg")}>Çift olarak başla</Link>
          <Link href="/kayit/isletme" className={buttonClass("outline", "lg")}>İşletmemi kaydet</Link>
          <p className="text-center text-sm text-muted">Hesabınız var mı? <Link href="/giris" className="inline-block py-2 font-semibold text-brand">Giriş yapın</Link></p>
        </div>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {[
            ["Store", "Firmalara göz at", "/kategoriler"],
            ["CalendarHeart", "Düğününü planla", "/dugun-planla"],
            ["Lightbulb", "Düğün rehberi", "/rehber"],
          ].map(([icon, label, href]) => (
            <li key={href}>
              <Link href={href} className="flex items-center gap-3 py-3.5 font-medium text-ink">
                <Icon name={icon} className="size-5 text-brand" /> <span className="flex-1">{label}</span> <Icon name="ChevronRight" className="size-4 text-muted" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-muted">
          <Link href="/iletisim">İletişim</Link>
          <Link href="/yasal/kvkk-aydinlatma-metni">KVKK</Link>
          <Link href="/yasal/kullanim-kosullari">Kullanım koşulları</Link>
        </p>
      </div>
      <AppTabs />
    </main>
  );
}
