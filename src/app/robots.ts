import type { MetadataRoute } from "next";
import { env, isProd } from "@/lib/env";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  // Canlı ortam dışındaki (demo, staging) kurulumlar arama motorlarına kapalıdır
  if (!isProd) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/panel", "/isletme", "/yonetim", "/api", "/davet", "/sifre-sifirla", "/giris", "/kayit"] },
    sitemap: `${env.APP_URL}/sitemap.xml`,
  };
}
