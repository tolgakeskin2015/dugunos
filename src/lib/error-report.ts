/** Hata kayıtlarından kişisel veriyi ve gizli bağlantıları ayıklar. Tarayıcıda da çalışır. */

/** Bu bölümlerin alt adresleri kişiye özeldir (davet kodu, çift adı): yalnızca ilk parça saklanır. */
const PRIVATE_ROOTS = new Set(["dugun", "davet", "d", "akis", "secim", "sarki", "ozet", "randevu", "plan", "e-posta-dogrula", "sifre-sifirla", "abonelikten-cik"]);

export function safeRoute(path: string): string {
  const parts = path.split(/[?#]/)[0].split("/").filter(Boolean);
  if (!parts.length) return "/";
  if (PRIVATE_ROOTS.has(parts[0]) && parts.length > 1) return `/${parts[0]}/…`;
  return `/${parts.map((p) => (/^(\[[\w.-]+\]|\([\w-]+\)|[a-zA-Z-]{1,60}|v\d)$/.test(p) ? p : "…")).join("/")}`.slice(0, 200);
}

export function safeMessage(message: string): string {
  return message
    .replace(/\s*\bparams:[\s\S]*$/i, "") // Drizzle sorgu değerleri
    .replace(/[a-z][a-z0-9+.-]*:\/\/[^\s"')]+/gi, "[adres]")
    .replace(/[^\s"'<>]+@[^\s"'<>]+/g, "[e-posta]")
    .replace(/\b[0-9a-f]{8}-[0-9a-f-]{27}\b/gi, "[kimlik]")
    .replace(/\b(?=[\w-]*\d)[\w-]{24,}\b/g, "[kod]")
    .replace(/\+?\d[\d ()-]{5,}\d/g, "[sayı]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 500);
}

/** Next.js'in yönlendirme ve "bulunamadı" sinyalleri hata değildir. */
export function isFrameworkSignal(e: unknown): boolean {
  const digest = typeof e === "object" && e !== null && "digest" in e ? String((e as { digest: unknown }).digest) : "";
  return /^(NEXT_|DYNAMIC_SERVER_USAGE|BAILOUT_TO_CLIENT)/.test(digest);
}

/** Hata ve sebebinin mesajını birleştirir (Drizzle asıl nedeni `cause` içinde taşır). */
export function errorText(e: unknown): string {
  if (!(e instanceof Error)) return safeMessage(String(e));
  const main = safeMessage(e.message) || e.name;
  return e.cause instanceof Error ? `${main.slice(0, 300)} ← ${safeMessage(e.cause.message)}`.slice(0, 500) : main;
}
