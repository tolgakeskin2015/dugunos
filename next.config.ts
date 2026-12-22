import type { NextConfig } from "next";
import { MERGED_CATEGORIES } from "./src/lib/categories";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  // Tıklama tuzağı, form yönlendirme ve eklenti tabanlı saldırılara karşı (betik kısıtlaması içermez; mevcut sayfaları etkilemez)
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Cloudflare Workers'ta Next görsel optimizasyonu ek ücretli servis gerektirir; bunun yerine
  // önceden üretilmiş küçük WebP kopyalarından srcset kurulur (src/lib/image-loader.ts).
  images: { loader: "custom", loaderFile: "./src/lib/image-loader.ts", deviceSizes: [320, 480, 640, 768, 1024, 1280, 1600], imageSizes: [96, 160, 240] },
  experimental: {
    // Kayıt formunda belge/logo/fotoğraf yüklemeleri için (dosya başına 10 MB sınırı sunucuda ayrıca uygulanır)
    serverActions: { bodySizeLimit: "40mb" },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Birleştirilen kategorilerin eski adresleri: Google'daki ve paylaşılmış bağlantılar kaybolmasın
  async redirects() {
    return Object.entries(MERGED_CATEGORIES).flatMap(([old, { to }]) => [
      { source: `/kategori/${old}/modeller/:model*`, destination: `/stil/${to}/:model*`, permanent: true },
      { source: `/stil/${old}/:model`, destination: `/stil/${to}/:model`, permanent: true },
      // /kategori/x, /stil/x, /{il}/x ve /{il}/{ilce}/x
      { source: `/:ust((?!firma|rehber|akademi|yasal|sayfa)[a-z0-9-]+)/${old}`, destination: `/:ust/${to}`, permanent: true },
      { source: `/:il/:ilce/${old}`, destination: `/:il/:ilce/${to}`, permanent: true },
      { source: "/:sayfa(ara|kampanyalar)", has: [{ type: "query" as const, key: "kategori", value: old }], destination: `/:sayfa?kategori=${to}`, permanent: true },
    ]);
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
