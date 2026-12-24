"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray, ne, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { cleanImportRow, importKey, type ImportKind, type ImportRow, type ImportRowResult } from "@/lib/import-sheet";
import { parseTRYToKurus } from "@/lib/money";
import { OPTIONAL_MODULES, PROFESSIONS, chosenProfession, secondaryModules } from "@/lib/profession";
import { END_ERROR, eventEnd } from "@/lib/venue";
import { AuthzError, assertBusiness } from "@/server/authz";
import { professionOf } from "@/server/queries/profession";
import { insertBusinessReservation } from "@/server/reservations";

/** Ortak temel: meslek görünümü, kasa açılışı, fatura işareti, tekliften rezervasyon ve Excel aktarımı. */
function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.");
const hhmm = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Saat seçin.");
const at = (d: string, t: string) => new Date(`${d}T${t}:00+03:00`);
const amount = z.string().trim().transform((v, ctx) => {
  const k = parseTRYToKurus(v);
  if (k === null) {
    ctx.addIssue({ code: "custom", message: "Geçerli bir tutar girin." });
    return z.NEVER;
  }
  return k;
});

async function saveSettings(businessId: string, patch: Record<string, unknown>, remove: string[] = []) {
  const base = remove.reduce((a, k) => sql`${a} - ${k}::text`, sql`${s.businesses.settings}`);
  await db.update(s.businesses).set({ settings: sql`(${base}) || ${JSON.stringify(patch)}::jsonb` }).where(eq(s.businesses.id, businessId));
}

// ───────────── Meslek görünümü ─────────────

export async function saveProgramView(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const profession = String(fd.get("profession") ?? "");
    if (profession && !(profession in PROFESSIONS)) return { fieldErrors: { profession: "Meslek seçin." } };
    const shown = new Set(fd.getAll("modules").map(String));
    const next = OPTIONAL_MODULES.filter((m) => !shown.has(m));
    // Boş seçim "kategorime göre" demektir: kayıt silinir, ana kategori değişirse görünüm de değişir
    const settings = ctx.business.settings;
    const current = secondaryModules(settings, await professionOf(ctx.business));
    const untouched = next.length === current.length && next.every((m) => current.includes(m));
    // Yalnızca meslek değiştiyse bölümler yeni mesleğin varsayılanına uyar
    const useDefault = untouched && (profession !== (chosenProfession(settings) ?? "") || !settings.secondaryModules);
    await saveSettings(ctx.businessId, { ...(profession && { profession }), ...(!useDefault && { secondaryModules: next }) }, [...(profession ? [] : ["profession"]), ...(useDefault ? ["secondaryModules"] : [])]);
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Program görünümü kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Kasa ─────────────

export async function saveCashOpening(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "accountant"]);
    const zero = z.string().trim().transform((v) => v || "0").pipe(amount);
    const parsed = z.object({ date: isoDate, cash: zero, bank: zero }).safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    await saveSettings(ctx.businessId, { cashOpening: parsed.data });
    await audit({ actorUserId: ctx.viewer.id, action: "cash.opening", entityType: "business", entityId: ctx.businessId, metadata: parsed.data });
    revalidatePath("/isletme/finans/kasa");
    return { ok: true, message: "Açılış bakiyesi kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Fatura takibi ─────────────

export async function markInvoiced(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "accountant"]);
    const parsed = z
      .object({ source: z.enum(["reservation", "payment"]), id: z.string().uuid(), kind: z.enum(["invoice", "receipt"]), number: z.string().trim().max(40).optional(), issuedOn: isoDate, amount: amount.refine((v) => v > 0, "Tutar girin.") })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const t = d.source === "reservation" ? s.reservations : s.payments;
    const [own] = await db.select({ id: t.id }).from(t).where(and(eq(t.id, d.id), eq(t.businessId, ctx.businessId)));
    if (!own) return { error: "Kayıt bulunamadı." };
    const added = await db
      .insert(s.businessInvoices)
      .values({ businessId: ctx.businessId, reservationId: d.source === "reservation" ? d.id : null, paymentId: d.source === "payment" ? d.id : null, kind: d.kind, number: d.number || null, issuedOn: d.issuedOn, amount: d.amount, recordedBy: ctx.viewer.id })
      .onConflictDoNothing()
      .returning({ id: s.businessInvoices.id });
    if (!added.length) return { error: "Bu tahsilat için belge zaten işaretlenmiş." };
    await audit({ actorUserId: ctx.viewer.id, action: "invoice.mark", entityType: d.source, entityId: d.id, metadata: { amount: d.amount, kind: d.kind } });
    revalidatePath("/isletme/finans/faturalar");
    return { ok: true, message: "Fatura kesildi olarak işaretlendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function unmarkInvoiced(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "accountant"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const [row] = await db.delete(s.businessInvoices).where(and(eq(s.businessInvoices.id, id), eq(s.businessInvoices.businessId, ctx.businessId))).returning({ amount: s.businessInvoices.amount });
  if (row) await audit({ actorUserId: ctx.viewer.id, action: "invoice.unmark", entityType: "business", entityId: ctx.businessId, metadata: row });
  revalidatePath("/isletme/finans/faturalar");
}

// ───────────── Tekliften rezervasyon ─────────────

/** Müşteriye verilen teklifi rezervasyona çevirir; teklif kabul edilmiş sayılır, diğer alternatifler kapanır. */
export async function convertQuoteToReservation(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({ id: z.string().uuid(), date: isoDate, start: hhmm, end: hhmm, resourceId: z.string().uuid().or(z.literal("")), status: z.enum(["pending", "confirmed"]) })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const [q] = await db
      .select({ q: s.customerQuotes, name: s.customers.fullName, partner: s.customers.partnerName, stage: s.customers.stage })
      .from(s.customerQuotes)
      .innerJoin(s.customers, eq(s.customers.id, s.customerQuotes.customerId))
      .where(and(eq(s.customerQuotes.id, d.id), eq(s.customerQuotes.businessId, ctx.businessId)));
    if (!q) return { error: "Teklif bulunamadı." };
    if (q.q.status === "revised" || q.q.status === "rejected") return { error: "Kapanmış teklif rezervasyona çevrilemez." };
    const endsAt = eventEnd(d.date, d.start, d.end);
    if (!endsAt) return { fieldErrors: { end: END_ERROR } };
    let buffer = 0;
    if (d.resourceId) {
      const [r] = await db.select({ b: s.bookableResources.bufferHours }).from(s.bookableResources).where(and(eq(s.bookableResources.id, d.resourceId), eq(s.bookableResources.businessId, ctx.businessId)));
      if (!r) return { fieldErrors: { resourceId: "Kaynak bulunamadı." } };
      buffer = r.b;
    }
    const who = q.partner ? `${q.name} & ${q.partner}` : q.name;
    const res = await insertBusinessReservation(
      { businessId: ctx.businessId, customerId: q.q.customerId, resourceId: d.resourceId || null, title: `${who} · ${q.q.title}`.slice(0, 200), startsAt: at(d.date, d.start), endsAt: new Date(endsAt.getTime() + buffer * 3600_000), guestCount: q.q.guestCount, totalAmount: q.q.total, status: d.status },
      ctx.viewer.id,
      {
        metadata: { quoteId: q.q.id },
        // Çift tıklama ya da iki kişinin aynı anda çevirmesi ikinci rezervasyon açmasın (iptal edilen yeniden açılabilir)
        before: async (tx) => {
          await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${"quote:" + q.q.id}))`);
          const [dup] = await tx
            .select({ code: s.reservations.code })
            .from(s.reservationEvents)
            .innerJoin(s.reservations, eq(s.reservations.id, s.reservationEvents.reservationId))
            .where(and(eq(s.reservations.businessId, ctx.businessId), ne(s.reservations.status, "cancelled"), eq(s.reservationEvents.kind, "created"), sql`${s.reservationEvents.metadata}->>'quoteId' = ${q.q.id}`));
          return dup ? `Bu teklif zaten rezervasyona çevrildi (${dup.code}).` : null;
        },
        after: async (tx) => {
          await tx.update(s.customerQuotes).set({ status: "accepted" }).where(eq(s.customerQuotes.id, q.q.id));
          await tx.update(s.customerQuotes).set({ status: "rejected" }).where(and(eq(s.customerQuotes.businessId, ctx.businessId), eq(s.customerQuotes.number, q.q.number), ne(s.customerQuotes.id, q.q.id), inArray(s.customerQuotes.status, ["draft", "sent"])));
          await tx.update(s.customers).set({ stage: q.stage === "completed" ? "completed" : "won", eventDate: at(d.date, "12:00") }).where(eq(s.customers.id, q.q.customerId));
        },
      },
    );
    if ("error" in res) return { error: res.error };
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Rezervasyon oluşturuldu. Takvimde ve bu sayfada görünür." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Excel aktarımı ─────────────

const MAX_BATCH = 40;

/** Tarayıcıda okunan tablo parça parça gelir. Her satır tek başına değerlendirilir; hatalı satır diğerlerini durdurmaz. */
export async function importRows(input: { kind: ImportKind; offset: number; rows: ImportRow[] }): Promise<{ error: string } | { results: ImportRowResult[] }> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const p = z.object({ kind: z.enum(["customers", "reservations"]), offset: z.number().int().min(0).max(100_000), rows: z.array(z.record(z.string(), z.string().max(3000))).min(1).max(MAX_BATCH) }).safeParse(input);
    if (!p.success) return { error: "Dosya okunamadı. Sayfayı yenileyip yeniden deneyin." };
    const { kind, offset } = p.data;
    const bid = ctx.businessId;
    const existing = await db.select({ id: s.customers.id, name: s.customers.fullName, phone: s.customers.phone, email: s.customers.email }).from(s.customers).where(eq(s.customers.businessId, bid));
    const known = new Map<string, string>();
    const remember = (id: string, c: { name: string; phone: string | null; email: string | null }) => importKey(c).forEach((k) => known.has(k) || known.set(k, id));
    existing.forEach((c) => remember(c.id, c));
    const resources = kind === "reservations" ? await db.select({ id: s.bookableResources.id, name: s.bookableResources.name }).from(s.bookableResources).where(and(eq(s.bookableResources.businessId, bid), eq(s.bookableResources.isActive, true))) : [];
    const results: ImportRowResult[] = [];
    for (const [i, raw] of p.data.rows.entries()) {
      const line = offset + i;
      const c = cleanImportRow(kind, raw);
      if ("error" in c) {
        results.push({ line, status: "error", message: c.error });
        continue;
      }
      const keys = importKey(c);
      let customerId = keys.map((k) => known.get(k)).find(Boolean);
      if (kind === "customers" && customerId) {
        results.push({ line, status: "skipped", message: `${c.name} zaten kayıtlı` });
        continue;
      }
      // Aynı ada sahip kişi başka telefonla kayıtlıysa importKey eşleşmez, ayrı müşteri açılır
      const newCustomer = async () => {
        if (customerId) return customerId;
        const [n] = await db.insert(s.customers).values({ businessId: bid, fullName: c.name, partnerName: c.partner, phone: c.phone, email: c.email, eventDate: c.date ? at(c.date, "12:00") : null, notes: c.notes, stage: kind === "reservations" ? (c.past ? "completed" : "won") : "lead", source: "manual", createdBy: ctx.viewer.id }).returning({ id: s.customers.id });
        customerId = n.id;
        remember(n.id, c);
        return n.id;
      };
      if (kind === "customers") {
        await newCustomer();
        results.push({ line, status: "added", message: c.name });
        continue;
      }
      const startsAt = at(c.date!, c.start!);
      if (customerId) {
        const [dup] = await db.select({ id: s.reservations.id }).from(s.reservations).where(and(eq(s.reservations.businessId, bid), eq(s.reservations.customerId, customerId), eq(s.reservations.startsAt, startsAt), ne(s.reservations.status, "cancelled"))).limit(1);
        if (dup) {
          results.push({ line, status: "skipped", message: `${c.name}, aynı tarih ve saatte zaten kayıtlı` });
          continue;
        }
      }
      const resource = c.resource ? resources.find((r) => r.name.toLocaleLowerCase("tr") === c.resource!.toLocaleLowerCase("tr")) : undefined;
      if (c.resource && !resource) {
        results.push({ line, status: "error", message: `"${c.resource}" adlı kaynak takvimde tanımlı değil` });
        continue;
      }
      const madeNew = !customerId;
      const cid = await newCustomer();
      const r = await insertBusinessReservation(
        { businessId: bid, customerId: cid, resourceId: resource?.id ?? null, title: (c.title ?? (c.partner ? `${c.name} & ${c.partner}` : c.name)).slice(0, 200), startsAt, endsAt: eventEnd(c.date!, c.start!, c.end!) ?? at(c.date!, c.end!), guestCount: c.guests, totalAmount: c.total, status: c.past ? "completed" : "confirmed" },
        ctx.viewer.id,
        {
          metadata: { import: true },
          after: async (tx, id) => {
            // Müşteri zaten kayıtlıysa satırdaki not kaybolmasın
            if (!madeNew && c.notes) await tx.update(s.customers).set({ notes: sql`concat_ws(E'\\n', ${s.customers.notes}, ${c.notes}::text)` }).where(eq(s.customers.id, cid));
            if (c.paid) await tx.insert(s.payments).values({ businessId: bid, reservationId: id, kind: c.total && c.paid >= c.total ? "full" : "deposit", amount: c.paid, method: "other", paidAt: at(c.paidOn!, "12:00"), note: "Excel aktarımı", recordedBy: ctx.viewer.id });
          },
        },
      );
      if ("error" in r) results.push({ line, status: "error", message: `${madeNew ? "Müşteri eklendi, rezervasyon eklenemedi: " : ""}${r.error}` });
      else results.push({ line, status: "added", message: `${c.name} · ${c.date}` });
    }
    await audit({ actorUserId: ctx.viewer.id, action: "import.rows", entityType: "business", entityId: bid, metadata: { kind, rows: results.length, added: results.filter((r) => r.status === "added").length } });
    revalidatePath("/isletme", "layout");
    return { results };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}
