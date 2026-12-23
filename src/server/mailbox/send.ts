import "server-only";
import { asc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { env } from "@/lib/env";
import { formatDate } from "@/lib/dates";
import { MAILBOX, formatAddress, messageIds, quoteText, snippetOf, subjectKey, type MailAddress } from "@/lib/mail-center";
import { correspondenceHtml } from "@/lib/mail-template";
import { readStored, storeMailFile } from "@/server/storage";
import { getMailSettings } from "./settings";

const RESEND = "https://api.resend.com/emails";

function friendlyError(status: number, body: string) {
  if (status === 429) return /quota/i.test(body) ? "Günlük e-posta gönderim sınırına ulaşıldı. Yarın yeniden deneyin." : "Çok hızlı gönderim yapıldı. Birkaç saniye sonra yeniden deneyin.";
  if (status === 422 || status === 400) return "E-posta servisi iletiyi kabul etmedi. Alıcı adreslerini ve ekleri kontrol edin.";
  return "E-posta servisine ulaşılamadı. Biraz sonra yeniden deneyin.";
}

export type OutgoingFile = { name: string; mime: string; data: Buffer };

/** Yeni ileti kaydı açar (yazışma yoksa oluşturur) ve gönderir. Gönderilemezse ileti "gönderilemedi" olarak durur. */
export async function composeAndSend(o: { threadId: string | null; to: MailAddress[]; cc: MailAddress[]; subject: string; body: string; files: OutgoingFile[]; userId: string | null }) {
  const keys: string[] = [];
  for (const f of o.files) keys.push(await storeMailFile(f.data));
  const now = new Date();
  const { messageId, threadId } = await db.transaction(async (tx) => {
    let threadId = o.threadId;
    let inReplyTo: string | null = null;
    let refs: string | null = null;
    if (threadId) {
      const prev = await tx.select({ rfc: s.mailMessages.rfcMessageId, refs: s.mailMessages.refs }).from(s.mailMessages).where(eq(s.mailMessages.threadId, threadId)).orderBy(asc(s.mailMessages.createdAt));
      const chain = Array.from(new Set(prev.flatMap((p) => [...messageIds(p.refs), ...messageIds(p.rfc)])));
      inReplyTo = prev.filter((p) => p.rfc).at(-1)?.rfc ?? null;
      refs = chain.slice(-20).join(" ") || null;
    } else {
      const [t] = await tx.insert(s.mailThreads).values({ subject: o.subject, subjectKey: subjectKey(o.subject), contactEmail: o.to[0].email, contactName: o.to[0].name }).returning({ id: s.mailThreads.id });
      threadId = t.id;
    }
    const [m] = await tx
      .insert(s.mailMessages)
      .values({ threadId, direction: "out", status: "sending", fromEmail: MAILBOX, mailbox: MAILBOX, toList: o.to, ccList: o.cc, subject: o.subject, bodyText: o.body, inReplyTo, refs, sentBy: o.userId })
      .returning({ id: s.mailMessages.id });
    if (o.files.length) await tx.insert(s.mailAttachments).values(o.files.map((f, i) => ({ messageId: m.id, filename: f.name.replace(/[\r\n/\\]/g, "_").slice(0, 255), mimeType: f.mime.slice(0, 150) || "application/octet-stream", sizeBytes: f.data.length, storageKey: keys[i] })));
    await tx
      .update(s.mailThreads)
      .set({ snippet: snippetOf(o.body), lastOutboundAt: now, lastMessageAt: now, unread: false, messageCount: sql`${s.mailThreads.messageCount} + 1`, ...(o.files.length ? { hasAttachments: true } : {}) })
      .where(eq(s.mailThreads.id, threadId));
    return { messageId: m.id, threadId };
  });
  return { threadId, messageId, ...(await deliver(messageId)) };
}

/** Kayıtlı giden iletiyi teslim eder. Aynı kimlikle yinelenen istek ikinci kez gönderilmez (Idempotency-Key). */
export async function deliver(messageId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const [m] = await db.select().from(s.mailMessages).where(eq(s.mailMessages.id, messageId));
  if (!m || m.direction !== "out" || m.status === "sent") return { ok: false, error: "İleti bulunamadı." };
  const fail = async (error: string) => {
    await db.update(s.mailMessages).set({ status: "failed", error }).where(eq(s.mailMessages.id, messageId));
    return { ok: false as const, error };
  };
  const settings = await getMailSettings();
  const history = await db.select().from(s.mailMessages).where(eq(s.mailMessages.threadId, m.threadId)).orderBy(asc(s.mailMessages.createdAt));
  const last = history.filter((x) => x.direction === "in" && x.createdAt < m.createdAt).at(-1);
  const quote = m.inReplyTo && last ? quoteText({ when: formatDate(last.createdAt, { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }), who: last.fromName ? `${last.fromName} (${last.fromEmail})` : last.fromEmail, text: last.bodyText }) : undefined;
  const text = [m.bodyText, settings.signature ? `-- \n${settings.signature}` : "", quote ?? ""].filter(Boolean).join("\n\n");
  const html = correspondenceHtml({ text: m.bodyText, signature: settings.signature, quote, appUrl: env.APP_URL });

  try {
    if (!env.RESEND_API_KEY) {
      if (env.APP_ENV === "production") return await fail("E-posta servisi tanımlı değil.");
      console.info(`[eposta:dev] to=${m.toList.map((a) => a.email).join(",")} subject="${m.subject}"`);
      await db.update(s.mailMessages).set({ status: "sent", error: null }).where(eq(s.mailMessages.id, messageId));
      return { ok: true };
    }
    const attachments: { filename: string; content: string }[] = [];
    for (const a of await db.select().from(s.mailAttachments).where(eq(s.mailAttachments.messageId, messageId))) {
      attachments.push({ filename: a.filename, content: (await readStored(a.storageKey)).toString("base64") });
    }
    const headers: Record<string, string> = {};
    if (m.inReplyTo) headers["In-Reply-To"] = m.inReplyTo;
    if (m.refs) headers["References"] = m.refs;
    const auth = { Authorization: `Bearer ${env.RESEND_API_KEY}` };
    const res = await fetch(RESEND, {
      method: "POST",
      headers: { ...auth, "Content-Type": "application/json", "Idempotency-Key": `eposta-${messageId}` },
      body: JSON.stringify({ from: formatAddress({ email: MAILBOX, name: settings.senderName }), to: m.toList.map(formatAddress), ...(m.ccList.length ? { cc: m.ccList.map(formatAddress) } : {}), reply_to: MAILBOX, subject: m.subject, text, html, headers, ...(attachments.length ? { attachments } : {}) }),
    });
    if (!res.ok) {
      const body = (await res.text()).slice(0, 300);
      console.error(`[eposta] gönderilemedi: ${res.status}`);
      return await fail(friendlyError(res.status, body));
    }
    const { id } = (await res.json()) as { id?: string };
    await db.update(s.mailMessages).set({ status: "sent", providerId: id, error: null }).where(eq(s.mailMessages.id, messageId));
    // İletinin internet kimliği alınabilirse karşı tarafın yanıtı kesin eşleşir (alınamazsa kişi ve konuya göre eşleşir)
    if (id) {
      const rfc = await fetch(`${RESEND}/${id}`, { headers: auth }).then((r) => (r.ok ? (r.json() as Promise<{ message_id?: string }>) : null)).catch(() => null);
      const mid = messageIds(rfc?.message_id)[0];
      if (mid && mid.length <= 500) await db.update(s.mailMessages).set({ rfcMessageId: mid }).where(eq(s.mailMessages.id, messageId));
    }
    return { ok: true };
  } catch {
    return await fail("E-posta servisine ulaşılamadı. Biraz sonra yeniden deneyin.");
  }
}
