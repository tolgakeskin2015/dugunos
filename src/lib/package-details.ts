/**
 * Paket ayrıntılarının doğrulanması: istemciden gelen JSON türün tanımına (package-kinds) göre süzülür.
 * Tanımda olmayan alan ve seçenekler atılır; zorunlu alanlar, tarih aralıkları ve fiyatlar denetlenir.
 */
import { z } from "zod";
import { parseTRYToKurus } from "@/lib/money";
import { maskContactInfo } from "@/lib/quotes";
import { CURRENCIES, LIMITS, PRICE_DAYS, PRICE_SESSIONS, type Currency, type PackageDetails, type PackageKind, type PriceRow } from "@/lib/package-kinds";

const MAX_MINOR = 10_000_000_000;
const str = (max = LIMITS.text) => z.string().trim().max(max).default("");

export const detailsInputSchema = z.object({
  fields: z.record(z.string(), z.union([z.string().max(LIMITS.text), z.array(z.string().max(80)).max(20)])).default({}),
  lists: z.record(z.string(), z.array(z.string().max(LIMITS.text)).max(LIMITS.listItems + 10)).default({}),
  extras: z.array(z.string().max(80)).max(30).default([]),
  hotels: z.array(z.object({ name: str(), location: str(), stars: str(4), nights: str(4), room: str(), board: str() })).max(LIMITS.hotels + 2).default([]),
  itinerary: z.array(z.object({ title: str(), text: str(LIMITS.longText) })).max(LIMITS.days + 2).default([]),
  currency: z.string().default("TRY"),
  basis: z.string().max(80).default(""),
  prices: z.array(z.object({ label: str(), start: str(10), end: str(10), days: str(30), session: str(30), price: str(20), note: str() })).max(LIMITS.prices + 2).default([]),
  terms: z.record(z.string(), z.string().max(LIMITS.longText)).default({}),
});
export type DetailsInput = z.input<typeof detailsInputSchema>;

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const CONTACT_ERR = "Metne telefon, e-posta veya bağlantı yazmayın; çiftler size teklif formundan ulaşır.";

export type DetailsResult = { ok: true; details: Omit<PackageDetails, "photos"> } | { ok: false; field: string; error: string };

export function parseDetails(kind: PackageKind, raw: unknown): DetailsResult {
  const p = detailsInputSchema.safeParse(raw);
  if (!p.success) return { ok: false, field: "details", error: "Paket bilgileri okunamadı. Sayfayı yenileyip tekrar deneyin." };
  const d = p.data;
  const texts: string[] = [];

  const fields: Record<string, string | string[]> = {};
  for (const sec of kind.sections)
    for (const f of sec.fields) {
      const v = d.fields[f.key];
      if (f.type === "multi") {
        const arr = (Array.isArray(v) ? v : []).filter((x) => f.options?.includes(x));
        if (arr.length) fields[f.key] = [...new Set(arr)];
      } else if (typeof v === "string" && v.trim()) {
        const t = v.trim();
        if (f.type === "select" && !f.options?.includes(t)) return { ok: false, field: f.key, error: `${f.label}: listeden seçin.` };
        if (f.type === "number" && !(/^\d{1,6}$/.test(t) && Number(t) > 0)) return { ok: false, field: f.key, error: `${f.label}: geçerli bir sayı girin.` };
        if (f.type === "text" || f.type === "textarea") texts.push(t);
        fields[f.key] = t;
      }
      if (f.required && !fields[f.key]) return { ok: false, field: f.key, error: `${f.label} alanını doldurun.` };
    }
  for (const [a, b] of [["minGuests", "maxGuests"]] as const)
    if (fields[a] && fields[b] && Number(fields[a]) > Number(fields[b])) return { ok: false, field: b, error: "En çok kişi sayısı en az sayıdan küçük olamaz." };

  const lists: Record<string, string[]> = {};
  for (const l of kind.lists) {
    const arr = (d.lists[l.key] ?? []).map((x) => x.trim()).filter(Boolean);
    if (arr.length > LIMITS.listItems) return { ok: false, field: l.key, error: `${l.label}: en fazla ${LIMITS.listItems} satır.` };
    if (arr.length) lists[l.key] = arr;
    texts.push(...arr);
  }
  const extras = kind.extras ? [...new Set(d.extras.filter((x) => kind.extras!.options.includes(x)))] : [];

  const hotels = kind.hotels ? d.hotels.filter((h) => h.name) : [];
  if (hotels.length > LIMITS.hotels) return { ok: false, field: "hotels", error: `En fazla ${LIMITS.hotels} otel ekleyebilirsiniz.` };
  for (const h of hotels) {
    if (h.stars && !/^[1-7]$/.test(h.stars)) return { ok: false, field: "hotels", error: "Otel yıldızı 1–7 arasında olmalı." };
    if (h.nights && !/^\d{1,2}$/.test(h.nights)) return { ok: false, field: "hotels", error: "Otel gece sayısını rakamla yazın." };
    texts.push(h.name, h.location, h.room, h.board);
  }
  const itinerary = kind.itinerary ? d.itinerary.filter((x) => x.title || x.text).map((x) => ({ title: x.title || "Program", text: x.text })) : [];
  if (itinerary.length > LIMITS.days) return { ok: false, field: "itinerary", error: `Program en fazla ${LIMITS.days} gün olabilir.` };
  for (const x of itinerary) texts.push(x.title, x.text ?? "");

  const currency: Currency = kind.pricing.currencies && d.currency in CURRENCIES ? (d.currency as Currency) : "TRY";
  const basis = kind.pricing.bases.includes(d.basis) ? d.basis : kind.pricing.bases[0];
  const prices: PriceRow[] = [];
  const cols = new Set(kind.pricing.columns);
  for (const [i, r] of d.prices.entries()) {
    if (!r.label && !r.price && !r.start && !r.end) continue;
    const n = `${i + 1}. fiyat satırı`;
    if (!r.label) return { ok: false, field: "prices", error: `${n}: dönem veya seçenek adını yazın.` };
    let price: number | null = null;
    if (r.price) {
      price = parseTRYToKurus(r.price);
      if (price === null || price <= 0 || price > MAX_MINOR) return { ok: false, field: "prices", error: `${n}: fiyat geçersiz.` };
    }
    const row: PriceRow = { label: r.label, price };
    if (cols.has("dates")) {
      if ((r.start && !ISO.test(r.start)) || (r.end && !ISO.test(r.end))) return { ok: false, field: "prices", error: `${n}: tarih geçersiz.` };
      if (r.start && r.end && r.end < r.start) return { ok: false, field: "prices", error: `${n}: bitiş tarihi başlangıçtan önce olamaz.` };
      if (r.start) row.start = r.start;
      if (r.end) row.end = r.end;
    }
    if (cols.has("days") && r.days && PRICE_DAYS.includes(r.days)) row.days = r.days;
    if (cols.has("session") && r.session && PRICE_SESSIONS.includes(r.session)) row.session = r.session;
    if (r.note) row.note = r.note;
    texts.push(r.label, r.note);
    prices.push(row);
  }
  if (prices.length > LIMITS.prices) return { ok: false, field: "prices", error: `En fazla ${LIMITS.prices} fiyat satırı girebilirsiniz.` };

  const terms: Record<string, string> = {};
  for (const t of kind.terms) {
    const v = (d.terms[t.key] ?? "").trim();
    if (v) {
      terms[t.key] = v;
      texts.push(v);
    }
  }
  if (texts.some((t) => t && maskContactInfo(t).masked)) return { ok: false, field: "details", error: CONTACT_ERR };
  return { ok: true, details: { fields, lists, extras, hotels, itinerary, currency, basis, prices, terms } };
}
