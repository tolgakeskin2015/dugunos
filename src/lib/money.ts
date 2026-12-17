/** Kuruş ↔ TL dönüşümleri. Veritabanında tüm tutarlar kuruş (tamsayı) olarak tutulur. */
export function formatTRY(kurus: number | null | undefined, opts: { decimals?: boolean } = {}): string {
  if (kurus === null || kurus === undefined) return "—";
  const tl = kurus / 100;
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    minimumFractionDigits: opts.decimals ? 2 : 0,
    maximumFractionDigits: opts.decimals ? 2 : 0,
  }).format(tl);
}

/** "1.250.000", "1250000,50", "₺1.250" gibi girdileri kuruşa çevirir. Geçersizse null. */
export function parseTRYToKurus(input: string | null | undefined): number | null {
  if (input === null || input === undefined) return null;
  const cleaned = String(input).replace(/[₺\sTL]/gi, "").trim();
  if (!cleaned) return null;
  // Türkçe biçim: binlik ".", ondalık ","
  const normalized = cleaned.includes(",") ? cleaned.replace(/\./g, "").replace(",", ".") : cleaned.replace(/\./g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const [whole, frac = ""] = normalized.split(".");
  return Number(whole) * 100 + Number((frac + "00").slice(0, 2));
}
