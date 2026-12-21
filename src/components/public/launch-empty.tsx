import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";

/** Liste henüz boşken gösterilen dolu, yönlendirici panel. Uydurma firma, sayı veya yorum göstermez;
 *  ziyaretçiye o an gerçekten kullanabileceği adımları sunar. */
export function LaunchEmpty({
  icon,
  title,
  text,
  actions,
  steps = DEFAULT_STEPS,
}: {
  icon: string;
  title: string;
  text: string;
  actions: ReactNode;
  steps?: { icon: string; title: string; text: string; href: string }[];
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-soft)]">
      <div className="grid lg:grid-cols-[1fr_1.15fr]">
        <div className="relative overflow-hidden bg-powder-50 p-7 sm:p-10">
          <span aria-hidden className="absolute -top-16 -right-16 size-56 rounded-full bg-powder" />
          <span aria-hidden className="absolute -bottom-20 -left-10 size-44 rounded-full bg-brand-50" />
          <div className="relative">
            <span className="grid size-14 place-items-center rounded-2xl bg-white text-brand shadow-[var(--shadow-soft)]">
              <Icon name={icon} className="size-7" strokeWidth={1.5} />
            </span>
            <p className="mt-5 text-xs font-semibold tracking-[0.3em] text-brand uppercase">Yeni yayında</p>
            <h2 className="mt-2 font-display text-2xl leading-snug font-semibold text-plum sm:text-[28px]">{title}</h2>
            <p className="mt-3 max-w-md text-muted">{text}</p>
            <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
          </div>
        </div>
        <div className="p-7 sm:p-10">
          <p className="text-sm font-semibold text-ink">Bu sırada yapabilecekleriniz</p>
          <ul className="mt-4 space-y-3">
            {steps.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="group flex items-start gap-4 rounded-2xl border border-line p-4 transition hover:border-brand/30 hover:bg-powder-50">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink group-hover:text-brand">{s.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{s.text}</span>
                  </span>
                  <Icon name="ArrowRight" className="mt-3 size-4 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-brand" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

const DEFAULT_STEPS = [
  { icon: "ClipboardList", title: "Ücretsiz düğün planınızı oluşturun", text: "Görev listesi, bütçe ve misafir listesi eşinizle ortak hesapta.", href: "/kayit/cift" },
  { icon: "Wallet", title: "Bütçenizi planlayın", text: "Üye olmadan kalem kalem düğün bütçesi çıkarın.", href: "/araclar/dugun-butcesi-planlayici" },
  { icon: "FileText", title: "Düğün rehberini okuyun", text: "Hazırlığın her adımı için yol gösteren yazılar.", href: "/rehber" },
];
