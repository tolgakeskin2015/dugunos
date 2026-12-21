/**
 * Tarayıcıda, yüklemeden önce büyük fotoğrafları küçültür (ör. telefondan gelen 4000 px / 6 MB kareler).
 * Kenar en fazla MAX_EDGE piksele indirilir; görsel kalitesi web gösterimi için yüksek tutulur (0,86).
 * Belge (ruhsat, vergi levhası) yüklemelerinde kullanılmaz: belgeler aslıyla saklanır.
 * Küçültme başarısız olur ya da dosyayı büyütürse asıl dosya döner.
 */
export const MAX_EDGE = 2000;
const SHRINK_OVER_BYTES = 1.5 * 1024 * 1024;

export async function shrinkImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || typeof createImageBitmap !== "function") return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size <= SHRINK_OVER_BYTES) {
      bmp.close();
      return file;
    }
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const g = canvas.getContext("2d");
    if (!g) return file;
    g.imageSmoothingQuality = "high";
    g.drawImage(bmp, 0, 0, w, h);
    bmp.close();
    // JPEG fotoğraflar JPEG kalır; PNG/WEBP (saydam olabilir) WEBP'ye çevrilir. Tarayıcı WEBP üretemiyorsa asıl dosya kalır.
    const type = file.type === "image/jpeg" ? "image/jpeg" : "image/webp";
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, type, 0.86));
    if (!blob || blob.type !== type || blob.size >= file.size) return file;
    const ext = type === "image/jpeg" ? "jpg" : "webp";
    return new File([blob], file.name.replace(/\.[^.]+$/, "") + "." + ext, { type, lastModified: file.lastModified });
  } catch {
    return file;
  }
}

/**
 * Fotoğrafı verilen kenara küçültüp yeniden kodlar (konum gibi EXIF bilgileri de böylece silinir) ve gerçek boyutunu döner.
 * Düğün sitesi galerisi gibi her fotoğrafın büyük + küçük kopyasının tutulduğu yerlerde kullanılır.
 */
export async function resizeTo(file: File, edge: number, quality = 0.84): Promise<{ file: File; w: number; h: number }> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, edge / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("Tarayıcı fotoğrafı işleyemedi.");
  g.fillStyle = "#FFFFFF"; // saydam PNG'ler JPEG'de siyah görünmesin
  g.fillRect(0, 0, w, h);
  g.imageSmoothingQuality = "high";
  g.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, "image/jpeg", quality));
  if (!blob) throw new Error("Tarayıcı fotoğrafı işleyemedi.");
  return { file: new File([blob], `${file.name.replace(/\.[^.]+$/, "") || "foto"}.jpg`, { type: "image/jpeg" }), w, h };
}
