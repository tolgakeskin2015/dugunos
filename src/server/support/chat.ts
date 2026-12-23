import "server-only";
import { and, asc, count, desc, eq, isNull, lt, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { randomToken, sha256 } from "@/lib/crypto";
import type { Viewer } from "@/lib/auth/session";
import { MAX_BOT_REPLIES, type SupportLink, type SupportState } from "@/lib/support";
import { notify } from "@/server/notify";
import { composeAndSend } from "@/server/mailbox/send";
import { answerQuestion, readyAnswer } from "./answer";
import { readSupportSettings } from "./settings";

export type Chat = typeof s.supportChats.$inferSelect;
export const EMPTY_STATE: SupportState = { status: null, messages: [], offerHuman: false, known: false };
const typeOf = (v: Viewer | null) => (v?.accountType === "couple" ? "cift" : v?.accountType === "business" ? "isletme" : "ziyaretci");
const snippet = (t: string) => t.replace(/\s+/g, " ").trim().slice(0, 200);

export async function findChat(token: string | undefined, viewer: Viewer | null): Promise<Chat | null> {
  if (!token) return null;
  const [c] = await db.select().from(s.supportChats).where(eq(s.supportChats.tokenHash, sha256(token))).limit(1);
  // Ortak bilgisayarda bir üyenin sohbeti çıkış yapıldıktan sonra ya da başka hesapta görünmesin
  if (!c || (c.userId && c.userId !== viewer?.id)) return null;
  return c;
}

export async function openChat(viewer: Viewer | null, page: string | null): Promise<{ chat: Chat; token: string }> {
  const token = randomToken(24);
  const [chat] = await db
    .insert(s.supportChats)
    .values({ tokenHash: sha256(token), userId: viewer?.id, visitorType: typeOf(viewer), name: viewer ? `${viewer.firstName} ${viewer.lastName}`.trim().slice(0, 120) || null : null, email: viewer?.email, page })
    .returning();
  return { chat, token };
}

const history = (chatId: string) => db.select().from(s.supportMessages).where(eq(s.supportMessages.chatId, chatId)).orderBy(asc(s.supportMessages.createdAt));

/** `seen`: pencere açık, mesajlar gerçekten görülüyor. Kapalı pencerenin yoklaması görüldü saymaz (yanıt e-postayla da gider). */
export async function chatState(chatId: string, viewer: Viewer | null, seen = true): Promise<SupportState> {
  const [c] = seen
    ? await db.update(s.supportChats).set({ visitorSeenAt: new Date() }).where(eq(s.supportChats.id, chatId)).returning()
    : await db.select().from(s.supportChats).where(eq(s.supportChats.id, chatId)).limit(1);
  if (!c) return EMPTY_STATE;
  const rows = await history(chatId);
  return {
    status: c.status,
    offerHuman: c.offerHuman && c.status === "bot",
    known: !!viewer && c.userId === viewer.id,
    messages: rows.map((m) => ({ id: m.id, role: m.role, body: m.body, links: m.links, at: m.createdAt.toISOString(), helpful: m.helpful })),
  };
}

async function add(chatId: string, m: { role: "visitor" | "bot" | "human"; body: string; links?: SupportLink[]; source?: string; sentBy?: string }) {
  const [row] = await db.insert(s.supportMessages).values({ chatId, ...m }).returning();
  return row;
}

/** Hazır soru düğmesi */
export async function askReady(chat: Chat, id: string) {
  const r = readyAnswer(id);
  if (!r) return;
  await add(chat.id, { role: "visitor", body: r.question });
  if (chat.status === "waiting" || chat.status === "human") return void (await followUp(chat, r.question));
  await add(chat.id, { role: "bot", body: r.text, links: r.links, source: r.source });
  await db.update(s.supportChats).set({ status: "bot", snippet: snippet(r.question), lastMessageAt: new Date() }).where(eq(s.supportChats.id, chat.id));
}

/** Serbest soru. Sohbet ekibe geçtiyse yapay zekâ araya girmez, mesaj yöneticiye düşer. */
export async function askFree(chat: Chat, text: string) {
  const prev = await history(chat.id);
  await add(chat.id, { role: "visitor", body: text });
  if (chat.status === "waiting" || chat.status === "human") return void (await followUp(chat, text));
  await db.update(s.supportChats).set({ snippet: snippet(text), lastMessageAt: new Date() }).where(eq(s.supportChats.id, chat.id));

  const botReplies = prev.filter((m) => m.role === "bot").length;
  const { model } = await readSupportSettings();
  const a =
    botReplies >= MAX_BOT_REPLIES
      ? { text: "Bu sohbette epey yazıştık. Sorunuzu daha iyi çözebilmek için ekibimize aktarmamı ister misiniz?", links: [], source: "kural" as const, human: true }
      : await answerQuestion({ model, question: text, history: prev, visitorType: chat.visitorType, names: [chat.name] });
  // Yanıt hazırlanırken sohbet ekibe geçtiyse asistan sonradan söze girmez
  const [now] = await db.select({ status: s.supportChats.status }).from(s.supportChats).where(eq(s.supportChats.id, chat.id));
  if (now?.status !== "bot" && now?.status !== "closed") return;
  await add(chat.id, { role: "bot", body: a.text, links: a.links, source: a.source });
  await db.update(s.supportChats).set({ status: "bot", offerHuman: a.human, lastMessageAt: new Date() }).where(eq(s.supportChats.id, chat.id));
}

async function supportAdmins() {
  return db
    .selectDistinct({ id: s.userRoles.userId })
    .from(s.userRoles)
    .innerJoin(s.rolePermissions, eq(s.rolePermissions.roleId, s.userRoles.roleId))
    .innerJoin(s.permissions, eq(s.permissions.id, s.rolePermissions.permissionId))
    .where(eq(s.permissions.key, "admin.support.manage"));
}

export const chatLink = (id: string) => `/yonetim/destek-hatti?k=${id}`;

async function tellAdmins(chat: Chat, title: string, body: string) {
  for (const a of await supportAdmins()) await notify(a.id, { type: "support_chat", title, body, link: chatLink(chat.id) }).catch(() => console.error("[destek] bildirim gönderilemedi"));
}

async function followUp(chat: Chat, text: string) {
  await db.update(s.supportChats).set({ status: "waiting", unread: true, snippet: snippet(text), lastMessageAt: new Date() }).where(eq(s.supportChats.id, chat.id));
  // Yönetici henüz görmediyse aynı sohbet için yeniden e-posta gitmez
  if (!chat.unread) await tellAdmins(chat, `Destek hattı: ${chat.name ?? "Ziyaretçi"} yeniden yazdı`, text.slice(0, 500));
}

/** Konuşmayı ekibe aktarır. */
export async function handOff(chat: Chat, contact: { name: string; email: string }) {
  if (chat.status === "waiting" || chat.status === "human") return;
  const msgs = await history(chat.id);
  const last = msgs.filter((m) => m.role === "visitor").at(-1)?.body ?? "";
  const now = new Date();
  await db.update(s.supportChats).set({ status: "waiting", unread: true, offerHuman: false, handedOffAt: now, lastMessageAt: now, name: contact.name, email: contact.email, snippet: snippet(last) || "Ekiple görüşmek istiyor" }).where(eq(s.supportChats.id, chat.id));
  await add(chat.id, { role: "bot", body: `${last ? "Sorunuzu DüğünOS ekibine ilettim. Eklemek istediğiniz bir şey varsa buraya yazabilirsiniz." : "Sizi DüğünOS ekibine bağlıyorum. Sorunuzu buraya yazın, ekibimize ulaşsın."} Yanıt geldiğinde bu pencerede göreceksiniz; sitede değilseniz ${contact.email} adresine de göndereceğiz.`, source: "kural" });
  await tellAdmins(chat, `Destek hattı: ${contact.name} yanıt bekliyor`, last.slice(0, 500) || "Ekiple görüşmek istiyor.");
}

/** Yöneticinin yanıtı: pencerede görünür, ziyaretçi sitede değilse e-postayla da gider. */
export async function replyAsTeam(chatId: string, body: string, userId: string): Promise<{ emailed: boolean; error?: string } | null> {
  const [c] = await db.update(s.supportChats).set({ status: "human", unread: false, offerHuman: false, lastMessageAt: new Date() }).where(eq(s.supportChats.id, chatId)).returning();
  if (!c) return null;
  await add(chatId, { role: "human", body, sentBy: userId });
  if (!c.email || Date.now() - c.visitorSeenAt.getTime() < ONLINE_MS) return { emailed: false };
  return mailUnseen(c);
}

const ONLINE_MS = 45_000;

/** Ziyaretçinin pencerede görmediği ekip yanıtlarını tek e-postada iletir; e-postaya verilen yanıt E-posta Merkezi'ne düşer. */
async function mailUnseen(c: Chat): Promise<{ emailed: boolean; error?: string }> {
  if (!c.email) return { emailed: false };
  const claimed = await db
    .update(s.supportMessages)
    .set({ emailedAt: new Date() })
    .where(and(eq(s.supportMessages.chatId, c.id), eq(s.supportMessages.role, "human"), isNull(s.supportMessages.emailedAt), sql`${s.supportMessages.createdAt} > ${c.visitorSeenAt.toISOString()}::timestamptz`))
    .returning();
  if (!claimed.length) return { emailed: false };
  claimed.sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const question = (await history(c.id)).filter((m) => m.role === "visitor" && m.createdAt < claimed[0].createdAt).at(-1)?.body;
  const text = `Merhaba${c.name ? ` ${c.name}` : ""},\n\n${claimed.map((m) => m.body).join("\n\n")}${question ? `\n\nSorunuz: ${question.slice(0, 500)}` : ""}\n\nBu e-postayı yanıtlayarak bize yazmaya devam edebilirsiniz.`;
  const r = await composeAndSend({ threadId: null, to: [{ email: c.email, name: c.name ?? undefined }], cc: [], subject: "DüğünOS destek: sorunuzun yanıtı", body: text, files: [], userId: claimed[0].sentBy });
  return r.ok ? { emailed: true } : { emailed: false, error: r.error };
}

/** Zamanlanmış görev: yanıt yazıldığında sitede olup sonra ayrılan ziyaretçilere e-posta; eski sohbetlerin temizliği. */
export async function supportCron(now = new Date()) {
  const idle = await db
    .selectDistinct({ c: s.supportChats })
    .from(s.supportChats)
    .innerJoin(s.supportMessages, eq(s.supportMessages.chatId, s.supportChats.id))
    .where(and(eq(s.supportMessages.role, "human"), isNull(s.supportMessages.emailedAt), sql`${s.supportMessages.createdAt} > ${s.supportChats.visitorSeenAt}`, sql`${s.supportChats.email} is not null`, lt(s.supportMessages.createdAt, new Date(now.getTime() - 2 * 60_000))))
    .limit(10);
  for (const { c } of idle) await mailUnseen(c).catch(() => console.error("[destek] yanıt e-postalanamadı"));
  // Kişisel veri gereğinden uzun tutulmaz: son mesajın üzerinden 180 gün geçen sohbet silinir
  await db.delete(s.supportChats).where(lt(s.supportChats.lastMessageAt, new Date(now.getTime() - 180 * 864e5)));
  return idle.length;
}

/** Menü rozeti ve sabah özeti için sayılar. */
export async function supportSummary(days = 1, to = new Date()) {
  const [waiting] = await db.select({ n: count() }).from(s.supportChats).where(eq(s.supportChats.status, "waiting"));
  const from = new Date(to.getTime() - days * 864e5).toISOString();
  const until = to.toISOString();
  const [r] = await db.select({
    questions: sql<number>`count(*) filter (where ${s.supportMessages.role} = 'visitor')`.mapWith(Number),
    bot: sql<number>`count(*) filter (where ${s.supportMessages.role} = 'bot' and ${s.supportMessages.source} in ('ai','hazir'))`.mapWith(Number),
    good: sql<number>`count(*) filter (where ${s.supportMessages.helpful})`.mapWith(Number),
    bad: sql<number>`count(*) filter (where not ${s.supportMessages.helpful})`.mapWith(Number),
  }).from(s.supportMessages).where(sql`${s.supportMessages.createdAt} >= ${from}::timestamptz and ${s.supportMessages.createdAt} < ${until}::timestamptz`);
  const [h] = await db.select({ n: count() }).from(s.supportChats).where(sql`${s.supportChats.handedOffAt} >= ${from}::timestamptz and ${s.supportChats.handedOffAt} < ${until}::timestamptz`);
  return { waiting: waiting.n, questions: r.questions, botAnswers: r.bot, good: r.good, bad: r.bad, handedOff: h.n };
}
export const waitingChatCount = async () => (await db.select({ n: count() }).from(s.supportChats).where(eq(s.supportChats.status, "waiting")))[0].n;

export async function rateReply(chat: Chat, messageId: string, helpful: boolean) {
  const [m] = await db.update(s.supportMessages).set({ helpful }).where(and(eq(s.supportMessages.id, messageId), eq(s.supportMessages.chatId, chat.id), eq(s.supportMessages.role, "bot"))).returning({ id: s.supportMessages.id });
  if (m && !helpful && chat.status === "bot") await db.update(s.supportChats).set({ offerHuman: true }).where(eq(s.supportChats.id, chat.id));
}

export const listChats = (o: { view: "bekleyen" | "yanitlanan" | "asistan" | "tumu"; limit?: number }) =>
  db
    .select()
    .from(s.supportChats)
    .where(o.view === "bekleyen" ? eq(s.supportChats.status, "waiting") : o.view === "yanitlanan" ? sql`${s.supportChats.handedOffAt} is not null and ${s.supportChats.status} <> 'waiting'` : o.view === "asistan" ? isNull(s.supportChats.handedOffAt) : undefined)
    .orderBy(desc(s.supportChats.lastMessageAt))
    .limit(o.limit ?? 100);

export async function getChat(id: string) {
  const [chat] = await db.select().from(s.supportChats).where(eq(s.supportChats.id, id)).limit(1);
  return chat ? { chat, messages: await history(id) } : null;
}
