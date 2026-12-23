import { boolean, index, integer, jsonb, pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import type { MailAddress, MailFolder } from "@/lib/mail-center";
import { createdAt, id, ts, updatedAt } from "./_common";
import { users } from "./identity";

/** Yönetim panelindeki e-posta merkezi: yazışmalar. Bir yazışma, aynı konudaki gelen ve giden iletileri toplar. */
export const mailThreads = pgTable(
  "mail_threads",
  {
    id: id(),
    subject: varchar("subject", { length: 500 }).notNull(),
    /** Yanıt/ilet ön ekleri atılmış, küçük harfli konu (eşleştirme için) */
    subjectKey: varchar("subject_key", { length: 500 }).notNull(),
    contactEmail: varchar("contact_email", { length: 320 }).notNull(),
    contactName: varchar("contact_name", { length: 200 }),
    /** inbox | archive | spam | trash — "Gönderilenler" ve "Yıldızlılar" klasör değil, süzgeçtir */
    folder: varchar("folder", { length: 12 }).$type<MailFolder>().notNull().default("inbox"),
    unread: boolean("unread").notNull().default(false),
    starred: boolean("starred").notNull().default(false),
    snippet: varchar("snippet", { length: 240 }).notNull().default(""),
    messageCount: integer("message_count").notNull().default(0),
    hasAttachments: boolean("has_attachments").notNull().default(false),
    lastInboundAt: ts("last_inbound_at"),
    lastOutboundAt: ts("last_outbound_at"),
    lastMessageAt: ts("last_message_at").notNull().defaultNow(),
    /** Çöp kutusuna / istenmeyene taşınma zamanı: 30 gün sonra kalıcı silinir */
    removedAt: ts("removed_at"),
    createdAt: createdAt(),
  },
  (t) => [index("mail_threads_folder_idx").on(t.folder, t.lastMessageAt), index("mail_threads_contact_idx").on(t.contactEmail)],
);

export const mailMessages = pgTable(
  "mail_messages",
  {
    id: id(),
    threadId: uuid("thread_id")
      .notNull()
      .references(() => mailThreads.id, { onDelete: "cascade" }),
    /** in | out */
    direction: varchar("direction", { length: 3 }).$type<"in" | "out">().notNull(),
    /** received | sending | sent | failed */
    status: varchar("status", { length: 10 }).$type<"received" | "sending" | "sent" | "failed">().notNull(),
    fromEmail: varchar("from_email", { length: 320 }).notNull(),
    fromName: varchar("from_name", { length: 200 }),
    toList: jsonb("to_list").$type<MailAddress[]>().notNull().default([]),
    ccList: jsonb("cc_list").$type<MailAddress[]>().notNull().default([]),
    replyTo: varchar("reply_to", { length: 320 }),
    /** İletinin ulaştığı DüğünOS adresi (zarf alıcısı) */
    mailbox: varchar("mailbox", { length: 320 }).notNull(),
    subject: varchar("subject", { length: 500 }).notNull(),
    bodyText: text("body_text").notNull().default(""),
    bodyHtml: text("body_html"),
    /** İnternet iletisi kimliği (Message-ID) */
    rfcMessageId: varchar("rfc_message_id", { length: 998 }),
    inReplyTo: varchar("in_reply_to", { length: 998 }),
    refs: text("refs"),
    /** Aynı iletinin yeniden teslim edilmesini önler */
    dedupeKey: varchar("dedupe_key", { length: 64 }).unique(),
    /** Gönderen alan adı doğrulaması başarısız (DMARC) */
    authFailed: boolean("auth_failed").notNull().default(false),
    providerId: varchar("provider_id", { length: 100 }),
    error: text("error"),
    sentBy: uuid("sent_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
  },
  (t) => [index("mail_messages_thread_idx").on(t.threadId, t.createdAt), index("mail_messages_rfc_idx").on(t.rfcMessageId)],
);

export const mailAttachments = pgTable(
  "mail_attachments",
  {
    id: id(),
    messageId: uuid("message_id")
      .notNull()
      .references(() => mailMessages.id, { onDelete: "cascade" }),
    filename: varchar("filename", { length: 255 }).notNull(),
    mimeType: varchar("mime_type", { length: 150 }).notNull(),
    sizeBytes: integer("size_bytes").notNull(),
    storageKey: varchar("storage_key", { length: 300 }).notNull(),
    /** Gövde içi görseller (cid:) */
    contentId: varchar("content_id", { length: 300 }),
    createdAt: createdAt(),
  },
  (t) => [index("mail_attachments_message_idx").on(t.messageId)],
);

export const mailDrafts = pgTable("mail_drafts", {
  id: id(),
  threadId: uuid("thread_id").references(() => mailThreads.id, { onDelete: "cascade" }),
  toText: text("to_text").notNull().default(""),
  ccText: text("cc_text").notNull().default(""),
  subject: varchar("subject", { length: 500 }).notNull().default(""),
  body: text("body").notNull().default(""),
  /** Taslağı destek asistanı hazırladı; yönetici okuyup göndermeden hiçbir yere gitmez */
  ai: boolean("ai").notNull().default(false),
  createdBy: uuid("created_by").references(() => users.id, { onDelete: "cascade" }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

/** Hazır yanıt metinleri */
export const mailTemplates = pgTable("mail_templates", {
  id: id(),
  title: varchar("title", { length: 100 }).notNull(),
  body: text("body").notNull(),
  createdAt: createdAt(),
});
