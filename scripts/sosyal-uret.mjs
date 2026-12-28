/**
 * Hazır sosyal medya içeriklerini üretir (panel stüdyosuyla aynı çizim kodu, src/lib/social-studio.ts).
 *   node scripts/sosyal-uret.mjs                 → henüz üretilmemiş paketler
 *   node scripts/sosyal-uret.mjs <anahtar…>      → belirtilenler (yeniden)
 *   node scripts/sosyal-uret.mjs --metin         → yalnızca metinleri paketler.json'a yazar
 * Gerekenler: playwright (Chromium) ve ffmpeg.
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "public/sosyal/hazir");
const args = process.argv.slice(2);
const FPS = 30;

const bundle = async (contents, format, globalName) =>
  (await build({ stdin: { contents, resolveDir: root, loader: "ts" }, bundle: true, write: false, format, globalName, tsconfig: path.join(root, "tsconfig.json"), logLevel: "error" })).outputFiles[0].text;

const { DESIGNS } = await import(`data:text/javascript;base64,${Buffer.from(await bundle('export { DESIGNS } from "@/content/sosyal/tasarimlar"', "esm")).toString("base64")}`);
const studio = await bundle('export * from "@/lib/social-studio"', "iife", "S");

const wanted = args.filter((a) => !a.startsWith("--"));
const todo = args.includes("--metin") ? [] : DESIGNS.filter((d) => d.spec && (wanted.length ? wanted.includes(d.key) : !existsSync(path.join(out, d.key))));

if (todo.length) {
  const { chromium } = require("playwright");
  const local = "/opt/pw-browsers/chromium";
  const browser = await chromium.launch(existsSync(local) ? { executablePath: local } : {});
  const face = (f, w) => `@font-face{font-family:"${f}";font-weight:${w};src:url(/og/fonts/${f.toLowerCase()}-${w}.ttf)}`;
  const html = `<!doctype html><html lang="tr"><style>${[500, 600, 700].flatMap((w) => [face("Poppins", w), face("Inter", w)]).join("")}:root{--font-poppins:"Poppins";--font-inter:"Inter"}</style><body></body></html>`;
  const types = { ".jpg": "image/jpeg", ".png": "image/png", ".ttf": "font/ttf" };
  const render = async (d) => {
    const page = await browser.newPage();
    await page.route("**/*", async (r) => {
      const p = decodeURIComponent(new URL(r.request().url()).pathname);
      if (p === "/") return r.fulfill({ contentType: "text/html; charset=utf-8", body: html });
      return r.fulfill({ contentType: types[path.extname(p)] ?? "application/octet-stream", body: await readFile(path.join(root, "public", path.normalize(p))) });
    });
    await page.goto("http://studyo.local/");
    await page.addScriptTag({ content: studio });
    await page.evaluate(async (spec) => {
      const a = await S.loadStudioAssets(spec);
      if (!document.fonts.check('700 60px "Poppins"', "ğ")) throw new Error("Yazı tipi yüklenemedi");
      const { canvas, ctx } = S.studioCanvas(spec.size);
      window.slide = (i) => (S.drawSlide(ctx, spec, i, a), canvas.toDataURL("image/jpeg", 0.92));
      window.frames_ = (from, n, fps) => Array.from({ length: n }, (_, k) => (S.drawVideoFrame(ctx, spec, a, (from + k) / fps), canvas.toDataURL("image/jpeg", 0.9)));
      window.seconds = S.studioDuration(spec);
    }, d.spec);
    const dir = path.join(out, d.key);
    await rm(dir, { recursive: true, force: true });
    await mkdir(dir, { recursive: true });
    const bin = (u) => Buffer.from(u.slice(u.indexOf(",") + 1), "base64");
    if (!d.video) {
      for (let i = 0; i < d.spec.slides.length; i++) await writeFile(path.join(dir, `${i + 1}.jpg`), bin(await page.evaluate((n) => window.slide(n), i)));
    } else {
      await writeFile(path.join(dir, "kapak.jpg"), bin(await page.evaluate(() => window.slide(0))));
      const seconds = await page.evaluate(() => window.seconds);
      const total = Math.round(seconds * FPS);
      const music = d.spec.music && d.spec.music !== "yok" ? ["-i", path.join(root, `public/sosyal/muzik/${d.spec.music}.mp3`), "-map", "0:v", "-map", "1:a", "-af", `afade=t=in:d=0.4,afade=t=out:st=${seconds - 1.6}:d=1.6`, "-c:a", "aac", "-b:a", "128k", "-ar", "48000"] : [];
      const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-r", String(FPS), "-i", "-", ...music, "-t", String(seconds), "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-maxrate", "8M", "-bufsize", "12M", "-vf", "scale=in_range=full:out_range=tv,format=yuv420p", "-color_range", "tv", "-g", "60", "-movflags", "+faststart", path.join(dir, "video.mp4")], { stdio: ["pipe", "inherit", "inherit"] });
      const ended = new Promise((res, rej) => ff.on("close", (c) => (c ? rej(new Error(`ffmpeg ${c}`)) : res())));
      for (let f = 0; f < total; f += 15) {
        for (const u of await page.evaluate(([a, n, fps]) => window.frames_(a, n, fps), [f, Math.min(15, total - f), FPS])) if (!ff.stdin.write(bin(u))) await new Promise((r) => ff.stdin.once("drain", r));
      }
      ff.stdin.end();
      await ended;
    }
    await page.close();
    console.log("✓", d.key);
  };
  const queue = [...todo];
  await Promise.all(Array.from({ length: 3 }, async () => { for (let d; (d = queue.shift()); ) await render(d); }));
  await browser.close();
}

const packs = [];
for (const d of DESIGNS) {
  const folder = d.dosyalar ?? d.key;
  const dir = path.join(out, folder);
  if (!existsSync(dir)) continue;
  const base = `/sosyal/hazir/${folder}`;
  const slides = (d.dosyalar ? DESIGNS.find((x) => x.key === d.dosyalar) : d)?.spec?.slides ?? [];
  const alt = (s) => [s.title, s.text, ...(s.items ?? [])].filter(Boolean).join(". ").slice(0, 300);
  const files = await readdir(dir);
  const media = d.video ? [{ type: "video", url: `${base}/video.mp4`, cover: { url: `${base}/kapak.jpg` } }] : slides.map((s, i) => ({ type: "image", url: `${base}/${i + 1}.jpg`, alt: alt(s) }));
  if (media.some((m) => !files.includes(path.basename(m.url)))) throw new Error(`${d.key}: dosya eksik, yeniden üretin`);
  packs.push({ key: d.key, title: d.title, kind: d.video ? "video" : media.length > 1 ? "carousel" : "image", captions: d.captions, media, platforms: d.platforms, aiMedia: d.aiMedia ?? true, ...(d.plan && { plan: d.plan }) });
}
await writeFile(path.join(root, "src/content/sosyal/paketler.json"), JSON.stringify(packs, null, 2) + "\n");
console.log(`${packs.length} paket yazıldı`);
