/**
 * Site haritasının ihtiyaç duyduğu hafif rehber listesi (adres, tarih, görsel).
 * Neden: sitemap.ts yazıların tamamını içe aktarınca aynı ~7 MB metin Worker paketine ikinci kez giriyor ve
 * Cloudflare "Script startup exceeded CPU time limit" diyerek yayını reddediyor.
 * `npm run build` öncesinde kendiliğinden çalışır (package.json → prebuild).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { GUIDES } from "../src/content/rehber";

const rows = GUIDES.map((g) => JSON.stringify([g.slug, g.updated, g.image]));
writeFileSync(new URL("../src/content/rehber-harita.json", import.meta.url), `[\n${rows.join(",\n")}\n]\n`);
console.log(`rehber-harita.json: ${rows.length} yazı`);

// Destek asistanının rehberde aradığı özet (başlık + sık sorulanlar). Worker paketine girmesin diye statik dosyadır (src/server/support/knowledge.ts okur).
const destek = GUIDES.map((g) => [g.slug, g.title, g.excerpt, g.faq.map((f) => [f.q, f.a])]);
mkdirSync(new URL("../public/destek/", import.meta.url), { recursive: true });
writeFileSync(new URL("../public/destek/rehber.json", import.meta.url), JSON.stringify(destek));
console.log(`destek/rehber.json: ${destek.length} yazı`);
