import type { MetadataRoute } from "next";
import { env, isProd } from "@/lib/env";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  // Canlı ortam dışındaki (demo, staging) kurulumlar arama motorlarına kapalıdır
  if (!isProd) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/panel", "/isletme", "/yonetim", "/api", "/davet", "/dugun/", "/hosgeldin/", "/akis/", "/secim/", "/sarki/", "/ozet/", "/randevu/", "/sifre-sifirla", "/giris", "/kayit"] },
    // generateSitemaps ile bölünmüş haritalar: 0 genel, 1–81 il bazlı kategori sayfaları
    sitemap: [`${env.APP_URL}/sitemap-index.xml`, ...Array.from({ length: 82 }, (_, i) => `${env.APP_URL}/sitemap/${i}.xml`)],
  };
}
