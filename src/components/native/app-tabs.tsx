import { headers } from "next/headers";
import { parseNativeApp } from "@/lib/native-app";
import { getCoupleContext, getViewer, hasCoupleScope } from "@/server/authz";
import { AppTabBar, type AppTab } from "./app-tab-bar";

const GUEST: AppTab[] = [
  { href: "/uygulama", label: "Başlangıç", icon: "House" },
  { href: "/kategoriler", label: "Firmalar", icon: "Store", also: ["/kategori", "/firma", "/ara", "/paketler"] },
  { href: "/dugun-planla", label: "Planla", icon: "CalendarHeart", also: ["/araclar"] },
  { href: "/rehber", label: "Rehber", icon: "Lightbulb" },
  { href: "/giris", label: "Giriş", icon: "UserRound", also: ["/kayit"] },
];
const BUSINESS: AppTab[] = [
  { href: "/isletme", label: "Panel", icon: "House", exact: true },
  { href: "/isletme/bugun", label: "Bugün", icon: "CalendarDays" },
  { href: "/isletme/teklifler", label: "Teklifler", icon: "Gavel" },
  { href: "/isletme/takvim", label: "Takvim", icon: "CalendarCheck", also: ["/isletme/rezervasyonlar"] },
  { href: "/isletme/mesajlar", label: "Mesajlar", icon: "MessageSquare" },
];
const ADMIN: AppTab[] = [
  { href: "/yonetim", label: "Yönetim", icon: "LayoutDashboard" },
  { href: "/kategoriler", label: "Firmalar", icon: "Store", also: ["/kategori", "/firma", "/ara"] },
];

/** Telefon uygulamasının alt menüsü. Sitede hiç üretilmez; uygulama sayfaları kenar önbelleğinde ayrı tutulur. */
export async function AppTabs() {
  if (!parseNativeApp((await headers()).get("user-agent"))) return null;
  const viewer = await getViewer();
  if (!viewer) return <AppTabBar tabs={GUEST} />;
  if (viewer.accountType === "business") return <AppTabBar tabs={BUSINESS} />;
  if (viewer.accountType === "admin") return <AppTabBar tabs={ADMIN} />;
  const ctx = await getCoupleContext();
  const can = (scope: "offers" | "guests" | "tasks") => !!ctx && hasCoupleScope(ctx, scope);
  const tabs: (AppTab | false)[] = [
    { href: "/panel", label: "Planım", icon: "House", exact: true },
    { href: "/kategoriler", label: "Firmalar", icon: "Store", also: ["/kategori", "/firma", "/ara", "/paketler"] },
    can("offers") ? { href: "/panel/teklifler", label: "Teklifler", icon: "FileText" } : can("tasks") && { href: "/panel/planlama", label: "Yapılacak", icon: "ListChecks" },
    can("guests") && { href: "/panel/misafirler", label: "Misafirler", icon: "Users" },
    can("offers") && { href: "/panel/mesajlar", label: "Mesajlar", icon: "MessageSquare" },
  ];
  return <AppTabBar tabs={tabs.filter((t) => !!t)} />;
}
