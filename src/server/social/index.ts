import "server-only";
import { and, asc, desc, eq, gt, inArray, isNotNull, isNull, lt, lte, or, sql } from "drizzle-orm";
import { READY_POSTS, type ReadyPost } from "@/content/sosyal";
import { db } from "@/db";
import * as s from "@/db/schema";
import { decrypt, encrypt } from "@/lib/crypto";
import { env } from "@/lib/env";
import { tagCaption } from "@/lib/traffic";
import { SOCIAL_PLATFORMS, SOCIAL_SETTINGS_KEY, captionFor, captionProblems, mediaSrc, nextFreeSlot, parseSocialSettings, trLocalToDate, type SocialMedia, type SocialPlatform } from "@/lib/social";
import { notify } from "@/server/notify";
import { presignRead } from "@/server/storage";
import { X_MAX_IMAGES, bufferAssetsReady, bufferCheck, bufferMetrics, bufferPrepare, bufferPublish, bufferResult, viaBuffer } from "./buffer";
import { fbMetrics, fbPrepare, fbPublish, igContainerStatus, igMetrics, igPrepare, igPublish, metaCheck } from "./meta";
import { type AccountToken, ApiError, type PublishInput, type StepResult } from "./types";
import { googleAccess, ytMetrics, ytPrepare, ytUpload } from "./youtube";

type Post = typeof s.socialPosts.$inferSelect;
type Pub = typeof s.socialPublications.$inferSelect;

export async function getSocialSettings() {
  const [row] = await db.select({ v: s.siteContent.value }).from(s.siteContent).where(eq(s.siteContent.key, SOCIAL_SETTINGS_KEY)).limit(1);
  return parseSocialSettings(row?.v);
}

// ───────────── Hazır içerikler ─────────────

/** Kodla gelen yeni içerik paketlerini taslak olarak ekler. Panelde düzenlenmiş ya da silinmiş (arşiv) olanlara dokunmaz. */
export async function syncReadyPosts(now = new Date(), packs: ReadyPost[] = READY_POSTS): Promise<number> {
  if (!packs.length) return 0;
  const have = new Set((await db.select({ k: s.socialPosts.sourceKey }).from(s.socialPosts).where(isNotNull(s.socialPosts.sourceKey))).map((r) => r.k));
  const fresh = packs.filter((p) => !have.has(p.key));
  if (!fresh.length) return 0;
  const base = Date.now();
  // Paket sırası korunur: ilk içerik listenin en üstünde ve ilk planlanan olur
  const rows = await db
    .insert(s.socialPosts)
    .values(fresh.map((p, i) => ({ sourceKey: p.key, title: p.title, kind: p.kind, captions: p.captions, media: p.media, platforms: p.platforms, aiMedia: p.aiMedia ?? true, createdAt: new Date(base + i) })))
    .onConflictDoNothing()
    .returning({ id: s.socialPosts.id, key: s.socialPosts.sourceKey });
  // Yayın saati belli paketler yalnızca ilk eklenişte planlanır; panelden geri çekilen gönderi yeniden sıraya girmez
  const plans = new Map(fresh.map((p) => [p.key, p.plan]));
  for (const r of rows) {
    const at = trLocalToDate(plans.get(r.key!) ?? "");
    if (at && at > now) await approvePost(r.id, at, null);
  }
  return rows.length;
}

// ───────────── Hesaplar ─────────────

export async function getAccounts() {
  return db.select({ platform: s.socialAccounts.platform, displayName: s.socialAccounts.displayName, externalId: s.socialAccounts.externalId, profileUrl: s.socialAccounts.profileUrl, status: s.socialAccounts.status, lastError: s.socialAccounts.lastError, connectedAt: s.socialAccounts.connectedAt }).from(s.socialAccounts);
}

export async function saveAccount(a: { platform: SocialPlatform; displayName: string; externalId: string; profileUrl: string | null; token: string; refreshToken?: string; orgId?: string; userId: string }) {
  const values = { displayName: a.displayName.slice(0, 200), externalId: a.externalId, profileUrl: a.profileUrl, tokenEnc: encrypt(JSON.stringify({ token: a.token, refreshToken: a.refreshToken, orgId: a.orgId })), status: "connected", lastError: null, connectedBy: a.userId };
  await db.insert(s.socialAccounts).values({ platform: a.platform, ...values }).onConflictDoUpdate({ target: s.socialAccounts.platform, set: { ...values, connectedAt: new Date() } });
  // Hesap bağlanmadan önce onaylanmış, saati gelmemiş gönderiler artık otomatik paylaşılır
  const upcoming = db.select({ id: s.socialPosts.id }).from(s.socialPosts).where(and(eq(s.socialPosts.status, "approved"), gt(s.socialPosts.scheduledAt, new Date())));
  await db.update(s.socialPublications).set({ status: "planned" }).where(and(eq(s.socialPublications.platform, a.platform), eq(s.socialPublications.status, "manual"), inArray(s.socialPublications.postId, upcoming)));
}

async function loadToken(platform: SocialPlatform): Promise<AccountToken | null> {
  const [row] = await db.select().from(s.socialAccounts).where(eq(s.socialAccounts.platform, platform)).limit(1);
  if (!row) return null;
  const t = JSON.parse(decrypt(row.tokenEnc)) as { token: string; refreshToken?: string; orgId?: string };
  if (viaBuffer(row.externalId)) {
    // Buffer anahtarı tek yerde durur; yenilenince bütün hesaplar yeni anahtarı kullanır
    const [app] = await db.select().from(s.socialApps).where(eq(s.socialApps.provider, "buffer")).limit(1);
    return app ? { externalId: row.externalId, token: decrypt(app.secretEnc), orgId: t.orgId } : null;
  }
  if (platform !== "youtube") return { externalId: row.externalId, ...t };
  const [app] = await db.select().from(s.socialApps).where(eq(s.socialApps.provider, "google")).limit(1);
  if (!app || !t.refreshToken) return null;
  return { externalId: row.externalId, token: await googleAccess(app.clientId, decrypt(app.secretEnc), t.refreshToken), refreshToken: t.refreshToken };
}

async function markAccountError(platform: SocialPlatform, message: string) {
  const [prev] = await db.select({ status: s.socialAccounts.status, by: s.socialAccounts.connectedBy }).from(s.socialAccounts).where(eq(s.socialAccounts.platform, platform)).limit(1);
  await db.update(s.socialAccounts).set({ status: "error", lastError: message }).where(eq(s.socialAccounts.platform, platform));
  if (prev?.by && prev.status !== "error")
    await notify(prev.by, { type: "social", title: `${SOCIAL_PLATFORMS[platform].label} hesabı yeniden bağlanmalı`, body: "Platform erişim iznini kabul etmedi. Hesabı yeniden bağlayana kadar bu platformda otomatik paylaşım yapılamaz.", link: "/yonetim/sosyal-medya/hesaplar" }).catch(() => undefined);
}

// ───────────── Onay ve planlama ─────────────

/** Bekleyen ve paylaşılmış gönderilerin dolu saatleri. */
export async function takenSlots(): Promise<Date[]> {
  const rows = await db.select({ at: s.socialPosts.scheduledAt }).from(s.socialPosts).where(and(eq(s.socialPosts.status, "approved"), isNotNull(s.socialPosts.scheduledAt)));
  return rows.map((r) => r.at!);
}

/**
 * Gönderiyi onaylar: her platform için bir paylaşım satırı açılır. Hesabı bağlı olmayan
 * platformlar "elle" olur ve zamanı gelince hatırlatılır. Daha önce paylaşılmış platformlara dokunulmaz.
 */
export async function approvePost(postId: string, scheduledAt: Date, userId: string | null): Promise<{ ok: true; manual: SocialPlatform[] } | { ok: false; message: string }> {
  const [post] = await db.select().from(s.socialPosts).where(eq(s.socialPosts.id, postId)).limit(1);
  if (!post || post.status === "archived") return { ok: false, message: "Gönderi bulunamadı." };
  if (!post.platforms.length) return { ok: false, message: "En az bir platform seçin." };
  const problem = Object.values(captionProblems(post.captions, post.platforms))[0];
  if (problem) return { ok: false, message: problem };
  const connected = new Set((await getAccounts()).filter((a) => a.status === "connected").map((a) => a.platform));
  const manual = post.platforms.filter((p) => !connected.has(p));
  return db.transaction(async (tx) => {
    // Aynı gönderi için eşzamanlı onay/paylaşım sıraya girer
    await tx.select({ id: s.socialPosts.id }).from(s.socialPosts).where(eq(s.socialPosts.id, postId)).for("update");
    const pubs = await tx.select().from(s.socialPublications).where(eq(s.socialPublications.postId, postId)).for("update");
    if (pubs.some((p) => p.status === "sending" || p.status === "processing")) return { ok: false as const, message: "Bu gönderi şu anda paylaşılıyor. Birkaç dakika sonra tekrar deneyin." };
    const done = new Set(pubs.filter((p) => p.status === "published").map((p) => p.platform));
    const drop = pubs.filter((p) => p.status !== "published").map((p) => p.id);
    if (drop.length) await tx.delete(s.socialPublications).where(inArray(s.socialPublications.id, drop));
    const add = post.platforms.filter((p) => !done.has(p));
    if (!add.length) return { ok: false as const, message: "Bu gönderi seçili platformların hepsinde zaten paylaşıldı." };
    await tx.insert(s.socialPublications).values(add.map((platform) => ({ postId, platform, status: manual.includes(platform) ? ("manual" as const) : ("planned" as const), nextTryAt: scheduledAt })));
    await tx.update(s.socialPosts).set({ status: "approved", scheduledAt, approvedBy: userId, approvedAt: new Date() }).where(eq(s.socialPosts.id, postId));
    return { ok: true as const, manual: manual.filter((p) => !done.has(p)) };
  });
}

/** Tam otomatik modda hazır taslakları sıradaki boş saatlere yerleştirir (en fazla 14 gün ilerisi). */
async function autoSchedule(now: Date) {
  const settings = await getSocialSettings();
  if (settings.mode !== "otomatik" || !settings.slots.length) return 0;
  const accounts = await getAccounts();
  if (!accounts.some((a) => a.status === "connected")) return 0;
  const drafts = await db.select({ id: s.socialPosts.id }).from(s.socialPosts).where(and(eq(s.socialPosts.status, "draft"), isNotNull(s.socialPosts.sourceKey))).orderBy(asc(s.socialPosts.createdAt)).limit(10);
  const taken = await takenSlots();
  let n = 0;
  for (const d of drafts) {
    const at = nextFreeSlot(settings.slots, taken, now);
    if (!at || at.getTime() > now.getTime() + 14 * 86_400_000) break;
    const r = await approvePost(d.id, at, null);
    if (r.ok) {
      taken.push(at);
      n++;
    }
  }
  return n;
}

// ───────────── Paylaşım motoru ─────────────

async function publicUrl(m: { url?: string; assetId?: string }): Promise<string> {
  if (m.url) return `${env.APP_URL.replace(/\/$/, "")}${m.url}`;
  const [a] = await db.select({ key: s.mediaAssets.storageKey }).from(s.mediaAssets).where(and(eq(s.mediaAssets.id, m.assetId ?? ""), isNull(s.mediaAssets.deletedAt))).limit(1);
  if (!a) throw new ApiError("Görsel ya da video dosyası bulunamadı.", { rejected: true });
  // /api yolu robots.txt'de kapalıdır; platformlar dosyayı depolamadaki imzalı adresten alır
  return (await presignRead(a.key)) ?? `${env.APP_URL}${mediaSrc(m)}`;
}

async function toInput(post: Post, platform: SocialPlatform): Promise<PublishInput> {
  const media = await Promise.all(post.media.map(async (m: SocialMedia) => ({ url: await publicUrl(m), alt: m.alt, coverUrl: m.cover ? await publicUrl(m.cover) : undefined })));
  return { kind: post.kind, title: post.captions.youtubeTitle || post.title, caption: tagCaption(captionFor(post.captions, platform), platform, post.id, SOCIAL_PLATFORMS[platform].captionMax), media, aiMedia: post.aiMedia };
}

const MAX_ATTEMPTS = 5;
const STALE_MS = 24 * 3600_000;
const LEASE_MS = 10 * 60_000;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
export const UNKNOWN_RESULT = "Paylaşım sonucu doğrulanamadı. Çift paylaşım olmaması için otomatik tekrarlanmadı; hesabı kontrol edip gerekiyorsa yeniden deneyin.";

/** Bildirimin gideceği yönetici: onaylayan; otomatik onaylandıysa hesabı bağlayan. */
async function responsible(approvedBy: string | null): Promise<string | null> {
  if (approvedBy) return approvedBy;
  const [a] = await db.select({ by: s.socialAccounts.connectedBy }).from(s.socialAccounts).where(isNotNull(s.socialAccounts.connectedBy)).limit(1);
  return a?.by ?? null;
}

/** Yarım kalan Buffer işinin izi: "asset" dosyaları aktarılıyor, "post" gönderi Buffer'a verildi ve sonucu bekleniyor. */
const BUFFER_WAIT_MS = 2 * 3600_000;
const trace = (step: "asset" | "post", id: string) => `${step}|${id}|${Date.now()}`;
function readTrace(v: string | null) {
  const [step, id, at] = v?.split("|") ?? [];
  return (step === "asset" || step === "post") && id && at ? { step, id, late: Date.now() - Number(at) > BUFFER_WAIT_MS } : null;
}

/** Platformun günlük gönderi sınırı (YouTube'da Buffer üzerinden günde 1): son paylaşımdan bir gün sonra yeniden denenir. */
const DAILY_LIMIT = /maximum number of posts\b.*\bday\b/i;
async function afterDailyLimit(platform: SocialPlatform): Promise<Date> {
  const [last] = await db.select({ at: s.socialPublications.publishedAt }).from(s.socialPublications).where(and(eq(s.socialPublications.platform, platform), isNotNull(s.socialPublications.publishedAt))).orderBy(desc(s.socialPublications.publishedAt)).limit(1);
  const next = (last?.at?.getTime() ?? 0) + 24 * 3600_000 + 10 * 60_000;
  return new Date(next > Date.now() ? next : Date.now() + 6 * 3600_000);
}

const setPub = (id: string, v: Partial<Pub>) => db.update(s.socialPublications).set(v).where(eq(s.socialPublications.id, id));

/**
 * Tek bir platforma paylaşım. İki aşamalıdır: hazırlık (tekrar denenebilir) ve geri alınamaz "yayınla" çağrısı.
 * Yayınla çağrısından hemen önce durum "sending" yapılır; süreç o anda kesilirse gönderi ASLA kendiliğinden
 * tekrarlanmaz (çift paylaşım yerine yöneticiye sorulur).
 */
async function runPublication(pub: Pub, post: Post, pollMs: number) {
  const { platform } = pub;
  let sending = false;
  /** Buffer gönderiyi aldıktan sonra hiçbir hata yeni bir gönderi açmaz; yalnızca sonuç yeniden sorulur. */
  let handedOver = readTrace(pub.containerId)?.step === "post";
  const beginSend = async () => {
    await setPub(pub.id, { status: "sending" });
    sending = true;
  };
  try {
    const account = await loadToken(platform);
    if (!account) throw new ApiError("Hesap bağlı değil.", { auth: true });
    const input = await toInput(post, platform);
    let result: StepResult;
    let note: string | null = null;
    if (viaBuffer(account.externalId)) {
      const wait = () => setPub(pub.id, { status: "processing", nextTryAt: new Date(Date.now() + 60_000), attempts: pub.attempts });
      const t = readTrace(pub.containerId);
      let postId = t?.step === "post" ? t.id : null;
      if (!postId) {
        let assets = t?.step === "asset" ? [t.id] : null;
        if (!assets) {
          assets = await bufferPrepare(account, platform, input);
          // Tek dosya (video) uzun sürebilir: kimliği saklanır, sonraki turda yeniden aktarılmaz
          if (assets.length === 1) await setPub(pub.id, { status: "processing", containerId: trace("asset", assets[0]) });
        }
        let ready = await bufferAssetsReady(account, assets);
        for (let i = 0; i < 4 && !ready; i++) {
          await sleep(pollMs);
          ready = await bufferAssetsReady(account, assets);
        }
        if (!ready) {
          if (t?.late) throw new ApiError("Buffer dosyayı zamanında işleyemedi.", { rejected: true });
          return void (await wait());
        }
        await beginSend();
        postId = await bufferPublish(account, platform, input, assets);
        handedOver = true;
        await setPub(pub.id, { status: "processing", containerId: trace("post", postId) });
      }
      let r = await bufferResult(account, postId);
      for (let i = 0; i < 4 && r.state === "bekliyor"; i++) {
        await sleep(pollMs);
        r = await bufferResult(account, postId);
      }
      if (r.state === "bekliyor") {
        if (t?.step === "post" && t.late) throw new ApiError(UNKNOWN_RESULT);
        return void (await wait());
      }
      if (r.state === "hata") {
        handedOver = false;
        throw new ApiError(r.message, { rejected: true });
      }
      result = { externalId: postId, permalink: r.permalink };
      if (platform === "x" && input.media.length > X_MAX_IMAGES) note = `X en fazla ${X_MAX_IMAGES} görsel kabul eder; ilk ${X_MAX_IMAGES} görsel paylaşıldı.`;
    } else if (platform === "instagram") {
      let container = pub.containerId;
      if (!container) {
        container = await igPrepare(account, input);
        await setPub(pub.id, { status: "processing", containerId: container });
      }
      let st = await igContainerStatus(account, container);
      for (let i = 0; i < 4 && st.status_code === "IN_PROGRESS"; i++) {
        await sleep(pollMs);
        st = await igContainerStatus(account, container);
      }
      if (st.status_code === "IN_PROGRESS") {
        await setPub(pub.id, { nextTryAt: new Date(Date.now() + 60_000), attempts: pub.attempts });
        return;
      }
      if (st.status_code !== "FINISHED") {
        await setPub(pub.id, { containerId: null });
        throw new ApiError(`Instagram dosyayı işleyemedi (${st.status || st.status_code}).`.slice(0, 500), { rejected: true });
      }
      await beginSend();
      result = await igPublish(account, container);
    } else if (platform === "facebook") {
      const prepared = await fbPrepare(account, input);
      await beginSend();
      result = await fbPublish(account, input, prepared);
    } else if (platform === "youtube") {
      const session = await ytPrepare(account, input);
      await beginSend();
      const r = await ytUpload(session, input);
      result = r;
      if (r.private) note = "YouTube videoyu gizli olarak kaydetti. YouTube Studio'dan herkese açık yapın.";
    } else return;
    await setPub(pub.id, { status: "published", externalId: result.externalId, permalink: result.permalink, publishedAt: new Date(), error: note, containerId: null });
  } catch (e) {
    const err = e instanceof ApiError ? e : new ApiError("Beklenmeyen bir hata oluştu.");
    if (!(e instanceof ApiError)) console.error("[sosyal] paylaşım hatası", platform, e instanceof Error ? e.message : e);
    if (err.opts.auth) await markAccountError(platform, err.message);
    // Yayınla çağrısı açıkça reddedilmediyse sonuç belirsizdir
    const unknown = handedOver || (sending && !err.opts.rejected);
    if (handedOver && err.opts.transient) {
      const [now] = await db.select({ c: s.socialPublications.containerId }).from(s.socialPublications).where(eq(s.socialPublications.id, pub.id));
      if (!readTrace(now?.c ?? null)?.late) return void (await setPub(pub.id, { status: "processing", nextTryAt: new Date(Date.now() + 5 * 60_000), attempts: pub.attempts }));
    }
    if (!unknown && DAILY_LIMIT.test(err.message)) {
      const at = await afterDailyLimit(platform);
      const when = new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }).format(at);
      return void (await setPub(pub.id, { status: "planned", containerId: null, nextTryAt: at, error: `${SOCIAL_PLATFORMS[platform].label} bugünkü paylaşım sınırına ulaştı. ${when} sonrasında kendiliğinden yeniden denenecek.` }));
    }
    if (!unknown && err.opts.transient && pub.attempts + 1 < MAX_ATTEMPTS) {
      await setPub(pub.id, { status: "planned", error: err.message, nextTryAt: new Date(Date.now() + 5 * 60_000 * 2 ** pub.attempts) });
      return;
    }
    const message = unknown ? UNKNOWN_RESULT : err.message;
    await setPub(pub.id, { status: "failed", error: message });
    const to = await responsible(post.approvedBy);
    if (to) await notify(to, { type: "social", title: `${SOCIAL_PLATFORMS[platform].label} paylaşımı yapılamadı`, body: `"${post.title}": ${message}`, link: `/yonetim/sosyal-medya/${post.id}` }).catch(() => undefined);
  }
}

/** Zamanı gelen paylaşımları yapar. Birden çok kez aynı anda çalışsa da her paylaşımı yalnızca biri üstlenir. */
export async function publishDue(opts: { now?: Date; postId?: string; limit?: number; pollMs?: number } = {}) {
  const now = opts.now ?? new Date();
  const only = opts.postId ? eq(s.socialPublications.postId, opts.postId) : undefined;

  // Yayınla çağrısı sırasında kesilmiş süreçler
  await db.update(s.socialPublications).set({ status: "failed", error: UNKNOWN_RESULT }).where(and(eq(s.socialPublications.status, "sending"), lt(s.socialPublications.nextTryAt, now)));

  const due = await db
    .select({ pub: s.socialPublications, post: s.socialPosts })
    .from(s.socialPublications)
    .innerJoin(s.socialPosts, eq(s.socialPosts.id, s.socialPublications.postId))
    .where(and(eq(s.socialPosts.status, "approved"), lte(s.socialPosts.scheduledAt, now), inArray(s.socialPublications.status, ["planned", "processing"]), lte(s.socialPublications.nextTryAt, now), only))
    .orderBy(asc(s.socialPosts.scheduledAt))
    .limit(opts.limit ?? 4);

  let done = 0;
  for (const { pub, post } of due) {
    if (pub.attempts === 0 && now.getTime() - post.scheduledAt!.getTime() > STALE_MS) {
      await setPub(pub.id, { status: "failed", error: "Paylaşım saati 24 saatten fazla geçti. Yeniden planlayın." });
      continue;
    }
    // Üstlenme: nextTryAt ileri alınır; başka bir süreç aynı satırı alamaz
    const [claimed] = await db
      .update(s.socialPublications)
      .set({ nextTryAt: new Date(Date.now() + LEASE_MS), attempts: sql`${s.socialPublications.attempts} + 1` })
      .where(and(eq(s.socialPublications.id, pub.id), eq(s.socialPublications.status, pub.status), eq(s.socialPublications.attempts, pub.attempts), lte(s.socialPublications.nextTryAt, now)))
      .returning({ id: s.socialPublications.id });
    if (!claimed) continue;
    await runPublication(pub, post, opts.pollMs ?? 5000);
    done++;
  }
  return done;
}

/** Elle paylaşılacak gönderilerin zamanı gelince onaylayan yöneticiye tek bir hatırlatma gönderir. */
async function remindManual(now: Date) {
  const rows = await db
    .select({ id: s.socialPublications.id, platform: s.socialPublications.platform, postId: s.socialPosts.id, title: s.socialPosts.title, by: s.socialPosts.approvedBy })
    .from(s.socialPublications)
    .innerJoin(s.socialPosts, eq(s.socialPosts.id, s.socialPublications.postId))
    .where(and(eq(s.socialPosts.status, "approved"), eq(s.socialPublications.status, "manual"), isNull(s.socialPublications.remindedAt), lte(s.socialPosts.scheduledAt, now)))
    .limit(30);
  const byPost = new Map<string, typeof rows>();
  for (const r of rows) byPost.set(r.postId, [...(byPost.get(r.postId) ?? []), r]);
  for (const list of byPost.values()) {
    await db.update(s.socialPublications).set({ remindedAt: now }).where(inArray(s.socialPublications.id, list.map((r) => r.id)));
    const { title, postId } = list[0];
    const by = await responsible(list[0].by);
    const names = list.map((r) => SOCIAL_PLATFORMS[r.platform].label).join(", ");
    if (by) await notify(by, { type: "social", title: `Paylaşım zamanı: ${names}`, body: `"${title}" gönderisini ${names} için paylaşma zamanı geldi. Dosyayı indirip metni kopyalayabilirsiniz.`, link: `/yonetim/sosyal-medya/${postId}` }).catch(() => undefined);
  }
  return byPost.size;
}

/** Son 30 günde paylaşılanların beğeni, yorum ve izlenme sayılarını günde bir yeniler. */
async function refreshMetrics(now: Date) {
  const rows = await db
    .select()
    .from(s.socialPublications)
    .where(and(eq(s.socialPublications.status, "published"), isNotNull(s.socialPublications.externalId), sql`${s.socialPublications.publishedAt} > now() - interval '30 days'`, or(isNull(s.socialPublications.metricsAt), lt(s.socialPublications.metricsAt, new Date(now.getTime() - 20 * 3600_000)))))
    .orderBy(asc(s.socialPublications.metricsAt))
    .limit(6);
  const tokens = new Map<SocialPlatform, AccountToken | null>();
  for (const r of rows) {
    try {
      if (!tokens.has(r.platform)) tokens.set(r.platform, await loadToken(r.platform).catch(() => null));
      const a = tokens.get(r.platform);
      if (!a) continue;
      const m = viaBuffer(a.externalId) ? await bufferMetrics(a, r.externalId!) : r.platform === "instagram" ? await igMetrics(a, r.externalId!) : r.platform === "facebook" ? await fbMetrics(a, r.externalId!) : await ytMetrics(a, r.externalId!);
      await setPub(r.id, { metrics: m, metricsAt: now });
    } catch {
      await setPub(r.id, { metricsAt: now });
    }
  }
}

/** Bağlantının hâlâ geçerli olduğunu denetler (panelde "Bağlantıyı sına"). */
export async function checkAccount(platform: SocialPlatform): Promise<{ ok: boolean; message: string }> {
  try {
    const a = await loadToken(platform);
    if (!a) return { ok: false, message: "Hesap bağlı değil." };
    if (viaBuffer(a.externalId)) await bufferCheck(a);
    else if (platform !== "youtube") await metaCheck(a);
    await db.update(s.socialAccounts).set({ status: "connected", lastError: null }).where(eq(s.socialAccounts.platform, platform));
    return { ok: true, message: "Bağlantı çalışıyor." };
  } catch (e) {
    const err = e instanceof ApiError ? e : null;
    if (err?.opts.auth) await markAccountError(platform, err.message);
    return { ok: false, message: err?.message ?? "Bağlantı sınanamadı." };
  }
}

/** Zamanlayıcının (5 dakikada bir) yaptığı işlerin tamamı. */
export async function runSocialCron(now = new Date()) {
  const added = await syncReadyPosts(now);
  const planned = await autoSchedule(now);
  const published = await publishDue({ now });
  const reminded = await remindManual(now);
  await refreshMetrics(now);
  return { added, planned, published, reminded };
}
