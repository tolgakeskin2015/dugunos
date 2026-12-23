import "server-only";
import { and, asc, eq, gte, isNull, lte, or, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { nextOccurrence, vatInside } from "@/lib/accounting";
import { audit } from "@/lib/audit";
import { todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { storeUpload } from "@/server/storage";
import * as parasut from "./parasut";
import { ParasutError } from "./parasut";

type Invoice = typeof s.companyInvoices.$inferSelect;
const minutes = (n: number) => new Date(Date.now() + n * 60_000);
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Paraşüt'teki faturaya yazılan ve aramada kullanılan benzersiz referans. */
export const invoiceRef = (id: string) => `DOS-${id.replaceAll("-", "").slice(0, 20).toUpperCase()}`;

const patch = async (id: string, v: Partial<typeof s.companyInvoices.$inferInsert>) => void (await db.update(s.companyInvoices).set(v).where(eq(s.companyInvoices.id, id)));

async function notifyAccounting(title: string, body: string, link: string) {
  const admins = await db
    .selectDistinct({ id: s.userRoles.userId })
    .from(s.userRoles)
    .innerJoin(s.rolePermissions, eq(s.rolePermissions.roleId, s.userRoles.roleId))
    .innerJoin(s.permissions, eq(s.permissions.id, s.rolePermissions.permissionId))
    .where(eq(s.permissions.key, "admin.accounting.manage"));
  if (admins.length) await db.insert(s.notifications).values(admins.map((a) => ({ userId: a.id, type: "accounting", title: title.slice(0, 200), body, link, channels: { email: "skipped" } })));
}

/** Kesilen belgenin PDF'ini saklar: yasal saklama süresi muhasebe programındaki üyelikten uzundur. */
async function storePdf(inv: Pick<Invoice, "id" | "number" | "documentType" | "externalDocId" | "issuedBy">) {
  if (!inv.documentType || !inv.externalDocId || !inv.issuedBy) return false;
  const pdf = await parasut.documentPdf(inv.documentType, inv.externalDocId);
  if (!pdf) return false;
  const asset = await storeUpload(new File([new Uint8Array(pdf)], `${inv.number ?? "fatura"}.pdf`), { purpose: "company_document", ownerUserId: inv.issuedBy, accessLevel: "private", allow: ["pdf"] });
  await patch(inv.id, { pdfAssetId: asset.id, nextTryAt: null });
  return true;
}

async function step(inv: Invoice): Promise<"wait" | "done"> {
  const buyer = inv.buyer as unknown as parasut.Buyer;
  let externalId = inv.externalId;
  if (!externalId) {
    const contactId = await parasut.findOrCreateContact(buyer);
    if (inv.pendingStep === "invoice") externalId = await parasut.findInvoiceByRef(contactId, invoiceRef(inv.id));
    if (!externalId) {
      const products = await parasut.prepareLines(inv.lines);
      await patch(inv.id, { pendingStep: "invoice" });
      try {
        externalId = await parasut.createInvoice({ ref: invoiceRef(inv.id), contactId, buyer, issueDate: inv.issueDate, dueDate: inv.dueDate, lines: inv.lines, note: inv.note }, products);
      } catch (e) {
        if (e instanceof ParasutError && e.opts.rejected) await patch(inv.id, { pendingStep: null });
        throw e;
      }
    }
    await patch(inv.id, { externalId, pendingStep: null });
    inv = { ...inv, externalId, pendingStep: null };
  }

  let jobId = inv.jobId;
  if (!jobId) {
    const state = await parasut.readInvoice(externalId);
    if (!state.document) {
      if (inv.pendingStep === "document") throw new ParasutError("Belgenin kesilip kesilmediği doğrulanamadı. Paraşüt'te bu faturayı kontrol edin; belge oluşmadıysa yeniden deneyin.", { rejected: true });
      // Resmî belge geri alınamaz: tutarlar kuruşu kuruşuna aynı değilse durulur
      if (![state.total, state.net].includes(inv.total) || state.vat !== inv.vat) throw new ParasutError(`Paraşüt'teki tutar (${formatTRY(state.total, { decimals: true })}) bu faturayla aynı değil. Belge kesilmedi.`, { rejected: true });
      const address = await parasut.eInvoiceAddress(buyer.taxNumber);
      await patch(inv.id, { pendingStep: "document" });
      try {
        jobId = await parasut.startDocument(externalId, address, inv.internetSale);
      } catch (e) {
        if (e instanceof ParasutError && e.opts.rejected) await patch(inv.id, { pendingStep: null });
        throw e;
      }
      await patch(inv.id, { jobId, pendingStep: null, documentType: address ? "e_invoice" : "e_archive" });
    }
  }
  if (jobId) {
    for (let i = 0; ; i++) {
      const job = await parasut.readJob(jobId);
      if (job.state === "error") {
        await patch(inv.id, { jobId: null });
        throw new ParasutError(`Paraşüt: ${job.error}`, { rejected: true });
      }
      if (job.state === "done") break;
      if (job.state === "unknown") {
        await patch(inv.id, { jobId: null, pendingStep: "document" });
        return "wait";
      }
      if (i >= 3) return "wait";
      await wait(process.env.APP_ENV === "test" ? 1 : 2500);
    }
  }
  const { document } = await parasut.readInvoice(externalId);
  if (!document) return "wait";
  const issued = { status: "issued" as const, documentType: document.type, externalDocId: document.id, number: document.number, jobId: null, pendingStep: null, error: null, issuedAt: new Date() };
  await patch(inv.id, { ...issued, nextTryAt: minutes(5), attempts: 0 });
  await audit({ actorUserId: inv.issuedBy, action: "accounting.invoice.issued", entityType: "company_invoice", entityId: inv.id, sensitive: true, metadata: { number: document.number, provider: parasut.PARASUT } });
  await storePdf({ ...inv, ...issued }).catch(() => false);
  return "done";
}

/** Kesim sırasındaki faturayı bir adım ilerletir. Aynı anda yalnızca bir istek aynı faturayı ilerletebilir. */
export async function advanceInvoice(id: string, now = new Date()) {
  const [inv] = await db
    .update(s.companyInvoices)
    .set({ nextTryAt: new Date(now.getTime() + 5 * 60_000), attempts: sql`${s.companyInvoices.attempts} + 1` })
    .where(and(eq(s.companyInvoices.id, id), eq(s.companyInvoices.status, "sending"), or(isNull(s.companyInvoices.nextTryAt), lte(s.companyInvoices.nextTryAt, now))))
    .returning();
  if (!inv) return;
  try {
    if ((await step(inv)) === "done") return;
    if (inv.attempts < 24) return void (await patch(id, { nextTryAt: minutes(4) }));
    throw new ParasutError("Paraşüt belgeyi uzun süredir tamamlamadı. Paraşüt'te bu faturayı kontrol edin.");
  } catch (e) {
    const known = e instanceof ParasutError;
    if (known && e.opts.transient && inv.attempts < 24) return void (await patch(id, { error: `${e.message} Kendiliğinden yeniden denenecek.`, nextTryAt: minutes(4) }));
    const error = known ? e.message : "Beklenmeyen bir hata oldu. Yeniden deneyin.";
    if (!known) console.error("[muhasebe] fatura kesilemedi", e instanceof Error ? e.name : "");
    await patch(id, { status: "failed", error, nextTryAt: null });
    await notifyAccounting("Fatura kesilemedi", error, `/yonetim/muhasebe/faturalar/${id}`);
  }
}

/** Günü gelen düzenli giderleri onay bekleyen kayıt olarak deftere düşürür. */
export async function postRecurring(today = todayISO()) {
  const due = await db.select().from(s.companyRecurring).where(and(eq(s.companyRecurring.active, true), lte(s.companyRecurring.nextOn, today))).orderBy(asc(s.companyRecurring.nextOn));
  let added = 0;
  for (const r of due) {
    let on = r.nextOn;
    while (on <= today) {
      const following = nextOccurrence(on, r.everyMonths, r.day);
      const date = on;
      added += await db.transaction(async (tx) => {
        const claimed = await tx.update(s.companyRecurring).set({ nextOn: following }).where(and(eq(s.companyRecurring.id, r.id), eq(s.companyRecurring.nextOn, date))).returning({ id: s.companyRecurring.id });
        if (!claimed.length) return 0;
        await tx.insert(s.companyLedger).values({ direction: "out", occurredOn: date, title: r.title, category: r.category, counterparty: r.counterparty, amount: r.amount, vatRate: r.vatRate, vatAmount: vatInside(r.amount, r.vatRate), method: r.method, confirmed: false, recurringId: r.id }).onConflictDoNothing();
        return 1;
      });
      on = following;
    }
  }
  if (added) await notifyAccounting("Onay bekleyen gider var", `${added} düzenli gider deftere eklendi. Tutarını kontrol edip onaylayın.`, "/yonetim/muhasebe/hareketler?durum=bekleyen");
  return added;
}

/** Beş dakikalık zamanlayıcının muhasebe bölümü. */
export async function runAccountingCron(now = new Date()) {
  const recurring = await postRecurring();
  const due = await db.select({ id: s.companyInvoices.id }).from(s.companyInvoices).where(and(eq(s.companyInvoices.status, "sending"), lte(s.companyInvoices.nextTryAt, now))).limit(3);
  for (const x of due) await advanceInvoice(x.id, now);
  const missing = await db
    .select()
    .from(s.companyInvoices)
    .where(and(eq(s.companyInvoices.status, "issued"), eq(s.companyInvoices.provider, parasut.PARASUT), isNull(s.companyInvoices.pdfAssetId), lte(s.companyInvoices.nextTryAt, now), gte(s.companyInvoices.issuedAt, new Date(now.getTime() - 3 * 864e5))))
    .limit(3);
  for (const x of missing) {
    await patch(x.id, { nextTryAt: minutes(30) });
    await storePdf(x).catch(() => false);
  }
  await parasut.keepAlive().catch(() => undefined);
  return { recurring, invoices: due.length };
}
