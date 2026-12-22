import { ModuleHeader, ModuleTabs } from "@/components/panel/module-tabs";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ActiveTabIntoView } from "./active-tab";

const ROOT = "/yonetim/sosyal-medya";
export function SocialHeader({ active, drafts }: { active: "" | "/icerikler" | "/takvim" | "/yeni" | "/hesaplar"; drafts?: number }) {
  return (
    <>
      <ModuleHeader icon="Share2" title="Sosyal Medya Merkezi" text="Gönderi ve videoları hazırlayın, onaylayın, zamanı gelince paylaşılsın.">
        <ButtonLink href={`${ROOT}/yeni`}><Icon name="Plus" className="size-4" /> Yeni gönderi</ButtonLink>
      </ModuleHeader>
      <ModuleTabs
        active={`${ROOT}${active}`}
        tabs={[
          { href: ROOT, label: "Genel bakış", icon: "LayoutDashboard" },
          { href: `${ROOT}/icerikler`, label: "İçerikler", icon: "Layers", count: drafts },
          { href: `${ROOT}/takvim`, label: "Takvim", icon: "CalendarDays" },
          { href: `${ROOT}/yeni`, label: "Stüdyo", icon: "Palette" },
          { href: `${ROOT}/hesaplar`, label: "Hesaplar ve Ayarlar", icon: "Settings" },
        ]}
      />
      <ActiveTabIntoView />
    </>
  );
}
