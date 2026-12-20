import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export const metadata = { title: "Ücretsiz Kayıt Ol" };

export default async function RegisterChoice({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const sp = await searchParams;
  const q = sp.next ? `?next=${encodeURIComponent(sp.next)}` : "";
  const options = [
    { href: `/kayit/cift${q}`, icon: "Heart", title: "Evleniyorum", text: "Düğün planı, bütçe, teklifler ve ortak çift hesabı. Eşinizi kendi hesabıyla davet edebilirsiniz." },
    { href: "/kayit/isletme", icon: "Store", title: "İşletme sahibiyim", text: "İşletmenizi doğrulanmış olarak pazaryerinde yayımlayın, müşteri ve rezervasyonlarınızı yönetin." },
  ];
  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-plum">Ücretsiz kayıt olun</h1>
      <p className="mt-2 text-muted">Üyelik ilk aşamada çiftler ve işletmeler için tamamen ücretsizdir.</p>
      <div className="mt-8 grid gap-4">
        {options.map((o) => (
          <Link key={o.href} href={o.href} className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-soft)] hover:border-brand/40 hover:shadow-[var(--shadow-card)]">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-powder-50 text-brand">
              <Icon name={o.icon} className="size-6" />
            </span>
            <span className="flex-1">
              <span className="block text-lg font-semibold text-ink group-hover:text-brand">{o.title}</span>
              <span className="mt-1 block text-sm text-muted">{o.text}</span>
            </span>
            <Icon name="ChevronRight" className="mt-3 size-5 text-brand" />
          </Link>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        Zaten hesabınız var mı?{" "}
        <Link href={`/giris${q}`} className="font-semibold text-brand hover:underline">
          Giriş yapın
        </Link>
      </p>
    </>
  );
}
