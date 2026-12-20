import { boolean, date, index, integer, jsonb, pgEnum, pgTable, primaryKey, smallint, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createdAt, id, money, ts, updatedAt } from "./_common";
import { users } from "./identity";
import { cities, districts } from "./geo";
import { categories } from "./catalog";

export const coupleMemberRoleEnum = pgEnum("couple_member_role", ["partner", "family", "planner"]);
export const visibilityEnum = pgEnum("visibility", ["shared", "private"]);

/**
 * Çift = iki ayrı kullanıcı hesabının bağlandığı ortak evlilik birimi.
 * Şifre paylaşımı yoktur; her eş kendi hesabıyla giriş yapar.
 */
export const couples = pgTable("couples", {
  id: id(),
  displayName: varchar("display_name", { length: 160 }).notNull(),
  createdBy: uuid("created_by")
    .notNull()
    .references(() => users.id),
  isDemo: boolean("is_demo").notNull().default(false),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/**
 * Kapsam (scope) anahtarları: overview, tasks, budget, budget:<budgetItemId>, offers, reservations,
 * purchases, trousseau, guests, wedding_day, honeymoon, documents, payments, messages.
 * partner rolü tüm ortak kapsamlara sahiptir; family/planner yalnızca verilen kapsamları görür.
 */
export const coupleMembers = pgTable(
  "couple_members",
  {
    id: id(),
    coupleId: uuid("couple_id")
      .notNull()
      .references(() => couples.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    role: coupleMemberRoleEnum("role").notNull(),
    /** gelin | damat | gelinin annesi | damadın babası ... (yalnızca görüntüleme amaçlı) */
    relationLabel: varchar("relation_label", { length: 64 }),
    scopes: jsonb("scopes").$type<string[]>().notNull().default([]),
    canEdit: boolean("can_edit").notNull().default(false),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("couple_members_uq").on(t.coupleId, t.userId), index("couple_members_user_idx").on(t.userId)],
);

export const coupleInvitations = pgTable(
  "couple_invitations",
  {
    id: id(),
    coupleId: uuid("couple_id")
      .notNull()
      .references(() => couples.id, { onDelete: "cascade" }),
    email: varchar("email", { length: 320 }).notNull(),
    role: coupleMemberRoleEnum("role").notNull(),
    relationLabel: varchar("relation_label", { length: 64 }),
    scopes: jsonb("scopes").$type<string[]>().notNull().default([]),
    canEdit: boolean("can_edit").notNull().default(false),
    /** Davet bağlantısındaki token'ın SHA-256 özeti */
    tokenHash: varchar("token_hash", { length: 64 }).notNull(),
    invitedBy: uuid("invited_by")
      .notNull()
      .references(() => users.id),
    expiresAt: ts("expires_at").notNull(),
    acceptedAt: ts("accepted_at"),
    acceptedBy: uuid("accepted_by").references(() => users.id),
    revokedAt: ts("revoked_at"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("couple_invitations_token_uq").on(t.tokenHash), index("couple_invitations_couple_idx").on(t.coupleId)],
);

export const weddingProjects = pgTable(
  "wedding_projects",
  {
    id: id(),
    coupleId: uuid("couple_id")
      .notNull()
      .references(() => couples.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 160 }).notNull().default("Düğün Planımız"),
    weddingDate: date("wedding_date", { mode: "string" }),
    /** Tören başlangıç saati, "20:00" */
    weddingTime: varchar("wedding_time", { length: 5 }),
    cityId: smallint("city_id").references(() => cities.id),
    districtId: integer("district_id").references(() => districts.id),
    guestCount: integer("guest_count"),
    concept: varchar("concept", { length: 64 }),
    /** İhtiyaç analizi yanıtları (Bölüm 9) */
    needsAnalysis: jsonb("needs_analysis").$type<Record<string, unknown>>().notNull().default({}),
    onboardingCompletedAt: ts("onboarding_completed_at"),
    status: varchar("status", { length: 24 }).notNull().default("planning"), // planning | completed | cancelled
    /** Düğün günü akışının salt okunur paylaşım anahtarı (firmalar ve yakınlar için); null = paylaşım kapalı */
    dayPlanKey: varchar("day_plan_key", { length: 48 }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("wedding_projects_couple_idx").on(t.coupleId), uniqueIndex("wedding_projects_day_plan_key_uq").on(t.dayPlanKey)],
);

export const weddingTasks = pgTable(
  "wedding_tasks",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 200 }).notNull(),
    description: text("description"),
    categoryId: uuid("category_id").references(() => categories.id),
    dueDate: date("due_date", { mode: "string" }),
    status: varchar("status", { length: 16 }).notNull().default("todo"), // todo | done | skipped
    sortOrder: integer("sort_order").notNull().default(0),
    visibility: visibilityEnum("visibility").notNull().default("shared"),
    ownerUserId: uuid("owner_user_id").references(() => users.id),
    assigneeUserId: uuid("assignee_user_id").references(() => users.id),
    completedAt: ts("completed_at"),
    completedBy: uuid("completed_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [index("wedding_tasks_project_idx").on(t.projectId, t.status)],
);

export const weddingBudgets = pgTable("wedding_budgets", {
  id: id(),
  projectId: uuid("project_id")
    .notNull()
    .unique()
    .references(() => weddingProjects.id, { onDelete: "cascade" }),
  totalAmount: money("total_amount").notNull().default(0),
  currency: varchar("currency", { length: 3 }).notNull().default("TRY"),
  updatedAt: updatedAt(),
});

/** Bütçe kalemi = kategori bazlı ayrılan bütçe */
export const budgetItems = pgTable(
  "budget_items",
  {
    id: id(),
    budgetId: uuid("budget_id")
      .notNull()
      .references(() => weddingBudgets.id, { onDelete: "cascade" }),
    /** salon | organizasyon | gelinlik_damatlik | ceyiz | mobilya | beyaz_esya | kuyumcu | foto_video | balayi | diger | ozel */
    key: varchar("key", { length: 48 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    allocatedAmount: money("allocated_amount").notNull().default(0),
    sortOrder: integer("sort_order").notNull().default(0),
    visibility: visibilityEnum("visibility").notNull().default("shared"),
    ownerUserId: uuid("owner_user_id").references(() => users.id),
  },
  (t) => [index("budget_items_budget_idx").on(t.budgetId)],
);

/**
 * Harcama kaydı. Planlanan tutar, sözleşme tutarı ve ödenen tutar ayrı tutulur.
 * Ödenen tutar burada saklanmaz; payments tablosundan hesaplanır (çift sayım olmaz).
 * Rezervasyon/sipariş kaynaklı harcamalar source_type+source_id ile tekilleştirilir.
 */
export const expenses = pgTable(
  "expenses",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    budgetItemId: uuid("budget_item_id").references(() => budgetItems.id, { onDelete: "set null" }),
    title: varchar("title", { length: 200 }).notNull(),
    vendorName: varchar("vendor_name", { length: 200 }),
    businessId: uuid("business_id"),
    status: varchar("status", { length: 16 }).notNull().default("planned"), // planned | contracted | cancelled
    plannedAmount: money("planned_amount").notNull().default(0),
    contractAmount: money("contract_amount"),
    depositAmount: money("deposit_amount"),
    dueDate: date("due_date", { mode: "string" }),
    payerUserId: uuid("payer_user_id").references(() => users.id),
    payerLabel: varchar("payer_label", { length: 80 }),
    visibility: visibilityEnum("visibility").notNull().default("shared"),
    ownerUserId: uuid("owner_user_id")
      .notNull()
      .references(() => users.id),
    sourceType: varchar("source_type", { length: 24 }), // reservation | order | manual
    sourceId: uuid("source_id"),
    note: text("note"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [
    index("expenses_project_idx").on(t.projectId),
    uniqueIndex("expenses_source_uq").on(t.sourceType, t.sourceId),
  ],
);

/** Kişisel, eşe gösterilmeyen notlar. */
export const privateNotes = pgTable(
  "private_notes",
  {
    id: id(),
    coupleId: uuid("couple_id")
      .notNull()
      .references(() => couples.id, { onDelete: "cascade" }),
    ownerUserId: uuid("owner_user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 200 }).notNull(),
    body: text("body").notNull().default(""),
    /** Sürpriz hediye notu mu? */
    isSurprise: boolean("is_surprise").notNull().default(false),
    visibility: visibilityEnum("visibility").notNull().default("private"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("private_notes_owner_idx").on(t.coupleId, t.ownerUserId)],
);

export const guests = pgTable(
  "guests",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    fullName: varchar("full_name", { length: 200 }).notNull(),
    side: varchar("side", { length: 16 }), // gelin | damat | ortak
    groupName: varchar("group_name", { length: 80 }),
    phone: varchar("phone", { length: 32 }),
    email: varchar("email", { length: 320 }),
    partySize: integer("party_size").notNull().default(1),
    rsvpStatus: varchar("rsvp_status", { length: 16 }).notNull().default("pending"), // pending | yes | no | maybe
    mealPreference: varchar("meal_preference", { length: 64 }),
    tableLabel: varchar("table_label", { length: 32 }),
    /** Masa planındaki masası (masa silinirse misafir yerleşmemiş olur) */
    seatingTableId: uuid("seating_table_id").references(() => seatingTables.id, { onDelete: "set null" }),
    note: text("note"),
    /** Misafire özel davetiye bağlantısı anahtarı (yalnızca LCV yetkisi verir; tahmin edilemez, yenilenebilir) */
    inviteToken: varchar("invite_token", { length: 64 })
      .notNull()
      .default(sql`replace(gen_random_uuid()::text, '-', '')`),
    /** Misafirin kendi bildirdiği katılacak kişi sayısı (partySize üst sınırdır) */
    attendingCount: integer("attending_count"),
    rsvpMessage: text("rsvp_message"),
    rsvpAt: ts("rsvp_at"),
    /** LCV misafir tarafından mı, çift tarafından mı girildi */
    rsvpSource: varchar("rsvp_source", { length: 16 }), // guest | couple
    inviteViewedAt: ts("invite_viewed_at"),
    /** Çiftin WhatsApp ile en son hatırlatma gönderdiği zaman (gönderim çiftin telefonundan yapılır) */
    remindedAt: ts("reminded_at"),
    reminderCount: integer("reminder_count").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [index("guests_project_idx").on(t.projectId), uniqueIndex("guests_invite_token_uq").on(t.inviteToken)],
);

/** Dijital davetiye / düğün sayfası */
export const invitations = pgTable(
  "invitations",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    slug: varchar("slug", { length: 120 }).notNull(),
    isPublic: boolean("is_public").notNull().default(false),
    accessCodeHash: varchar("access_code_hash", { length: 64 }),
    title: varchar("title", { length: 200 }).notNull(),
    message: text("message"),
    venueName: varchar("venue_name", { length: 200 }),
    venueAddress: text("venue_address"),
    mapUrl: text("map_url"),
    theme: varchar("theme", { length: 32 }).notNull().default("klasik"),
    /** Çiftin hikâyesi / kısa not */
    story: text("story"),
    /** Gün akışı: [{ time: "19:00", label: "Nikâh" }] */
    programme: jsonb("programme").$type<{ time: string; label: string }[]>().notNull().default([]),
    rsvpDeadline: date("rsvp_deadline", { mode: "string" }),
    /** Sayfada tarih/saat ve mekân gösterilsin mi (misafire özel bağlantıda her zaman gösterilir) */
    showDetailsPublicly: boolean("show_details_publicly").notNull().default(false),
    /** Misafire özel bağlantıda masa numarası gösterilsin mi */
    showTableToGuests: boolean("show_table_to_guests").notNull().default(false),
    /** Dijital anı defteri (misafir mesajları; çift onaylamadan görünmez) */
    guestbookEnabled: boolean("guestbook_enabled").notNull().default(true),
    /** Hediye / takı bölümü: yalnızca misafire özel bağlantıda gösterilir */
    giftEnabled: boolean("gift_enabled").notNull().default(false),
    giftMessage: text("gift_message"),
    giftIban: varchar("gift_iban", { length: 34 }),
    giftAccountName: varchar("gift_account_name", { length: 120 }),
    /** Misafir fotoğraf yükleme (QR kodlu bağlantı anahtarı; yenilenebilir) */
    photoUploadEnabled: boolean("photo_upload_enabled").notNull().default(false),
    photoUploadKey: varchar("photo_upload_key", { length: 40 }),
    /** Davetiye tasarım aracıyla hazırlanan kart (şablon, renkler, yazılar) — bkz. src/lib/invitation-card.ts */
    card: jsonb("card").$type<unknown>(),
    publishedAt: ts("published_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("invitations_slug_uq").on(t.slug), uniqueIndex("invitations_project_uq").on(t.projectId)],
);

export const seatingPlans = pgTable("seating_plans", {
  id: id(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => weddingProjects.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 120 }).notNull(),
  /** 2B yerleşim: masalar, sahne, dans pisti vb. */
  layout: jsonb("layout").$type<Record<string, unknown>>().notNull().default({}),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/** Masa planı: her masa bir kapasiteye sahiptir; misafirler guests.seating_table_id ile yerleşir. */
export const seatingTables = pgTable(
  "seating_tables",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 40 }).notNull(),
    shape: varchar("shape", { length: 12 }).notNull().default("round"), // round | rect | head
    capacity: integer("capacity").notNull().default(10),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("seating_tables_name_uq").on(t.projectId, t.name)],
);

/** Türk düğününün ayrı günleri: nişan, kına, nikâh, düğün, after party… */
export const weddingEvents = pgTable(
  "wedding_events",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    kind: varchar("kind", { length: 16 }).notNull(), // soz | nisan | kina | nikah | dugun | after | diger
    title: varchar("title", { length: 120 }).notNull(),
    eventDate: date("event_date", { mode: "string" }),
    eventTime: varchar("event_time", { length: 5 }),
    venueName: varchar("venue_name", { length: 200 }),
    venueAddress: text("venue_address"),
    mapUrl: text("map_url"),
    /** true: tüm misafirler davetli (istisnalar guest_event_rsvps.invited=false); false: yalnızca seçilenler */
    allGuests: boolean("all_guests").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: createdAt(),
  },
  (t) => [index("wedding_events_project_idx").on(t.projectId)],
);

/** Misafirin etkinlik bazında davet ve katılım bilgisi */
export const guestEventRsvps = pgTable(
  "guest_event_rsvps",
  {
    guestId: uuid("guest_id")
      .notNull()
      .references(() => guests.id, { onDelete: "cascade" }),
    eventId: uuid("event_id")
      .notNull()
      .references(() => weddingEvents.id, { onDelete: "cascade" }),
    invited: boolean("invited").notNull().default(true),
    status: varchar("status", { length: 16 }).notNull().default("pending"), // pending | yes | no | maybe
    attendingCount: integer("attending_count"),
    respondedAt: ts("responded_at"),
  },
  (t) => [primaryKey({ columns: [t.guestId, t.eventId] }), index("guest_event_rsvps_event_idx").on(t.eventId)],
);

/** Dijital anı defteri: yalnızca kişiye özel bağlantısı olan misafir yazabilir; çift onaylayınca sitede görünür. */
export const guestbookEntries = pgTable(
  "guestbook_entries",
  {
    id: id(),
    invitationId: uuid("invitation_id")
      .notNull()
      .references(() => invitations.id, { onDelete: "cascade" }),
    guestId: uuid("guest_id").references(() => guests.id, { onDelete: "set null" }),
    authorName: varchar("author_name", { length: 120 }).notNull(),
    message: text("message").notNull(),
    status: varchar("status", { length: 12 }).notNull().default("pending"), // pending | approved | hidden
    createdAt: createdAt(),
  },
  (t) => [index("guestbook_invitation_idx").on(t.invitationId, t.status)],
);

/** Misafirlerin yüklediği düğün fotoğrafları. Dosya özeldir; çift onaylayınca misafir galerisinde görünür. */
export const guestPhotos = pgTable(
  "guest_photos",
  {
    id: id(),
    invitationId: uuid("invitation_id")
      .notNull()
      .references(() => invitations.id, { onDelete: "cascade" }),
    mediaId: uuid("media_id").notNull(),
    guestId: uuid("guest_id").references(() => guests.id, { onDelete: "set null" }),
    uploaderName: varchar("uploader_name", { length: 120 }),
    status: varchar("status", { length: 12 }).notNull().default("pending"), // pending | approved | hidden
    createdAt: createdAt(),
  },
  (t) => [index("guest_photos_invitation_idx").on(t.invitationId, t.status)],
);

/** Gerçek düğün hikâyesi: çift yazar, DüğünOS ekibi onaylar, rezervasyonu olan firmalar etiketlenir. */
export const realWeddings = pgTable(
  "real_weddings",
  {
    id: id(),
    coupleId: uuid("couple_id")
      .notNull()
      .references(() => couples.id, { onDelete: "cascade" }),
    slug: varchar("slug", { length: 140 }).notNull(),
    title: varchar("title", { length: 140 }).notNull(),
    story: text("story").notNull().default(""),
    cityId: smallint("city_id").references(() => cities.id),
    weddingDate: date("wedding_date", { mode: "string" }),
    guestCount: integer("guest_count"),
    styleTags: jsonb("style_tags").$type<string[]>().notNull().default([]),
    coverMediaId: uuid("cover_media_id"),
    status: varchar("status", { length: 12 }).notNull().default("draft"), // draft | submitted | published | rejected
    reviewNote: text("review_note"),
    consentAt: ts("consent_at"),
    publishedAt: ts("published_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("real_weddings_slug_uq").on(t.slug), uniqueIndex("real_weddings_couple_uq").on(t.coupleId), index("real_weddings_status_idx").on(t.status, t.publishedAt)],
);

export const realWeddingPhotos = pgTable(
  "real_wedding_photos",
  {
    id: id(),
    realWeddingId: uuid("real_wedding_id")
      .notNull()
      .references(() => realWeddings.id, { onDelete: "cascade" }),
    mediaId: uuid("media_id").notNull(),
    caption: varchar("caption", { length: 200 }),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [index("real_wedding_photos_idx").on(t.realWeddingId)],
);

/** Hikâyede etiketlenen firmalar: yalnızca çiftin onaylı/tamamlanmış rezervasyonu olan firmalar. */
export const realWeddingVendors = pgTable(
  "real_wedding_vendors",
  {
    realWeddingId: uuid("real_wedding_id")
      .notNull()
      .references(() => realWeddings.id, { onDelete: "cascade" }),
    businessId: uuid("business_id").notNull(),
  },
  (t) => [primaryKey({ columns: [t.realWeddingId, t.businessId] }), index("real_wedding_vendors_business_idx").on(t.businessId)],
);

/**
 * Takı & hediye defteri: kim ne taktı / hediye etti. Yalnızca çift (partner) görür; aileyle paylaşılmaz.
 * kind: altin | para | hediye | diger. Altında goldType + quantity, parada amount (kuruş).
 */
export const giftRecords = pgTable(
  "gift_records",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    guestId: uuid("guest_id").references(() => guests.id, { onDelete: "set null" }),
    giverName: varchar("giver_name", { length: 160 }).notNull(),
    kind: varchar("kind", { length: 12 }).notNull(),
    goldType: varchar("gold_type", { length: 16 }), // ceyrek | yarim | tam | cumhuriyet | ata | gram | bilezik | set | diger
    quantity: integer("quantity"),
    amount: money("amount"),
    currency: varchar("currency", { length: 3 }).notNull().default("TRY"),
    description: varchar("description", { length: 300 }),
    eventId: uuid("event_id").references(() => weddingEvents.id, { onDelete: "set null" }),
    thankedAt: ts("thanked_at"),
    createdBy: uuid("created_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [index("gift_records_project_idx").on(t.projectId)],
);

/** Düğün günü akışı: saat saat program, sorumlu kişi ve (isteğe bağlı) rezervasyonlu firma. */
export const dayPlanItems = pgTable(
  "day_plan_items",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    day: date("day", { mode: "string" }),
    startTime: varchar("start_time", { length: 5 }).notNull(),
    endTime: varchar("end_time", { length: 5 }),
    title: varchar("title", { length: 160 }).notNull(),
    location: varchar("location", { length: 200 }),
    responsible: varchar("responsible", { length: 120 }),
    businessId: uuid("business_id"),
    notes: varchar("notes", { length: 500 }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("day_plan_items_project_idx").on(t.projectId, t.day, t.startTime), index("day_plan_items_business_idx").on(t.businessId)],
);
