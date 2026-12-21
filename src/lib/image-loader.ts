"use client";
import { RESPONSIVE_IMAGES } from "./responsive-images.generated";

/**
 * next/image yükleyicisi: Cloudflare Workers'ta görsel optimizasyon servisi yok (ek ücret), bu yüzden
 * scripts/gorsel-boyutlari.py ile önceden üretilmiş küçük kopyalardan istenen genişliğe en yakın olanı seçer.
 * Kopyası olmayan görseller (kullanıcı yüklemeleri, dış adresler) olduğu gibi döner.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const entry = RESPONSIVE_IMAGES[src];
  if (!entry) return src;
  const pick = entry.variants.find((w) => w >= width);
  return pick ? `${src.slice(0, -".webp".length)}.w${pick}.webp` : src;
}
