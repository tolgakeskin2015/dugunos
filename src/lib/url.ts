/**
 * Kullanıcının yazdığı web adresini tamamlar: "tatilliyoruz.com" veya "www.ornek.com"
 * yazılınca başına https:// eklenir. Boş değer boş kalır; http(s):// ile başlayan dokunulmaz.
 */
export function withHttps(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const v = value.trim();
  if (!v) return "";
  if (/^https?:\/\//i.test(v)) return v;
  if (v.startsWith("//")) return `https:${v}`;
  if (/^[a-z][a-z0-9+.-]*:/i.test(v) && !/^[^:]+:\d/.test(v)) return v; // mailto:, tel: vb. olduğu gibi kalır
  return `https://${v}`;
}

/** Girişten ya da kayıttan sonra yalnızca site içindeki bir adrese dönülür. */
export function safeNext(next: unknown, fallback: string): string {
  const n = typeof next === "string" ? next : "";
  return /^\/(?![/\\])[^\\\s]*$/.test(n) ? n : fallback;
}

/**
 * Yeni çift hesabının ilk durağı. Bir firmadan ya da listeden gelen kişi önce kısa planını oluşturur,
 * sonra kaldığı sayfaya döner; teklif isteği plansız gönderilemediği için doğrudan geri dönmek çıkmaza sokuyordu.
 */
export function afterCoupleSignup(next: unknown): string {
  const n = safeNext(next, "");
  if (!n) return "/panel/baslangic";
  if (n.startsWith("/panel/baslangic") || n.startsWith("/davet/")) return n;
  return `/panel/baslangic?next=${encodeURIComponent(n)}`;
}
