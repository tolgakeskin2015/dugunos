import type { NextConfig } from "next";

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
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
