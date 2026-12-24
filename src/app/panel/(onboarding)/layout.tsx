import { Logo } from "@/components/ui/logo";
import { logout } from "@/server/actions/auth";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-4 sm:px-6">
        <Logo subtitle="Evlilik Dijital Planlama Sistemi" />
        <form action={logout}>
          <button className="rounded-full px-3 py-2 text-sm font-medium text-muted hover:text-brand">Çıkış yap</button>
        </form>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-10">{children}</main>
    </div>
  );
}
