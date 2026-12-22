import "server-only";
import { and, asc, count, desc, eq, exists, ilike, inArray, isNotNull, ne, notInArray, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { MailView } from "@/lib/mail-center";

export const MAIL_PAGE = 30;

function viewWhere(v: Exclude<MailView, "taslaklar">): SQL | undefined {
  const t = s.mailThreads;
  switch (v) {
    case "gelen": return and(eq(t.folder, "inbox"), isNotNull(t.lastInboundAt));
    case "yildizli": return and(eq(t.starred, true), ne(t.folder, "trash"));
    case "gonderilen": return and(isNotNull(t.lastOutboundAt), notInArray(t.folder, ["trash", "spam"]));
    case "arsiv": return eq(t.folder, "archive");
    case "istenmeyen": return eq(t.folder, "spam");
    case "cop": return eq(t.folder, "trash");
  }
}

/** Arama, çöp ve istenmeyen dışındaki tüm yazışmalarda yapılır. */
function searchWhere(q: string): SQL | undefined {
  const like = `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;
  const t = s.mailThreads;
  const m = s.mailMessages;
  return and(
    notInArray(t.folder, ["trash", "spam"]),
    or(ilike(t.subject, like), ilike(t.contactEmail, like), ilike(t.contactName, like), exists(db.select({ x: sql`1` }).from(m).where(and(eq(m.threadId, t.id), or(ilike(m.bodyText, like), ilike(m.fromEmail, like), sql`${m.toList}::text ilike ${like}`))))),
  );
}

export async function listThreads(o: { view: Exclude<MailView, "taslaklar">; q?: string; page: number }) {
  const where = o.q ? searchWhere(o.q) : viewWhere(o.view);
  const order = !o.q && o.view === "gonderilen" ? s.mailThreads.lastOutboundAt : s.mailThreads.lastMessageAt;
  const [rows, [total]] = await Promise.all([
    db.select().from(s.mailThreads).where(where).orderBy(desc(order)).limit(MAIL_PAGE).offset((o.page - 1) * MAIL_PAGE),
    db.select({ n: count() }).from(s.mailThreads).where(where),
  ]);
  return { rows, total: total.n };
}

export const unreadMailCount = async () => (await db.select({ n: count() }).from(s.mailThreads).where(and(eq(s.mailThreads.folder, "inbox"), eq(s.mailThreads.unread, true))))[0].n;

export const listDrafts = () => db.select().from(s.mailDrafts).orderBy(desc(s.mailDrafts.updatedAt)).limit(200);
export const listTemplates = () => db.select().from(s.mailTemplates).orderBy(asc(s.mailTemplates.title));

export async function getThread(id: string) {
  const [thread] = await db.select().from(s.mailThreads).where(eq(s.mailThreads.id, id)).limit(1);
  if (!thread) return null;
  const messages = await db
    .select({ m: s.mailMessages, sender: s.userProfiles.firstName })
    .from(s.mailMessages)
    .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.mailMessages.sentBy))
    .where(eq(s.mailMessages.threadId, id))
    .orderBy(asc(s.mailMessages.createdAt));
  const files = messages.length ? await db.select().from(s.mailAttachments).where(inArray(s.mailAttachments.messageId, messages.map((x) => x.m.id))).orderBy(asc(s.mailAttachments.createdAt)) : [];
  const [draft] = await db.select().from(s.mailDrafts).where(eq(s.mailDrafts.threadId, id)).orderBy(desc(s.mailDrafts.updatedAt)).limit(1);
  return { thread, draft: draft ?? null, messages: messages.map(({ m, sender }) => ({ ...m, sender, files: files.filter((f) => f.messageId === m.id) })) };
}
export type MailThreadDetail = NonNullable<Awaited<ReturnType<typeof getThread>>>;

/** Alıcı önerileri: daha önce yazışılan kişiler. */
export async function mailContacts() {
  const rows = await db.select({ email: s.mailThreads.contactEmail, name: sql<string | null>`max(${s.mailThreads.contactName})` }).from(s.mailThreads).where(notInArray(s.mailThreads.folder, ["spam", "trash"])).groupBy(s.mailThreads.contactEmail).orderBy(desc(sql`max(${s.mailThreads.lastMessageAt})`)).limit(200);
  return rows;
}
