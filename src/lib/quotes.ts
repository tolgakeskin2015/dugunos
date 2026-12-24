/** Teklif ve mesajlaşma kuralları — saf fonksiyonlar, birim testi vardır. */
import { parseTRYToKurus } from "./money";
export const MAX_BUSINESSES_PER_REQUEST = 10;
export const MAX_REQUESTS_PER_DAY = 10;
/** Tek formla en fazla bu kadar farklı hizmet için teklif istenebilir (her hizmet ayrı talep olur). */
export const MAX_SERVICES_PER_REQUEST = 6;
export const REQUEST_OPEN_DAYS = 21;

const PHONE = /(\+?90[\s-]?)?\(?0?5\d{2}\)?[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}/g;
const EMAIL = /[^\s@]+@[^\s@]+\.[a-z]{2,}/gi;
const URL = /(https?:\/\/|www\.)\S+/gi;
export const MASK_TEXT = "[iletişim bilgisi teklif kabulünden sonra paylaşılabilir]";

/**
 * Teklif kabul edilmeden önce telefon, e-posta ve bağlantılar gizlenir.
 * Amaç: çiftin kişisel verisini korumak ve teklif/sözleşme kaydının platformda kalması.
 */
export function maskContactInfo(text: string): { text: string; masked: boolean } {
  let masked = false;
  const out = text.replace(PHONE, () => ((masked = true), MASK_TEXT)).replace(EMAIL, () => ((masked = true), MASK_TEXT)).replace(URL, () => ((masked = true), MASK_TEXT));
  return { text: out, masked };
}

/** "Salon kirası | 150.000" satırlarını kalemlere çevirir (tutar TL, kuruşa çevrilir). */
export function parseBidLines(input: string): { items: { description: string; amount: number }[]; error?: string } {
  const items: { description: string; amount: number }[] = [];
  for (const raw of input.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const i = line.lastIndexOf("|");
    if (i < 1) return { items, error: `Satırı "açıklama | tutar" biçiminde yazın: ${line.slice(0, 40)}` };
    const description = line.slice(0, i).trim();
    const amount = parseTRYToKurus(line.slice(i + 1));
    if (!description || amount === null) return { items, error: `Tutar okunamadı: ${line.slice(0, 40)}` };
    items.push({ description: description.slice(0, 300), amount });
  }
  if (items.length > 40) return { items, error: "En fazla 40 kalem girilebilir." };
  return { items };
}

/** Teklif kalemi formda miktar ve birim fiyatla yazılır; kayıtta "açıklama (2 × 45.000 ₺)" ve toplam tutar olarak durur. */
export type BidLine = { description: string; quantity: string; price: string };
const MAX_BID_ITEMS = 40;
const tl = (k: number) => (k / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 });
const QTY = /^(.*) \(([\d.]+(?:,\d+)?) × ([\d.]+(?:,\d+)?) ₺\)$/;

export function readBidRows(fd: FormData): { items: { description: string; amount: number }[]; fieldErrors?: Record<string, string> } {
  const items: { description: string; amount: number }[] = [];
  for (let i = 0; i < MAX_BID_ITEMS; i++) {
    const description = String(fd.get(`desc_${i}`) ?? "").trim().replace(/\s+/g, " ").slice(0, 240);
    const rawQty = String(fd.get(`qty_${i}`) ?? "").trim();
    const rawPrice = String(fd.get(`price_${i}`) ?? "").trim();
    if (!description && !rawPrice) continue;
    if (!description) return { items, fieldErrors: { [`desc_${i}`]: `${i + 1}. satır: kalemin adını yazın.` } };
    const quantity = rawQty === "" ? 1 : Number(rawQty.replace(",", "."));
    if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 100_000) return { items, fieldErrors: { [`qty_${i}`]: `${i + 1}. satır: miktarı rakamla yazın.` } };
    const unit = parseTRYToKurus(rawPrice);
    if (unit === null) return { items, fieldErrors: { [`price_${i}`]: `${i + 1}. satır: birim fiyatı rakamla yazın.` } };
    items.push({ description: quantity === 1 ? description : `${description} (${quantity.toLocaleString("tr-TR")} × ${tl(unit)} ₺)`, amount: Math.round(quantity * unit) });
  }
  return { items };
}

/** Kayıtlı kalemi düzenleme satırına çevirir; miktar bilgisi yoksa (eski teklif) tek adet sayılır. */
export function toBidLine(i: { description: string; amount: number }): BidLine {
  const m = i.description.match(QTY);
  const quantity = m ? Number(m[2].replace(/\./g, "").replace(",", ".")) : 0;
  const unit = m ? parseTRYToKurus(m[3]) : null;
  if (m && unit !== null && Math.round(quantity * unit) === i.amount) return { description: m[1], quantity: String(quantity).replace(".", ","), price: tl(unit) };
  return { description: i.description, quantity: "1", price: tl(i.amount) };
}

export type BidLike = { id: string; totalAmount: number; status: string; validUntil: Date | null; rating?: number | null };

/** Karşılaştırma için: geçerli teklifler önce, sonra tutara göre. En düşük geçerli teklif işaretlenir. */
export function compareBids<T extends BidLike>(bids: T[], now = new Date()) {
  const live = (b: T) => b.status === "submitted" && (!b.validUntil || b.validUntil > now);
  const sorted = [...bids].sort((a, b) => Number(live(b)) - Number(live(a)) || a.totalAmount - b.totalAmount);
  // "En uygun" etiketi yalnızca en az iki geçerli teklif varsa anlamlıdır
  const lowest = sorted.filter(live).length >= 2 ? (sorted.find(live)?.id ?? null) : null;
  return sorted.map((b) => ({ ...b, live: live(b), lowest: b.id === lowest }));
}

export const REQUEST_STATUS: Record<string, { label: string; tone: "success" | "neutral" | "brand" | "warning" }> = {
  open: { label: "Teklif topluyor", tone: "warning" },
  closed: { label: "Teklif kabul edildi", tone: "success" },
  cancelled: { label: "İptal edildi", tone: "neutral" },
  draft: { label: "Taslak", tone: "neutral" },
};

export const BID_STATUS: Record<string, { label: string; tone: "success" | "neutral" | "brand" | "warning" | "danger" }> = {
  submitted: { label: "Teklif verildi", tone: "brand" },
  accepted: { label: "Kabul edildi", tone: "success" },
  rejected: { label: "Kabul edilmedi", tone: "neutral" },
  withdrawn: { label: "Geri çekildi", tone: "neutral" },
  expired: { label: "Süresi doldu", tone: "neutral" },
  draft: { label: "Taslak", tone: "neutral" },
};
