"use server";
import { revalidatePath } from "next/cache";
import { and, asc, eq, inArray, ne } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { decrypt, encrypt } from "@/lib/crypto";
import { PLATFORM_KEYS, SOCIAL_PLATFORMS, SOCIAL_SETTINGS_KEY, captionProblems, isPlatform, nextFreeSlot, trLocalToDate, type SocialCaptions, type SocialMedia, type SocialPlatform } from "@/lib/social";
import { AuthzError, assertAdmin } from "@/server/authz";
import { approvePost, checkAccount, getSocialSettings, publishDue, saveAccount, takenSlots } from "@/server/social";
import { ApiError } from "@/server/social/types";
import { BUFFER_PREFIX, type BufferChannel, bufferChannels, viaBuffer } from "@/server/social/buffer";
import type { MetaPage } from "@/server/social/meta";
import { MAX_SOCIAL_VIDEO_BYTES, UploadError, deleteStored, directUploadsEnabled, presignStagingUpload, readStored, signUploadTicket, storeSocialMedia, verifyUploadTicket } from "@/server/storage";

const PERM = "admin.social.manage" as const;
const ROOT = "/yonetim/sosyal-medya";
const refresh = () => revalidatePath("/yonetim", "layout");
const uuid = z.string().uuid();

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}

// ───────────── Dosya yükleme (stüdyo) ─────────────

/** Canlıda dosya doğrudan depolamaya gider (Worker istek sınırına takılmaz); yerelde uploadSocialFile kullanılır. */
export async function requestSocialUpload(input: { name: string; size: number; type: string }) {
  try {
    await assertAdmin(PERM);
    const p = z.object({ name: z.string().max(255), size: z.number().int().min(1).max(MAX_SOCIAL_VIDEO_BYTES), type: z.enum(["image/jpeg", "video/mp4"]) }).safeParse(input);
    if (!p.success) return { error: "Yalnızca JPEG görsel (8 MB) ya da MP4 video (45 MB) yüklenebilir." } as const;
    if (!directUploadsEnabled()) return { direct: false } as const;
    const { key, url } = await presignStagingUpload(p.data.size, p.data.type);
    return { direct: true, url, ticket: signUploadTicket({ key, name: p.data.name, size: p.data.size }) } as const;
  } catch (e) {
    return { error: fail(e)?.error ?? "Yüklenemedi." } as const;
  }
}

/** Yüklemeyi tamamlar: içerik imzası denetlenir ve kalıcı dosya kaydı açılır. */
export async function finishSocialUpload(fd: FormData): Promise<{ assetId: string } | { error: string }> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const ticket = fd.get("ticket");
    if (typeof ticket === "string") {
      const t = verifyUploadTicket(ticket);
      if (!t) return { error: "Yükleme bileti geçersiz. Yeniden deneyin." };
      const buf = await readStored(t.key).catch(() => null);
      if (!buf) return { error: "Dosya yüklenemedi. Yeniden deneyin." };
      try {
        return { assetId: (await storeSocialMedia(new File([new Uint8Array(buf)], t.name), viewer.id)).id };
      } finally {
        await deleteStored(t.key).catch(() => undefined);
      }
    }
    const file = fd.get("file");
    if (!(file instanceof File)) return { error: "Dosya seçilmedi." };
    return { assetId: (await storeSocialMedia(file, viewer.id)).id };
  } catch (e) {
    return { error: fail(e)?.error ?? "Yüklenemedi." };
  }
}

// ───────────── Gönderi ─────────────

const captionField = z.string().trim().max(5000).optional();
const postSchema = z.object({
  title: z.string().trim().min(3, "Kısa bir ad yazın.").max(160),
  ortak: z.string().trim().min(1, "Gönderi metnini yazın.").max(5000),
  youtubeTitle: z.string().trim().max(100, "YouTube başlığı en fazla 100 karakter olabilir.").optional(),
  instagram: captionField,
  facebook: captionField,
  youtube: captionField,
  tiktok: captionField,
  x: captionField,
});

function readPost(fd: FormData, kind: "image" | "carousel" | "video") {
  const parsed = postSchema.safeParse(Object.fromEntries(Array.from(fd.entries()).filter(([, v]) => typeof v === "string")));
  if (!parsed.success) return { errors: zodFieldErrors(parsed.error) } as const;
  const d = parsed.data;
  const platforms = Array.from(new Set(fd.getAll("platforms").filter(isPlatform))).filter((p) => (SOCIAL_PLATFORMS[p].kinds as readonly string[]).includes(kind));
  if (!platforms.length) return { errors: { platforms: "En az bir platform seçin." } } as const;
  const captions: SocialCaptions = { ortak: d.ortak };
  if (d.youtubeTitle) captions.youtubeTitle = d.youtubeTitle;
  for (const p of PLATFORM_KEYS) if (d[p]) captions[p] = d[p];
  const problems = captionProblems(captions, platforms);
  const first = Object.entries(problems)[0];
  if (first) return { errors: { [captions[first[0] as SocialPlatform] ? first[0] : "ortak"]: first[1] } } as const;
  return { title: d.title, captions, platforms } as const;
}

/** Onayla / hemen paylaş / taslak bırak adımı: düzenleme ve yeni gönderi formlarında ortaktır. */
async function applyIntent(id: string, fd: FormData, userId: string): Promise<ActionState> {
  const intent = z.enum(["taslak", "planla", "siradaki", "hemen"]).catch("taslak").parse(fd.get("intent"));
  if (intent === "taslak") return { ok: true, message: "Kaydedildi." };
  let at = new Date();
  if (intent === "planla") {
    const d = trLocalToDate(String(fd.get("scheduledAt") ?? ""));
    if (!d) return { fieldErrors: { scheduledAt: "Tarih ve saat seçin." } };
    if (d.getTime() < Date.now() - 60_000) return { fieldErrors: { scheduledAt: "Geçmiş bir saat seçilemez." } };
    at = d;
  } else if (intent === "siradaki") {
    const next = nextFreeSlot((await getSocialSettings()).slots, await takenSlots(), new Date());
    if (!next) return { error: "Haftalık paylaşım saati tanımlı değil. Hesaplar ve Ayarlar sekmesinden ekleyin." };
    at = next;
  }
  const r = await approvePost(id, at, userId);
  if (!r.ok) return { error: r.message };
  await audit({ actorUserId: userId, action: "social.approve", entityType: "social_post", entityId: id, metadata: { at: at.toISOString(), intent } });
  if (intent === "hemen") await publishDue({ postId: id });
  const manual = r.manual.map((p) => SOCIAL_PLATFORMS[p].label).join(", ");
  const when = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", weekday: "long", hour: "2-digit", minute: "2-digit" }).format(at);
  const parts = [intent === "hemen" ? "Onaylandı. Paylaşım sonucu aşağıda." : `Onaylandı: ${when}.`];
  if (manual) parts.push(`${manual} için paylaşımı siz yapacaksınız; zamanı gelince bildirim gelir.`);
  return { ok: true, message: parts.join(" ") };
}

const mediaSchema = z
  .array(z.object({ type: z.enum(["image", "video"]), assetId: uuid, alt: z.string().max(300).optional(), coverId: uuid.optional() }))
  .min(1, "Önce görsel ya da video ekleyin.")
  .max(10, "En fazla 10 görsel eklenebilir.");

export async function createSocialPost(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    let raw: unknown = null;
    try {
      raw = JSON.parse(String(fd.get("media") ?? "null"));
    } catch {}
    const m = mediaSchema.safeParse(raw);
    if (!m.success) return { error: m.error.issues[0]?.message ?? "Medya geçersiz." };
    const videos = m.data.filter((x) => x.type === "video");
    if (videos.length && m.data.length > 1) return { error: "Bir gönderide tek video ya da en fazla 10 görsel olabilir." };
    const kind = videos.length ? "video" : m.data.length > 1 ? "carousel" : "image";
    const ids = m.data.flatMap((x) => [x.assetId, ...(x.coverId ? [x.coverId] : [])]);
    const assets = await db.select({ id: s.mediaAssets.id, mime: s.mediaAssets.mimeType }).from(s.mediaAssets).where(and(inArray(s.mediaAssets.id, ids), eq(s.mediaAssets.purpose, "social")));
    const mime = new Map(assets.map((a) => [a.id, a.mime]));
    if (m.data.some((x) => mime.get(x.assetId) !== (x.type === "video" ? "video/mp4" : "image/jpeg") || (x.coverId && mime.get(x.coverId) !== "image/jpeg"))) return { error: "Yüklenen dosya bulunamadı. Yeniden yükleyin." };
    const p = readPost(fd, kind);
    if ("errors" in p) return { fieldErrors: p.errors as Record<string, string> };
    const media: SocialMedia[] = m.data.map((x) => ({ type: x.type, assetId: x.assetId, alt: x.alt || undefined, cover: x.coverId ? { assetId: x.coverId } : undefined }));
    const [row] = await db.insert(s.socialPosts).values({ title: p.title, kind, captions: p.captions, media, platforms: p.platforms, aiMedia: fd.get("aiMedia") === "on", createdBy: viewer.id }).returning({ id: s.socialPosts.id });
    await audit({ actorUserId: viewer.id, action: "social.create", entityType: "social_post", entityId: row.id });
    const r = await applyIntent(row.id, fd, viewer.id);
    refresh();
    // Gönderi kaydedildi; planlama tutmadıysa taslak olarak durur ve sayfasında düzeltilir
    const note = r?.ok ? r.message : `Taslak olarak kaydedildi. ${r?.error ?? Object.values(r?.fieldErrors ?? {})[0] ?? ""}`;
    return { ok: true, message: note, data: { id: row.id } };
  } catch (e) {
    return fail(e);
  }
}

export async function updateSocialPost(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const id = uuid.parse(fd.get("id"));
    const [post] = await db.select().from(s.socialPosts).where(eq(s.socialPosts.id, id)).limit(1);
    if (!post || post.status === "archived") return { error: "Gönderi bulunamadı." };
    const pubs = await db.select().from(s.socialPublications).where(eq(s.socialPublications.postId, id));
    if (pubs.some((p) => p.status === "sending" || p.status === "processing")) return { error: "Bu gönderi şu anda paylaşılıyor. Birkaç dakika sonra tekrar deneyin." };
    const p = readPost(fd, post.kind);
    if ("errors" in p) return { fieldErrors: p.errors as Record<string, string> };
    const published = pubs.filter((x) => x.status === "published").map((x) => x.platform);
    const platforms = Array.from(new Set([...p.platforms, ...published]));
    await db.update(s.socialPosts).set({ title: p.title, captions: p.captions, platforms }).where(eq(s.socialPosts.id, id));
    // Planlanmış gönderide platform listesi değiştiyse sıradaki paylaşımlar yeniden kurulur
    if (fd.get("intent") === "taslak" && post.status === "approved" && post.scheduledAt && post.scheduledAt > new Date()) {
      if (platforms.some((x) => !published.includes(x))) {
        const r = await approvePost(id, post.scheduledAt, viewer.id);
        if (!r.ok) return { error: r.message };
      }
      refresh();
      return { ok: true, message: "Kaydedildi. Paylaşım saati aynı kaldı." };
    }
    const r = await applyIntent(id, fd, viewer.id);
    refresh();
    return r;
  } catch (e) {
    return fail(e);
  }
}

/** Listeden tek dokunuşla: sıradaki boş saate onayla. */
export async function quickApproveSocialPost(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const next = new FormData();
    next.set("intent", "siradaki");
    const r = await applyIntent(uuid.parse(fd.get("id")), next, viewer.id);
    refresh();
    return r;
  } catch (e) {
    return fail(e);
  }
}

/** Bekleyen bütün taslakları, en eskiden başlayarak sıradaki boş saatlere onaylar. */
export async function approveAllSocialPosts(): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const { slots } = await getSocialSettings();
    if (!slots.length) return { error: "Haftalık paylaşım saati tanımlı değil. Hesaplar ve Ayarlar sekmesinden ekleyin." };
    const drafts = await db.select({ id: s.socialPosts.id, title: s.socialPosts.title }).from(s.socialPosts).where(eq(s.socialPosts.status, "draft")).orderBy(asc(s.socialPosts.createdAt)).limit(60);
    if (!drafts.length) return { error: "Onay bekleyen gönderi yok." };
    const taken = await takenSlots();
    const skipped: string[] = [];
    let last: Date | null = null;
    let n = 0;
    for (const d of drafts) {
      const at = nextFreeSlot(slots, taken, new Date());
      if (!at) break;
      const r = await approvePost(d.id, at, viewer.id);
      if (!r.ok) {
        skipped.push(`${d.title}: ${r.message}`);
        continue;
      }
      taken.push(at);
      last = at;
      n++;
    }
    await audit({ actorUserId: viewer.id, action: "social.approve_all", entityType: "social_post", entityId: null, metadata: { count: n } });
    refresh();
    const until = last && new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long" }).format(last);
    const note = skipped.length ? ` Sıraya girmeyenler: ${skipped.slice(0, 3).join(" ")}` : "";
    return n ? { ok: true, message: `${n} gönderi sıraya girdi. Son paylaşım: ${until}.${note}` } : { error: `Hiçbir gönderi sıraya girmedi.${note}` };
  } catch (e) {
    return fail(e);
  }
}

/** Planı geri al (taslağa döner), arşivle ya da arşivden çıkar. */
export async function setSocialPostStatus(fd: FormData) {
  const { viewer } = await assertAdmin(PERM);
  const id = uuid.parse(fd.get("id"));
  const op = z.enum(["geri-al", "arsivle", "arsivden-cikar"]).parse(fd.get("op"));
  await db.transaction(async (tx) => {
    await tx.select({ id: s.socialPosts.id }).from(s.socialPosts).where(eq(s.socialPosts.id, id)).for("update");
    const pubs = await tx.select().from(s.socialPublications).where(eq(s.socialPublications.postId, id)).for("update");
    if (pubs.some((p) => p.status === "sending" || p.status === "processing")) return;
    if (op !== "arsivden-cikar") await tx.delete(s.socialPublications).where(and(eq(s.socialPublications.postId, id), ne(s.socialPublications.status, "published")));
    const published = pubs.some((p) => p.status === "published");
    const status = op === "arsivle" ? "archived" : op === "geri-al" ? (published ? "approved" : "draft") : published ? "approved" : "draft";
    await tx.update(s.socialPosts).set({ status, ...(status === "draft" ? { scheduledAt: null, approvedAt: null, approvedBy: null } : {}) }).where(eq(s.socialPosts.id, id));
  });
  await audit({ actorUserId: viewer.id, action: `social.${op}`, entityType: "social_post", entityId: id });
  refresh();
}

/** Elle paylaşılan platformu "paylaşıldı" olarak işaretler; isteğe bağlı gönderi bağlantısı. */
export async function markSocialShared(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const id = uuid.parse(fd.get("id"));
    const link = z.string().trim().max(600).refine((v) => !v || /^https:\/\//.test(v), "Bağlantı https:// ile başlamalı.").safeParse(fd.get("permalink") ?? "");
    if (!link.success) return { fieldErrors: { permalink: link.error.issues[0].message } };
    const [row] = await db
      .update(s.socialPublications)
      .set({ status: "published", permalink: link.data || null, publishedAt: new Date(), error: null })
      .where(and(eq(s.socialPublications.id, id), inArray(s.socialPublications.status, ["manual", "failed"])))
      .returning();
    if (!row) return { error: "Kayıt bulunamadı." };
    await audit({ actorUserId: viewer.id, action: "social.manual_shared", entityType: "social_post", entityId: row.postId, metadata: { platform: row.platform } });
    refresh();
    return { ok: true, message: "Paylaşıldı olarak işaretlendi." };
  } catch (e) {
    return fail(e);
  }
}

/** Başarısız platformu hemen yeniden dener. */
export async function retrySocialPublication(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const id = uuid.parse(fd.get("id"));
    const now = new Date();
    const [row] = await db
      .update(s.socialPublications)
      .set({ status: "planned", attempts: 1, nextTryAt: now, error: null, containerId: null })
      .where(and(eq(s.socialPublications.id, id), eq(s.socialPublications.status, "failed")))
      .returning();
    if (!row) return { error: "Bu paylaşım yeniden denenemez." };
    await audit({ actorUserId: viewer.id, action: "social.retry", entityType: "social_post", entityId: row.postId, metadata: { platform: row.platform } });
    await publishDue({ postId: row.postId });
    refresh();
    const [after] = await db.select().from(s.socialPublications).where(eq(s.socialPublications.id, id));
    return after?.status === "published" ? { ok: true, message: "Paylaşıldı." } : after?.error ? { error: after.error } : { ok: true, message: "Platform dosyayı işliyor, birkaç dakika içinde paylaşılacak." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Ayarlar ve hesaplar ─────────────

export async function saveSocialSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const days = fd.getAll("slotDay").map(Number);
    const times = fd.getAll("slotTime").map(String);
    const slots: { day: number; time: string }[] = [];
    for (const [i, day] of days.entries()) {
      const time = times[i];
      if (!time) continue;
      if (!Number.isInteger(day) || day < 1 || day > 7 || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return { error: "Paylaşım saatlerinden biri geçersiz." };
      if (!slots.some((x) => x.day === day && x.time === time)) slots.push({ day, time });
    }
    if (slots.length > 28) return { error: "En fazla 28 paylaşım saati eklenebilir." };
    slots.sort((a, b) => a.day - b.day || a.time.localeCompare(b.time));
    const value = { mode: fd.get("mode") === "otomatik" ? "otomatik" : "onay", slots };
    await db.insert(s.siteContent).values({ key: SOCIAL_SETTINGS_KEY, value, updatedBy: viewer.id }).onConflictDoUpdate({ target: s.siteContent.key, set: { value, updatedBy: viewer.id, updatedAt: new Date() } });
    await audit({ actorUserId: viewer.id, action: "social.settings", entityType: "site_content", entityId: null, metadata: value });
    refresh();
    return { ok: true, message: "Ayarlar kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function saveSocialApp(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = z
      .object({ provider: z.enum(["meta", "google"]), clientId: z.string().trim().min(5, "Uygulama kimliğini girin.").max(200).regex(/^[\w.-]+$/, "Uygulama kimliği geçersiz."), secret: z.string().trim().min(10, "Uygulama anahtarını girin.").max(300) })
      .safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const values = { clientId: p.data.clientId, secretEnc: encrypt(p.data.secret), pendingEnc: null, updatedBy: viewer.id };
    await db.insert(s.socialApps).values({ provider: p.data.provider, ...values }).onConflictDoUpdate({ target: s.socialApps.provider, set: { ...values, updatedAt: new Date() } });
    await audit({ actorUserId: viewer.id, action: "social.app_saved", entityType: "social_app", entityId: null, sensitive: true, metadata: { provider: p.data.provider } });
    refresh();
    return { ok: true, message: "Kaydedildi. Şimdi hesabı bağlayabilirsiniz." };
  } catch (e) {
    return fail(e);
  }
}

/** Facebook girişinden sonra hangi Sayfanın (ve bağlı Instagram'ın) kullanılacağını yönetici seçer. */
export async function chooseMetaPage(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const [app] = await db.select().from(s.socialApps).where(eq(s.socialApps.provider, "meta")).limit(1);
    const pages = app?.pendingEnc ? (JSON.parse(decrypt(app.pendingEnc)) as MetaPage[]) : [];
    const page = pages.find((x) => x.id === fd.get("pageId"));
    if (!page) return { error: "Sayfa bulunamadı. Facebook ile yeniden bağlanın." };
    await saveAccount({ platform: "facebook", displayName: page.name, externalId: page.id, profileUrl: `https://www.facebook.com/${page.id}`, token: page.token, userId: viewer.id });
    if (page.ig) await saveAccount({ platform: "instagram", displayName: `@${page.ig.username}`, externalId: page.ig.id, profileUrl: `https://www.instagram.com/${page.ig.username}/`, token: page.token, userId: viewer.id });
    // Önceki Sayfanın Instagram hesabı, yeni Sayfayla karışmasın
    else await db.delete(s.socialAccounts).where(eq(s.socialAccounts.platform, "instagram"));
    await db.update(s.socialApps).set({ pendingEnc: null }).where(eq(s.socialApps.provider, "meta"));
    await audit({ actorUserId: viewer.id, action: "social.connected", entityType: "social_account", entityId: null, sensitive: true, metadata: { page: page.name, instagram: page.ig?.username ?? null } });
    refresh();
    return { ok: true, message: page.ig ? `${page.name} ve @${page.ig.username} bağlandı.` : `${page.name} bağlandı. Bu Sayfaya bağlı profesyonel bir Instagram hesabı bulunamadı.` };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Buffer ─────────────

/** Buffer anahtarını denetleyip kaydeder ya da kayıtlı anahtarla hesap listesini yeniler. */
export async function saveBufferKey(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const typed = z.string().trim().max(2000).catch("").parse(fd.get("secret") ?? "");
    const [app] = await db.select().from(s.socialApps).where(eq(s.socialApps.provider, "buffer")).limit(1);
    if (!typed && !app) return { fieldErrors: { secret: "Buffer anahtarını yapıştırın." } };
    if (typed && !/^[\x21-\x7e]{10,}$/.test(typed)) return { fieldErrors: { secret: "Anahtar eksik ya da hatalı kopyalanmış." } };
    const key = typed || decrypt(app.secretEnc);
    let channels: BufferChannel[];
    try {
      channels = await bufferChannels(key);
    } catch (e) {
      if (e instanceof ApiError) return { error: e.opts.auth ? "Buffer bu anahtarı kabul etmedi. Yeni bir anahtar oluşturup yapıştırın." : `Buffer yanıtı: ${e.message}` };
      throw e;
    }
    const values = { clientId: "api-key", secretEnc: typed ? encrypt(typed) : app.secretEnc, pendingEnc: encrypt(JSON.stringify(channels)), updatedBy: viewer.id };
    await db.insert(s.socialApps).values({ provider: "buffer", ...values }).onConflictDoUpdate({ target: s.socialApps.provider, set: { ...values, updatedAt: new Date() } });
    if (typed) await audit({ actorUserId: viewer.id, action: "social.app_saved", entityType: "social_app", entityId: null, sensitive: true, metadata: { provider: "buffer" } });
    refresh();
    return channels.length ? { ok: true, message: `${channels.length} hesap bulundu. DüğünOS'a ait olanları seçin.` } : { error: "Anahtar kaydedildi ama Buffer'da bağlı hesap bulunamadı. Önce Buffer'da hesabı bağlayın, sonra listeyi yenileyin." };
  } catch (e) {
    return fail(e);
  }
}

/** Buffer'da başka işletmelerin hesapları da olabilir: hangisinin DüğünOS olduğunu her zaman yönetici seçer. */
export async function chooseBufferChannel(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const [app] = await db.select().from(s.socialApps).where(eq(s.socialApps.provider, "buffer")).limit(1);
    const list = app?.pendingEnc ? (JSON.parse(decrypt(app.pendingEnc)) as BufferChannel[]) : [];
    const c = list.find((x) => x.id === fd.get("channelId"));
    if (!c) return { error: "Hesap bulunamadı. Listeyi yenileyin." };
    if (c.problem) return { error: c.problem };
    await saveAccount({ platform: c.platform, displayName: c.name, externalId: `${BUFFER_PREFIX}${c.id}`, profileUrl: c.url, token: "", orgId: c.orgId, userId: viewer.id });
    await audit({ actorUserId: viewer.id, action: "social.connected", entityType: "social_account", entityId: null, sensitive: true, metadata: { platform: c.platform, name: c.name, via: "buffer" } });
    refresh();
    return { ok: true, message: `${SOCIAL_PLATFORMS[c.platform].label} hesabı ${c.name} bağlandı.` };
  } catch (e) {
    return fail(e);
  }
}

/** Kayıtlı Buffer anahtarını ve onunla bağlı bütün hesapları kaldırır. */
export async function removeBuffer() {
  const { viewer } = await assertAdmin(PERM);
  const rows = await db.select({ platform: s.socialAccounts.platform, externalId: s.socialAccounts.externalId }).from(s.socialAccounts);
  const mine = rows.filter((r) => viaBuffer(r.externalId)).map((r) => r.platform);
  if (mine.length) await db.delete(s.socialAccounts).where(inArray(s.socialAccounts.platform, mine));
  await db.delete(s.socialApps).where(eq(s.socialApps.provider, "buffer"));
  await audit({ actorUserId: viewer.id, action: "social.disconnected", entityType: "social_app", entityId: null, sensitive: true, metadata: { provider: "buffer", platforms: mine } });
  revalidatePath(ROOT, "layout");
}

export async function disconnectSocialAccount(fd: FormData) {
  const { viewer } = await assertAdmin(PERM);
  const platform = z.enum(PLATFORM_KEYS).parse(fd.get("platform"));
  await db.delete(s.socialAccounts).where(eq(s.socialAccounts.platform, platform));
  await audit({ actorUserId: viewer.id, action: "social.disconnected", entityType: "social_account", entityId: null, sensitive: true, metadata: { platform } });
  revalidatePath(ROOT, "layout");
}

export async function testSocialAccount(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await assertAdmin(PERM);
    const r = await checkAccount(z.enum(PLATFORM_KEYS).parse(fd.get("platform")));
    refresh();
    return r.ok ? { ok: true, message: r.message } : { error: r.message };
  } catch (e) {
    return fail(e);
  }
}
