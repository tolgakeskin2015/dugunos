import { ModuleHeader, ModuleTabs } from "@/components/panel/module-tabs";

const ROOT = "/yonetim/otomatik";
export function AutoHeader({ active, title, text }: { active: "" | "/ziyaretler" | "/ziyaretler/baglantilar"; title: string; text: string }) {
  return (
    <>
      <ModuleHeader icon={active === "" ? "Bot" : active === "/ziyaretler" ? "TrendingUp" : "Megaphone"} title={title} text={text} />
      <ModuleTabs
        active={`${ROOT}${active}`}
        tabs={[
          { href: ROOT, label: "Sabah özeti", icon: "Bot" },
          { href: `${ROOT}/ziyaretler`, label: "Ziyaret ve üyelik", icon: "TrendingUp" },
          { href: `${ROOT}/ziyaretler/baglantilar`, label: "Reklam ve bağlantılar", icon: "Megaphone" },
        ]}
      />
    </>
  );
}
