import { date, index, integer, jsonb, pgTable, smallint, text, uniqueIndex, uuid, varchar, boolean } from "drizzle-orm/pg-core";
import { createdAt, id, money, ts, updatedAt } from "./_common";
import { users } from "./identity";
import { businesses, customers } from "./business";
import { payments, reservations } from "./marketplace";

/**
 * İşletme operasyon yönetimi: personel ve puantaj, tedarikçi, stok ve satın alma,
 * gider kaydı ve CRM müşterisine doğrudan teklif. Hepsi işletmeye özeldir (kiracı izolasyonu
 * businessId ile sağlanır) ve para tutarları kuruş cinsinden tutulur.
 */

/** Personel kartı. Panel kullanıcısı olmayan garson, komi, temizlik personeli de eklenebilir. */
export const businessStaff = pgTable(
  "business_staff",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    fullName: varchar("full_name", { length: 160 }).notNull(),
    title: varchar("title", { length: 80 }),
    phone: varchar("phone", { length: 32 }),
    /** daily (yevmiye) | monthly (aylık maaş) */
    wageType: varchar("wage_type", { length: 16 }).notNull().default("daily"),
    wageAmount: money("wage_amount"),
    /** Yaptığı işlerin cirosundan aldığı prim (yüzde, tam sayı) */
    commissionRate: smallint("commission_rate").notNull().default(0),
    startDate: date("start_date", { mode: "string" }),
    isActive: boolean("is_active").notNull().default(true),
    note: text("note"),
    createdAt: createdAt(),
  },
  (t) => [index("business_staff_business_idx").on(t.businessId, t.isActive)],
);

/** Puantaj: personelin günlük durumu. İzin ve rapor günleri de burada tutulur. */
export const staffAttendance = pgTable(
  "staff_attendance",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    staffId: uuid("staff_id")
      .notNull()
      .references(() => businessStaff.id, { onDelete: "cascade" }),
    workDate: date("work_date", { mode: "string" }).notNull(),
    /** present | half | absent | leave (yıllık izin) | sick (rapor) | off (hafta tatili) */
    status: varchar("status", { length: 16 }).notNull(),
    overtimeHours: smallint("overtime_hours").notNull().default(0),
    reservationId: uuid("reservation_id").references(() => reservations.id, { onDelete: "set null" }),
    note: varchar("note", { length: 200 }),
    recordedBy: uuid("recorded_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("staff_attendance_day_uq").on(t.staffId, t.workDate), index("staff_attendance_business_idx").on(t.businessId, t.workDate)],
);

/** Personele yapılan ödemeler: maaş, yevmiye, avans, prim. */
export const staffPayments = pgTable(
  "staff_payments",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    staffId: uuid("staff_id")
      .notNull()
      .references(() => businessStaff.id, { onDelete: "cascade" }),
    paidOn: date("paid_on", { mode: "string" }).notNull(),
    /** salary | daily | advance | bonus */
    kind: varchar("kind", { length: 16 }).notNull(),
    amount: money("amount").notNull(),
    method: varchar("method", { length: 16 }),
    note: varchar("note", { length: 200 }),
    recordedBy: uuid("recorded_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [index("staff_payments_business_idx").on(t.businessId, t.paidOn), index("staff_payments_staff_idx").on(t.staffId)],
);

/** İşletmenin kendi tedarikçileri (platform dışı da olabilir). */
export const businessSuppliers = pgTable(
  "business_suppliers",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 160 }).notNull(),
    category: varchar("category", { length: 80 }),
    contactName: varchar("contact_name", { length: 120 }),
    phone: varchar("phone", { length: 32 }),
    email: varchar("email", { length: 320 }),
    note: text("note"),
    createdAt: createdAt(),
  },
  (t) => [index("business_suppliers_business_idx").on(t.businessId)],
);

/** Stok ve ekipman kalemi. Miktar hareketlerden hesaplanır ve burada önbelleklenir. */
export const stockItems = pgTable(
  "stock_items",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 160 }).notNull(),
    /** equipment (demirbaş/ekipman, etkinlik sonrası geri döner) | consumable (sarf malzeme) */
    kind: varchar("kind", { length: 16 }).notNull().default("consumable"),
    unit: varchar("unit", { length: 24 }).notNull().default("adet"),
    quantity: integer("quantity").notNull().default(0),
    reorderLevel: integer("reorder_level").notNull().default(0),
    /** Son alış birim maliyeti (kuruş) */
    unitCost: money("unit_cost"),
    supplierId: uuid("supplier_id").references(() => businessSuppliers.id, { onDelete: "set null" }),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("stock_items_business_idx").on(t.businessId, t.isActive)],
);

/** Stok hareketi: satın alma girişi, etkinliğe çıkış, iade ve sayım düzeltmesi. */
export const stockMovements = pgTable(
  "stock_movements",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    itemId: uuid("item_id")
      .notNull()
      .references(() => stockItems.id, { onDelete: "cascade" }),
    /** purchase (+) | out (−) | return (+) | adjust (±) */
    direction: varchar("direction", { length: 16 }).notNull(),
    /** İşaretli miktar: giriş pozitif, çıkış negatif */
    quantity: integer("quantity").notNull(),
    unitCost: money("unit_cost"),
    supplierId: uuid("supplier_id").references(() => businessSuppliers.id, { onDelete: "set null" }),
    reservationId: uuid("reservation_id").references(() => reservations.id, { onDelete: "set null" }),
    movedOn: date("moved_on", { mode: "string" }).notNull(),
    note: varchar("note", { length: 200 }),
    recordedBy: uuid("recorded_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [index("stock_movements_business_idx").on(t.businessId, t.movedOn), index("stock_movements_item_idx").on(t.itemId)],
);

/** İşletme gideri. Etkinliğe bağlanırsa etkinlik kârlılığına yansır. */
export const businessExpenses = pgTable(
  "business_expenses",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    spentOn: date("spent_on", { mode: "string" }).notNull(),
    /** purchase | staff | rent | utility | food | marketing | tax | maintenance | other */
    category: varchar("category", { length: 24 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    amount: money("amount").notNull(),
    method: varchar("method", { length: 16 }),
    supplierId: uuid("supplier_id").references(() => businessSuppliers.id, { onDelete: "set null" }),
    reservationId: uuid("reservation_id").references(() => reservations.id, { onDelete: "set null" }),
    stockMovementId: uuid("stock_movement_id").references(() => stockMovements.id, { onDelete: "set null" }),
    note: varchar("note", { length: 300 }),
    recordedBy: uuid("recorded_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [index("business_expenses_business_idx").on(t.businessId, t.spentOn), index("business_expenses_reservation_idx").on(t.reservationId)],
);

export type QuoteLine = { description: string; quantity: number; unitPrice: number };

/** CRM müşterisine işletmenin doğrudan hazırladığı teklif. Alternatifler ve revizyonlar desteklenir. */
export const customerQuotes = pgTable(
  "customer_quotes",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    customerId: uuid("customer_id")
      .notNull()
      .references(() => customers.id, { onDelete: "cascade" }),
    /** Teklif numarası (işletme içinde artan) */
    number: integer("number").notNull(),
    /** Alternatif harfi: A, B, C… */
    variant: varchar("variant", { length: 2 }).notNull().default("A"),
    revision: smallint("revision").notNull().default(1),
    title: varchar("title", { length: 200 }).notNull(),
    items: jsonb("items").$type<QuoteLine[]>().notNull().default([]),
    discount: money("discount").notNull().default(0),
    total: money("total").notNull(),
    eventDate: date("event_date", { mode: "string" }),
    guestCount: integer("guest_count"),
    validUntil: date("valid_until", { mode: "string" }),
    notes: text("notes"),
    /** İş koluna özel teklif bilgileri (lib/quote-forms QuoteDetails) */
    details: jsonb("details").$type<Record<string, unknown>>().notNull().default({}),
    /** draft | sent | accepted | rejected | revised */
    status: varchar("status", { length: 16 }).notNull().default("draft"),
    createdBy: uuid("created_by").references(() => users.id),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("customer_quotes_customer_idx").on(t.customerId), uniqueIndex("customer_quotes_number_uq").on(t.businessId, t.number, t.variant, t.revision)],
);

/**
 * Kesilen fatura/fiş kaydı. DüğünOS fatura kesmez; firma GİB portalında veya kendi programında kestiği belgeyi işaretler.
 * Kayıt ya bir rezervasyona ya da rezervasyonsuz tek bir tahsilata bağlıdır.
 */
export const businessInvoices = pgTable(
  "business_invoices",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    reservationId: uuid("reservation_id").references(() => reservations.id, { onDelete: "cascade" }),
    paymentId: uuid("payment_id").references(() => payments.id, { onDelete: "cascade" }),
    /** invoice (e-Arşiv / e-Fatura) | receipt (yazar kasa fişi) */
    kind: varchar("kind", { length: 16 }).notNull().default("invoice"),
    number: varchar("number", { length: 40 }),
    issuedOn: date("issued_on", { mode: "string" }).notNull(),
    amount: money("amount").notNull(),
    recordedBy: uuid("recorded_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [
    index("business_invoices_business_idx").on(t.businessId, t.issuedOn),
    index("business_invoices_reservation_idx").on(t.reservationId),
    uniqueIndex("business_invoices_payment_uq").on(t.paymentId),
  ],
);

/**
 * İş föyü: bir rezervasyonun mesleğe özel ayrıntıları (menü, prova, albüm…) ve tamamlanan iş adımları.
 * Alanlar ve adımlar src/lib/job-sheets.ts içindedir; meslek görünümü değişse de kayıt silinmez.
 */
export const jobSheets = pgTable(
  "job_sheets",
  {
    reservationId: uuid("reservation_id")
      .primaryKey()
      .references(() => reservations.id, { onDelete: "cascade" }),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    data: jsonb("data").$type<Record<string, unknown>>().notNull().default({}),
    /** adım → tamamlandığı gün (YYYY-MM-DD) ya da "skip" (bu işte gerekmiyor) */
    steps: jsonb("steps").$type<Record<string, string>>().notNull().default({}),
    /** Opsiyonun geçerli olduğu son gün */
    optionUntil: date("option_until", { mode: "string" }),
    updatedBy: uuid("updated_by").references(() => users.id),
    updatedAt: updatedAt(),
  },
  (t) => [index("job_sheets_business_idx").on(t.businessId)],
);

/** Müşteri ölçü kartı (gelinlik, damatlık, abiye). */
export const customerMeasurements = pgTable("customer_measurements", {
  customerId: uuid("customer_id")
    .primaryKey()
    .references(() => customers.id, { onDelete: "cascade" }),
  businessId: uuid("business_id")
    .notNull()
    .references(() => businesses.id, { onDelete: "cascade" }),
  data: jsonb("data").$type<Record<string, string>>().notNull().default({}),
  takenOn: date("taken_on", { mode: "string" }),
  updatedBy: uuid("updated_by").references(() => users.id),
  updatedAt: updatedAt(),
});

/**
 * Çiftin linkten fotoğraf seçimi ve albüm onayı (fotoğraf işlerinde, iş başına bir kayıt).
 * Bağlantı anahtarı tahmin edilemez; fotoğraflar özel dosyadır ve yalnızca bu anahtarla ya da firma oturumuyla açılır.
 */
export const photoProofs = pgTable(
  "photo_proofs",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    reservationId: uuid("reservation_id")
      .notNull()
      .references(() => reservations.id, { onDelete: "cascade" }),
    token: varchar("token", { length: 64 }).notNull(),
    maxPicks: smallint("max_picks").notNull().default(50),
    message: varchar("message", { length: 500 }),
    isActive: boolean("is_active").notNull().default(true),
    /** Çift seçimini gönderdiyse zamanı; doluyken seçim değişmez */
    submittedAt: ts("submitted_at"),
    pickNote: varchar("pick_note", { length: 1000 }),
    /** none | waiting | approved | changes */
    albumStatus: varchar("album_status", { length: 12 }).notNull().default("none"),
    albumNote: varchar("album_note", { length: 1000 }),
    albumDecidedAt: ts("album_decided_at"),
    createdBy: uuid("created_by").references(() => users.id),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("photo_proofs_reservation_uq").on(t.reservationId), uniqueIndex("photo_proofs_token_uq").on(t.token), index("photo_proofs_business_idx").on(t.businessId)],
);

export const photoProofItems = pgTable(
  "photo_proof_items",
  {
    id: id(),
    proofId: uuid("proof_id")
      .notNull()
      .references(() => photoProofs.id, { onDelete: "cascade" }),
    /** photo (seçilecek kare) | album (albüm sayfası) */
    kind: varchar("kind", { length: 8 }).notNull(),
    mediaId: uuid("media_id").notNull(),
    thumbId: uuid("thumb_id").notNull(),
    /** Fotoğrafçının ham dosyayı bulması için özgün dosya adı */
    name: varchar("name", { length: 160 }).notNull(),
    picked: boolean("picked").notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [index("photo_proof_items_proof_idx").on(t.proofId, t.kind)],
);

/** Randevu linkinden gelen talepler. Firma onaylayınca rezervasyona (kuaför) veya randevuya (gelinlik) dönüşür. */
export const appointmentRequests = pgTable(
  "appointment_requests",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    fullName: varchar("full_name", { length: 160 }).notNull(),
    phone: varchar("phone", { length: 32 }).notNull(),
    service: varchar("service", { length: 120 }).notNull(),
    preferredDate: date("preferred_date", { mode: "string" }).notNull(),
    preferredTime: varchar("preferred_time", { length: 5 }),
    people: smallint("people").notNull().default(1),
    note: varchar("note", { length: 500 }),
    /** new | accepted | declined */
    status: varchar("status", { length: 12 }).notNull().default("new"),
    reservationId: uuid("reservation_id").references(() => reservations.id, { onDelete: "set null" }),
    handledBy: uuid("handled_by").references(() => users.id),
    handledAt: ts("handled_at"),
    createdAt: createdAt(),
  },
  (t) => [index("appointment_requests_business_idx").on(t.businessId, t.status, t.preferredDate)],
);

/**
 * Etkinliğe ayrılan malzeme: planla → araca yükle (stoktan düşer) → dön (sağlamlar stoğa girer, fark kırık/eksik sayılır).
 * Sarf malzemesi yüklenince kapanır, geri dönmez.
 */
export const reservationItems = pgTable(
  "reservation_items",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    reservationId: uuid("reservation_id")
      .notNull()
      .references(() => reservations.id, { onDelete: "cascade" }),
    itemId: uuid("item_id")
      .notNull()
      .references(() => stockItems.id, { onDelete: "cascade" }),
    planned: integer("planned").notNull(),
    loaded: integer("loaded").notNull().default(0),
    returned: integer("returned"),
    /** Yükleme anındaki birim maliyet; dönüşte aynı maliyetle geri yazılır */
    unitCost: money("unit_cost"),
    note: varchar("note", { length: 200 }),
    loadedAt: ts("loaded_at"),
    closedAt: ts("closed_at"),
    createdAt: createdAt(),
  },
  (t) => [index("reservation_items_reservation_idx").on(t.reservationId), index("reservation_items_business_idx").on(t.businessId, t.closedAt)],
);

/** Çiftin linkten doldurduğu şarkı listesi (müzik ve DJ). */
export const songLists = pgTable(
  "song_lists",
  {
    reservationId: uuid("reservation_id")
      .primaryKey()
      .references(() => reservations.id, { onDelete: "cascade" }),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    token: varchar("token", { length: 64 }).notNull(),
    data: jsonb("data").$type<Record<string, string>>().notNull().default({}),
    /** Kapatılınca çift listeyi görür ama değiştiremez */
    isLocked: boolean("is_locked").notNull().default(false),
    submittedAt: ts("submitted_at"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("song_lists_token_uq").on(t.token), index("song_lists_business_idx").on(t.businessId)],
);

/** Çifte gönderilen özet sayfası (gezi özeti, sipariş durumu). İçerik iş föyünden okunur. */
export const sheetLinks = pgTable(
  "sheet_links",
  {
    reservationId: uuid("reservation_id")
      .primaryKey()
      .references(() => reservations.id, { onDelete: "cascade" }),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    token: varchar("token", { length: 64 }).notNull(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("sheet_links_token_uq").on(t.token), index("sheet_links_business_idx").on(t.businessId)],
);
