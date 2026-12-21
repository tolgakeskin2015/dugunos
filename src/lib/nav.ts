import type { Viewer } from "@/lib/auth/session";

export const PUBLIC_NAV = [
  { label: "Ana Sayfa", href: "/" },
  {
    label: "Çiftler İçin",
    href: "/ciftler-icin",
    children: [
      { label: "Düğününü planla", href: "/dugun-planla" },
      { label: "Akıllı evlilik planı", href: "/ciftler-icin#plan" },
      { label: "Ortak çift hesabı", href: "/ciftler-icin#ortak-hesap" },
      { label: "Bütçe yönetimi", href: "/ciftler-icin#butce" },
      { label: "Kategorileri keşfet", href: "/kategoriler" },
      { label: "Düğün rehberi", href: "/rehber" },
      { label: "Gelin rehberi", href: "/rehber/gelin" },
      { label: "Damat rehberi", href: "/rehber/damat" },
      { label: "Ücretsiz araçlar", href: "/araclar" },
      { label: "Kampanyalar", href: "/kampanyalar" },
      { label: "Gerçek düğünler", href: "/gercek-dugunler" },
      { label: "Stil testi", href: "/stil-testi" },
    ],
  },
  {
    label: "İşletmeler İçin",
    href: "/isletmeler-icin",
    children: [
      { label: "İşletme Yönetim OS", href: "/isletmeler-icin" },
      { label: "İşletmeler arası ticaret", href: "/isletmeler-icin#b2b" },
      { label: "Ücretsiz işletme kaydı", href: "/kayit/isletme" },
    ],
  },
  {
    label: "Çözümler",
    href: "/cozumler",
    children: [
      { label: "Evlilik İhale Merkezi", href: "/cozumler#ihale" },
      { label: "Yapay Zekâ Asistanı", href: "/cozumler#yapay-zeka" },
      { label: "Salon tasarımı", href: "/cozumler#salon-tasarimi" },
      { label: "Toplu çeyiz alımı", href: "/cozumler#toplu-ceyiz" },
    ],
  },
  { label: "Evlilik Paketleri", href: "/paketler" },
  { label: "Akademi", href: "/akademi" },
];

export function panelHref(v: Pick<Viewer, "accountType"> | null) {
  if (!v) return "/giris";
  return v.accountType === "admin" ? "/yonetim" : v.accountType === "business" ? "/isletme" : "/panel";
}
