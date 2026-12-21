import "server-only";
import { headers } from "next/headers";

/**
 * İstemci IP'si (hız sınırı, oturum kaydı). Cloudflare'de güvenilir kaynak CF-Connecting-IP'dir:
 * X-Forwarded-For'un ilk değeri istemcinin kendi yazdığı başlık olabilir (Cloudflare gerçek IP'yi sona ekler),
 * bu yüzden hız sınırları sahte başlıkla atlatılabiliyordu.
 */
export function clientIp(h: Pick<Headers, "get">): string {
  const cf = h.get("cf-connecting-ip")?.trim();
  if (cf) return cf;
  const xff = h.get("x-forwarded-for")?.split(",").map((x) => x.trim()).filter(Boolean);
  // Cloudflare dışı (yerel geliştirme, tek vekil): vekilin eklediği son değer
  return xff?.length ? xff[xff.length - 1] : (h.get("x-real-ip")?.trim() || "unknown");
}

export async function requestMeta() {
  const h = await headers();
  return { ip: clientIp(h), userAgent: h.get("user-agent") ?? "" };
}
