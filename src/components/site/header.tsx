import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PUBLIC_NAV, panelHref } from "@/lib/nav";
import { getViewer } from "@/server/authz";

export async function SiteHeader() {
  const viewer = await getViewer();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        <Logo />
        <nav aria-label="Ana menü" className="hidden items-center gap-0.5 xl:flex">
          {PUBLIC_NAV.map((item) =>
            item.children ? (
              <div key={item.href} className="group relative">
                <Link href={item.href} className="flex items-center gap-1 rounded-full px-2.5 py-2 text-[15px] font-medium whitespace-nowrap text-ink hover:text-brand">
                  {item.label} <Icon name="ChevronDown" className="size-4" />
                </Link>
                <div className="invisible absolute top-full left-0 z-50 w-64 pt-2 opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-card)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-3 py-2 text-sm text-ink hover:bg-powder-50 hover:text-brand">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link key={item.href} href={item.href} className="rounded-full px-2.5 py-2 text-[15px] font-medium whitespace-nowrap text-ink hover:text-brand">
                {item.label}
              </Link>
            ),
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/kategoriler" aria-label="Kategorilerde ara" className="hidden size-10 place-items-center rounded-full text-ink hover:bg-powder-50 sm:grid">
            <Icon name="Search" className="size-5" />
          </Link>
          {viewer ? (
            <>
              <Link href={`${panelHref(viewer)}/bildirimler`} aria-label="Bildirimler" className="hidden size-10 place-items-center rounded-full text-ink hover:bg-powder-50 sm:grid">
                <Icon name="Bell" className="size-5" />
              </Link>
              <ButtonLink href={panelHref(viewer)}>Panelim</ButtonLink>
            </>
          ) : (
            <>
              <span className="hidden sm:contents">
                <ButtonLink href="/giris" variant="outline">
                  Giriş Yap
                </ButtonLink>
              </span>
              <ButtonLink href="/kayit" className="px-4 sm:px-5">
                <span className="sm:hidden">Kayıt Ol</span>
                <span className="hidden sm:inline">Ücretsiz Kayıt Ol</span>
              </ButtonLink>
            </>
          )}
          <details className="relative xl:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full hover:bg-powder-50" aria-label="Menüyü aç">
              <Icon name="Menu" className="size-6" />
            </summary>
            <div className="absolute top-12 right-0 w-72 rounded-2xl border border-line bg-white p-3 shadow-[var(--shadow-card)]">
              {PUBLIC_NAV.map((item) => (
                <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-2.5 font-medium hover:bg-powder-50">
                  {item.label}
                </Link>
              ))}
              {!viewer && (
                <Link href="/giris" className="mt-1 block rounded-xl px-3 py-2.5 font-medium text-brand hover:bg-powder-50">
                  Giriş Yap
                </Link>
              )}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
