/** Fotoğraf kopyalarının codec'ten bağımsız kısmı: boyut okuma ve kopyayı uygulamaya imzalı kaydetme. */
import { variantSignText } from "../src/lib/media-variants";
import { sign } from "./cron";

export type Shrunk = { body: ArrayBuffer; type: string };
export type Shrink = (buf: ArrayBuffer, width: number) => Promise<Shrunk | null>;

/** Çözülmüş hali 36 MB; site yüklemede fotoğrafları zaten en çok 2000 piksele (4 MP) indirir. */
export const MAX_PIXELS = 9_000_000;

/** Dosyayı çözmeden tür ve piksel boyutu. Tanınmayan dosyada null. */
export function imageInfo(b: Uint8Array): { type: "image/jpeg" | "image/png" | "image/webp"; width: number; height: number } | null {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  if (b.length > 24 && v.getUint32(0) === 0x89504e47) return { type: "image/png", width: v.getUint32(16), height: v.getUint32(20) };
  if (b.length > 30 && v.getUint32(0) === 0x52494646 && v.getUint32(8) === 0x57454250) {
    const kind = v.getUint32(12);
    const u24 = (o: number) => b[o] | (b[o + 1] << 8) | (b[o + 2] << 16);
    if (kind === 0x56503858) return { type: "image/webp", width: u24(24) + 1, height: u24(27) + 1 }; // VP8X
    if (kind === 0x5650384c) {
      const n = v.getUint32(21, true); // VP8L
      return { type: "image/webp", width: (n & 0x3fff) + 1, height: ((n >>> 14) & 0x3fff) + 1 };
    }
    if (kind === 0x56503820) return { type: "image/webp", width: v.getUint16(26, true) & 0x3fff, height: v.getUint16(28, true) & 0x3fff };
    return null;
  }
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let o = 2;
  while (o + 9 < b.length) {
    if (b[o] !== 0xff) return null;
    const m = b[o + 1];
    if (m === 0xff) {
      o++;
      continue;
    }
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return { type: "image/jpeg", width: v.getUint16(o + 7), height: v.getUint16(o + 5) };
    o += 2 + v.getUint16(o + 2);
  }
  return null;
}

/** Üretilen kopyayı depoya yazdıran imzalı istek (doğrulama: src/app/api/v1/media/[id]/route.ts → PUT). */
export async function signedVariantRequest(url: URL, id: string, w: number, body: ArrayBuffer, secret: string, now = Date.now()): Promise<Request> {
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", body)), (x) => x.toString(16).padStart(2, "0")).join("");
  return new Request(`${url.origin}/api/v1/media/${id}?w=${w}`, { method: "PUT", body, headers: { "x-kopya-at": String(now), "x-kopya-signature": await sign(variantSignText(String(now), id, w, hash), secret) } });
}
