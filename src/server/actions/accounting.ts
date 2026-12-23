"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { ACCOUNTING_SETTINGS_KEY, INTERNET_PAYMENTS, IN_CATEGORIES, METHODS, OUT_CATEGORIES, dayInMonth, invoiceTotals, isValidTckn, isValidVkn, lineNet, nextOccurrence, vatInside, type InvoiceLine } from "@/lib/accounting";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { encrypt } from "@/lib/crypto";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY, parseTRYToKurus } from "@/lib/money";
import { monthRange } from "@/lib/cashbook";
import { advanceInvoice } from "@/server/accounting";
import { PARASUT, ParasutError, checkCompany, getConnection } from "@/server/accounting/parasut";
import { AuthzError, assertAdmin } from "@/server/authz";
import { composeAndSend } from "@/server/mailbox/send";
import { getAccountingSettings, monthFiles } from "@/server/queries/accounting";
import { UploadError, collectFormFiles, storeUpload } from "@/server/storage";

const PERM = "admin.accounting.manage" as const;
const ROOT = "/yonetim/muhasebe";
const MAX_AMOUNT = 100_000_000_00;
const refresh = () => revalidatePath("/yonetim", "layout");
const uuid = z.string().uuid();
const keys = <T extends Record<string, unknown>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
const text = (max: number) => z.string().trim().max(max).transform((v) => v || null);
const isoDate = z.string().refine((v) => /^20\d\d-\d\d-\d\d$/.test(v) && !Number.isNaN(Date.parse(v)) && new Date(v).toISOString().startsWith(v), "Geçerli bir tarih seçin.");
const amount = z
  .string()
  .transform((v) => parseTRYToKurus(v))
  .refine((v): v is number => v !== null && v > 0 && v <= MAX_AMOUNT, "Geçerli bir tutar yazın.");
const vatRate = z.coerce.number().refine((v) => [0, 1, 10, 20].includes(v), "KDV oranı seçin.");
const values = (fd: FormData) => Object.fromEntries(Array.from(fd.entries()).filter(([, v]) => typeof v === "string"));

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError || e instanceof ParasutError) return { error: e.message };
  throw e;
}

async function storeDocument(fd: FormData, name: string, userId: string) {
  const { files, cleanup } = await collectFormFiles(fd, name);
  try {
    if (!files[0]) return null;
    return (await storeUpload(files[0], { purpose: "company_document", ownerUserId: userId, accessLevel: "private", allow: ["pdf", "image"] })).id;
  } finally {
    await cleanup();
  }
}

// ───────────── Gelir gider defteri ─────────────

const entrySchema = z.object({
  direction: z.enum(["in", "out"]),
  occurredOn: isoDate.refine((v) => v <= todayISO(), "Gelecek tarihli hareket yazılamaz."),
  title: z.string().trim().min(2, "Kısa bir açıklama yazın.").max(160),
  category: z.string(),
  counterparty: text(160),
  amount,
  vatRate,
  method: z.enum(keys(METHODS)),
  documentNo: text(40),
});

export async function addEntry(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = entrySchema.safeParse(values(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const d = p.data;
    if (!((d.direction === "in" ? IN_CATEGORIES : OUT_CATEGORIES) as Record<string, string>)[d.category]) return { fieldErrors: { category: "Tür seçin." } };
    const assetId = await storeDocument(fd, "document", viewer.id);
    const [row] = await db
      .insert(s.companyLedger)
      .values({ ...d, vatAmount: vatInside(d.amount, d.vatRate), assetId, createdBy: viewer.id })
      .returning({ id: s.companyLedger.id });
    await audit({ actorUserId: viewer.id, action: "accounting.entry.created", entityType: "company_ledger", entityId: row.id, metadata: { direction: d.direction, amount: d.amount } });
    refresh();
    return { ok: true, message: d.direction === "in" ? "Gelir kaydedildi." : "Gider kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Düzenli giderden gelen kaydı gerçek tutarıyla onaylar. */
export async function confirmEntry(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ id: uuid, amount, documentNo: text(40) }).safeParse(values(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const [row] = await db.select().from(s.companyLedger).where(and(eq(s.companyLedger.id, p.data.id), eq(s.companyLedger.confirmed, false)));
    if (!row) return { error: "Bu kayıt zaten onaylanmış ya da silinmiş." };
    const assetId = await storeDocument(fd, "document", viewer.id);
    await db
      .update(s.companyLedger)
      .set({ confirmed: true, amount: p.data.amount, vatAmount: vatInside(p.data.amount, row.vatRate), documentNo: p.data.documentNo, ...(assetId ? { assetId } : {}), createdBy: viewer.id })
      .where(eq(s.companyLedger.id, row.id));
    await audit({ actorUserId: viewer.id, action: "accounting.entry.confirmed", entityType: "company_ledger", entityId: row.id, metadata: { amount: p.data.amount } });
    refresh();
    return { ok: true, message: "Gider onaylandı." };
  } catch (e) {
    return fail(e);
  }
}

/** Var olan harekete fatura ya da fiş ekler. */
export async function attachDocument(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const id = uuid.parse(fd.get("id"));
    const assetId = await storeDocument(fd, "document", viewer.id);
    if (!assetId) return { error: "Dosya seçilmedi." };
    await db.update(s.companyLedger).set({ assetId }).where(eq(s.companyLedger.id, id));
    refresh();
    return { ok: true, message: "Belge eklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteEntry(fd: FormData) {
  const { viewer } = await assertAdmin(PERM);
  const id = uuid.parse(fd.get("id"));
  const [row] = await db.delete(s.companyLedger).where(eq(s.companyLedger.id, id)).returning();
  if (row) await audit({ actorUserId: viewer.id, action: "accounting.entry.deleted", entityType: "company_ledger", entityId: id, metadata: { direction: row.direction, title: row.title, amount: row.amount, occurredOn: row.occurredOn, invoiceId: row.invoiceId } });
  refresh();
}

// ───────────── Düzenli giderler ─────────────

export async function addRecurring(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z
      .object({ title: z.string().trim().min(2, "Kısa bir açıklama yazın.").max(160), category: z.enum(keys(OUT_CATEGORIES)), counterparty: text(160), amount, vatRate, method: z.enum(keys(METHODS)), everyMonths: z.coerce.number().refine((v) => v === 1 || v === 12, "Sıklık seçin."), firstOn: isoDate })
      .safeParse(values(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { firstOn, ...d } = p.data;
    const today = todayISO();
    if (firstOn < dayInMonth(Number(today.slice(0, 4)) - 1, Number(today.slice(5, 7)) - 1, 1)) return { fieldErrors: { firstOn: "En fazla bir yıl öncesi seçilebilir." } };
    const [row] = await db.insert(s.companyRecurring).values({ ...d, day: Number(firstOn.slice(8)), nextOn: firstOn }).returning({ id: s.companyRecurring.id });
    await audit({ actorUserId: viewer.id, action: "accounting.recurring.created", entityType: "company_recurring", entityId: row.id, metadata: { title: d.title } });
    refresh();
    return { ok: true, message: "Düzenli gider eklendi. Günü gelince onayınıza düşer." };
  } catch (e) {
    return fail(e);
  }
}

/** Durdurulan gider yeniden açılınca aradaki aylar geriye dönük yazılmaz. */
export async function toggleRecurring(fd: FormData) {
  await assertAdmin(PERM);
  const [r] = await db.select().from(s.companyRecurring).where(eq(s.companyRecurring.id, uuid.parse(fd.get("id"))));
  if (!r) return;
  let nextOn = r.nextOn;
  if (!r.active) while (nextOn < todayISO()) nextOn = nextOccurrence(nextOn, r.everyMonths, r.day);
  await db.update(s.companyRecurring).set({ active: !r.active, nextOn }).where(eq(s.companyRecurring.id, r.id));
  refresh();
}

export async function deleteRecurring(fd: FormData) {
  await assertAdmin(PERM);
  await db.delete(s.companyRecurring).where(eq(s.companyRecurring.id, uuid.parse(fd.get("id"))));
  refresh();
}

// ───────────── Faturalar ─────────────

const customerSchema = z
  .object({
    businessId: z.union([uuid, z.literal("")]).optional().transform((v) => v || null),
    kind: z.enum(["company", "person"]),
    name: z.string().trim().min(3, "Unvan ya da ad soyad yazın.").max(255),
    taxNumber: z.string().trim(),
    taxOffice: text(120),
    email: z.union([z.string().trim().email("Geçerli bir e-posta yazın."), z.literal("")]).transform((v) => v || null),
    phone: text(32),
    address: z.string().trim().min(5, "Adres yazın.").max(500),
    city: z.string().trim().min(2, "İl yazın.").max(80),
    district: z.string().trim().min(2, "İlçe yazın.").max(80),
  })
  .superRefine((d, ctx) => {
    // Şahıs işletmeleri T.C. kimlik numarasıyla da firma olarak kayıtlı olabilir
    if (d.kind === "person" ? !isValidTckn(d.taxNumber) : !isValidVkn(d.taxNumber) && !isValidTckn(d.taxNumber)) ctx.addIssue({ code: "custom", path: ["taxNumber"], message: d.kind === "person" ? "T.C. kimlik numarası hatalı." : "Vergi numarası hatalı." });
    if (d.kind === "company" && !d.taxOffice) ctx.addIssue({ code: "custom", path: ["taxOffice"], message: "Vergi dairesini yazın." });
  });

const MAX_LINES = 20;
function readLines(fd: FormData): InvoiceLine[] | string {
  const col = (k: string) => fd.getAll(k).map(String);
  const [titles, qty, price, vat] = [col("lineTitle"), col("lineQuantity"), col("linePrice"), col("lineVat")];
  if (!titles.length || titles.length > MAX_LINES) return `Faturada 1 ile ${MAX_LINES} arasında satır olabilir.`;
  const out: InvoiceLine[] = [];
  for (let i = 0; i < titles.length; i++) {
    const title = titles[i].trim().replace(/\s+/g, " ").slice(0, 200);
    const quantity = Number(qty[i]);
    const unitPrice = parseTRYToKurus(price[i]);
    const rate = Number(vat[i]);
    if (title.length < 3) return `${i + 1}. satırda hizmetin adını yazın.`;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100_000) return `${i + 1}. satırda adet hatalı.`;
    if (!unitPrice) return `${i + 1}. satırda birim fiyat hatalı.`;
    if (![1, 10, 20].includes(rate)) return `${i + 1}. satırda KDV oranı seçin.`;
    out.push({ title, quantity, unitPrice, vatRate: rate });
  }
  if (out.reduce((a, l) => a + lineNet(l), 0) > MAX_AMOUNT) return "Fatura tutarı çok yüksek.";
  return out;
}

export async function saveInvoice(_: ActionState, fd: FormData): Promise<ActionState> {
  let target: string;
  try {
    const { viewer } = await assertAdmin(PERM);
    const raw = values(fd);
    const c = customerSchema.safeParse(raw);
    const h = z
      .object({ id: z.union([uuid, z.literal("")]).optional(), dueDate: isoDate, note: text(500), internet: z.literal("on").optional(), paymentType: z.enum(keys(INTERNET_PAYMENTS)).optional(), platform: z.string().trim().max(80).optional(), paymentDate: z.string().optional() })
      .safeParse(raw);
    const fieldErrors = { ...(c.success ? {} : zodFieldErrors(c.error)), ...(h.success ? {} : zodFieldErrors(h.error)) };
    if (h.success && h.data.internet) {
      if (!h.data.platform) fieldErrors.platform = "Ödemenin alındığı kuruluşu yazın.";
      if (!isoDate.safeParse(h.data.paymentDate).success) fieldErrors.paymentDate = "Ödeme tarihini seçin.";
    }
    const lines = readLines(fd);
    if (typeof lines === "string") return { error: lines, fieldErrors };
    if (!c.success || !h.success || Object.keys(fieldErrors).length) return { error: "Eksik ya da hatalı alanlar var.", fieldErrors };
    const { id, dueDate, note, internet, paymentType, platform, paymentDate } = h.data;
    if (dueDate < todayISO()) return { error: "Eksik ya da hatalı alanlar var.", fieldErrors: { dueDate: "Son ödeme günü geçmişte olamaz." } };
    const result = await db.transaction(async (tx) => {
      const [customer] = await tx
        .insert(s.companyCustomers)
        .values(c.data)
        .onConflictDoUpdate({ target: s.companyCustomers.taxNumber, set: { ...c.data, businessId: c.data.businessId ?? sql`${s.companyCustomers.businessId}`, updatedAt: new Date() } })
        .returning({ id: s.companyCustomers.id });
      const v = { customerId: customer.id, dueDate, note, lines, ...invoiceTotals(lines), internetSale: internet && paymentType ? { paymentType, platform: platform!, paymentDate: paymentDate! } : null };
      if (id) {
        // Paraşüt'e gitmiş fatura burada değiştirilemez; iki yerde farklı tutar oluşurdu
        const [u] = await tx
          .update(s.companyInvoices)
          .set({ ...v, status: "draft", error: null })
          .where(and(eq(s.companyInvoices.id, id), inArray(s.companyInvoices.status, ["draft", "failed"]), isNull(s.companyInvoices.externalId), isNull(s.companyInvoices.pendingStep)))
          .returning({ id: s.companyInvoices.id });
        return u?.id ?? null;
      }
      const [n] = await tx.insert(s.companyInvoices).values({ ...v, issueDate: todayISO(), createdBy: viewer.id }).returning({ id: s.companyInvoices.id });
      return n.id;
    });
    if (!result) return { error: "Bu fatura artık değiştirilemez." };
    await audit({ actorUserId: viewer.id, action: id ? "accounting.invoice.updated" : "accounting.invoice.created", entityType: "company_invoice", entityId: result, metadata: { total: invoiceTotals(lines).total } });
    refresh();
    target = result;
  } catch (e) {
    return fail(e);
  }
  redirect(`${ROOT}/faturalar/${target}`);
}

async function snapshot(invoiceId: string) {
  const [c] = await db.select({ c: s.companyCustomers }).from(s.companyInvoices).innerJoin(s.companyCustomers, eq(s.companyCustomers.id, s.companyInvoices.customerId)).where(eq(s.companyInvoices.id, invoiceId));
  if (!c) return null;
  const { kind, name, taxNumber, taxOffice, email, phone, address, city, district } = c.c;
  return { kind, name, taxNumber, taxOffice, email, phone, address, city, district };
}

/** Faturayı bağlı muhasebe programında resmî belge olarak keser. Yalnızca yöneticinin onayıyla çalışır. */
export async function issueInvoice(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const id = uuid.parse(fd.get("id"));
    if (fd.get("confirm") !== "on") return { fieldErrors: { confirm: "Kesmek için onay kutusunu işaretleyin." } };
    if ((await getConnection())?.status !== "connected") return { error: "Önce Bağlantı ve ayarlar sekmesinden Paraşüt'ü bağlayın." };
    const buyer = await snapshot(id);
    if (!buyer) return { error: "Fatura bulunamadı." };
    const today = todayISO();
    // Yarım kalan faturada alıcı ve tarih, Paraşüt'e gönderildiği haliyle kalır
    const started = sql`(${s.companyInvoices.externalId} is not null or ${s.companyInvoices.pendingStep} is not null)`;
    const [claimed] = await db
      .update(s.companyInvoices)
      .set({
        status: "sending",
        provider: PARASUT,
        buyer: sql`case when ${started} then ${s.companyInvoices.buyer} else ${JSON.stringify(buyer)}::jsonb end`,
        issueDate: sql`case when ${started} then ${s.companyInvoices.issueDate} else ${today}::date end`,
        dueDate: sql`case when ${started} then ${s.companyInvoices.dueDate} else greatest(${s.companyInvoices.dueDate}, ${today}::date) end`,
        // Belge adımı yöneticinin kontrolünden sonra yeniden denenir; fatura adımında önce Paraşüt'te aranır
        pendingStep: sql`case when ${s.companyInvoices.pendingStep} = 'document' then null else ${s.companyInvoices.pendingStep} end`,
        error: null,
        attempts: 0,
        nextTryAt: null,
        issuedBy: viewer.id,
      })
      .where(and(eq(s.companyInvoices.id, id), inArray(s.companyInvoices.status, ["draft", "failed"])))
      .returning({ id: s.companyInvoices.id });
    if (!claimed) return { error: "Bu fatura zaten kesiliyor ya da kesildi." };
    await audit({ actorUserId: viewer.id, action: "accounting.invoice.approved", entityType: "company_invoice", entityId: id, sensitive: true });
    await advanceInvoice(id);
    const [after] = await db.select({ status: s.companyInvoices.status, number: s.companyInvoices.number, error: s.companyInvoices.error }).from(s.companyInvoices).where(eq(s.companyInvoices.id, id));
    refresh();
    if (after.status === "failed") return { error: after.error ?? "Fatura kesilemedi." };
    return { ok: true, message: after.status === "issued" ? `Fatura kesildi${after.number ? `: ${after.number}` : "."}` : "Paraşüt belgeyi hazırlıyor. Birkaç dakika içinde burada görünür." };
  } catch (e) {
    return fail(e);
  }
}

/** Başka yerde (ör. GİB portalı) kesilen faturayı kaydeder. */
export async function markIssued(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ id: uuid, number: z.string().trim().min(3, "Fatura numarasını yazın.").max(40), issueDate: isoDate.refine((v) => v <= todayISO(), "Gelecek tarih seçilemez."), documentType: z.enum(["e_archive", "e_invoice"]) }).safeParse(values(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { id, ...d } = p.data;
    const buyer = await snapshot(id);
    if (!buyer) return { error: "Fatura bulunamadı." };
    const pdfAssetId = await storeDocument(fd, "document", viewer.id);
    const [row] = await db
      .update(s.companyInvoices)
      .set({ ...d, buyer, status: "issued", provider: "manual", pdfAssetId, error: null, issuedAt: new Date(), issuedBy: viewer.id })
      .where(and(eq(s.companyInvoices.id, id), inArray(s.companyInvoices.status, ["draft", "failed"]), isNull(s.companyInvoices.externalId), isNull(s.companyInvoices.pendingStep)))
      .returning({ id: s.companyInvoices.id });
    if (!row) return { error: "Bu fatura Paraşüt'te başlatılmış ya da zaten kesilmiş." };
    await audit({ actorUserId: viewer.id, action: "accounting.invoice.issued", entityType: "company_invoice", entityId: id, sensitive: true, metadata: { number: d.number, provider: "manual" } });
    refresh();
    return { ok: true, message: "Fatura kesildi olarak kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function recordCollection(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ id: uuid, amount, occurredOn: isoDate.refine((v) => v <= todayISO(), "Gelecek tarih seçilemez."), method: z.enum(keys(METHODS)) }).safeParse(values(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const d = p.data;
    const r = await db.transaction(async (tx): Promise<ActionState> => {
      const [inv] = await tx.select().from(s.companyInvoices).where(eq(s.companyInvoices.id, d.id)).for("update");
      if (inv?.status !== "issued") return { error: "Yalnızca kesilmiş faturaya tahsilat yazılabilir." };
      const [{ paid }] = await tx.select({ paid: sql<number>`coalesce(sum(${s.companyLedger.amount}), 0)::bigint`.mapWith(Number) }).from(s.companyLedger).where(eq(s.companyLedger.invoiceId, inv.id));
      if (d.amount > inv.total - paid) return { fieldErrors: { amount: `Kalan tutar ${formatTRY(inv.total - paid, { decimals: true })}.` } };
      const rates = new Set(inv.lines.map((l) => l.vatRate));
      await tx.insert(s.companyLedger).values({
        direction: "in",
        occurredOn: d.occurredOn,
        title: `Fatura tahsilatı ${inv.number ?? ""}`.trim(),
        category: "satis",
        counterparty: (inv.buyer?.name ?? "").slice(0, 160) || null,
        amount: d.amount,
        vatRate: rates.size === 1 ? inv.lines[0].vatRate : 0,
        vatAmount: Math.round((d.amount * inv.vat) / inv.total),
        method: d.method,
        documentNo: inv.number,
        invoiceId: inv.id,
        createdBy: viewer.id,
      });
      await audit({ actorUserId: viewer.id, action: "accounting.invoice.collected", entityType: "company_invoice", entityId: inv.id, metadata: { amount: d.amount } }, tx);
      return { ok: true, message: "Tahsilat gelirlere işlendi." };
    });
    refresh();
    return r;
  } catch (e) {
    return fail(e);
  }
}

/** Resmî iptal muhasebe programında ya da GİB'de yapılır; burada yalnızca sonucu işlenir. */
export async function markCancelled(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const id = uuid.parse(fd.get("id"));
    if (fd.get("confirm") !== "on") return { fieldErrors: { cancelConfirm: "Onay kutusunu işaretleyin." } };
    const r = await db.transaction(async (tx): Promise<ActionState> => {
      const [inv] = await tx.select().from(s.companyInvoices).where(eq(s.companyInvoices.id, id)).for("update");
      if (!inv || !["issued", "failed"].includes(inv.status)) return { error: "Bu fatura iptal edilemez." };
      const [paid] = await tx.select({ id: s.companyLedger.id }).from(s.companyLedger).where(eq(s.companyLedger.invoiceId, id)).limit(1);
      if (paid) return { error: "Önce bu faturaya yazılan tahsilatı silin ya da iadeyi gider olarak yazın." };
      await tx.update(s.companyInvoices).set({ status: "cancelled", nextTryAt: null }).where(eq(s.companyInvoices.id, id));
      await audit({ actorUserId: viewer.id, action: "accounting.invoice.cancelled", entityType: "company_invoice", entityId: id, sensitive: true, metadata: { number: inv.number } }, tx);
      return { ok: true, message: "Fatura iptal edildi olarak işaretlendi." };
    });
    refresh();
    return r;
  } catch (e) {
    return fail(e);
  }
}

export async function deleteInvoice(fd: FormData) {
  const { viewer } = await assertAdmin(PERM);
  const id = uuid.parse(fd.get("id"));
  const [row] = await db
    .delete(s.companyInvoices)
    .where(and(eq(s.companyInvoices.id, id), inArray(s.companyInvoices.status, ["draft", "failed"]), isNull(s.companyInvoices.externalId), isNull(s.companyInvoices.pendingStep)))
    .returning({ id: s.companyInvoices.id });
  if (!row) return;
  await audit({ actorUserId: viewer.id, action: "accounting.invoice.deleted", entityType: "company_invoice", entityId: id });
  refresh();
  redirect(`${ROOT}/faturalar`);
}

// ───────────── Ayarlar, bağlantı, mali müşavir ─────────────

export async function saveAccountingSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ accountantName: z.string().trim().max(120), accountantEmail: z.union([z.string().trim().email("Geçerli bir e-posta yazın."), z.literal("")]) }).safeParse(values(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    await db.insert(s.siteContent).values({ key: ACCOUNTING_SETTINGS_KEY, value: p.data, updatedBy: viewer.id }).onConflictDoUpdate({ target: s.siteContent.key, set: { value: p.data, updatedBy: viewer.id } });
    refresh();
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Seçilen ayın dökümünü mali müşavire e-posta merkezinden gönderir. */
export async function sendMonthToAccountant(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const { accountantEmail, accountantName } = await getAccountingSettings();
    if (!accountantEmail) return { error: "Önce Bağlantı ve ayarlar sekmesinden mali müşavirinizin e-postasını yazın." };
    const r = monthRange(String(fd.get("ay") ?? ""), todayISO());
    const label = formatDate(r.from, { month: "long", year: "numeric" });
    const files = await monthFiles(r.from, r.to);
    const sent = await composeAndSend({
      threadId: null,
      to: [{ email: accountantEmail, name: accountantName || undefined }],
      cc: [],
      subject: `DüğünOS ${label} gelir, gider ve fatura dökümü`,
      body: `Merhaba,\n\n${label} dönemine ait gelir gider hareketleri ve kesilen faturalar ekteki iki dosyadadır. Dosyalar Excel ile açılır.\n\nGider belgelerinden eksik gördükleriniz olursa bu e-postayı yanıtlayabilirsiniz.`,
      files: files.map((f) => ({ name: f.name, mime: "text/csv", data: Buffer.from(f.text, "utf8") })),
      userId: viewer.id,
    });
    await audit({ actorUserId: viewer.id, action: "accounting.month.sent", entityType: "accounting", sensitive: true, metadata: { month: r.key, ok: sent.ok } });
    refresh();
    return sent.ok ? { ok: true, message: `${label} dökümü ${accountantEmail} adresine gönderildi.` } : { error: sent.error };
  } catch (e) {
    return fail(e);
  }
}

export async function saveParasutApp(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ clientId: z.string().trim().min(4, "Client ID yazın.").max(200), secret: z.string().trim().min(8, "Client Secret yazın.").max(400) }).safeParse(values(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const v = { clientId: p.data.clientId, secretEnc: encrypt(p.data.secret), tokenEnc: null, tokenAt: null, status: "waiting", lastError: null, updatedBy: viewer.id };
    await db.insert(s.accountingConnections).values({ provider: PARASUT, ...v }).onConflictDoUpdate({ target: s.accountingConnections.provider, set: v });
    await audit({ actorUserId: viewer.id, action: "accounting.connection.saved", entityType: "accounting_connection", sensitive: true });
    refresh();
    return { ok: true, message: "Kaydedildi. Şimdi Paraşüt'e bağlanın." };
  } catch (e) {
    return fail(e);
  }
}

export async function saveParasutCompany(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ companyId: z.string().trim().regex(/^\d{1,12}$/, "Firma numarası yalnızca rakamdan oluşur.") }).safeParse(values(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { companyId } = p.data;
    const [busy] = await db.select({ id: s.companyInvoices.id }).from(s.companyInvoices).where(eq(s.companyInvoices.status, "sending")).limit(1);
    if (busy) return { error: "Kesilmekte olan fatura var. Bitince firma değiştirilebilir." };
    await checkCompany(companyId);
    await db.update(s.accountingConnections).set({ companyId, companyName: null, status: "connected", lastError: null, updatedBy: viewer.id }).where(eq(s.accountingConnections.provider, PARASUT));
    await audit({ actorUserId: viewer.id, action: "accounting.connection.connected", entityType: "accounting_connection", sensitive: true, metadata: { companyId } });
    refresh();
    return { ok: true, message: "Paraşüt bağlandı." };
  } catch (e) {
    return fail(e);
  }
}

export async function disconnectParasut() {
  const { viewer } = await assertAdmin(PERM);
  await db.delete(s.accountingConnections).where(eq(s.accountingConnections.provider, PARASUT));
  await audit({ actorUserId: viewer.id, action: "accounting.connection.removed", entityType: "accounting_connection", sensitive: true });
  refresh();
}
