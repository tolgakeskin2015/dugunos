"use server";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { MAX_UPLOAD_BYTES, directUploadsEnabled, presignStagingUpload, signUploadTicket } from "@/server/storage";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

/**
 * Doğrudan yükleme için imzalı adres verir. Kayıt formunda da kullanıldığından oturum gerektirmez;
 * IP başına sınırlıdır. Asıl tür ve içerik doğrulaması form gönderildiğinde sunucuda yapılır.
 */
export async function requestUploadUrl(input: { name: string; size: number; type: string }) {
  if (!directUploadsEnabled()) return { error: "Doğrudan yükleme kapalı." } as const;
  const p = z.object({ name: z.string().max(255), size: z.number().int().min(1).max(MAX_UPLOAD_BYTES), type: z.string().max(100) }).safeParse(input);
  if (!p.success) return { error: "Dosya 10 MB'den büyük olamaz." } as const;
  if (!ALLOWED.includes(p.data.type)) return { error: "Desteklenmeyen dosya türü." } as const;
  const { ip } = await requestMeta();
  if (!(await rateLimit(`upload-url:${ip}`, 60, 3600))) return { error: "Çok fazla yükleme denemesi. Biraz sonra tekrar deneyin." } as const;
  const { key, url } = await presignStagingUpload(p.data.size, p.data.type);
  return { url, ticket: signUploadTicket({ key, name: p.data.name, size: p.data.size }) } as const;
}
