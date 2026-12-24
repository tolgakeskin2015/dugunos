/** Kampanyalar, hazır yanıtlar ve teklif ret nedenleri — saf yardımcılar (birim testi vardır). */
import { formatTRY } from "./money";

export const MAX_ACTIVE_DEALS = 5;
export const MAX_DEAL_DAYS = 365;

export const DEAL_KINDS = { percent: "Yüzde indirim", amount: "Tutar indirimi", gift: "Hediye / ek hizmet" } as const;
export type DealKind = keyof typeof DEAL_KINDS;

/** Kartlarda gösterilen kısa etiket: "%15 indirim", "5.000 ₺ indirim", "Hediye" */
export function dealBadge(kind: string, value: number | null): string {
  if (kind === "percent" && value) return `%${value} indirim`;
  if (kind === "amount" && value) return `${formatTRY(value)} indirim`;
  return "Hediye";
}

/** Kampanya bugün yayında mı? (başlangıç ve bitiş günleri dahil) */
export const isDealLive = (d: { status: string; validFrom: string; validUntil: string }, today: string) => d.status === "active" && d.validFrom <= today && today <= d.validUntil;

export function daysBetween(a: string, b: string) {
  return Math.round((Date.parse(`${b}T12:00:00Z`) - Date.parse(`${a}T12:00:00Z`)) / 86400_000);
}

/** Kampanya bitişine kalan gün; son 7 günde "Son X gün" uyarısı gösterilir. */
export function dealEndsLabel(validUntil: string, today: string): string | null {
  const d = daysBetween(today, validUntil);
  if (d < 0) return null;
  if (d === 0) return "Bugün sona eriyor";
  if (d <= 7) return `Son ${d + 1} gün`;
  return null;
}

// ───────────── Hazır yanıtlar ─────────────

export const TEMPLATE_FIELDS = { "{cift}": "Çiftin adı", "{tarih}": "Talepteki tarih", "{misafir}": "Kişi sayısı", "{firma}": "Firmanızın adı" } as const;

/**
 * Şablondaki alanları doldurur; bilinmeyen değer boş bırakılmaz, okunur bir karşılık yazılır.
 * Kişi sayısı yoksa "300 kişilik organizasyon" kalıbı "organizasyon" olur. tarihYok: hizmete göre tarihin adı (ör. "gidiş tarihiniz").
 */
export function fillTemplate(body: string, vars: { cift?: string | null; tarih?: string | null; misafir?: number | null; firma?: string | null; tarihYok?: string }): string {
  return (vars.misafir ? body : body.replace(/\{misafir\} (kişilik|kişi için|davetli için) /g, ""))
    .replaceAll("{cift}", vars.cift || "değerli çiftimiz")
    .replaceAll("{tarih}", vars.tarih || vars.tarihYok || "düğün tarihiniz")
    .replaceAll("{misafir}", vars.misafir ? String(vars.misafir) : "misafir sayınız")
    .replaceAll("{firma}", vars.firma || "");
}

// ───────────── Teklif ret nedenleri ─────────────

export const REJECT_REASONS = {
  price: "Fiyat bütçemizin üzerinde",
  date: "Tarih uymuyor",
  style: "Tarzımıza uymuyor",
  other_vendor: "Başka bir firmayla anlaştık",
  plans_changed: "Planlarımız değişti",
  other: "Diğer",
} as const;
export type RejectReason = keyof typeof REJECT_REASONS;

/** Kaybedilen tekliflerin nedenlerine göre dağılımı (çoktan aza) */
export function rejectBreakdown(rows: { rejectReason: string | null }[]) {
  const counts = new Map<string, number>();
  for (const r of rows) {
    const k = r.rejectReason && r.rejectReason in REJECT_REASONS ? r.rejectReason : "unspecified";
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const total = rows.length;
  return [...counts.entries()]
    .map(([k, n]) => ({ key: k, label: k === "unspecified" ? "Neden belirtilmedi" : REJECT_REASONS[k as RejectReason], count: n, pct: total ? Math.round((n / total) * 100) : 0 }))
    .sort((a, b) => b.count - a.count);
}
