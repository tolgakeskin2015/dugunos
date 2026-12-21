import { RESPONSIVE_IMAGES } from "./responsive-images.generated";

/**
 * Yerel statik görseller için srcset üretir (Cloudflare'de Next görsel optimizasyonu kapalı olduğundan
 * küçük kopyalar derleme öncesi scripts/gorsel-boyutlari.py ile hazırlanır).
 * Kopyası olmayan (ör. kullanıcı yüklemesi) görsellerde yalnızca src döner.
 */
export function responsiveImg(src: string, sizes: string): { src: string; srcSet?: string; sizes?: string } {
  const entry = RESPONSIVE_IMAGES[src];
  if (!entry || entry.variants.length === 0) return { src };
  const base = src.slice(0, -".webp".length);
  const srcSet = [...entry.variants.map((w) => `${base}.w${w}.webp ${w}w`), `${src} ${entry.w}w`].join(", ");
  return { src, srcSet, sizes };
}
