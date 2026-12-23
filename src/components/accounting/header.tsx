import type { ReactNode } from "react";
import { ModuleHeader, ModuleTabs } from "@/components/panel/module-tabs";

const TABS = [
  { href: "/yonetim/muhasebe", label: "Özet", icon: "LayoutDashboard" },
  { href: "/yonetim/muhasebe/hareketler", label: "Gelir ve gider", icon: "Coins" },
  { href: "/yonetim/muhasebe/faturalar", label: "Faturalar", icon: "FileText" },
  { href: "/yonetim/muhasebe/ayarlar", label: "Bağlantı ve ayarlar", icon: "Settings" },
];

export function AccountingHeader({ active, children }: { active: string; children?: ReactNode }) {
  return (
    <>
      <ModuleHeader icon="Landmark" title="Muhasebe ve Fatura" text="DüğünOS'un kendi gelirleri, giderleri ve kestiği faturalar">{children}</ModuleHeader>
      <ModuleTabs tabs={TABS} active={active} />
    </>
  );
}
