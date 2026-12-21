import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

/** Search Console'a tek adresle gönderilebilen sitemap dizini: /sitemap/0.xml … /sitemap/81.xml (bkz. app/sitemap.ts). */
export function GET() {
  const now = new Date().toISOString();
  const items = Array.from({ length: 82 }, (_, i) => `  <sitemap><loc>${env.APP_URL}/sitemap/${i}.xml</loc><lastmod>${now}</lastmod></sitemap>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
