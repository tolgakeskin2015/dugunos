/** DüğünOS'un kendi muhasebesi: ortak tanımlar ve hesaplar (saf modül). Tutarlar kuruştur. */
import { csvCell } from "./csv";

export const ACCOUNTING_SETTINGS_KEY = "accounting.settings";
export type AccountingSettings = { accountantName: string; accountantEmail: string };
export const DEFAULT_ACCOUNTING_SETTINGS: AccountingSettings = { accountantName: "", accountantEmail: "" };

export const VAT_RATES = [20, 10, 1, 0] as const;

export const OUT_CATEGORIES = {
  yazilim: "Yazılım, sunucu ve alan adı",
  reklam: "Reklam ve tanıtım",
  musavir: "Mali müşavir ve danışmanlık",
  vergi: "Vergi, harç ve resmî gider",
  banka: "Banka ve komisyon",
  ofis: "Ofis ve malzeme",
  ulasim: "Ulaşım ve konaklama",
  hizmet: "Dışarıdan alınan hizmet",
  diger: "Diğer gider",
} as const;
export const IN_CATEGORIES = {
  satis: "Hizmet satışı",
  reklam_geliri: "Reklam geliri",
  komisyon: "Komisyon geliri",
  sermaye: "Ortaktan gelen para",
  iade: "Gelen iade",
  diger: "Diğer gelir",
} as const;
export const categoryLabel = (direction: "in" | "out", key: string) => ((direction === "in" ? IN_CATEGORIES : OUT_CATEGORIES) as Record<string, string>)[key] ?? key;

export const METHODS = { bank: "Banka havalesi", card: "Kart", cash: "Nakit", other: "Diğer" } as const;
export const methodLabel = (key: string) => (METHODS as Record<string, string>)[key] ?? key;

export type CompanyInvoiceStatus = "draft" | "sending" | "issued" | "failed" | "cancelled";
export const INVOICE_STATUS: Record<CompanyInvoiceStatus, { label: string; tone: "neutral" | "warning" | "success" | "danger" }> = {
  draft: { label: "Taslak", tone: "neutral" },
  sending: { label: "Kesiliyor", tone: "warning" },
  issued: { label: "Kesildi", tone: "success" },
  failed: { label: "Kesilemedi", tone: "danger" },
  cancelled: { label: "İptal edildi", tone: "neutral" },
};
export const DOCUMENT_TYPES = { e_invoice: "e-Fatura", e_archive: "e-Arşiv Fatura" } as const;

/** Birim fiyat KDV hariçtir. */
export type InvoiceLine = { title: string; quantity: number; unitPrice: number; vatRate: number };
export type InternetSale = { paymentType: InternetPayment; platform: string; paymentDate: string };
export const INTERNET_PAYMENTS = { "KREDIKARTI/BANKAKARTI": "Kredi ya da banka kartı", "EFT/HAVALE": "EFT / havale", ODEMEARACISI: "Ödeme aracısı" } as const;
export type InternetPayment = keyof typeof INTERNET_PAYMENTS;

export const lineNet = (l: InvoiceLine) => l.quantity * l.unitPrice;
export const lineVat = (l: InvoiceLine) => Math.round((lineNet(l) * l.vatRate) / 100);
export function invoiceTotals(lines: InvoiceLine[]) {
  const net = lines.reduce((a, l) => a + lineNet(l), 0);
  const vat = lines.reduce((a, l) => a + lineVat(l), 0);
  return { net, vat, total: net + vat };
}

/** KDV dahil tutarın içindeki KDV. */
export const vatInside = (gross: number, rate: number) => (rate > 0 ? Math.round((gross * rate) / (100 + rate)) : 0);

/** Vergi kimlik numarası (10 hane) denetim basamağı. */
export function isValidVkn(v: string) {
  if (!/^\d{10}$/.test(v)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    const t = (Number(v[i]) + 9 - i) % 10;
    const p = (t * 2 ** (9 - i)) % 9;
    sum += t !== 0 && p === 0 ? 9 : p;
  }
  return (10 - (sum % 10)) % 10 === Number(v[9]);
}
/** T.C. kimlik numarası (11 hane) denetim basamakları. */
export function isValidTckn(v: string) {
  if (!/^[1-9]\d{10}$/.test(v)) return false;
  const d = Array.from(v, Number);
  const odd = d[0] + d[2] + d[4] + d[6] + d[8];
  const even = d[1] + d[3] + d[5] + d[7];
  return (((odd * 7 - even) % 10) + 10) % 10 === d[9] && d.slice(0, 10).reduce((a, b) => a + b, 0) % 10 === d[10];
}

/** Ayın istenen günü; kısa aylarda son gün. */
export function dayInMonth(year: number, monthIndex: number, day: number) {
  const last = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  return new Date(Date.UTC(year, monthIndex, Math.min(day, last))).toISOString().slice(0, 10);
}
export function nextOccurrence(iso: string, everyMonths: number, day: number) {
  return dayInMonth(Number(iso.slice(0, 4)), Number(iso.slice(5, 7)) - 1 + everyMonths, day);
}

/** Türkçe Excel'in açtığı CSV metni. */
export const toCsv = (rows: unknown[][]) => "\uFEFF" + rows.map((r) => r.map(csvCell).join(";")).join("\r\n");
export const csvMoney = (kurus: number) => (kurus / 100).toFixed(2).replace(".", ",");
