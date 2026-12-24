import { boolean, check, date, index, integer, jsonb, pgEnum, pgTable, smallint, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createdAt, id, money, ts, updatedAt } from "./_common";
import { users } from "./identity";
import { cities, districts } from "./geo";
import { categories } from "./catalog";
import { bookableResources, businesses, customers } from "./business";
import { couples, weddingProjects } from "./couple";

export const listingStatusEnum = pgEnum("listing_status", ["draft", "active", "paused", "archived"]);

export const products = pgTable(
  "products",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id),
    name: varchar("name", { length: 200 }).notNull(),
    slug: varchar("slug", { length: 220 }).notNull(),
    description: text("description"),
    brand: varchar("brand", { length: 120 }),
    model: varchar("model", { length: 120 }),
    /** Satış fiyatı (kuruş). Boşsa "fiyat için teklif alın". Uydurulmaz. */
    price: money("price"),
    rentalPrice: money("rental_price"),
    depositAmount: money("deposit_amount"),
    isForSale: boolean("is_for_sale").notNull().default(true),
    isForRent: boolean("is_for_rent").notNull().default(false),
    attributes: jsonb("attributes").$type<Record<string, unknown>>().notNull().default({}),
    status: listingStatusEnum("status").notNull().default("draft"),
    isDemo: boolean("is_demo").notNull().default(false),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("products_business_slug_uq").on(t.businessId, t.slug), index("products_category_idx").on(t.categoryId, t.status)],
);

export const productVariants = pgTable(
  "product_variants",
  {
    id: id(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    sku: varchar("sku", { length: 64 }),
    barcode: varchar("barcode", { length: 64 }),
    /** beden, renk, ayar, gram ... */
    options: jsonb("options").$type<Record<string, string>>().notNull().default({}),
    priceOverride: money("price_override"),
    resourceId: uuid("resource_id").references(() => bookableResources.id),
    createdAt: createdAt(),
  },
  (t) => [index("product_variants_product_idx").on(t.productId), uniqueIndex("product_variants_sku_uq").on(t.productId, t.sku)],
);

export const inventory = pgTable("inventory", {
  variantId: uuid("variant_id")
    .primaryKey()
    .references(() => productVariants.id, { onDelete: "cascade" }),
  businessId: uuid("business_id")
    .notNull()
    .references(() => businesses.id, { onDelete: "cascade" }),
  quantity: integer("quantity").notNull().default(0),
  reserved: integer("reserved").notNull().default(0),
  reorderLevel: integer("reorder_level").notNull().default(0),
  updatedAt: updatedAt(),
});

export const services = pgTable(
  "services",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id),
    name: varchar("name", { length: 200 }).notNull(),
    description: text("description"),
    pricingModel: varchar("pricing_model", { length: 24 }).notNull().default("fixed"), // fixed | per_person | per_hour | quote
    basePrice: money("base_price"),
    minGuests: integer("min_guests"),
    maxGuests: integer("max_guests"),
    /** Sezon / hafta içi-sonu fiyat kuralları */
    priceRules: jsonb("price_rules").$type<Record<string, unknown>[]>().notNull().default([]),
    status: listingStatusEnum("status").notNull().default("draft"),
    isDemo: boolean("is_demo").notNull().default(false),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("services_business_idx").on(t.businessId), index("services_category_idx").on(t.categoryId, t.status)],
);

/** İşletmenin manuel kapattığı / açtığı zaman aralıkları */
export const availability = pgTable(
  "availability",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    resourceId: uuid("resource_id").references(() => bookableResources.id, { onDelete: "cascade" }),
    startsAt: ts("starts_at").notNull(),
    endsAt: ts("ends_at").notNull(),
    kind: varchar("kind", { length: 16 }).notNull().default("blocked"), // blocked | open
    note: text("note"),
  },
  (t) => [index("availability_business_idx").on(t.businessId, t.startsAt)],
);

/** Çiftin ihtiyaç talebi (tek hizmet veya komple ihale) */
export const requests = pgTable(
  "requests",
  {
    id: id(),
    coupleId: uuid("couple_id")
      .notNull()
      .references(() => couples.id, { onDelete: "cascade" }),
    projectId: uuid("project_id").references(() => weddingProjects.id, { onDelete: "set null" }),
    createdBy: uuid("created_by")
      .notNull()
      .references(() => users.id),
    kind: varchar("kind", { length: 16 }).notNull().default("single"), // single | tender
    cityId: smallint("city_id")
      .notNull()
      .references(() => cities.id),
    districtId: integer("district_id").references(() => districts.id),
    eventDate: date("event_date", { mode: "string" }),
    /** Tarih esnekliği: exact | flexible (± birkaç gün) | undecided */
    dateFlex: varchar("date_flex", { length: 16 }).notNull().default("exact"),
    guestCount: integer("guest_count"),
    totalBudget: money("total_budget"),
    notes: text("notes"),
    status: varchar("status", { length: 16 }).notNull().default("draft"), // draft | open | closed | cancelled
    publishedAt: ts("published_at"),
    closesAt: ts("closes_at"),
    createdAt: createdAt(),
  },
  (t) => [index("requests_couple_idx").on(t.coupleId), index("requests_geo_idx").on(t.cityId, t.status)],
);

export const requestItems = pgTable(
  "request_items",
  {
    id: id(),
    requestId: uuid("request_id")
      .notNull()
      .references(() => requests.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id),
    budget: money("budget"),
    quantity: integer("quantity"),
    /** İş koluna özel sorular ve yanıtları (lib/quote-forms QuoteDetails) */
    details: jsonb("details").$type<Record<string, unknown>>().notNull().default({}),
  },
  (t) => [index("request_items_request_idx").on(t.requestId), index("request_items_category_idx").on(t.categoryId)],
);

/** Komple evlilik ihalesi: bir talebin hangi işletmelere iletildiği */
export const tenders = pgTable(
  "tenders",
  {
    id: id(),
    requestId: uuid("request_id")
      .notNull()
      .references(() => requests.id, { onDelete: "cascade" }),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    /** Bu işletmeye eşleşen talep kalemleri */
    matchedItemIds: jsonb("matched_item_ids").$type<string[]>().notNull().default([]),
    notifiedAt: ts("notified_at"),
    viewedAt: ts("viewed_at"),
    status: varchar("status", { length: 16 }).notNull().default("invited"), // invited | declined | bid
    declineReason: text("decline_reason"),
  },
  (t) => [uniqueIndex("tenders_request_business_uq").on(t.requestId, t.businessId), index("tenders_business_idx").on(t.businessId)],
);

/** Teklif. Her işletme yalnızca kendi tekliflerini görür; rakip teklifleri gizlidir. */
export const bids = pgTable(
  "bids",
  {
    id: id(),
    requestId: uuid("request_id")
      .notNull()
      .references(() => requests.id, { onDelete: "cascade" }),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    status: varchar("status", { length: 16 }).notNull().default("draft"), // draft | submitted | withdrawn | accepted | rejected | expired
    /** Çift reddederken seçtiği neden (işletme görür; çiftin kimliği dışında kişisel veri içermez) */
    rejectReason: varchar("reject_reason", { length: 24 }), // price | date | style | other_vendor | plans_changed | no_response | other
    rejectNote: varchar("reject_note", { length: 300 }),
    totalAmount: money("total_amount").notNull().default(0),
    validUntil: ts("valid_until"),
    paymentPlan: jsonb("payment_plan").$type<{ dueDate: string; amount: number; label: string }[]>().notNull().default([]),
    cancellationTerms: text("cancellation_terms"),
    message: text("message"),
    /** İş koluna özel teklif bilgileri: otel, gece, ekip, dahil olanlar… (lib/quote-forms QuoteDetails) */
    details: jsonb("details").$type<Record<string, unknown>>().notNull().default({}),
    /** Ortak (iş ortaklarıyla) paket teklifi mi? */
    isJointPackage: boolean("is_joint_package").notNull().default(false),
    submittedAt: ts("submitted_at"),
    createdBy: uuid("created_by").references(() => users.id),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("bids_request_business_uq").on(t.requestId, t.businessId), index("bids_business_idx").on(t.businessId)],
);

export const bidItems = pgTable(
  "bid_items",
  {
    id: id(),
    bidId: uuid("bid_id")
      .notNull()
      .references(() => bids.id, { onDelete: "cascade" }),
    requestItemId: uuid("request_item_id").references(() => requestItems.id, { onDelete: "set null" }),
    /** Ortak pakette hizmeti sağlayan işletme */
    providerBusinessId: uuid("provider_business_id").references(() => businesses.id),
    description: text("description").notNull(),
    amount: money("amount").notNull(),
    isAlternative: boolean("is_alternative").notNull().default(false),
  },
  (t) => [index("bid_items_bid_idx").on(t.bidId)],
);

/** Hazır veya dinamik evlilik paketi */
export const packages = pgTable(
  "packages",
  {
    id: id(),
    /** İşletme paketi ise sahibi; çiftin dinamik paketi ise coupleId */
    ownerBusinessId: uuid("owner_business_id").references(() => businesses.id, { onDelete: "cascade" }),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 200 }).notNull(),
    tier: varchar("tier", { length: 16 }), // ekonomik | standart | premium | luks
    description: text("description"),
    /** Kategoriye özel paket türü (src/lib/package-kinds.ts): balayi | salon | gelinlik | fotograf | … */
    kind: varchar("kind", { length: 24 }),
    /** Türe özel ayrıntılar: alanlar, dönem fiyatları, dahil/hariç, oteller, program, fotoğraflar (PackageDetails) */
    details: jsonb("details").notNull().default({}),
    status: varchar("status", { length: 16 }).notNull().default("draft"), // draft | active | confirmed | archived
    confirmedAt: ts("confirmed_at"),
    confirmedBy: uuid("confirmed_by").references(() => users.id),
    isDemo: boolean("is_demo").notNull().default(false),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("packages_owner_idx").on(t.ownerBusinessId), index("packages_couple_idx").on(t.coupleId)],
);

export const packageItems = pgTable(
  "package_items",
  {
    id: id(),
    packageId: uuid("package_id")
      .notNull()
      .references(() => packages.id, { onDelete: "cascade" }),
    categoryId: uuid("category_id").references(() => categories.id),
    providerBusinessId: uuid("provider_business_id").references(() => businesses.id),
    serviceId: uuid("service_id").references(() => services.id),
    productId: uuid("product_id").references(() => products.id),
    bidItemId: uuid("bid_item_id").references(() => bidItems.id),
    description: text("description"),
    responsibility: text("responsibility"),
    amount: money("amount"),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [index("package_items_package_idx").on(t.packageId)],
);

/**
 * pending: firma onayı bekleniyor · awaiting_deposit: kapora bekleniyor · confirmed: kesinleşti ·
 * completed: hizmet tamamlandı · cancelled: iptal · disputed: anlaşmazlık (yönetici inceler).
 * Geçerli geçişler src/lib/reservation-flow.ts içindedir.
 */
export const reservationStatusEnum = pgEnum("reservation_status", ["pending", "confirmed", "cancelled", "completed", "awaiting_deposit", "disputed"]);

/**
 * Rezervasyon. Aynı kaynağın çakışan zamanlarda iki kez rezerve edilmesi veritabanı seviyesinde
 * bir EXCLUDE kısıtıyla engellenir (bkz. özel migration).
 */
export const reservations = pgTable(
  "reservations",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    resourceId: uuid("resource_id").references(() => bookableResources.id),
    customerId: uuid("customer_id").references(() => customers.id),
    coupleId: uuid("couple_id").references(() => couples.id),
    bidId: uuid("bid_id").references(() => bids.id),
    packageId: uuid("package_id").references(() => packages.id),
    /** Benzersiz, kullanıcıya gösterilen rezervasyon numarası (ör. DOS-7F3A9C21). Veritabanı üretir. */
    code: varchar("code", { length: 16 })
      .notNull()
      .default(sql`('DOS-' || upper(substr(md5(gen_random_uuid()::text), 1, 8)))`),
    title: varchar("title", { length: 200 }).notNull(),
    startsAt: ts("starts_at").notNull(),
    endsAt: ts("ends_at").notNull(),
    guestCount: integer("guest_count"),
    totalAmount: money("total_amount"),
    /** Anlaşılan kapora (kuruş). Kapora bekleniyor aşamasında gösterilir. */
    depositAmount: money("deposit_amount"),
    depositReceivedAt: ts("deposit_received_at"),
    status: reservationStatusEnum("status").notNull().default("pending"),
    confirmedByCoupleAt: ts("confirmed_by_couple_at"),
    confirmedByBusinessAt: ts("confirmed_by_business_at"),
    cancelledAt: ts("cancelled_at"),
    cancellationReason: text("cancellation_reason"),
    /** İşletmenin çifti bu rezervasyona bağlamak için davet ettiği e-posta. Çift kabul edince coupleId dolar. */
    inviteEmail: varchar("invite_email", { length: 320 }),
    inviteSentAt: ts("invite_sent_at"),
    createdBy: uuid("created_by").references(() => users.id),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("reservations_business_idx").on(t.businessId, t.startsAt), index("reservations_couple_idx").on(t.coupleId), uniqueIndex("reservations_code_uq").on(t.code)],
);

/** Rezervasyon işlem geçmişi: her durum değişikliği, tarih değişikliği ve not kim tarafından ne zaman yapıldı. */
export const reservationEvents = pgTable(
  "reservation_events",
  {
    id: id(),
    reservationId: uuid("reservation_id")
      .notNull()
      .references(() => reservations.id, { onDelete: "cascade" }),
    actorUserId: uuid("actor_user_id").references(() => users.id, { onDelete: "set null" }),
    /** business | couple | admin | system */
    actorSide: varchar("actor_side", { length: 12 }).notNull(),
    /** created | status | reschedule | note */
    kind: varchar("kind", { length: 16 }).notNull(),
    fromStatus: varchar("from_status", { length: 20 }),
    toStatus: varchar("to_status", { length: 20 }),
    note: text("note"),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
    createdAt: createdAt(),
  },
  (t) => [index("reservation_events_res_idx").on(t.reservationId, t.createdAt)],
);

export const appointments = pgTable(
  "appointments",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    customerId: uuid("customer_id").references(() => customers.id),
    coupleId: uuid("couple_id").references(() => couples.id),
    kind: varchar("kind", { length: 32 }).notNull().default("meeting"), // meeting | fitting | tasting | signing | shoot
    title: varchar("title", { length: 200 }).notNull(),
    startsAt: ts("starts_at").notNull(),
    endsAt: ts("ends_at"),
    location: text("location"),
    status: varchar("status", { length: 16 }).notNull().default("scheduled"), // scheduled | done | cancelled
    assignedUserId: uuid("assigned_user_id").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [index("appointments_business_idx").on(t.businessId, t.startsAt), index("appointments_couple_idx").on(t.coupleId, t.startsAt)],
);

export const contracts = pgTable(
  "contracts",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    coupleId: uuid("couple_id").references(() => couples.id),
    customerId: uuid("customer_id").references(() => customers.id),
    reservationId: uuid("reservation_id").references(() => reservations.id),
    title: varchar("title", { length: 200 }).notNull(),
    totalAmount: money("total_amount").notNull(),
    documentId: uuid("document_id"),
    /** draft | sent | approved_by_customer | signed | cancelled — onay ve e-imza ayrı tutulur */
    status: varchar("status", { length: 24 }).notNull().default("draft"),
    customerApprovedAt: ts("customer_approved_at"),
    eSignatureProvider: varchar("e_signature_provider", { length: 64 }),
    eSignedAt: ts("e_signed_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("contracts_business_idx").on(t.businessId), index("contracts_couple_idx").on(t.coupleId)],
);

/**
 * Ödeme kaydı. İlk sürümde işletmeler kendi tahsilatlarını kaydeder; DüğünOS müşteri parasını tutmaz.
 * Bir ödeme tek bir kaynağa bağlıdır; çiftin bütçesindeki "ödenen" bu tablodan hesaplanır.
 */
export const payments = pgTable(
  "payments",
  {
    id: id(),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "cascade" }),
    projectId: uuid("project_id").references(() => weddingProjects.id, { onDelete: "cascade" }),
    expenseId: uuid("expense_id"),
    reservationId: uuid("reservation_id").references(() => reservations.id),
    contractId: uuid("contract_id").references(() => contracts.id),
    orderId: uuid("order_id"),
    kind: varchar("kind", { length: 16 }).notNull(), // deposit | installment | full | refund
    amount: money("amount").notNull(),
    method: varchar("method", { length: 24 }), // cash | transfer | card | other
    paidAt: ts("paid_at").notNull(),
    payerUserId: uuid("payer_user_id").references(() => users.id),
    payerLabel: varchar("payer_label", { length: 80 }),
    recordedBy: uuid("recorded_by")
      .notNull()
      .references(() => users.id),
    note: text("note"),
    createdAt: createdAt(),
  },
  (t) => [
    index("payments_business_idx").on(t.businessId, t.paidAt),
    index("payments_project_idx").on(t.projectId),
    index("payments_expense_idx").on(t.expenseId),
  ],
);

export const paymentSchedules = pgTable(
  "payment_schedules",
  {
    id: id(),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "cascade" }),
    projectId: uuid("project_id").references(() => weddingProjects.id, { onDelete: "cascade" }),
    expenseId: uuid("expense_id"),
    contractId: uuid("contract_id").references(() => contracts.id, { onDelete: "cascade" }),
    reservationId: uuid("reservation_id").references(() => reservations.id, { onDelete: "cascade" }),
    label: varchar("label", { length: 120 }).notNull(),
    dueDate: date("due_date", { mode: "string" }).notNull(),
    amount: money("amount").notNull(),
    status: varchar("status", { length: 16 }).notNull().default("open"), // open | paid | overdue | cancelled
    paymentId: uuid("payment_id").references(() => payments.id),
  },
  (t) => [index("payment_schedules_project_idx").on(t.projectId, t.dueDate), index("payment_schedules_business_idx").on(t.businessId, t.dueDate)],
);

export const orders = pgTable(
  "orders",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    coupleId: uuid("couple_id").references(() => couples.id),
    customerId: uuid("customer_id").references(() => customers.id),
    orderNo: varchar("order_no", { length: 32 }).notNull(),
    status: varchar("status", { length: 16 }).notNull().default("pending"), // pending | confirmed | shipped | delivered | cancelled | returned
    totalAmount: money("total_amount").notNull(),
    approvedByCustomerAt: ts("approved_by_customer_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("orders_business_no_uq").on(t.businessId, t.orderNo), index("orders_couple_idx").on(t.coupleId)],
);

export const orderItems = pgTable(
  "order_items",
  {
    id: id(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: uuid("product_id").references(() => products.id),
    variantId: uuid("variant_id").references(() => productVariants.id),
    description: varchar("description", { length: 255 }).notNull(),
    quantity: integer("quantity").notNull(),
    unitPrice: money("unit_price").notNull(),
  },
  (t) => [index("order_items_order_idx").on(t.orderId)],
);

export const deliveries = pgTable(
  "deliveries",
  {
    id: id(),
    orderId: uuid("order_id").references(() => orders.id, { onDelete: "cascade" }),
    reservationId: uuid("reservation_id").references(() => reservations.id, { onDelete: "cascade" }),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    kind: varchar("kind", { length: 16 }).notNull().default("delivery"), // delivery | return | installation
    scheduledAt: ts("scheduled_at"),
    completedAt: ts("completed_at"),
    status: varchar("status", { length: 16 }).notNull().default("scheduled"),
    address: text("address"),
    conditionNote: text("condition_note"),
  },
  (t) => [index("deliveries_business_idx").on(t.businessId, t.scheduledAt)],
);

export type ReviewCriteria = Partial<Record<"kalite" | "iletisim" | "zamanlama" | "fiyat" | "sozlesme", number>>;

/**
 * Doğrulanmış değerlendirme: yalnızca işletmenin tamamladığı ve çiftin kendi hesabından onayladığı
 * rezervasyon (veya teslim edilmiş sipariş) için, çift başına bir kez yazılabilir. Yayın öncesi yönetici denetiminden geçer.
 */
export const reviews = pgTable(
  "reviews",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    authorUserId: uuid("author_user_id")
      .notNull()
      .references(() => users.id),
    coupleId: uuid("couple_id").references(() => couples.id, { onDelete: "cascade" }),
    reservationId: uuid("reservation_id").references(() => reservations.id),
    orderId: uuid("order_id").references(() => orders.id),
    rating: smallint("rating").notNull(),
    criteria: jsonb("criteria").$type<ReviewCriteria>(),
    recommend: boolean("recommend"),
    title: varchar("title", { length: 120 }),
    body: text("body"),
    status: varchar("status", { length: 16 }).notNull().default("pending"), // pending | published | rejected | hidden
    moderatedBy: uuid("moderated_by").references(() => users.id),
    moderatedAt: ts("moderated_at"),
    moderationNote: text("moderation_note"),
    /** Otomatik kontrol bulguları (iletişim bilgisi, bağlantı vb.) — yöneticiye gösterilir */
    flags: jsonb("flags").$type<string[]>().notNull().default([]),
    publishedAt: ts("published_at"),
    businessReply: text("business_reply"),
    businessRepliedAt: ts("business_replied_at"),
    businessReplyBy: uuid("business_reply_by").references(() => users.id),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    index("reviews_business_idx").on(t.businessId, t.status),
    uniqueIndex("reviews_reservation_uq").on(t.reservationId).where(sql`reservation_id is not null`),
    uniqueIndex("reviews_order_uq").on(t.orderId).where(sql`order_id is not null`),
    check("reviews_rating_range", sql`${t.rating} between 1 and 5`),
    check("reviews_has_source", sql`${t.reservationId} is not null or ${t.orderId} is not null`),
  ],
);

/** Yoruma itiraz / şikâyet (işletme veya kullanıcı). Yönetici sonuçlandırır. */
export const reviewReports = pgTable(
  "review_reports",
  {
    id: id(),
    reviewId: uuid("review_id")
      .notNull()
      .references(() => reviews.id, { onDelete: "cascade" }),
    reporterUserId: uuid("reporter_user_id").references(() => users.id, { onDelete: "set null" }),
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "cascade" }),
    reason: varchar("reason", { length: 32 }).notNull(), // not_customer | false_info | personal_data | offensive | other
    details: text("details"),
    status: varchar("status", { length: 16 }).notNull().default("open"), // open | upheld | dismissed
    resolvedBy: uuid("resolved_by").references(() => users.id),
    resolvedAt: ts("resolved_at"),
    createdAt: createdAt(),
  },
  (t) => [index("review_reports_status_idx").on(t.status), uniqueIndex("review_reports_once_uq").on(t.reviewId, t.reporterUserId)],
);

export const favorites = pgTable(
  "favorites",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    targetType: varchar("target_type", { length: 16 }).notNull(), // business | product | service | package
    targetId: uuid("target_id").notNull(),
    /** Kişisel favoriler eşe gösterilmez; shared ise ortak listeye düşer */
    isShared: boolean("is_shared").notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("favorites_uq").on(t.userId, t.targetType, t.targetId)],
);

/**
 * İşletme kampanyaları (indirim / hediye). Yalnızca onaylı işletmeler yayınlar; bitiş tarihi zorunludur
 * (süresiz "son fırsat" baskısı yok). Yönetici gerekirse kampanyayı yayından kaldırır (status=removed).
 */
export const businessDeals = pgTable(
  "business_deals",
  {
    id: id(),
    businessId: uuid("business_id")
      .notNull()
      .references(() => businesses.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 120 }).notNull(),
    description: text("description"),
    kind: varchar("kind", { length: 12 }).notNull(), // percent | amount | gift
    /** percent: 1–90 (yüzde); amount: kuruş; gift: null */
    value: integer("value"),
    terms: text("terms"),
    validFrom: date("valid_from", { mode: "string" }).notNull(),
    validUntil: date("valid_until", { mode: "string" }).notNull(),
    status: varchar("status", { length: 12 }).notNull().default("active"), // active | paused | removed
    isDemo: boolean("is_demo").notNull().default(false),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("business_deals_business_idx").on(t.businessId), index("business_deals_live_idx").on(t.status, t.validUntil), check("business_deals_dates_ck", sql`${t.validUntil} >= ${t.validFrom}`)],
);
