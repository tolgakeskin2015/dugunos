import { sheetRows, sheetText } from "@/lib/job-sheets";
import { KARATS } from "@/lib/order-options";
import { formatTRY, parseTRYToKurus } from "@/lib/money";

/** Kuyumcu, balayı ve çeyiz/mobilya föylerinden çıkan hesaplar ve takip listeleri. Saf modül. */
type Data = Record<string, unknown>;


/** "4,5" ve "4.5" aynı sayıdır (gram ve kur alanlarında binlik ayırıcı kullanılmaz). */
export const parseDecimal = (v: string | undefined) => (v && /^\d{1,6}([.,]\d{1,4})?$/.test(v.trim()) ? Number(v.trim().replace(",", ".")) : null);

export type GoldPrices = { prices: Record<string, number>; updatedOn: string | null };
export function goldFromSettings(settings: Data | null | undefined): GoldPrices {
  const v = settings?.goldPrices as { prices?: Record<string, unknown>; updatedOn?: unknown } | undefined;
  const prices = Object.fromEntries(KARATS.flatMap((k) => (Number.isSafeInteger(v?.prices?.[k]) && (v!.prices![k] as number) > 0 ? [[k, v!.prices![k] as number]] : [])));
  return { prices, updatedOn: typeof v?.updatedOn === "string" ? v.updatedOn : null };
}

/** Sipariş tutarı: gram × gram fiyatı + işçilik. Satırda sabitlenmiş fiyat yoksa firmanın güncel fiyatı kullanılır. */
export function goldOrder(data: Data, gold: GoldPrices) {
  const lines = sheetRows(data, "takilar").map((r) => {
    const gram = parseDecimal(r.gram);
    const fixed = parseTRYToKurus(r.gramFiyat);
    const price = fixed ?? gold.prices[r.ayar] ?? null;
    const work = parseTRYToKurus(r.iscilik) ?? 0;
    return { name: r.ne || "Ürün", karat: r.ayar, gram, price, isFixed: fixed !== null, total: Math.round((gram ?? 0) * (price ?? 0)) + work, missing: !!gram && price === null };
  });
  return { lines, grams: Math.round(lines.reduce((a, x) => a + (x.gram ?? 0), 0) * 100) / 100, total: lines.reduce((a, x) => a + x.total, 0), missing: lines.filter((x) => x.missing).length };
}

const SYMBOL: Record<string, string> = { EUR: "€", USD: "$", GBP: "£" };
export function formatCurrency(amount: number, currency: string) {
  if (!SYMBOL[currency]) return formatTRY(amount, { decimals: amount % 100 !== 0 });
  return `${(amount / 100).toLocaleString("tr-TR", { minimumFractionDigits: amount % 100 ? 2 : 0, maximumFractionDigits: 2 })} ${SYMBOL[currency]}`;
}

/** Gezi satışı: TL karşılığı ve para birimine göre otel/tedarikçi ödemeleri. Farklı para birimleri toplanmaz. */
export function tripMoney(data: Data) {
  const sale = parseTRYToKurus(sheetText(data, "satis"));
  const currency = sheetText(data, "doviz") || "TL";
  const rate = parseDecimal(sheetText(data, "kur"));
  const byCurrency = new Map<string, { total: number; open: number }>();
  for (const r of sheetRows(data, "odemeler")) {
    const amount = parseTRYToKurus(r.tutar) ?? 0;
    const c = byCurrency.get(r.doviz || "TL") ?? { total: 0, open: 0 };
    byCurrency.set(r.doviz || "TL", { total: c.total + amount, open: c.open + (r.durum === "Ödendi" ? 0 : amount) });
  }
  const payments = [...byCurrency].map(([k, v]) => ({ currency: k, ...v }));
  const same = payments.every((p) => p.currency === currency);
  return { sale, currency, inTRY: sale === null ? null : currency === "TL" ? sale : rate ? Math.round(sale * rate) : null, payments, margin: sale !== null && same ? sale - payments.reduce((a, p) => a + p.total, 0) : null };
}

/** Dönüşten sonra 6 aydan az süresi kalan pasaportlar (birçok ülke en az 6 ay ister). */
export function shortPassports(data: Data, returnDay: string) {
  const d = new Date(`${returnDay}T12:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + 6);
  const limit = d.toISOString().slice(0, 10);
  return sheetRows(data, "yolcular").filter((r) => r.pasaport && r.pasaport < limit).map((r) => ({ name: r.ad || "Yolcu", day: r.pasaport }));
}

export type FollowItem = { what: string; day: string; note: string };
/** Mesleğe göre açık kalemler: ödenmemiş otel borcu, gelmemiş ürün, emanetteki altın. */
export const FOLLOW: Record<string, { title: string; icon: string; empty: string; /** Tarihi geçen kalem gecikmiş sayılır ve Bugün ekranına düşer */ dueLabel: string | null; items: (d: Data) => FollowItem[] }> = {
  balayi: {
    title: "Otel ve tedarikçi ödemeleri",
    icon: "Wallet",
    empty: "Bekleyen ödeme yok. Seyahat föyündeki ödeme listesine yazdıklarınız vadesine göre burada sıralanır.",
    dueLabel: "Vade",
    items: (d) => sheetRows(d, "odemeler").filter((r) => r.kime && r.durum !== "Ödendi").map((r) => ({ what: r.kime, day: r.vade ?? "", note: formatCurrency(parseTRYToKurus(r.tutar) ?? 0, r.doviz || "TL") })),
  },
  ev: {
    title: "Gelmesi beklenen ürünler",
    icon: "Package",
    empty: "Beklenen ürün yok. Teslimat föyüne yazdığınız ürünler depoya gelene kadar burada görünür.",
    dueLabel: "Termin",
    items: (d) => sheetRows(d, "urunler").filter((r) => r.ne && !["Depoda", "Teslim edildi", "Montajı yapıldı"].includes(r.durum)).map((r) => ({ what: `${r.adet ? `${r.adet} × ` : ""}${r.ne}`, day: r.termin ?? "", note: [r.uretici, r.durum === "Değişim bekleniyor" ? r.durum : ""].filter(Boolean).join(" · ") })),
  },
  kuyumcu: {
    title: "Emanetteki altın ve takılar",
    icon: "Gem",
    empty: "Emanette kayıtlı takı yok. Müşteriden teslim aldıklarınızı sipariş föyüne yazın.",
    dueLabel: null,
    items: (d) => sheetRows(d, "emanetler").filter((r) => r.ne && !["İade edildi", "Bozduruldu"].includes(r.durum)).map((r) => ({ what: r.ne, day: r.tarih ?? "", note: [r.gram && `${r.gram} gr`, r.ayar].filter(Boolean).join(" · ") })),
  },
};

/** Parçaların teslim durumu: kaç parça teslim edildi, kaçı bekliyor. */
export function pieceProgress(data: Data) {
  const rows = sheetRows(data, "urunler").filter((r) => r.ne);
  const done = rows.filter((r) => ["Teslim edildi", "Montajı yapıldı"].includes(r.durum)).length;
  return { total: rows.length, done, depot: rows.filter((r) => r.durum === "Depoda").length };
}
