import { ModuleHeader, ModuleTabs } from "@/components/panel/module-tabs";

export const DESK = "/yonetim/destek-hatti";
export function DeskHeader({ active, waiting }: { active: string; waiting?: number }) {
  return (
    <>
      <ModuleHeader icon="MessageSquare" title="Destek Hattı" text="Asistan yanıtlar, çözemediği soru size düşer" />
      <ModuleTabs
        active={active}
        tabs={[
          { href: DESK, label: "Sohbetler", icon: "Inbox", count: waiting, alert: true },
          { href: `${DESK}/bilgi`, label: "Bilgi bankası", icon: "Lightbulb" },
          { href: `${DESK}/ayarlar`, label: "Ayarlar ve deneme", icon: "Settings" },
        ]}
      />
    </>
  );
}
