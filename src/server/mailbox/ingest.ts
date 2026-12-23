import "server-only";
import PostalMime, { type Address, type Email } from "postal-mime";
import { and, desc, eq, gt, inArray, isNotNull, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { sha256 } from "@/lib/crypto";
import { htmlToText, isReplySubject, messageIds, snippetOf, subjectKey, type MailAddress } from "@/lib/mail-center";
import { deleteStored, storeMailFile } from "@/server/storage";
import { getMailSettings } from "./settings";

/** PostgreSQL metin alanları NUL karakteri kabul etmez. */
const clean = (v: string | null | undefined, max: number) => (v ?? "").replace(/\u0000/g, "").slice(0, max);
const MAX_HTML = 2_000_000;

function flat(list: Address[] | undefined): MailAddress[] {
  return (list ?? [])
    .flatMap((a) => a.group ?? [a])
    .filter((a) => a.address)
    .slice(0, 100)
    .map((a) => ({ email: clean(a.address, 320).toLowerCase(), ...(a.name ? { name: clean(a.name, 200) } : {}) }));
}

/** Cloudflare'in iletinin en üstüne eklediği doğrulama sonucu; yalnızca ilk başlığa bakılır (göndereninki sahte olabilir). */
function dmarcFailed(mail: Email) {
  const top = mail.headers.find((h) => h.key === "authentication-results")?.value ?? "";
  return /^\s*mx\.cloudflare\.net\b/i.test(top) && /\bdmarc=fail\b/i.test(top);
}

/** Bülten, otomatik yanıt ve sistem bildirimi: bunlara yanıt taslağı hazırlanmaz. */
function automated(mail: Email, sender: string) {
  const h = (k: string) => mail.headers.find((x) => x.key === k)?.value ?? "";
  return !!(h("list-unsubscribe") || h("list-id")) || /bulk|list|junk|auto_reply/i.test(h("precedence")) || (!!h("auto-submitted") && !/^no$/i.test(h("auto-submitted").trim())) || /^(no-?reply|do-?not-?reply|mailer-daemon|postmaster|bounces?|notifications?|bildirim)\b/i.test(sender);
}

async function parse(raw: Buffer): Promise<Email> {
  try {
    return await PostalMime.parse(raw);
  } catch {
    // Bozuk ileti de kaybolmasın: ham hali metin olarak saklanır
    return { headers: [], headerLines: [], attachments: [], subject: "(Okunamayan e-posta)", text: raw.toString("utf8").slice(0, 200_000) };
  }
}

async function findThread(mail: Email, contact: string, subject: string) {
  const refs = [...messageIds(mail.inReplyTo), ...messageIds(mail.references)].slice(-50);
  if (refs.length) {
    const [m] = await db.select({ id: s.mailMessages.threadId }).from(s.mailMessages).where(inArray(s.mailMessages.rfcMessageId, refs)).orderBy(desc(s.mailMessages.createdAt)).limit(1);
    if (m) return m.id;
  }
  // Panelden yazılan iletinin kimliği bilinmiyorsa: aynı kişi, aynı konu, yakın tarih
  const key = subjectKey(subject);
  if (!key || !(refs.length || isReplySubject(subject))) return null;
  const [t] = await db
    .select({ id: s.mailThreads.id })
    .from(s.mailThreads)
    .where(and(eq(s.mailThreads.contactEmail, contact), eq(s.mailThreads.subjectKey, key), isNotNull(s.mailThreads.lastOutboundAt), gt(s.mailThreads.lastMessageAt, new Date(Date.now() - 90 * 864e5))))
    .orderBy(desc(s.mailThreads.lastMessageAt))
    .limit(1);
  return t?.id ?? null;
}

async function notifyAdmins(title: string, body: string, threadId: string) {
  const admins = await db
    .selectDistinct({ id: s.userRoles.userId })
    .from(s.userRoles)
    .innerJoin(s.rolePermissions, eq(s.rolePermissions.roleId, s.userRoles.roleId))
    .innerJoin(s.permissions, eq(s.permissions.id, s.rolePermissions.permissionId))
    .where(eq(s.permissions.key, "admin.mail.manage"));
  if (admins.length) await db.insert(s.notifications).values(admins.map((a) => ({ userId: a.id, type: "mail_received", title: title.slice(0, 200), body, link: `/yonetim/e-posta?k=${threadId}`, channels: { email: "skipped" } })));
}

/** Gelen iletiyi çözer, doğru yazışmaya ekler, eklerini saklar. Aynı ileti ikinci kez gelirse yok sayılır. */
export async function ingestMail(raw: Buffer, envelope: { from: string; to: string }) {
  const { backupTo } = await getMailSettings();
  const mail = await parse(raw);
  const sender = flat(mail.from ? [mail.from] : [])[0] ?? { email: clean(envelope.from, 320).toLowerCase() || "bilinmeyen-gonderen" };
  const mailbox = clean(envelope.to, 320).toLowerCase();
  const messageId = messageIds(mail.messageId)[0] ?? null;
  const dedupeKey = sha256(`${messageId ?? sha256(raw)}|${sender.email}|${mailbox}`);
  const [dup] = await db.select({ threadId: s.mailMessages.threadId }).from(s.mailMessages).where(eq(s.mailMessages.dedupeKey, dedupeKey)).limit(1);
  if (dup) return { threadId: dup.threadId, duplicate: true, backupTo, question: false };

  const subject = clean(mail.subject, 500).replace(/\s+/g, " ").trim() || "(Konu yok)";
  const html = mail.html && mail.html.length <= MAX_HTML ? clean(mail.html, MAX_HTML) : null;
  const text = clean(mail.text, 500_000).trim() || (mail.html ? clean(htmlToText(mail.html.slice(0, MAX_HTML)), 500_000) : "");
  const snippet = snippetOf(text);
  const existing = await findThread(mail, sender.email, subject);

  // Ek saklanamazsa hata yükselir: gönderen sunucu iletiyi yeniden dener, eksik kayıt oluşmaz
  const files: (typeof s.mailAttachments.$inferInsert)[] = [];
  const discard = () => Promise.all(files.map((f) => deleteStored(f.storageKey).catch(() => undefined)));
  for (const [i, a] of mail.attachments.slice(0, 50).entries()) {
    const buf = typeof a.content === "string" ? Buffer.from(a.content) : Buffer.from(a.content as Uint8Array);
    const storageKey = await storeMailFile(buf).catch(async (e) => {
      await discard();
      throw e;
    });
    files.push({ messageId: "", filename: clean(a.filename, 255).replace(/[\r\n/\\]/g, "_") || `ek-${i + 1}`, mimeType: clean(a.mimeType, 150) || "application/octet-stream", sizeBytes: buf.length, storageKey, contentId: a.contentId ? clean(a.contentId.replace(/^<|>$/g, ""), 300) : null });
  }
  const visible = files.some((f) => !f.contentId);
  const now = new Date();

  const threadId = await db
    .transaction(async (tx) => {
      let id = existing;
      if (id) {
        // Çöpten ve arşivden gelen kutusuna döner; istenmeyen olarak işaretlenen yazışma orada kalır
        await tx
          .update(s.mailThreads)
          .set({
            folder: sql`case when ${s.mailThreads.folder} = 'spam' then 'spam' else 'inbox' end`,
            removedAt: sql`case when ${s.mailThreads.folder} = 'spam' then ${s.mailThreads.removedAt} else null end`,
            unread: true, snippet, lastInboundAt: now, lastMessageAt: now,
            messageCount: sql`${s.mailThreads.messageCount} + 1`,
            ...(visible ? { hasAttachments: true } : {}),
          })
          .where(eq(s.mailThreads.id, id));
      } else {
        // Daha önce istenmeyen olarak işaretlenen gönderenin yeni iletisi de oraya düşer
        const [last] = await tx.select({ folder: s.mailThreads.folder }).from(s.mailThreads).where(eq(s.mailThreads.contactEmail, sender.email)).orderBy(desc(s.mailThreads.lastMessageAt)).limit(1);
        const spam = last?.folder === "spam";
        const [t] = await tx
          .insert(s.mailThreads)
          .values({ subject, subjectKey: subjectKey(subject), contactEmail: sender.email, contactName: sender.name, folder: spam ? "spam" : "inbox", removedAt: spam ? now : null, unread: true, snippet, messageCount: 1, hasAttachments: visible, lastInboundAt: now, lastMessageAt: now })
          .returning({ id: s.mailThreads.id });
        id = t.id;
      }
      const [m] = await tx
        .insert(s.mailMessages)
        .values({
          threadId: id, direction: "in", status: "received", fromEmail: sender.email, fromName: sender.name, toList: flat(mail.to), ccList: flat(mail.cc), replyTo: flat(mail.replyTo)[0]?.email,
          mailbox, subject, bodyText: text, bodyHtml: html, rfcMessageId: messageId && messageId.length <= 500 ? messageId : null, inReplyTo: messageIds(mail.inReplyTo)[0]?.slice(0, 500), refs: messageIds(mail.references).slice(-30).join(" ") || null,
          dedupeKey, authFailed: dmarcFailed(mail),
        })
        .returning({ id: s.mailMessages.id });
      if (files.length) await tx.insert(s.mailAttachments).values(files.map((f) => ({ ...f, messageId: m.id })));
      return id;
    })
    .catch(async (e) => {
      await discard();
      throw e;
    });

  const [t] = await db.select({ folder: s.mailThreads.folder }).from(s.mailThreads).where(eq(s.mailThreads.id, threadId));
  if (t?.folder !== "spam") await notifyAdmins(`Yeni e-posta: ${sender.name ?? sender.email}`, subject, threadId).catch(() => console.error("[eposta] bildirim yazılamadı"));
  return { threadId, duplicate: false, backupTo, question: t?.folder !== "spam" && !dmarcFailed(mail) && !automated(mail, sender.email) };
}
