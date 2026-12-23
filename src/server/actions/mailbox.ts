"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { MAIL_SETTINGS_KEY, MAX_MAIL_FILE_BYTES, MAX_MAIL_TOTAL_BYTES, MAX_RECIPIENTS, blockedAttachment, parseAddressList } from "@/lib/mail-center";
import { AuthzError, assertAdmin } from "@/server/authz";
import { deleteThreads } from "@/server/mailbox/purge";
import { composeAndSend, deliver, type OutgoingFile } from "@/server/mailbox/send";
import { UploadError, collectFormFiles, directUploadsEnabled, presignStagingUpload, readStored, signUploadTicket } from "@/server/storage";

const PERM = "admin.mail.manage" as const;
const uuid = z.string().uuid();
const optionalId = (v: FormDataEntryValue | null) => uuid.safeParse(v).data ?? null;
const refresh = () => revalidatePath("/yonetim", "layout");

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}

/** Canlıda ekler doğrudan depolamaya yüklenir; yerelde formla birlikte gönderilir. */
export async function requestMailUpload(input: { name: string; size: number }) {
  try {
    await assertAdmin(PERM);
    const p = z.object({ name: z.string().min(1).max(255), size: z.number().int().min(1).max(MAX_MAIL_FILE_BYTES) }).safeParse(input);
    if (!p.success) return { error: "Dosya boş ya da 10 MB'den büyük." } as const;
    if (blockedAttachment(p.data.name)) return { error: "Bu dosya türü e-postayla gönderilemez." } as const;
    if (!directUploadsEnabled()) return { direct: false } as const;
    const { key, url } = await presignStagingUpload(p.data.size, "application/octet-stream");
    return { direct: true, url, ticket: signUploadTicket({ key, name: p.data.name, size: p.data.size }) } as const;
  } catch (e) {
    return { error: fail(e)?.error ?? "Yüklenemedi." } as const;
  }
}

export async function sendMailMessage(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const threadId = optionalId(fd.get("threadId"));
    const draftId = optionalId(fd.get("draftId"));
    const to = parseAddressList(String(fd.get("kime") ?? ""));
    const cc = parseAddressList(String(fd.get("bilgi") ?? ""));
    if (to.invalid.length) return { fieldErrors: { kime: `Geçersiz adres: ${to.invalid[0]}` } };
    if (cc.invalid.length) return { fieldErrors: { bilgi: `Geçersiz adres: ${cc.invalid[0]}` } };
    if (!to.list.length) return { fieldErrors: { kime: "En az bir alıcı yazın." } };
    if (to.list.length + cc.list.length > MAX_RECIPIENTS) return { fieldErrors: { kime: `Bir e-posta en fazla ${MAX_RECIPIENTS} kişiye gönderilebilir.` } };
    const p = z
      .object({ konu: z.string().transform((v) => v.replace(/\s+/g, " ").trim()).pipe(z.string().min(1, "Konu yazın.").max(500)), metin: z.string().transform((v) => v.replace(/\r\n/g, "\n").trim()).pipe(z.string().min(1, "E-posta metnini yazın.").max(100_000)) })
      .safeParse({ konu: fd.get("konu") ?? "", metin: fd.get("metin") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    if (threadId) {
      const [t] = await db.select({ id: s.mailThreads.id }).from(s.mailThreads).where(eq(s.mailThreads.id, threadId)).limit(1);
      if (!t) return { error: "Yazışma bulunamadı." };
    }

    const { files, cleanup } = await collectFormFiles(fd, "dosyalar");
    let r;
    try {
      const out: OutgoingFile[] = [];
      const keep = fd.getAll("ekler").map(optionalId).filter((x): x is string => !!x);
      if (keep.length) for (const a of await db.select().from(s.mailAttachments).where(inArray(s.mailAttachments.id, keep))) out.push({ name: a.filename, mime: a.mimeType, data: await readStored(a.storageKey) });
      for (const f of files) {
        if (blockedAttachment(f.name)) return { error: `${f.name}: bu dosya türü e-postayla gönderilemez.` };
        if (f.size > MAX_MAIL_FILE_BYTES) return { error: `${f.name} 10 MB'den büyük.` };
        out.push({ name: f.name, mime: f.type || "application/octet-stream", data: Buffer.from(await f.arrayBuffer()) });
      }
      if (out.reduce((n, f) => n + f.data.length, 0) > MAX_MAIL_TOTAL_BYTES) return { error: "Eklerin toplamı 20 MB'yi geçemez." };
      r = await composeAndSend({ threadId, to: to.list, cc: cc.list, subject: p.data.konu, body: p.data.metin, files: out, userId: viewer.id });
    } finally {
      await cleanup();
    }
    if (draftId) await db.delete(s.mailDrafts).where(eq(s.mailDrafts.id, draftId));
    await audit({ actorUserId: viewer.id, action: "mail.send", entityType: "mail_message", entityId: r.messageId, metadata: { recipients: to.list.length + cc.list.length, ok: r.ok } });
    refresh();
    // Gönderilemese de ileti yazışmada durur; oradan yeniden denenir
    return { ok: true, message: r.ok ? "E-posta gönderildi." : r.error, data: { threadId: r.threadId, sent: r.ok } };
  } catch (e) {
    return fail(e);
  }
}

export async function retryMailMessage(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const id = uuid.parse(fd.get("id"));
    const [m] = await db.update(s.mailMessages).set({ status: "sending", error: null }).where(and(eq(s.mailMessages.id, id), eq(s.mailMessages.status, "failed"))).returning({ id: s.mailMessages.id });
    if (!m) return { error: "Bu e-posta yeniden gönderilemez." };
    const r = await deliver(id);
    await audit({ actorUserId: viewer.id, action: "mail.retry", entityType: "mail_message", entityId: id, metadata: { ok: r.ok } });
    refresh();
    return r.ok ? { ok: true, message: "E-posta gönderildi." } : { error: r.error };
  } catch (e) {
    return fail(e);
  }
}

/** Yazarken kendiliğinden kaydeder. Tamamen boşsa taslak silinir. */
export async function saveMailDraft(input: { id: string | null; threadId: string | null; to: string; cc: string; subject: string; body: string }): Promise<{ id: string | null } | { error: string }> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z.object({ id: uuid.nullable(), threadId: uuid.nullable(), to: z.string().max(10_000), cc: z.string().max(10_000), subject: z.string().max(500), body: z.string().max(100_000) }).safeParse(input);
    if (!p.success) return { error: "Taslak kaydedilemedi." };
    const { id, threadId, to, cc, subject, body } = p.data;
    if (!body.trim() && (threadId || (!to.trim() && !subject.trim()))) {
      if (id) await db.delete(s.mailDrafts).where(eq(s.mailDrafts.id, id));
      return { id: null };
    }
    const values = { toText: to, ccText: cc, subject, body };
    if (id) {
      // Bu arada gönderilmiş ya da silinmiş taslak yeniden oluşturulmaz
      await db.update(s.mailDrafts).set({ ...values, ai: false }).where(eq(s.mailDrafts.id, id));
      return { id };
    }
    const [d] = await db.insert(s.mailDrafts).values({ ...values, threadId, createdBy: viewer.id }).returning({ id: s.mailDrafts.id });
    return { id: d.id };
  } catch (e) {
    return { error: fail(e)?.error ?? "Taslak kaydedilemedi." };
  }
}

export async function deleteMailDraft(fd: FormData) {
  await assertAdmin(PERM);
  await db.delete(s.mailDrafts).where(eq(s.mailDrafts.id, uuid.parse(fd.get("id"))));
  refresh();
}

const OPS = {
  okundu: { unread: false },
  okunmadi: { unread: true },
  yildizla: { starred: true },
  "yildiz-kaldir": { starred: false },
  arsivle: { folder: "archive", removedAt: null },
  "gelen-kutusu": { folder: "inbox", removedAt: null },
} as const;

/** Bir ya da daha çok yazışmaya işlem uygular (liste ve okuma görünümü). */
export async function updateMailThreads(fd: FormData) {
  const { viewer } = await assertAdmin(PERM);
  const ids = z.array(uuid).max(100).parse(fd.getAll("id"));
  const op = z.enum(["okundu", "okunmadi", "yildizla", "yildiz-kaldir", "arsivle", "gelen-kutusu", "istenmeyen", "cop", "kalici-sil"]).parse(fd.get("op"));
  if (!ids.length) return;
  if (op === "kalici-sil") {
    // Yalnızca çöp kutusundakiler kalıcı silinebilir
    const rows = await db.select({ id: s.mailThreads.id }).from(s.mailThreads).where(and(inArray(s.mailThreads.id, ids), eq(s.mailThreads.folder, "trash")));
    const n = await deleteThreads(rows.map((r) => r.id));
    await audit({ actorUserId: viewer.id, action: "mail.delete", entityType: "mail_thread", entityId: null, sensitive: true, metadata: { count: n } });
  } else {
    const set = op === "istenmeyen" ? { folder: "spam" as const, unread: false, removedAt: new Date() } : op === "cop" ? { folder: "trash" as const, unread: false, removedAt: new Date() } : OPS[op];
    await db.update(s.mailThreads).set(set).where(inArray(s.mailThreads.id, ids));
  }
  refresh();
}

/** Yazışma açılınca okundu işaretler (tarayıcıdan çağrılır; bağlantı ön yüklemesi okundu saymaz). */
export async function markMailRead(id: string) {
  const { viewer } = await assertAdmin(PERM);
  const threadId = uuid.parse(id);
  const rows = await db.update(s.mailThreads).set({ unread: false }).where(and(eq(s.mailThreads.id, threadId), eq(s.mailThreads.unread, true))).returning({ id: s.mailThreads.id });
  await db.update(s.notifications).set({ readAt: new Date() }).where(and(eq(s.notifications.userId, viewer.id), eq(s.notifications.link, `/yonetim/e-posta?k=${threadId}`)));
  if (rows.length) refresh();
}

export async function saveMailSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z
      .object({ senderName: z.string().trim().min(2, "Gönderen adını yazın.").max(80), signature: z.string().max(1000).transform((v) => v.replace(/\r\n/g, "\n").trim()), backupTo: z.union([z.literal(""), z.string().trim().toLowerCase().email("Geçerli bir e-posta adresi yazın.")]) })
      .safeParse({ senderName: fd.get("senderName") ?? "", signature: fd.get("signature") ?? "", backupTo: fd.get("backupTo") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    if (p.data.backupTo.endsWith("@dugunos.com")) return { fieldErrors: { backupTo: "DüğünOS dışında bir adres yazın." } };
    await db.insert(s.siteContent).values({ key: MAIL_SETTINGS_KEY, value: p.data, updatedBy: viewer.id }).onConflictDoUpdate({ target: s.siteContent.key, set: { value: p.data, updatedBy: viewer.id, updatedAt: new Date() } });
    await audit({ actorUserId: viewer.id, action: "mail.settings", entityType: "site_content", entityId: null, sensitive: true });
    refresh();
    return { ok: true, message: "Ayarlar kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function saveMailTemplate(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await assertAdmin(PERM);
    const p = z.object({ title: z.string().trim().min(2, "Başlık yazın.").max(100), body: z.string().trim().min(5, "Metin yazın.").max(10_000) }).safeParse({ title: fd.get("title") ?? "", body: fd.get("body") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const id = optionalId(fd.get("id"));
    if (id) await db.update(s.mailTemplates).set(p.data).where(eq(s.mailTemplates.id, id));
    else await db.insert(s.mailTemplates).values(p.data);
    refresh();
    return { ok: true, message: "Hazır yanıt kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteMailTemplate(fd: FormData) {
  await assertAdmin(PERM);
  await db.delete(s.mailTemplates).where(eq(s.mailTemplates.id, uuid.parse(fd.get("id"))));
  refresh();
}
