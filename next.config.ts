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
  // Görseller zaten WebP; Cloudflare Workers'ta Next görsel optimizasyonu ek servis gerektirir.
  images: { unoptimized: true },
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
