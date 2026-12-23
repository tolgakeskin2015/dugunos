import "server-only";
import { and, asc, count, desc, eq, gte, ilike, inArray, lt, or, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { ACCOUNTING_SETTINGS_KEY, DEFAULT_ACCOUNTING_SETTINGS, DOCUMENT_TYPES, INVOICE_STATUS, categoryLabel, csvMoney, methodLabel, toCsv, type AccountingSettings, type CompanyInvoiceStatus } from "@/lib/accounting";

const L = s.companyLedger;
const I = s.companyInvoices;
const num = (q: ReturnType<typeof sql>) => sql<number>`${q}`.mapWith(Number);
/** Faturanın tahsil edilen kısmı */
const paid = num(sql`(select coalesce(sum(l.amount), 0) from company_ledger l where l.invoice_id = ${I}.id)`);

export async function getAccountingSettings(): Promise<AccountingSettings> {
  const [row] = await db.select({ value: s.siteContent.value }).from(s.siteContent).where(eq(s.siteContent.key, ACCOUNTING_SETTINGS_KEY)).limit(1);
  return { ...DEFAULT_ACCOUNTING_SETTINGS, ...((row?.value as Partial<AccountingSettings> | undefined) ?? {}) };
}

export async function monthTotals(from: string, to: string) {
  const [m] = await db
    .select({
      income: num(sql`coalesce(sum(${L.amount}) filter (where ${L.direction} = 'in'), 0)`),
      expense: num(sql`coalesce(sum(${L.amount}) filter (where ${L.direction} = 'out'), 0)`),
      expenseVat: num(sql`coalesce(sum(${L.vatAmount}) filter (where ${L.direction} = 'out' and (${L.assetId} is not null or ${L.documentNo} is not null)), 0)`),
    })
    .from(L)
    .where(and(eq(L.confirmed, true), gte(L.occurredOn, from), lt(L.occurredOn, to)));
  const [i] = await db.select({ vat: num(sql`coalesce(sum(${I.vat}), 0)`), n: count() }).from(I).where(and(eq(I.status, "issued"), gte(I.issueDate, from), lt(I.issueDate, to)));
  return { ...m, invoiceVat: i.vat, invoices: i.n };
}

/** Yapılacaklar: onay bekleyen gider, kesilecek ve tahsil edilecek faturalar. */
export async function openWork(today: string) {
  const [l] = await db
    .select({ unconfirmed: num(sql`count(*) filter (where not ${L.confirmed})`), missingDocs: num(sql`count(*) filter (where ${L.confirmed} and ${L.direction} = 'out' and ${L.assetId} is null)`) })
    .from(L);
  const [i] = await db
    .select({
      drafts: num(sql`count(*) filter (where ${I.status} = 'draft')`),
      failed: num(sql`count(*) filter (where ${I.status} = 'failed')`),
      sending: num(sql`count(*) filter (where ${I.status} = 'sending')`),
      unpaid: num(sql`count(*) filter (where ${I.status} = 'issued' and ${paid} < ${I.total})`),
      unpaidTotal: num(sql`coalesce(sum(${I.total} - ${paid}) filter (where ${I.status} = 'issued'), 0)`),
      overdue: num(sql`count(*) filter (where ${I.status} = 'issued' and ${paid} < ${I.total} and ${I.dueDate} < ${today}::date)`),
    })
    .from(I);
  return { ...l, ...i };
}

/** Menüdeki sayı: yöneticinin işlem yapması gereken kayıtlar. */
export async function accountingBadge() {
  const [r] = await db.select({ n: num(sql`(select count(*) from company_ledger where not confirmed) + (select count(*) from company_invoices where status in ('draft', 'failed'))`) }).from(sql`(select 1) x`);
  return r.n;
}

export async function monthlySeries(today: string, months = 12) {
  const rows = await db
    .select({
      month: sql<string>`to_char(m, 'YYYY-MM')`,
      income: num(sql`coalesce((select sum(amount) from company_ledger where confirmed and direction = 'in' and occurred_on >= m and occurred_on < m + interval '1 month'), 0)`),
      expense: num(sql`coalesce((select sum(amount) from company_ledger where confirmed and direction = 'out' and occurred_on >= m and occurred_on < m + interval '1 month'), 0)`),
    })
    .from(sql`generate_series(date_trunc('month', ${today}::date) - make_interval(months => ${months - 1}::int), date_trunc('month', ${today}::date), interval '1 month') m`)
    .orderBy(sql`m`);
  return rows;
}

export async function expenseByCategory(from: string, to: string) {
  const rows = await db.select({ category: L.category, amount: num(sql`sum(${L.amount})`) }).from(L).where(and(eq(L.confirmed, true), eq(L.direction, "out"), gte(L.occurredOn, from), lt(L.occurredOn, to))).groupBy(L.category);
  return rows.sort((a, b) => b.amount - a.amount);
}

export type EntryFilter = "tumu" | "gelir" | "gider" | "bekleyen" | "belgesiz";
export async function listEntries(f: { from: string; to: string; filter: EntryFilter }) {
  // Onay bekleyen ve belgesiz kayıtlar aya bakılmadan listelenir; eski aylarda unutulmasın
  const month = and(gte(L.occurredOn, f.from), lt(L.occurredOn, f.to));
  const where = {
    tumu: month,
    gelir: and(month, eq(L.direction, "in")),
    gider: and(month, eq(L.direction, "out")),
    bekleyen: eq(L.confirmed, false),
    belgesiz: and(eq(L.confirmed, true), eq(L.direction, "out"), sql`${L.assetId} is null`),
  }[f.filter];
  return db.select().from(L).where(where).orderBy(desc(L.occurredOn), desc(L.createdAt)).limit(500);
}

export const listRecurring = () => db.select().from(s.companyRecurring).orderBy(desc(s.companyRecurring.active), asc(s.companyRecurring.nextOn));

export type InvoiceFilter = "tumu" | "taslak" | "tahsilat" | "kesilen";
export const INVOICE_PAGE = 50;
export async function listInvoices(o: { filter: InvoiceFilter; q: string; page: number }) {
  const st: Record<InvoiceFilter, CompanyInvoiceStatus[] | null> = { tumu: null, taslak: ["draft", "failed", "sending"], tahsilat: ["issued"], kesilen: ["issued"] };
  const like = `%${o.q.replace(/[\\%_]/g, "\\$&")}%`;
  const where = and(st[o.filter] ? inArray(I.status, st[o.filter]!) : undefined, o.filter === "tahsilat" ? sql`${paid} < ${I.total}` : undefined, o.q ? or(ilike(s.companyCustomers.name, like), ilike(I.number, like), eq(s.companyCustomers.taxNumber, o.q)) : undefined);
  const from = () => db.select({ id: I.id, status: I.status, issueDate: I.issueDate, dueDate: I.dueDate, total: I.total, number: I.number, documentType: I.documentType, pdfAssetId: I.pdfAssetId, customer: s.companyCustomers.name, buyer: I.buyer, paid }).from(I).innerJoin(s.companyCustomers, eq(s.companyCustomers.id, I.customerId)).where(where);
  const rows = await from().orderBy(desc(I.issueDate), desc(I.createdAt)).limit(INVOICE_PAGE).offset((o.page - 1) * INVOICE_PAGE);
  const [{ n }] = await db.select({ n: count() }).from(I).innerJoin(s.companyCustomers, eq(s.companyCustomers.id, I.customerId)).where(where);
  return { rows, total: n };
}

export async function getInvoice(id: string) {
  const [row] = await db.select({ invoice: I, customer: s.companyCustomers, paid }).from(I).innerJoin(s.companyCustomers, eq(s.companyCustomers.id, I.customerId)).where(eq(I.id, id));
  if (!row) return null;
  const collections = await db.select().from(L).where(eq(L.invoiceId, id)).orderBy(asc(L.occurredOn));
  return { ...row, collections };
}

/** Yeni fatura formunda seçilebilecek alıcılar: önceki müşteriler ve onaylı işletmeler. */
export async function buyerOptions(q: string) {
  const like = `%${q.replace(/[\\%_]/g, "\\$&")}%`;
  const customers = await db.select().from(s.companyCustomers).where(q ? or(ilike(s.companyCustomers.name, like), eq(s.companyCustomers.taxNumber, q)) : undefined).orderBy(desc(s.companyCustomers.updatedAt)).limit(8);
  const firms = q
    ? await db
        .select({ id: s.businesses.id, name: s.businesses.legalName, displayName: s.businesses.displayName })
        .from(s.businesses)
        .where(and(eq(s.businesses.status, "approved"), eq(s.businesses.isDemo, false), or(ilike(s.businesses.legalName, like), ilike(s.businesses.displayName, like), eq(s.businesses.taxNumber, q))))
        .limit(8)
    : [];
  return { customers, firms };
}

export async function buyerFromBusiness(id: string) {
  const [b] = await db
    .select({ businessId: s.businesses.id, name: s.businesses.legalName, taxNumber: s.businesses.taxNumber, taxOffice: s.businesses.taxOffice, email: s.businesses.email, phone: s.businesses.phone, address: s.businesses.address, city: s.cities.name, district: s.districts.name })
    .from(s.businesses)
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.districts, eq(s.districts.id, s.businesses.districtId))
    .where(eq(s.businesses.id, id));
  return b ? { ...b, kind: "company" as const } : null;
}
export async function buyerFromCustomer(id: string) {
  const [c] = await db.select().from(s.companyCustomers).where(eq(s.companyCustomers.id, id));
  return c ?? null;
}

/** Mali müşavire verilen iki dosya: hareketler ve kesilen faturalar. */
export async function monthFiles(from: string, to: string) {
  const entries = await db.select().from(L).where(and(eq(L.confirmed, true), gte(L.occurredOn, from), lt(L.occurredOn, to))).orderBy(asc(L.occurredOn), asc(L.createdAt));
  const invoices = await db.select({ i: I, c: s.companyCustomers }).from(I).innerJoin(s.companyCustomers, eq(s.companyCustomers.id, I.customerId)).where(and(inArray(I.status, ["issued", "cancelled"]), gte(I.issueDate, from), lt(I.issueDate, to))).orderBy(asc(I.issueDate), asc(I.number));
  const key = from.slice(0, 7);
  return [
    {
      name: `dugunos-gelir-gider-${key}.csv`,
      text: toCsv([
        ["Tarih", "Yön", "Açıklama", "Tür", "Kimden / kime", "Tutar (KDV dahil)", "KDV oranı", "KDV", "Yöntem", "Belge no", "Belge eklendi mi"],
        ...entries.map((e) => [e.occurredOn, e.direction === "in" ? "Gelir" : "Gider", e.title, categoryLabel(e.direction, e.category), e.counterparty, csvMoney(e.amount), e.vatRate, csvMoney(e.vatAmount), methodLabel(e.method), e.documentNo, e.assetId || e.invoiceId ? "Evet" : "Hayır"]),
      ]),
    },
    {
      name: `dugunos-faturalar-${key}.csv`,
      text: toCsv([
        ["Tarih", "Fatura no", "Belge", "Durum", "Alıcı", "Vergi / T.C. no", "Vergi dairesi", "KDV hariç", "KDV", "Toplam"],
        ...invoices.map(({ i, c }) => [i.issueDate, i.number, i.documentType ? DOCUMENT_TYPES[i.documentType] : "", INVOICE_STATUS[i.status].label, i.buyer?.name ?? c.name, i.buyer?.taxNumber ?? c.taxNumber, i.buyer?.taxOffice ?? c.taxOffice, csvMoney(i.net), csvMoney(i.vat), csvMoney(i.total)]),
      ]),
    },
  ];
}
