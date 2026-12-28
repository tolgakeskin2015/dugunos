import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { signedCronRequest } from "../../cloudflare/cron";
import { POST as cronRoute } from "@/app/api/v1/sosyal/cron/route";
import { READY_POSTS } from "@/content/sosyal";
import { encrypt } from "@/lib/crypto";
import { chooseBufferChannel, chooseMetaPage, createSocialPost, markSocialShared, quickApproveSocialPost, removeBuffer, retrySocialPublication, saveBufferKey, saveSocialApp, saveSocialSettings, setSocialPostStatus, updateSocialPost } from "@/server/actions/social";
import { UNKNOWN_RESULT, approvePost, publishDue, runSocialCron, saveAccount, syncReadyPosts } from "@/server/social";
import type { SocialPlatform } from "@/lib/social";
import { and, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function adminWithRole(key: string) {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, key));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u.id;
}

/** Platform API'lerinin taklidi: çağrılar kaydedilir, yanıtlar sırayla değiştirilebilir. */
type Call = { url: string; method: string; body: URLSearchParams | null; json?: { query?: string; url?: string; variables?: { input: Record<string, unknown> } } };
let calls: Call[];
let override: (c: Call) => Response | Error | undefined;
const json = (b: unknown, status = 200, headers = {}) => new Response(JSON.stringify(b), { status, headers: { "Content-Type": "application/json", ...headers } });
function respond(c: Call): Response {
  if (c.url.includes("/media_publish")) return json({ id: "ig-post" });
  if (c.url.includes("status_code")) return json({ status_code: "FINISHED" });
  if (/\/ig1\/media$/.test(c.url)) return json({ id: `kap-${calls.length}` });
  if (c.url.includes("permalink_url")) return json({ permalink_url: "/fb/1" });
  if (c.url.includes("permalink")) return json({ permalink: "https://www.instagram.com/p/abc/" });
  if (/\/fb1\/(photos|feed|videos)$/.test(c.url)) return json({ id: "fb-post" });
  if (c.url.includes("oauth2.googleapis.com")) return json({ access_token: "taze" });
  if (c.url.includes("/upload/youtube")) return c.method === "POST" ? json({}, 200, { location: "https://www.googleapis.com/upload/youtube/v3/videos?upload_id=1" }) : json({ id: "yt1", status: { privacyStatus: "public" } });
  if (c.url.endsWith(".mp4")) return new Response("video");
  return json({});
}
const count = (re: RegExp) => calls.filter((c) => c.method === "POST" && re.test(c.url)).length;

let adminId: string;
const past = () => new Date(Date.now() - 60_000);

async function makePost(platforms: SocialPlatform[], kind: "image" | "carousel" | "video" = "image") {
  const media = kind === "video" ? [{ type: "video" as const, url: "/sosyal/hazir/2026-12-davetiye-video/video.mp4", cover: { url: "/sosyal/hazir/x/kapak.jpg" } }] : Array.from({ length: kind === "carousel" ? 3 : 1 }, (_, i) => ({ type: "image" as const, url: `/sosyal/hazir/x/${i + 1}.jpg`, alt: "açıklama" }));
  const [p] = await db.insert(s.socialPosts).values({ title: "Deneme gönderisi", kind, captions: { ortak: "Merhaba #düğün" }, media, platforms }).returning();
  return p.id;
}
const pubsOf = (postId: string) => db.select().from(s.socialPublications).where(eq(s.socialPublications.postId, postId));
const pubOf = async (postId: string, platform: SocialPlatform) => (await db.select().from(s.socialPublications).where(and(eq(s.socialPublications.postId, postId), eq(s.socialPublications.platform, platform))))[0];
const publish = (postId?: string) => publishDue({ postId, pollMs: 0 });

describe("sosyal medya merkezi", () => {
  beforeAll(async () => {
    adminId = await adminWithRole("super_admin");
  });
  beforeEach(async () => {
    await db.delete(s.socialPosts);
    await db.delete(s.socialAccounts);
    await db.delete(s.socialApps);
    await db.delete(s.siteContent).where(eq(s.siteContent.key, "social.settings"));
    await saveAccount({ platform: "instagram", displayName: "@dugunos", externalId: "ig1", profileUrl: null, token: "gizli-anahtar", userId: adminId });
    await saveAccount({ platform: "facebook", displayName: "DüğünOS", externalId: "fb1", profileUrl: null, token: "gizli-anahtar", userId: adminId });
    calls = [];
    override = () => undefined;
    vi.stubGlobal("fetch", async (url: string | URL, init: RequestInit = {}) => {
      const c: Call = { url: String(url), method: init.method ?? "GET", body: init.body instanceof URLSearchParams ? init.body : null, json: typeof init.body === "string" ? JSON.parse(init.body) : undefined };
      calls.push(c);
      const o = override(c);
      if (o instanceof Error) throw o;
      return o ?? respond(c);
    });
    await loginAs(adminId);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("yetkisiz kullanıcı ve ilgisiz yönetici hiçbir işlem yapamaz; içerik editörü yapabilir", async () => {
    const id = await makePost(["instagram"]);
    await loginAs((await createUser("couple")).id);
    expect((await quickApproveSocialPost(undefined, form({ id })))?.error).toBeTruthy();
    await loginAs(await adminWithRole("support_agent").catch(() => createUser("admin").then((u) => u.id)));
    expect((await quickApproveSocialPost(undefined, form({ id })))?.error).toBeTruthy();
    expect(await pubsOf(id)).toHaveLength(0);
    await loginAs(await adminWithRole("content_editor"));
    expect((await quickApproveSocialPost(undefined, form({ id })))?.ok).toBe(true);
    expect((await pubOf(id, "instagram")).status).toBe("planned");
  });

  it("erişim anahtarı veritabanında açık yazılmaz", async () => {
    const [a] = await db.select().from(s.socialAccounts).where(eq(s.socialAccounts.platform, "instagram"));
    expect(a.tokenEnc).not.toContain("gizli-anahtar");
    await saveSocialApp(undefined, form({ provider: "meta", clientId: "1234567", secret: "uygulama-sirri-1" }));
    const [app] = await db.select().from(s.socialApps);
    expect(app.secretEnc).not.toContain("uygulama-sirri");
  });

  it("onaylanmamış ya da saati gelmemiş gönderi paylaşılmaz", async () => {
    const draft = await makePost(["instagram"]);
    const later = await makePost(["instagram"]);
    await approvePost(later, new Date(Date.now() + 3600_000), adminId);
    await publish();
    expect(calls).toHaveLength(0);
    expect(await pubsOf(draft)).toHaveLength(0);
    expect((await pubOf(later, "instagram")).status).toBe("planned");
  });

  it("Instagram ve Facebook'ta paylaşır, TikTok'u elle bırakır, ikinci çalışmada tekrar paylaşmaz", async () => {
    const id = await makePost(["instagram", "facebook", "tiktok"], "carousel");
    const r = await approvePost(id, past(), adminId);
    expect(r).toMatchObject({ ok: true, manual: ["tiktok"] });
    await Promise.all([publish(), publish()]);
    await publish();
    expect(count(/media_publish/)).toBe(1);
    expect(count(/fb1\/feed/)).toBe(1);
    expect(calls.find((c) => c.body?.get("media_type") === "CAROUSEL")?.body?.get("children")?.split(",")).toHaveLength(3);
    expect(await pubOf(id, "instagram")).toMatchObject({ status: "published", permalink: "https://www.instagram.com/p/abc/" });
    expect(await pubOf(id, "facebook")).toMatchObject({ status: "published", permalink: "https://www.facebook.com/fb/1" });
    const tk = await pubOf(id, "tiktok");
    expect(tk.status).toBe("manual");
    expect((await markSocialShared(undefined, form({ id: tk.id, permalink: "http://kotu" })))?.fieldErrors?.permalink).toBeTruthy();
    expect((await markSocialShared(undefined, form({ id: tk.id, permalink: "https://www.tiktok.com/@dugunos/1" })))?.ok).toBe(true);
    // Yeniden onay yayımlananları tekrar paylaşmaz
    expect((await approvePost(id, past(), adminId)).ok).toBe(false);
  });

  it("yayınla çağrısının sonucu bilinmiyorsa kendiliğinden tekrarlamaz; yönetici isterse yeniden dener", async () => {
    const id = await makePost(["instagram"]);
    await approvePost(id, past(), adminId);
    override = (c) => (c.url.includes("media_publish") ? new Error("bağlantı koptu") : undefined);
    await publish(id);
    const p = await pubOf(id, "instagram");
    expect(p).toMatchObject({ status: "failed", error: UNKNOWN_RESULT });
    override = () => undefined;
    await publish(id);
    expect(count(/media_publish/)).toBe(1);
    expect(await db.select().from(s.notifications).where(and(eq(s.notifications.userId, adminId), eq(s.notifications.link, `/yonetim/sosyal-medya/${id}`)))).toHaveLength(1);
    expect((await retrySocialPublication(undefined, form({ id: p.id })))?.ok).toBe(true);
    expect((await pubOf(id, "instagram")).status).toBe("published");
  });

  it("yayınlama sırasında kesilen süreç başarısız sayılır, tekrar paylaşılmaz", async () => {
    const id = await makePost(["facebook"]);
    await approvePost(id, past(), adminId);
    await db.update(s.socialPublications).set({ status: "sending", nextTryAt: past() }).where(eq(s.socialPublications.postId, id));
    await publish(id);
    expect(count(/fb1/)).toBe(0);
    expect((await pubOf(id, "facebook")).error).toBe(UNKNOWN_RESULT);
  });

  it("geçici hata sonra yeniden denenir; kesin ret denenmez; süresi dolmuş anahtar hesabı işaretler", async () => {
    const id = await makePost(["instagram"]);
    await approvePost(id, past(), adminId);
    override = (c) => (/ig1\/media$/.test(c.url) ? json({ error: { message: "Geçici", code: 2 } }, 500) : undefined);
    await publish(id);
    let p = await pubOf(id, "instagram");
    expect(p).toMatchObject({ status: "planned", attempts: 1 });
    expect(p.nextTryAt.getTime()).toBeGreaterThan(Date.now());
    override = (c) => (/ig1\/media$/.test(c.url) ? json({ error: { message: "Görsel oranı uygun değil", code: 36003 } }, 400) : undefined);
    await db.update(s.socialPublications).set({ nextTryAt: past() }).where(eq(s.socialPublications.id, p.id));
    await publish(id);
    p = await pubOf(id, "instagram");
    expect(p).toMatchObject({ status: "failed", error: "Görsel oranı uygun değil" });

    const other = await makePost(["facebook"]);
    await approvePost(other, past(), adminId);
    override = (c) => (/fb1/.test(c.url) ? json({ error: { message: "Oturum geçersiz", code: 190 } }, 400) : undefined);
    await publish(other);
    const [acc] = await db.select().from(s.socialAccounts).where(eq(s.socialAccounts.platform, "facebook"));
    expect(acc.status).toBe("error");
  });

  it("Instagram videoyu işlerken bekler, hazır olunca aynı kapsayıcıyla yayınlar", async () => {
    const id = await makePost(["instagram"], "video");
    await approvePost(id, past(), adminId);
    override = (c) => (c.url.includes("status_code") ? json({ status_code: "IN_PROGRESS" }) : undefined);
    await publish(id);
    expect((await pubOf(id, "instagram")).status).toBe("processing");
    expect((await updateSocialPost(undefined, form({ id, title: "Yeni ad", ortak: "x", platforms: ["instagram"] })))?.error).toMatch(/paylaşılıyor/);
    override = () => undefined;
    await db.update(s.socialPublications).set({ nextTryAt: past() }).where(eq(s.socialPublications.postId, id));
    await publish(id);
    expect((await pubOf(id, "instagram")).status).toBe("published");
    expect(count(/ig1\/media$/)).toBe(1);
  });

  it("YouTube'a yükler; gizli kaydedilirse uyarır", async () => {
    await saveSocialApp(undefined, form({ provider: "google", clientId: "abc.apps", secret: "google-sirri-12" }));
    await saveAccount({ platform: "youtube", displayName: "DüğünOS", externalId: "UC1", profileUrl: null, token: "", refreshToken: "yenile", userId: adminId });
    const id = await makePost(["youtube"], "video");
    await approvePost(id, past(), adminId);
    override = (c) => (c.method === "PUT" ? json({ id: "yt1", status: { privacyStatus: "private" } }) : undefined);
    await publish(id);
    const p = await pubOf(id, "youtube");
    expect(p).toMatchObject({ status: "published", permalink: "https://www.youtube.com/watch?v=yt1" });
    expect(p.error).toMatch(/gizli/);
  });

  it("bir günden eski plan kendiliğinden paylaşılmaz", async () => {
    const id = await makePost(["facebook"]);
    await approvePost(id, new Date(Date.now() - 30 * 3600_000), adminId);
    await publish(id);
    expect(calls).toHaveLength(0);
    expect((await pubOf(id, "facebook")).error).toMatch(/24 saat/);
  });

  it("hazır içerikler bir kez taslak olur; arşivlenen geri gelmez", async () => {
    expect(await syncReadyPosts()).toBe(READY_POSTS.length);
    const [first] = await db.select().from(s.socialPosts).where(eq(s.socialPosts.sourceKey, READY_POSTS[0].key));
    expect(first.status).toBe("draft");
    await setSocialPostStatus(form({ id: first.id, op: "arsivle" }));
    expect(await syncReadyPosts()).toBe(0);
    expect((await approvePost(first.id, past(), adminId)).ok).toBe(false);
  });

  it("yayın saati belli paket o saate bir kez yerleşir; geçmiş saatli ve saatsiz paket taslak kalır", async () => {
    const pack = (key: string, plan?: string) => ({ ...READY_POSTS[0], key, platforms: ["instagram" as const], plan });
    const packs = [pack("saatli", "2027-03-05T20:30"), pack("gecmis", "2027-02-01T20:30"), pack("saatsiz")];
    const now = new Date("2027-03-01T09:00:00Z");
    expect(await syncReadyPosts(now, packs)).toBe(3);
    const get = async (k: string) => (await db.select().from(s.socialPosts).where(eq(s.socialPosts.sourceKey, k)))[0];
    const planned = await get("saatli");
    expect(planned).toMatchObject({ status: "approved", scheduledAt: new Date("2027-03-05T17:30:00Z") });
    expect((await pubOf(planned.id, "instagram")).status).toBe("planned");
    expect((await get("gecmis")).status).toBe("draft");
    expect((await get("saatsiz")).status).toBe("draft");
    // Panelden geri çekilen gönderi yeniden planlanmaz
    await setSocialPostStatus(form({ id: planned.id, op: "geri-al" }));
    expect((await get("saatli")).status).toBe("draft");
    expect(await syncReadyPosts(now, packs)).toBe(0);
    expect((await get("saatli")).status).toBe("draft");
  });

  it("onay modunda taslaklar bekler, otomatik modda sıradaki saatlere yerleşir", async () => {
    await runSocialCron();
    const timed = new Set(READY_POSTS.filter((p) => p.plan).map((p) => p.key));
    expect((await db.select().from(s.socialPosts).where(eq(s.socialPosts.status, "approved"))).filter((p) => !timed.has(p.sourceKey!))).toHaveLength(0);
    expect((await saveSocialSettings(undefined, form({ mode: "otomatik", slotDay: ["1", "4"], slotTime: ["20:30", "12:00"] })))?.ok).toBe(true);
    const r = await runSocialCron();
    expect(r.planned).toBeGreaterThan(1);
    const rows = await db.select().from(s.socialPosts).where(eq(s.socialPosts.status, "approved"));
    expect(new Set(rows.map((x) => x.scheduledAt!.getTime())).size).toBe(rows.length);
    expect(rows.every((x) => x.scheduledAt!.getTime() < Date.now() + 14 * 86_400_000)).toBe(true);
  });

  it("elle paylaşım zamanı bir kez hatırlatılır", async () => {
    const id = await makePost(["tiktok", "x"]);
    await approvePost(id, past(), adminId);
    await runSocialCron();
    await runSocialCron();
    const n = await db.select().from(s.notifications).where(and(eq(s.notifications.userId, adminId), eq(s.notifications.link, `/yonetim/sosyal-medya/${id}`)));
    expect(n).toHaveLength(1);
    expect(n[0].title).toContain("TikTok, X");
  });

  it("hangi Sayfanın bağlanacağını yönetici seçer; Instagram'sız Sayfa eski Instagram bağlantısını bırakmaz", async () => {
    await db.insert(s.socialApps).values({ provider: "meta", clientId: "1", secretEnc: encrypt("x"), pendingEnc: encrypt(JSON.stringify([{ id: "p1", name: "Başka işletme", token: "t1", ig: null }, { id: "p2", name: "DüğünOS", token: "t2", ig: { id: "i2", username: "dugunoscom" } }])) });
    expect((await chooseMetaPage(undefined, form({ pageId: "yok" })))?.error).toBeTruthy();
    await chooseMetaPage(undefined, form({ pageId: "p2" }));
    const accounts = await db.select().from(s.socialAccounts);
    expect(accounts.map((a) => a.externalId).sort()).toEqual(["i2", "p2"]);
    expect((await db.select().from(s.socialApps))[0].pendingEnc).toBeNull();
  });

  it("hesap bağlanmadan önce onaylanan ileri tarihli gönderi, hesap bağlanınca otomatiğe döner", async () => {
    await db.delete(s.socialAccounts);
    const next = await makePost(["instagram", "tiktok"]);
    const old = await makePost(["instagram"]);
    await approvePost(next, new Date(Date.now() + 3600_000), adminId);
    await approvePost(old, past(), adminId);
    expect((await pubOf(next, "instagram")).status).toBe("manual");
    await saveAccount({ platform: "instagram", displayName: "@dugunos", externalId: "ig1", profileUrl: null, token: "t", userId: adminId });
    expect((await pubOf(next, "instagram")).status).toBe("planned");
    expect((await pubOf(next, "tiktok")).status).toBe("manual");
    expect((await pubOf(old, "instagram")).status).toBe("manual");
  });

  describe("Buffer üzerinden", () => {
    let postStatus: Record<string, unknown>;
    let create: () => Response | Error;
    const CHANNELS = [
      { id: "k1", name: "dugunos", displayName: "DüğünOS", service: "instagram", type: "business", externalLink: "https://www.instagram.com/dugunos", isDisconnected: false, isLocked: false },
      { id: "k2", name: "baskaisletme", displayName: null, service: "instagram", type: "business", externalLink: null, isDisconnected: false, isLocked: false },
      { id: "k3", name: "kisisel", displayName: null, service: "instagram", type: "profile", externalLink: null, isDisconnected: false, isLocked: false },
      { id: "k4", name: "dugunos", displayName: null, service: "twitter", type: "profile", externalLink: null, isDisconnected: false, isLocked: false },
      { id: "k6", name: "dugunos", displayName: "DüğünOS", service: "youtube", type: "channel", externalLink: null, isDisconnected: false, isLocked: false },
      { id: "k7", name: "dugunos", displayName: null, service: "tiktok", type: "business", externalLink: null, isDisconnected: false, isLocked: false },
      { id: "k5", name: "sayfa", displayName: null, service: "linkedin", type: "page", externalLink: null, isDisconnected: false, isLocked: false },
    ];
    const creates = () => calls.filter((c) => c.json?.query?.includes("createPost("));
    const uploads = () => calls.filter((c) => c.url.includes("uploads.buffer.com"));
    const rewind = (postId: string) => db.update(s.socialPublications).set({ nextTryAt: past() }).where(eq(s.socialPublications.postId, postId));
    beforeEach(async () => {
      await db.delete(s.socialAccounts);
      postStatus = { status: "sent", externalLink: "https://www.instagram.com/p/buf/", error: null, metrics: [{ type: "likes", value: 7 }, { type: "views", value: 90 }] };
      create = () => json({ data: { createPost: { post: { id: "bp1" } } } });
      override = (c) => {
        const q = c.json?.query ?? "";
        if (c.url.includes("uploads.buffer.com")) return json({ id: `dosya-${uploads().length}`, status: "ready" });
        if (!c.url.startsWith("https://api.buffer.com")) return undefined;
        if (q.includes("account {")) return json({ data: { account: { organizations: [{ id: "org1" }] } } });
        if (q.includes("channels(")) return json({ data: { channels: CHANNELS } });
        if (q.includes("assets(")) return json({ data: { assets: { edges: (c.json!.variables!.input.ids as string[]).map((id) => ({ node: { id, status: "ready" } })) } } });
        if (q.includes("createPost(")) return create();
        return json({ data: { post: postStatus } });
      };
    });
    async function connect(...ids: string[]) {
      expect((await saveBufferKey(undefined, form({ secret: "buffer-gizli-anahtar" })))?.ok).toBe(true);
      for (const channelId of ids) expect((await chooseBufferChannel(undefined, form({ channelId })))?.ok).toBe(true);
      calls = [];
    }

    it("anahtar şifreli saklanır; yalnızca seçilen hesap bağlanır; kişisel hesap seçilemez", async () => {
      await connect();
      expect(await db.select().from(s.socialAccounts)).toHaveLength(0);
      const [app] = await db.select().from(s.socialApps);
      expect(`${app.secretEnc}${app.pendingEnc}`).not.toContain("gizli-anahtar");
      expect((await chooseBufferChannel(undefined, form({ channelId: "k3" })))?.error).toMatch(/işletme hesabına/);
      expect((await chooseBufferChannel(undefined, form({ channelId: "k5" })))?.error).toBeTruthy();
      expect((await chooseBufferChannel(undefined, form({ channelId: "k1" })))?.ok).toBe(true);
      expect(await db.select().from(s.socialAccounts)).toMatchObject([{ platform: "instagram", displayName: "@dugunos", externalId: "buffer:k1" }]);
      await loginAs((await createUser("couple")).id);
      expect((await saveBufferKey(undefined, form({ secret: "baska-bir-anahtar" })))?.error).toBeTruthy();
    });

    it("geçersiz anahtar kaydedilmez", async () => {
      override = () => json({ data: null, errors: [{ message: "x", extensions: { code: "UNAUTHORIZED" } }] });
      expect((await saveBufferKey(undefined, form({ secret: "gecersiz-anahtar" })))?.error).toMatch(/kabul etmedi/);
      expect(await db.select().from(s.socialApps)).toHaveLength(0);
    });

    it("Instagram ve X'te hemen yayınlatır; X'e en fazla 4 görsel gider; ikinci çalışmada tekrarlamaz", async () => {
      await connect("k1", "k4");
      const id = await makePost(["instagram", "x"], "carousel");
      await db.update(s.socialPosts).set({ media: Array.from({ length: 6 }, (_, i) => ({ type: "image" as const, url: `/sosyal/hazir/x/${i + 1}.jpg`, alt: "açıklama" })) }).where(eq(s.socialPosts.id, id));
      expect(await approvePost(id, past(), adminId)).toMatchObject({ ok: true, manual: [] });
      await Promise.all([publish(), publish()]);
      await publish();
      expect(creates()).toHaveLength(2);
      const inputs = creates().map((c) => c.json!.variables!.input);
      expect(inputs.find((x) => x.channelId === "k1")).toMatchObject({ mode: "shareNow", schedulingType: "automatic", text: "Merhaba #düğün", metadata: { instagram: { type: "post", shouldShareToFeed: true, isAiGenerated: true } } });
      expect(inputs.find((x) => x.channelId === "k1")!.assets).toHaveLength(6);
      expect(inputs.find((x) => x.channelId === "k4")!.assets).toHaveLength(4);
      expect(await pubOf(id, "instagram")).toMatchObject({ status: "published", externalId: "bp1", permalink: "https://www.instagram.com/p/buf/", error: null });
      expect((await pubOf(id, "x")).error).toMatch(/ilk 4 görsel/);
      await runSocialCron();
      expect((await pubOf(id, "instagram")).metrics).toMatchObject({ likes: 7, views: 90 });
    });

    it("YouTube'a dikey (Shorts) gider; günlük sınır dolunca ertesi gün kendiliğinden paylaşılır", async () => {
      await connect("k6", "k7");
      const first = await makePost(["youtube", "tiktok"], "video");
      await approvePost(first, past(), adminId);
      await publish();
      const meta = (ch: string) => creates().map((c) => c.json!.variables!.input).find((x) => x.channelId === ch)!.metadata;
      expect(meta("k6")).toMatchObject({ youtube: { type: "short", privacy: "public" } });
      expect(meta("k7")).toMatchObject({ tiktok: { isBrandOrganic: true } });

      create = () => json({ data: { createPost: { message: "You have already scheduled the maximum number of posts YouTube allows in a day (1). Please consider scheduling this post for another day." } } });
      const second = await makePost(["youtube"], "video");
      await approvePost(second, past(), adminId);
      await publish(second);
      const waiting = await pubOf(second, "youtube");
      expect(waiting).toMatchObject({ status: "planned", containerId: null });
      expect(waiting.error).toMatch(/kendiliğinden yeniden denenecek/);
      const day = 24 * 3600_000;
      expect(waiting.nextTryAt.getTime() - (await pubOf(first, "youtube")).publishedAt!.getTime()).toBeGreaterThan(day);
      const n = creates().length;
      await publish();
      expect(creates()).toHaveLength(n);

      create = () => json({ data: { createPost: { post: { id: "bp3" } } } });
      await publishDue({ now: new Date(Date.now() + day + 3600_000), pollMs: 0 });
      expect(await pubOf(second, "youtube")).toMatchObject({ status: "published", error: null });
    });

    it("Buffer gönderiyi aldıktan sonra yalnızca sonuç sorulur; kesinti yeni gönderi açmaz", async () => {
      await connect("k1");
      const id = await makePost(["instagram"], "video");
      await approvePost(id, past(), adminId);
      postStatus = { ...postStatus, status: "sending" };
      await publish(id);
      expect(await pubOf(id, "instagram")).toMatchObject({ status: "processing", attempts: 0 });
      const before = override;
      override = (c) => (c.json?.query?.includes("post(input") ? new Error("koptu") : before(c));
      await rewind(id);
      await publish(id);
      expect((await pubOf(id, "instagram")).status).toBe("processing");
      override = before;
      postStatus = { ...postStatus, status: "sent" };
      await rewind(id);
      await publish(id);
      expect((await pubOf(id, "instagram")).status).toBe("published");
      expect(creates()).toHaveLength(1);
      expect(uploads()).toHaveLength(1);
      expect(creates()[0].json!.variables!.input).toMatchObject({ metadata: { instagram: { type: "reel" } } });
    });

    it("ret gerekçesi gösterilir; belirsiz sonuç tekrarlanmaz; sınır aşımı sonra yeniden denenir", async () => {
      await connect("k1");
      const run = async () => {
        const id = await makePost(["instagram"]);
        await approvePost(id, past(), adminId);
        await publish(id);
        return pubOf(id, "instagram");
      };
      create = () => json({ data: { createPost: { message: "Metin çok uzun" } } });
      expect(await run()).toMatchObject({ status: "failed", error: "Metin çok uzun" });
      create = () => new Error("koptu");
      expect(await run()).toMatchObject({ status: "failed", error: UNKNOWN_RESULT });
      create = () => json({ data: null, errors: [{ message: "sunucu", extensions: { code: "UNEXPECTED" } }] });
      expect(await run()).toMatchObject({ status: "failed", error: UNKNOWN_RESULT });
      create = () => json({ data: null, errors: [{ message: "sınır", extensions: { code: "RATE_LIMIT_EXCEEDED" } }] });
      expect(await run()).toMatchObject({ status: "planned" });
      create = () => json({ data: { createPost: { post: { id: "bp2" } } } });
      postStatus = { status: "error", externalLink: null, error: { message: "Hesap izin vermedi" } };
      expect(await run()).toMatchObject({ status: "failed", error: "Hesap izin vermedi" });
    });

    it("Buffer kaldırılınca yalnızca onunla bağlı hesaplar gider", async () => {
      await connect("k1");
      await saveAccount({ platform: "facebook", displayName: "DüğünOS", externalId: "fb1", profileUrl: null, token: "t", userId: adminId });
      await removeBuffer();
      expect((await db.select().from(s.socialAccounts)).map((a) => a.platform)).toEqual(["facebook"]);
      expect(await db.select().from(s.socialApps)).toHaveLength(0);
    });
  });

  it("yeni gönderide başkasının ya da olmayan dosya kabul edilmez", async () => {
    const r = await createSocialPost(undefined, form({ title: "Deneme", ortak: "metin", platforms: ["instagram"], media: JSON.stringify([{ type: "image", assetId: crypto.randomUUID() }]) }));
    expect(r?.error).toMatch(/bulunamadı/);
  });

  it("zamanlayıcı yalnızca imzalı ve taze çağrıyı kabul eder", async () => {
    const key = process.env.DATA_ENCRYPTION_KEY!;
    expect((await cronRoute(await signedCronRequest("http://localhost", key))).status).toBe(200);
    expect((await cronRoute(await signedCronRequest("http://localhost", "yanlis"))).status).toBe(404);
    expect((await cronRoute(await signedCronRequest("http://localhost", key, Date.now() - 10 * 60_000))).status).toBe(404);
    expect((await cronRoute(new Request("http://localhost", { method: "POST" }))).status).toBe(404);
  });
});
