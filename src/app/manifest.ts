import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

/** Telefonda "Ana ekrana ekle" ile uygulama gibi açılır (çevrimdışı önbellek yoktur; veriler her zaman günceldir). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DüğünOS",
    short_name: "DüğünOS",
    description: "Evliliğin akıllı hali: düğün planı, misafir listesi, teklifler ve düğün günü akışı tek yerde.",
    start_url: "/panel",
    scope: "/",
    display: "standalone",
    background_color: BRAND.colors.white,
    theme_color: BRAND.colors.pink,
    lang: "tr",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Misafir listesi", url: "/panel/misafirler" },
      { name: "Düğün günü akışı", url: "/panel/dugun-gunu" },
      { name: "İşletme: Bugün", url: "/isletme/bugun" },
    ],
  };
}
