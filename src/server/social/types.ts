import "server-only";
import type { SocialKind } from "@/lib/social";

/** orgId yalnızca Buffer üzerinden bağlanan hesaplarda bulunur. */
export type AccountToken = { externalId: string; token: string; refreshToken?: string; orgId?: string };
export type PublishInput = {
  kind: SocialKind;
  title: string;
  caption: string;
  media: { url: string; alt?: string; coverUrl?: string; wide?: boolean }[];
  aiMedia: boolean;
};
export type StepResult = { externalId: string; permalink: string | null };

/**
 * transient: geçici sorun, tekrar denenebilir. auth: hesap yeniden bağlanmalı.
 * rejected: platform isteği açıkça reddetti (yayınlanmadığı kesin); false ise sonuç bilinmiyor olabilir.
 */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly opts: { transient?: boolean; auth?: boolean; rejected?: boolean } = {},
  ) {
    super(message);
  }
}

/** JSON API çağrısı. Hata iletisine asla adres ya da anahtar yazılmaz. */
export async function apiJson<T>(url: string, init: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { ...init, signal: init.signal ?? AbortSignal.timeout(60_000) });
  } catch {
    throw new ApiError("Platforma ulaşılamadı ya da yanıt zamanında gelmedi.", { transient: true });
  }
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = null;
  }
  if (res.ok && body !== null) return body as T;
  const raw = (body as { error?: unknown; error_description?: string } | null)?.error;
  const err = (typeof raw === "object" && raw ? raw : {}) as { message?: string; error_user_msg?: string; code?: number; is_transient?: boolean; status?: string };
  const message = err.error_user_msg || err.message || (body as { error_description?: string } | null)?.error_description || (typeof raw === "string" ? raw : `Platform hatası (${res.status}).`);
  const auth = res.status === 401 || err.code === 190 || err.code === 102 || raw === "invalid_grant";
  const transient = !auth && (res.status >= 500 || res.status === 429 || err.is_transient === true || [1, 2, 4, 17, 32, 613].includes(err.code ?? -1));
  throw new ApiError(message.slice(0, 500), { auth, transient, rejected: res.status >= 400 && res.status < 500 });
}
