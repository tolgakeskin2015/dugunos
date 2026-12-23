"use server";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { MAX_QUESTION, SUPPORT_MODELS, SUPPORT_SETTINGS_KEY } from "@/lib/support";
import { AuthzError, assertAdmin } from "@/server/authz";
import { aiAvailable, usageToday } from "@/server/support/ai";
import { answerQuestion } from "@/server/support/answer";
import { getChat, replyAsTeam } from "@/server/support/chat";
import { draftMailReply } from "@/server/support/mail-draft";
import { readSupportSettings } from "@/server/support/settings";

const PERM = "admin.support.manage" as const;
const uuid = z.string().uuid();
const refresh = () => revalidatePath("/yonetim", "layout");
const text = (min: number, max: number, msg: string) => z.string().transform((v) => v.replace(/\r\n/g, "\n").trim()).pipe(z.string().min(min, msg).max(max));
function fail(e: unknown): { error: string } {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}

export async function markChatRead(id: string) {
  await assertAdmin(PERM);
  const rows = await db.update(s.supportChats).set({ unread: false }).where(and(eq(s.supportChats.id, uuid.parse(id)), eq(s.supportChats.unread, true))).returning({ id: s.supportChats.id });
  if (rows.length) refresh();
}

export async function replyToChat(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ id: uuid, metin: text(1, 4000, "Yanıtınızı yazın.") }).safeParse({ id: fd.get("id"), metin: fd.get("metin") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const r = await replyAsTeam(p.data.id, p.data.metin, viewer.id);
    if (!r) return { error: "Sohbet bulunamadı." };
    await audit({ actorUserId: viewer.id, action: "support.reply", entityType: "support_chat", entityId: p.data.id, metadata: { emailed: r.emailed } });
    refresh();
    if (r.error) return { ok: true, message: `Yanıt sohbete eklendi ama e-posta gönderilemedi: ${r.error}` };
    return { ok: true, message: r.emailed ? "Yanıt sohbete eklendi ve e-postayla gönderildi." : "Yanıt gönderildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function closeChat(fd: FormData) {
  const { viewer } = await assertAdmin(PERM);
  const id = uuid.parse(fd.get("id"));
  await db.update(s.supportChats).set({ status: "closed", unread: false }).where(eq(s.supportChats.id, id));
  await audit({ actorUserId: viewer.id, action: "support.close", entityType: "support_chat", entityId: id });
  refresh();
}

/** Yöneticinin yanıt kutusuna taslak yazar; gönderme kararı yöneticidedir. */
export async function suggestChatReply(id: string): Promise<{ text: string } | { error: string }> {
  try {
    await assertAdmin(PERM);
    const d = await getChat(uuid.parse(id));
    const i = d ? d.messages.findLastIndex((m) => m.role === "visitor") : -1;
    if (!d || i < 0) return { error: "Yanıtlanacak bir soru yok." };
    const { model } = await readSupportSettings();
    const a = await answerQuestion({ model, question: d.messages[i].body, history: d.messages.slice(0, i), visitorType: d.chat.visitorType, names: [d.chat.name] });
    if (a.human && a.source !== "ai") return { error: "Bu soru için bilgi bankasında yeterli bilgi yok. Yanıtı siz yazın; sonra asistana öğretebilirsiniz." };
    return { text: a.text };
  } catch (e) {
    return fail(e);
  }
}

export async function saveSupportEntry(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ soru: text(5, 300, "Soruyu yazın."), cevap: text(10, 1500, "Yanıtı yazın.") }).safeParse({ soru: fd.get("soru") ?? "", cevap: fd.get("cevap") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const id = uuid.safeParse(fd.get("id")).data;
    const values = { question: p.data.soru, answer: p.data.cevap };
    if (id) await db.update(s.supportEntries).set({ ...values, isActive: fd.get("acik") === "on" }).where(eq(s.supportEntries.id, id));
    else await db.insert(s.supportEntries).values(values);
    await audit({ actorUserId: viewer.id, action: "support.entry", entityType: "support_entry", entityId: id ?? null });
    refresh();
    return { ok: true, message: id ? "Kaydedildi." : "Asistan bu yanıtı öğrendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteSupportEntry(fd: FormData) {
  await assertAdmin(PERM);
  await db.delete(s.supportEntries).where(eq(s.supportEntries.id, uuid.parse(fd.get("id"))));
  refresh();
}

export async function saveSupportSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const model = String(fd.get("model") ?? "");
    if (!Object.hasOwn(SUPPORT_MODELS, model)) return { fieldErrors: { model: "Listeden bir model seçin." } };
    const value = { chat: fd.get("chat") === "on", mailDrafts: fd.get("mailDrafts") === "on", model };
    await db.insert(s.siteContent).values({ key: SUPPORT_SETTINGS_KEY, value, updatedBy: viewer.id }).onConflictDoUpdate({ target: s.siteContent.key, set: { value, updatedBy: viewer.id, updatedAt: new Date() } });
    await audit({ actorUserId: viewer.id, action: "support.settings", entityType: "site_content", entityId: null, metadata: value });
    revalidatePath("/", "layout");
    return { ok: true, message: "Ayarlar kaydedildi. Ana sayfa gibi herkese açık sayfalarda birkaç dakika içinde görünür." };
  } catch (e) {
    return fail(e);
  }
}

/** Deneme kutusu: ziyaretçinin göreceği yanıtın aynısı; sohbet kaydı oluşmaz. */
export async function tryAssistant(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await assertAdmin(PERM);
    const p = z.object({ soru: text(2, MAX_QUESTION, "Bir soru yazın.") }).safeParse({ soru: fd.get("soru") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const model = String(fd.get("model") ?? "");
    if (!Object.hasOwn(SUPPORT_MODELS, model)) return { error: "Listeden bir model seçin." };
    const before = await usageToday();
    const start = Date.now();
    const a = await answerQuestion({ model, question: p.data.soru, history: [], visitorType: "ziyaretci" });
    const after = await usageToday();
    return { ok: true, data: { ...a, model: SUPPORT_MODELS[model].label, seconds: Math.round((Date.now() - start) / 100) / 10, neurons: Math.max(0, after.neurons - before.neurons), ai: aiAvailable() } };
  } catch (e) {
    return fail(e);
  }
}

const SKIP = {
  kapali: "Yapay zekâ şu anda yanıt vermiyor ya da günlük ücretsiz hakkı doldu.",
  hassas: "Bu e-posta şikâyet, para ya da hukuk konusu içeriyor. Yanıtı sizin yazmanız gerekir.",
  reklam: "Bu e-posta reklam ya da otomatik bildirim gibi görünüyor; yanıt gerekmiyor.",
  yanitlandi: "Son e-posta sizden gitmiş; yanıtlanacak yeni bir ileti yok.",
  bos: "Bu e-posta için kullanılabilir bir taslak hazırlanamadı.",
} as const;

export async function suggestMailReply(threadId: string): Promise<{ text: string } | { error: string }> {
  try {
    await assertAdmin("admin.mail.manage");
    const r = await draftMailReply(uuid.parse(threadId));
    return "body" in r ? { text: r.body } : { error: SKIP[r.skipped] };
  } catch (e) {
    return fail(e);
  }
}
