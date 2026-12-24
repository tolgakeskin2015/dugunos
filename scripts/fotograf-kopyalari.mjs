/**
 * Firmaların yüklediği herkese açık fotoğrafların küçük kopyalarını üretir ve siteye kaydeder.
 * .github/workflows/fotograf-kopyalari.yml çalıştırır. Site Worker'ında yapılmaz: 128 MB bellek siteyle ortaktır,
 * yoğunlukta sayfaları da düşürüyordu. Genişlikler src/lib/media-variants.ts ile aynı olmalı (test denetler).
 */
import { pathToFileURL } from "node:url";

export const DISPLAY = [160, 480, 960, 1600];
export const SHARE = 1200;

/** Asıl dosyadan kopyaları üretir. Zaten küçük dosya yeniden kodlanınca büyürse aslı kullanılır. */
export async function makeCopies(sharp, original) {
  // rotate(): telefonun yan kaydettiği kareler dik çevrilir
  const upright = await sharp(original, { limitInputPixels: 100_000_000 }).rotate().toBuffer({ resolveWithObject: true });
  const { width, height } = upright.info;
  const copies = [];
  for (const w of [...DISPLAY, SHARE]) {
    const img = sharp(original).rotate().resize({ width: w, withoutEnlargement: true });
    const share = w === SHARE;
    const out = await (share ? img.flatten({ background: "#ffffff" }).jpeg({ quality: 80, mozjpeg: true }) : img.webp({ quality: 78 })).toBuffer();
    const isJpeg = original[0] === 0xff && original[1] === 0xd8;
    copies.push({ w, body: width <= w && out.length >= original.length && (!share || isJpeg) ? original : out });
  }
  return { width, height, copies };
}

async function main() {
  const { default: sharp } = await import("sharp");
  const site = "https://dugunos.com";
  let token = { value: "", at: 0 };
  // GitHub kimliği kısa ömürlüdür; uzun çalışmada yenilenir
  const auth = async () => {
    if (Date.now() - token.at > 120_000) {
      const r = await fetch(`${process.env.ACTIONS_ID_TOKEN_REQUEST_URL}&audience=dugunos-fotograf-kopyalari`, { headers: { authorization: `bearer ${process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN}` } });
      if (!r.ok) throw new Error(`GitHub kimliği alınamadı: ${r.status}`);
      token = { value: (await r.json()).value, at: Date.now() };
    }
    return { authorization: `Bearer ${token.value}` };
  };
  const api = async (query, init = {}) => {
    const r = await fetch(`${site}/api/v1/sistem/fotograf-kopyalari${query}`, { ...init, headers: { ...(await auth()), ...init.headers } });
    if (!r.ok) throw new Error(`Site ${init.method ?? "GET"} ${r.status}`);
    return r;
  };
  const { ids } = await (await api("")).json();
  let ok = 0;
  let failed = 0;
  for (const id of ids) {
    try {
      const r = await fetch(`${site}/api/v1/media/${id}`);
      if (!r.ok) throw new Error(`Fotoğraf okunamadı: ${r.status}`);
      const original = Buffer.from(await r.arrayBuffer());
      const made = await makeCopies(sharp, original).catch((e) => {
        console.error(`${id}: işlenemedi, aslı gösterilecek (${e.message})`);
        return { width: 0, height: 0, copies: [] };
      });
      // 3 MB üstünü site kabul etmez; o genişlikte aslı gösterilir
      for (const c of made.copies.filter((x) => x.body.length <= 3 * 1024 * 1024)) await api(`?id=${id}&w=${c.w}`, { method: "PUT", body: c.body });
      await api("", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, width: made.width, height: made.height }) });
      ok++;
    } catch (e) {
      failed++;
      console.error(`${id}: ${e.message}`);
    }
  }
  console.log(`Bekleyen ${ids.length}, tamamlanan ${ok}, sonraki çalışmaya kalan ${failed}`);
  if (failed) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
