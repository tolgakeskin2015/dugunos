"use client";
import { resizeTo } from "@/lib/client-image";
import type { SitePhoto } from "@/lib/site-content";
import { uploadSitePhoto } from "@/server/actions/site-content";

export const PHOTO_ACCEPT = "image/jpeg,image/png,image/webp";

/** Fotoğrafı büyük + küçük kopya olarak hazırlayıp yükler. Hata mesajı kullanıcıya gösterilecek biçimdedir. */
export async function uploadPhoto(file: File, kind: "site_photo" | "card_photo"): Promise<SitePhoto> {
  let full: Awaited<ReturnType<typeof resizeTo>>;
  let thumb: Awaited<ReturnType<typeof resizeTo>>;
  try {
    full = await resizeTo(file, 1920);
    thumb = await resizeTo(file, 720, 0.8);
  } catch {
    throw new Error(`${file.name} açılamadı. JPG, PNG veya WEBP biçiminde bir fotoğraf seçin.`);
  }
  const fd = new FormData();
  fd.set("kind", kind);
  fd.set("file", full.file);
  if (kind === "site_photo") fd.set("thumb", thumb.file);
  fd.set("w", String(full.w));
  fd.set("h", String(full.h));
  const r = await uploadSitePhoto(fd);
  if ("error" in r) throw new Error(r.error);
  return r.photo;
}
