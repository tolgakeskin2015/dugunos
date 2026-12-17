import { Logo } from "@/components/ui/logo";

export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-ivory">
      <header className="border-b border-line bg-white px-6 py-4">
        <Logo subtitle="Evlilik Dijital Planlama Sistemi" />
      </header>
      <main className="mx-auto max-w-3xl px-4 py-10">{children}</main>
    </div>
  );
}
