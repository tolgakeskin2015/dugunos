import type { Metadata } from "next";
import { mediaUrl, SHARE_WIDTH } from "@/lib/media-variants";

/**
 * Paylaşım önizlemesi (WhatsApp, Instagram, X): firmanın kendi fotoğrafı. twitter alanı da yazılır; yazılmazsa
 * kök düzendeki genel DüğünOS görseli kalır. Fotoğraf yoksa boş döner ve genel görsel kullanılır.
 */
export function shareImage(mediaId: string | null | undefined): Pick<Metadata, "openGraph" | "twitter"> {
  if (!mediaId) return {};
  const url = mediaUrl(mediaId, SHARE_WIDTH);
  return {
    openGraph: { siteName: "DüğünOS", locale: "tr_TR", type: "website", images: [url] },
    twitter: { card: "summary_large_image", images: [url] },
  };
}
