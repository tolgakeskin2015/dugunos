import { Icon } from "@/components/ui/icon";
import { ModuleHeader, ModuleTabs } from "@/components/panel/module-tabs";

export function InviteHeader({ active }: { active: "/isletme/davet" | "/isletme/davet/firma" }) {
  return (
    <>
      <ModuleHeader icon="Gift" title="Davet Et & Kazan" text="Müşterilerinizi ve birlikte çalıştığınız firmaları hazır davetiyeyle çağırın." />
      <ModuleTabs
        active={active}
        tabs={[
          { href: "/isletme/davet", label: "Müşteri daveti", icon: "Heart" },
          { href: "/isletme/davet/firma", label: "Firma daveti", icon: "Handshake" },
        ]}
      />
    </>
  );
}

/** Davet edenin kazancını anlatan maddeler. */
export function Gains({ title, items }: { title: string; items: { icon: string; title: string; text: string }[] }) {
  return (
    <section className="rounded-[var(--radius-card)] bg-plum p-5 text-white">
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <ul className="mt-4 space-y-4">
        {items.map((x) => (
          <li key={x.title} className="flex gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/12"><Icon name={x.icon} className="size-5" /></span>
            <span className="text-sm"><strong className="block">{x.title}</strong><span className="text-powder">{x.text}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}
