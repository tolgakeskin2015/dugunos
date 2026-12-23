import { sql } from "drizzle-orm";
import { boolean, check, date, index, integer, jsonb, pgTable, smallint, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import type { CompanyInvoiceStatus, InternetSale, InvoiceLine } from "@/lib/accounting";
import { createdAt, id, money, ts, updatedAt } from "./_common";
import { businesses } from "./business";
import { users } from "./identity";
import { mediaAssets } from "./platform";

/** DüğünOS şirketinin kendi muhasebesi (firmaların kasa ve fatura kayıtlarından ayrıdır). */

/** Fatura kesilen müşteriler. Pazaryerindeki bir işletmeye bağlı olabilir. */
export const companyCustomers = pgTable(
  "company_customers",
  {
    id: id(),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "set null" }),
    /** company | person */
    kind: varchar("kind", { length: 8 }).$type<"company" | "person">().notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    taxNumber: varchar("tax_number", { length: 11 }).notNull(),
    taxOffice: varchar("tax_office", { length: 120 }),
    email: varchar("email", { length: 320 }),
    phone: varchar("phone", { length: 32 }),
    address: text("address").notNull(),
    city: varchar("city", { length: 80 }).notNull(),
    district: varchar("district", { length: 80 }).notNull(),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("company_customers_tax_uq").on(t.taxNumber)],
);

export const companyInvoices = pgTable(
  "company_invoices",
  {
    id: id(),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => companyCustomers.id),
    /** Kesildiği andaki alıcı bilgisi; müşteri sonradan değişse de fatura aynı kalır */
    buyer: jsonb("buyer").$type<Record<string, string | null>>(),
    /** draft | sending | issued | failed | cancelled */
    status: varchar("status", { length: 12 }).$type<CompanyInvoiceStatus>().notNull().default("draft"),
    issueDate: date("issue_date").notNull(),
    dueDate: date("due_date").notNull(),
    lines: jsonb("lines").$type<InvoiceLine[]>().notNull(),
    net: money("net").notNull(),
    vat: money("vat").notNull(),
    total: money("total").notNull(),
    note: varchar("note", { length: 500 }),
    internetSale: jsonb("internet_sale").$type<InternetSale>(),
    /** parasut | manual */
    provider: varchar("provider", { length: 16 }),
    /** e_invoice | e_archive */
    documentType: varchar("document_type", { length: 12 }).$type<"e_invoice" | "e_archive">(),
    number: varchar("number", { length: 40 }),
    /** Muhasebe programındaki fatura, resmî belge ve bekleyen işlem kimlikleri */
    externalId: varchar("external_id", { length: 64 }),
    externalDocId: varchar("external_doc_id", { length: 64 }),
    jobId: varchar("job_id", { length: 128 }),
    /** Dış programa istek gönderildi, yanıtı kaydedilmedi: yeniden göndermeden önce orada aranır */
    pendingStep: varchar("pending_step", { length: 12 }).$type<"invoice" | "document">(),
    error: text("error"),
    attempts: integer("attempts").notNull().default(0),
    nextTryAt: ts("next_try_at"),
    pdfAssetId: uuid("pdf_asset_id").references(() => mediaAssets.id, { onDelete: "set null" }),
    issuedAt: ts("issued_at"),
    issuedBy: uuid("issued_by").references(() => users.id, { onDelete: "set null" }),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("company_invoices_status_idx").on(t.status, t.nextTryAt), index("company_invoices_date_idx").on(t.issueDate), check("company_invoices_total", sql`${t.total} = ${t.net} + ${t.vat} and ${t.total} > 0`)],
);

/** Düzenli giderler (sunucu, alan adı, abonelik). Günü gelince onay bekleyen gider olarak deftere düşer. */
export const companyRecurring = pgTable("company_recurring", {
  id: id(),
  title: varchar("title", { length: 160 }).notNull(),
  category: varchar("category", { length: 24 }).notNull(),
  counterparty: varchar("counterparty", { length: 160 }),
  amount: money("amount").notNull(),
  vatRate: smallint("vat_rate").notNull().default(0),
  method: varchar("method", { length: 12 }).notNull(),
  /** 1: her ay, 12: her yıl */
  everyMonths: smallint("every_months").notNull(),
  /** Ayın kaçı (31 seçilirse kısa aylarda son gün) */
  day: smallint("day").notNull(),
  nextOn: date("next_on").notNull(),
  active: boolean("active").notNull().default(true),
  createdAt: createdAt(),
});

/** Gelir gider defteri: gerçekleşen para hareketleri. */
export const companyLedger = pgTable(
  "company_ledger",
  {
    id: id(),
    /** in | out */
    direction: varchar("direction", { length: 3 }).$type<"in" | "out">().notNull(),
    occurredOn: date("occurred_on").notNull(),
    title: varchar("title", { length: 160 }).notNull(),
    category: varchar("category", { length: 24 }).notNull(),
    counterparty: varchar("counterparty", { length: 160 }),
    /** KDV dahil tutar */
    amount: money("amount").notNull(),
    vatRate: smallint("vat_rate").notNull().default(0),
    vatAmount: money("vat_amount").notNull().default(0),
    method: varchar("method", { length: 12 }).notNull(),
    documentNo: varchar("document_no", { length: 40 }),
    assetId: uuid("asset_id").references(() => mediaAssets.id, { onDelete: "set null" }),
    /** Düzenli giderden gelen kayıt onaylanana kadar toplamlara girmez */
    confirmed: boolean("confirmed").notNull().default(true),
    invoiceId: uuid("invoice_id").references(() => companyInvoices.id),
    recurringId: uuid("recurring_id").references(() => companyRecurring.id, { onDelete: "set null" }),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
  },
  (t) => [
    index("company_ledger_date_idx").on(t.occurredOn),
    index("company_ledger_invoice_idx").on(t.invoiceId),
    uniqueIndex("company_ledger_recurring_uq").on(t.recurringId, t.occurredOn),
    check("company_ledger_amount", sql`${t.amount} > 0 and ${t.vatAmount} >= 0 and ${t.vatAmount} < ${t.amount}`),
  ],
);

/** Bağlı muhasebe programı. Anahtarlar AES-256-GCM ile şifrelidir. */
export const accountingConnections = pgTable("accounting_connections", {
  provider: varchar("provider", { length: 16 }).primaryKey(),
  clientId: varchar("client_id", { length: 200 }).notNull(),
  secretEnc: text("secret_enc").notNull(),
  /** { access, refresh, expiresAt } */
  tokenEnc: text("token_enc"),
  tokenAt: ts("token_at"),
  companyId: varchar("company_id", { length: 32 }),
  companyName: varchar("company_name", { length: 200 }),
  /** waiting | connected | error */
  status: varchar("status", { length: 12 }).notNull().default("waiting"),
  lastError: text("last_error"),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
  updatedAt: updatedAt(),
});
