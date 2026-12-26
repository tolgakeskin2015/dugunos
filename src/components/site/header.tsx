import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PUBLIC_NAV, panelHref } from "@/lib/nav";
import { getViewer } from "@/server/authz";
import { MenuDetails } from "@/components/ui/menu-details";

export async function SiteHeader() {
  const viewer = await getViewer();
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-4 max-[380px]:gap-2 max-[380px]:px-3 sm:px-6 lg:px-10">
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
        <div className="flex items-center gap-2 max-[380px]:gap-1">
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
              <ButtonLink href="/kayit" className="px-4 max-[380px]:px-3 sm:px-5">
                <span className="sm:hidden">Kayıt Ol</span>
                <span className="hidden sm:inline">Ücretsiz Kayıt Ol</span>
              </ButtonLink>
            </>
          )}
          <MenuDetails className="relative xl:hidden">
            <summary className="grid size-10 cursor-pointer list-none place-items-center rounded-full hover:bg-powder-50" aria-label="Menüyü aç">
              <Icon name="Menu" className="size-6" />
            </summary>
            <div className="absolute top-12 right-0 z-50 max-h-[calc(100dvh-88px)] w-[min(18rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-card)]">
              {PUBLIC_NAV.map((item) =>
                item.children ? (
                  <details key={item.href} className="group/sub">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-2.5 font-medium text-ink hover:bg-powder-50 hover:text-brand">
                      {item.label}
                      <Icon name="ChevronDown" className="size-4 text-muted transition-transform group-open/sub:rotate-180" />
                    </summary>
                    <div className="mb-1 ml-3 border-l-2 border-powder pl-2">
                      {item.children.map((c) => (
                        <Link key={c.href} href={c.href} className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-powder-50 hover:text-brand">
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link key={item.href} href={item.href} className="block rounded-xl px-3 py-2.5 font-medium text-ink hover:bg-powder-50 hover:text-brand">
                    {item.label}
                  </Link>
                ),
              )}
              <div className="mt-1 border-t border-line pt-1">
                {viewer ? (
                  <Link href={panelHref(viewer)} className="flex items-center gap-2 rounded-xl px-3 py-2.5 font-semibold text-brand hover:bg-powder-50">
                    <Icon name="LayoutDashboard" className="size-4" /> Panelim
                  </Link>
                ) : (
                  <Link href="/giris" className="flex items-center gap-2 rounded-xl px-3 py-2.5 font-semibold text-brand hover:bg-powder-50">
                    <Icon name="Lock" className="size-4" /> Giriş Yap
                  </Link>
                )}
              </div>
            </div>
          </MenuDetails>
        </div>
      </div>
    </header>
  );
}
