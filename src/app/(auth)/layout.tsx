import { AppTabs } from "@/components/native/app-tabs";
import { SupportWidget } from "@/components/support/widget";
import { Logo } from "@/components/ui/logo";
import { responsiveImg } from "@/lib/responsive-image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_520px] xl:grid-cols-[minmax(0,1fr)_600px]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <Logo />
        <main className="mx-auto flex w-full max-w-[560px] flex-1 flex-col justify-center py-10">{children}</main>
      </div>
      <aside className="relative hidden overflow-hidden lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...responsiveImg("/images/panel-cift.webp", "50vw")} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/20 to-transparent" />
        <div className="absolute inset-x-10 bottom-12 text-white">
          <p className="font-display text-3xl leading-tight font-semibold">Evliliğin akıllı hali.</p>
          <p className="mt-2 max-w-sm text-white/85">Çiftler ve işletmeler için tek platform: planlama, bütçe, teklif ve operasyon bir arada.</p>
        </div>
      </aside>
      <SupportWidget />
      <AppTabs />
    </div>
  );
}
