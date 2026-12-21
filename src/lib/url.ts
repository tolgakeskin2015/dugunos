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
