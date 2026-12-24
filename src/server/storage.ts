import "server-only";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { createHmac, randomUUID } from "node:crypto";
import { db } from "@/db";
import { mediaAssets } from "@/db/schema";
import { env } from "@/lib/env";
import { safeEqual, sha256 } from "@/lib/crypto";
import { variantKey, variantKeys } from "@/lib/media-variants";

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

const SIGNATURES: { mime: string; ext: string; test: (b: Buffer) => boolean }[] = [
  { mime: "image/jpeg", ext: "jpg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { mime: "image/png", ext: "png", test: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { mime: "image/webp", ext: "webp", test: (b) => b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP" },
  { mime: "application/pdf", ext: "pdf", test: (b) => b.subarray(0, 5).toString() === "%PDF-" },
];

export type UploadPurpose = "logo" | "gallery" | "license" | "avatar" | "try_on" | "room_photo" | "document" | "real_wedding" | "guest_photo" | "package_photo" | "model_photo" | "site_photo" | "card_photo" | "proof_photo" | "social" | "company_document";

/**
 * Dosya yükleme güvenliği: boyut sınırı, içerik imzasına (magic bytes) göre tür doğrulaması,
 * tahmin edilemez depolama anahtarı ve özet (sha256). Dosya adları asla yol olarak kullanılmaz.
 */
export async function storeUpload(
  file: File,
  meta: { purpose: UploadPurpose; ownerUserId: string; businessId?: string; coupleId?: string; accessLevel: "public" | "private"; allow: ("image" | "pdf")[] },
) {
  if (!(file instanceof File) || file.size === 0) throw new UploadError("Dosya seçilmedi.");
  if (file.size > MAX_UPLOAD_BYTES) throw new UploadError("Dosya 10 MB'den büyük olamaz.");
  const buf = Buffer.from(await file.arrayBuffer());
  const sig = SIGNATURES.find((s) => s.test(buf));
  const allowed = sig && ((sig.mime.startsWith("image/") && meta.allow.includes("image")) || (sig.mime === "application/pdf" && meta.allow.includes("pdf")));
  if (!sig || !allowed) throw new UploadError(`Desteklenmeyen dosya türü (${meta.allow.includes("pdf") ? "JPG, PNG, WEBP veya PDF" : "JPG, PNG veya WEBP"} yükleyin).`);
  const now = new Date();
  const key = `${meta.accessLevel}/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}.${sig.ext}`;
  await putObject(key, buf, sig.mime);
  const [row] = await db
    .insert(mediaAssets)
    .values({
      ownerUserId: meta.ownerUserId,
      businessId: meta.businessId,
      coupleId: meta.coupleId,
      accessLevel: meta.accessLevel,
      purpose: meta.purpose,
      storageKey: key,
      mimeType: sig.mime,
      sizeBytes: buf.length,
      sha256: sha256(buf),
      originalName: file.name.slice(0, 255),
    })
    .returning();
  return row;
}

// ───────────── Sürücüler: yerel disk (geliştirme) ve S3 uyumlu nesne depolama (canlı) ─────────────

function localPath(key: string) {
  const root = path.resolve(env.STORAGE_DIR);
  const full = path.resolve(root, key);
  if (!full.startsWith(root + path.sep)) throw new Error("Geçersiz anahtar");
  return full;
}

let s3: import("@aws-sdk/client-s3").S3Client | null = null;
async function s3Client() {
  const { S3Client } = await import("@aws-sdk/client-s3");
  s3 ??= new S3Client({
    endpoint: env.S3_ENDPOINT,
    region: env.S3_REGION,
    forcePathStyle: env.S3_FORCE_PATH_STYLE === "true",
    credentials: { accessKeyId: env.S3_ACCESS_KEY_ID!, secretAccessKey: env.S3_SECRET_ACCESS_KEY! },
  });
  return s3;
}

/** Kova (bucket) herkese kapalı olmalıdır; dosyalar yalnızca /api/v1/media üzerinden yetki kontrolüyle sunulur. */
async function putObject(key: string, body: Buffer, contentType: string) {
  if (env.STORAGE_DRIVER === "s3") {
    const { PutObjectCommand } = await import("@aws-sdk/client-s3");
    await (await s3Client()).send(new PutObjectCommand({ Bucket: env.S3_BUCKET, Key: key, Body: body, ContentType: contentType }));
    return;
  }
  const full = localPath(key);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, body, { mode: 0o640 });
}

export async function readStored(key: string): Promise<Buffer> {
  if (env.STORAGE_DRIVER === "s3") {
    const { GetObjectCommand } = await import("@aws-sdk/client-s3");
    const r = await (await s3Client()).send(new GetObjectCommand({ Bucket: env.S3_BUCKET, Key: key }));
    if (!r.Body) throw new Error("Boş nesne");
    return Buffer.from(await r.Body.transformToByteArray());
  }
  return readFile(localPath(key));
}

const imageMime = (b: Buffer) => SIGNATURES.find((s) => s.mime.startsWith("image/") && s.test(b))?.mime ?? null;

/** Fotoğrafın hazır küçük kopyası; henüz üretilmemişse null. */
export async function readVariant(storageKey: string, w: number): Promise<{ body: Buffer; mime: string } | null> {
  const body = await readStored(variantKey(storageKey, w)).catch(() => null);
  const mime = body && imageMime(body);
  return body && mime ? { body, mime } : null;
}

/** Worker'ın ürettiği küçük kopyayı aslının yanına yazar; görsel değilse false. */
export async function storeVariant(storageKey: string, w: number, body: Buffer): Promise<boolean> {
  const mime = imageMime(body);
  if (!mime) return false;
  await putObject(variantKey(storageKey, w), body, mime);
  return true;
}

/** Dosyayı ve varsa küçük kopyalarını siler. */
export async function deleteStored(key: string) {
  await Promise.all([deleteObject(key), ...variantKeys(key).map((k) => deleteObject(k))]);
}

async function deleteObject(key: string) {
  if (env.STORAGE_DRIVER === "s3") {
    const { DeleteObjectCommand } = await import("@aws-sdk/client-s3");
    await (await s3Client()).send(new DeleteObjectCommand({ Bucket: env.S3_BUCKET, Key: key }));
    return;
  }
  let full: string;
  try {
    full = localPath(key);
  } catch {
    return;
  }
  await rm(full, { force: true });
}

export class UploadError extends Error {}

// ───────────── Doğrudan yükleme (sunucusuz ortamın istek boyutu sınırını aşmak için) ─────────────
//
// Tarayıcı dosyayı imzalı adresle doğrudan nesne depolamadaki geçici "staging/" alanına yükler; form yalnızca
// imzalı bir bilet gönderir. Sunucu bileti doğrular, dosyayı depolamadan okur ve storeUpload ile AYNI
// doğrulamalardan (boyut, içerik imzası) geçirir; ardından geçici nesneyi siler.

export const directUploadsEnabled = () => env.STORAGE_DRIVER === "s3";

const ticketSig = (payload: string) => createHmac("sha256", env.DATA_ENCRYPTION_KEY).update(`upload:${payload}`).digest("base64url");

export function signUploadTicket(t: { key: string; name: string; size: number }) {
  const payload = Buffer.from(JSON.stringify(t)).toString("base64url");
  return `${payload}.${ticketSig(payload)}`;
}

export function verifyUploadTicket(ticket: string): { key: string; name: string; size: number } | null {
  const [payload, sig] = ticket.split(".");
  if (!payload || !sig || !safeEqual(sig, ticketSig(payload))) return null;
  try {
    const t = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof t.key !== "string" || !/^staging\/[0-9a-f-]{36}$/.test(t.key)) return null;
    return { key: t.key, name: String(t.name ?? "dosya").slice(0, 255), size: Number(t.size) };
  } catch {
    return null;
  }
}

export async function presignStagingUpload(size: number, contentType: string) {
  const { PutObjectCommand } = await import("@aws-sdk/client-s3");
  const { getSignedUrl } = await import("@aws-sdk/s3-request-presigner");
  const key = `staging/${randomUUID()}`;
  // Boyut imzaya dahildir: farklı büyüklükte dosya depolama tarafından reddedilir
  const url = await getSignedUrl(await s3Client(), new PutObjectCommand({ Bucket: env.S3_BUCKET, Key: key, ContentLength: size, ContentType: contentType }), { expiresIn: 600 });
  return { key, url };
}

/**
 * Formdaki dosyaları toplar: doğrudan gönderilen File nesneleri ve `${name}__staged` biletleri.
 * Dönen dosyalar storeUpload'a verilir; geçici nesneler `cleanup` ile silinir.
 */
export async function collectFormFiles(fd: FormData, name: string) {
  const files = fd.getAll(name).filter((f): f is File => f instanceof File && f.size > 0);
  const staged: string[] = [];
  for (const v of fd.getAll(`${name}__staged`)) {
    if (typeof v !== "string") continue;
    const t = verifyUploadTicket(v);
    if (!t) throw new UploadError("Yükleme bileti geçersiz. Dosyayı yeniden seçin.");
    if (t.size > MAX_UPLOAD_BYTES) throw new UploadError("Dosya 10 MB'den büyük olamaz.");
    const buf = await readStored(t.key).catch(() => null);
    if (!buf) throw new UploadError("Dosya yüklenemedi. Lütfen yeniden seçin.");
    staged.push(t.key);
    files.push(new File([new Uint8Array(buf)], t.name));
  }
  return { files, cleanup: () => Promise.all(staged.map((k) => deleteStored(k).catch(() => {}))) };
}

// ───────────── Sosyal medya görsel ve videoları ─────────────

/** Supabase'in varsayılan dosya sınırı 50 MB'dir; stüdyonun ürettiği videolar 10–20 MB civarındadır. */
export const MAX_SOCIAL_VIDEO_BYTES = 45 * 1024 * 1024;
const isMp4 = (b: Buffer) => b.subarray(4, 8).toString() === "ftyp";

/** Dosyayı kısa süreliğine herkesin indirebileceği imzalı adres (platformlar medyayı bu adresten alır). */
export async function presignRead(key: string, seconds = 2 * 3600): Promise<string | null> {
  if (env.STORAGE_DRIVER !== "s3") return null;
  const { GetObjectCommand } = await import("@aws-sdk/client-s3");
  const { getSignedUrl } = await import("@aws-sdk/s3-request-presigner");
  return getSignedUrl(await s3Client(), new GetObjectCommand({ Bucket: env.S3_BUCKET, Key: key }), { expiresIn: seconds });
}

/** Yönetim panelinden sosyal medya için yüklenen JPEG görsel ya da MP4 video. Yetki kontrolü çağırandadır. */
export async function storeSocialMedia(file: File, ownerUserId: string) {
  const buf = Buffer.from(await file.arrayBuffer());
  const image = SIGNATURES[0].test(buf);
  if (!image && !isMp4(buf)) throw new UploadError("Yalnızca JPEG görsel ya da MP4 video yüklenebilir.");
  if (buf.length > (image ? 8 * 1024 * 1024 : MAX_SOCIAL_VIDEO_BYTES)) throw new UploadError(image ? "Görsel 8 MB'den büyük olamaz." : "Video 45 MB'den büyük olamaz.");
  const now = new Date();
  const mime = image ? "image/jpeg" : "video/mp4";
  const key = `public/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}.${image ? "jpg" : "mp4"}`;
  await putObject(key, buf, mime);
  const [row] = await db
    .insert(mediaAssets)
    .values({ ownerUserId, accessLevel: "public", purpose: "social", storageKey: key, mimeType: mime, sizeBytes: buf.length, sha256: sha256(buf), originalName: file.name.slice(0, 255) })
    .returning();
  return row;
}

// ───────────── E-posta ekleri ─────────────

/** E-posta ekini özel alana yazar; tür kısıtı yoktur, bu yüzden dosya yalnızca indirme olarak sunulur (api/v1/eposta/ek). */
export async function storeMailFile(buf: Buffer) {
  const now = new Date();
  const key = `private/eposta/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}`;
  await putObject(key, buf, "application/octet-stream");
  return key;
}
