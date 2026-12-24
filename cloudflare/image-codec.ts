/**
 * Yüklenen fotoğrafı Worker içinde küçültür (ücretsiz, açık kaynak jSquash/WebAssembly çözücüleri).
 * Gösterim kopyaları WebP, paylaşım kopyası JPEG olur. Asıl dosyaya dokunulmaz.
 */
import decodeJpeg, { init as initJpegDec } from "@jsquash/jpeg/decode";
import encodeJpeg, { init as initJpegEnc } from "@jsquash/jpeg/encode";
import decodePng, { init as initPng } from "@jsquash/png/decode";
import resize, { initResize } from "@jsquash/resize";
import decodeWebp, { init as initWebpDec } from "@jsquash/webp/decode";
import encodeWebp, { init as initWebpEnc } from "@jsquash/webp/encode";
import JPEG_DEC from "@jsquash/jpeg/codec/dec/mozjpeg_dec.wasm";
import JPEG_ENC from "@jsquash/jpeg/codec/enc/mozjpeg_enc.wasm";
// @ts-expect-error paketin kendi .wasm.d.ts dosyası Worker'daki modül biçimini tanımlamıyor
import PNG from "@jsquash/png/codec/pkg/squoosh_png_bg.wasm";
// @ts-expect-error paketin kendi .wasm.d.ts dosyası Worker'daki modül biçimini tanımlamıyor
import RESIZE from "@jsquash/resize/lib/resize/pkg/squoosh_resize_bg.wasm";
import WEBP_DEC from "@jsquash/webp/codec/dec/webp_dec.wasm";
import WEBP_ENC from "@jsquash/webp/codec/enc/webp_enc_simd.wasm";
import { SHARE_WIDTH } from "../src/lib/media-variants";
import { imageInfo, MAX_PIXELS, type Shrunk } from "./media-variants";

// Workers'ta ImageData yoktur; çözücüler yalnızca bu üç alanı kullanır
class PixelData {
  constructor(public data: Uint8ClampedArray, public width: number, public height: number) {}
}

let ready: Promise<unknown> | undefined;
function init() {
  (globalThis as { ImageData?: unknown }).ImageData ??= PixelData;
  ready ??= Promise.all([initJpegDec(JPEG_DEC), initJpegEnc(JPEG_ENC), initPng(PNG), initResize(RESIZE), initWebpDec(WEBP_DEC), initWebpEnc(WEBP_ENC)]).catch((e) => {
    ready = undefined;
    throw e;
  });
  return ready;
}

let queue: Promise<unknown> = Promise.resolve();

/** Worker'ın belleği 128 MB: görseller sırayla işlenir, çok büyükler (null) aslıyla sunulur. */
export function shrinkImage(buf: ArrayBuffer, width: number): Promise<Shrunk | null> {
  const job = queue.then(() => run(buf, width));
  queue = job.catch(() => undefined);
  return job;
}

async function run(buf: ArrayBuffer, width: number): Promise<Shrunk | null> {
  const info = imageInfo(new Uint8Array(buf));
  if (!info || info.width * info.height > MAX_PIXELS) return null;
  await init();
  // preserveOrientation: telefonun yan kaydettiği kareler dik çevrilir
  let img = info.type === "image/jpeg" ? await decodeJpeg(buf, { preserveOrientation: true }) : info.type === "image/png" ? await decodePng(buf) : await decodeWebp(buf);
  const source = img.width;
  if (img.width > width) img = await resize(img, { width, height: Math.max(1, Math.round((img.height * width) / img.width)) });
  const share = width === SHARE_WIDTH;
  if (share) flatten(img.data);
  const out = share ? await encodeJpeg(img, { quality: 80 }) : await encodeWebp(img, { quality: 78, method: 4 });
  // Zaten küçük olan dosya yeniden kodlanınca büyüyebilir: o durumda aslı kopya olarak kullanılır
  if (source <= width && out.byteLength >= buf.byteLength && (!share || info.type === "image/jpeg")) return { body: buf, type: info.type };
  return { body: out, type: share ? "image/jpeg" : "image/webp" };
}

/** Saydam alanlar JPEG'de siyah görünmesin: beyaz zemin. */
function flatten(d: Uint8ClampedArray) {
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3];
    if (a === 255) continue;
    for (let c = 0; c < 3; c++) d[i + c] = Math.round((d[i + c] * a + 255 * (255 - a)) / 255);
    d[i + 3] = 255;
  }
}
