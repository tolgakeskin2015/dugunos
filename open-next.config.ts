import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Cloudflare Workers yapılandırması (OpenNext). Önbellek: derlemede üretilen statik sayfalar
// Worker'ın statik dosyalarından okunur; dinamik sayfalar her istekte sunucuda üretilir.
export default defineCloudflareConfig({});
