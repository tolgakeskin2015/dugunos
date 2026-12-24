/**
 * Yüklenen herkese açık fotoğrafların küçük kopyaları: /api/v1/media/<id>?w=<genişlik>.
 * Asıl dosya hiç değişmez. Kopyaları zamanlanmış GitHub iş akışı üretir (scripts/fotograf-kopyalari.mjs, ücretsiz)
 * ve depoda aslının yanına yazar; hazır olana kadar aslı gösterilir. Sunucu, tarayıcı ve Worker ortak kullanır.
 */
export const DISPLAY_WIDTHS = [160, 480, 960, 1600] as const;
/** Paylaşım önizlemesi: JPEG, çünkü WhatsApp büyük (yaklaşık 600 KB üstü) görselleri göstermiyor. */
export const SHARE_WIDTH = 1200;
const ALL: readonly number[] = [...DISPLAY_WIDTHS, SHARE_WIDTH];

export const MAX_VARIANT_BYTES = 3 * 1024 * 1024;

/** ?w= değeri; yalnızca tanımlı genişlikler geçer (rastgele değerlerle depo ve işlemci doldurulamaz). */
export function variantWidth(params: URLSearchParams): number | null {
  const w = Number(params.get("w"));
  return ALL.includes(w) ? w : null;
}

/** Kopyanın depo anahtarı: aslının yanında, uzantısız. */
export const variantKey = (storageKey: string, w: number) => `${storageKey}.w${w}`;
/** Aslı silinince birlikte silinecek kopyalar. */
export const variantKeys = (storageKey: string) => (/\.(jpg|png|webp)$/.test(storageKey) ? ALL.map((w) => variantKey(storageKey, w)) : []);

export const mediaUrl = (id: string, w?: (typeof DISPLAY_WIDTHS)[number] | typeof SHARE_WIDTH) => `/api/v1/media/${id}${w ? `?w=${w}` : ""}`;

/** <img> için src + srcset: tarayıcı ekranda kaplayacağı alana (sizes) uygun kopyayı indirir. */
export function mediaImg(id: string, sizes: string) {
  return { src: mediaUrl(id, 960), srcSet: DISPLAY_WIDTHS.map((w) => `${mediaUrl(id, w)} ${w}w`).join(", "), sizes };
}
