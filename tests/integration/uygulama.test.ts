import { afterEach, describe, expect, it, vi } from "vitest";
import { generateKeyPairSync } from "node:crypto";
import { env } from "@/lib/env";
import { destroySession, renewSession } from "@/lib/auth/session";
import { saveNotificationPrefs, testPush } from "@/server/actions/account";
import { sendMessage } from "@/server/actions/quotes";
import { reportConversation, toggleConversationBlock } from "@/server/actions/trust";
import { getViewer } from "@/server/authz";
import { notify } from "@/server/notify";
import { offlineSummary } from "@/server/queries/offline-summary";
import { checkPush, sendPush } from "@/server/push";
import { and, createBusiness, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";
import { cookieJar } from "../support/jar";

const { privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048, privateKeyEncoding: { type: "pkcs8", format: "pem" }, publicKeyEncoding: { type: "spki", format: "pem" } });
let n = 0;
async function phone(userId: string) {
  const [session] = await db.insert(s.sessions).values({ userId, tokenHash: `t${Date.now()}${++n}`, expiresAt: new Date(Date.now() + 864e5) }).returning();
  const [d] = await db.insert(s.pushDevices).values({ userId, sessionId: session.id, token: `cihaz-${Date.now()}-${n}`, platform: "android" }).returning();
  return { session, device: d };
}
/** Google uçlarını taklit eder; gönderilen iletileri döndürür. */
function fakeGoogle(answer: (token: string) => Response = () => Response.json({ name: "ok" })) {
  env.FCM_SERVICE_ACCOUNT = JSON.stringify({ project_id: "deneme", client_email: "a@b.c", private_key: privateKey });
  const sent: { token: string; notification: { title: string; body: string }; data: { link: string } }[] = [];
  vi.spyOn(globalThis, "fetch").mockImplementation(async (url, init) => {
    if (String(url).includes("oauth2.googleapis.com")) return Response.json({ access_token: "erisim", expires_in: 3600 });
    const { message } = JSON.parse(String(init?.body));
    sent.push(message);
    return answer(message.token);
  });
  return sent;
}
afterEach(() => {
  env.FCM_SERVICE_ACCOUNT = undefined;
  vi.restoreAllMocks();
});

describe("telefon bildirimi", () => {
  it("anahtar yokken hiçbir şey göndermez", async () => {
    const u = await createUser("couple");
    await phone(u.id);
    expect(await sendPush(u.id, { type: "new_message", title: "Merhaba" })).toBe(0);
  });

  it("bağlantı denetimi kimseye bildirim göndermez; anahtar bozuksa söyler", async () => {
    expect((await checkPush()).ok).toBe(false);
    env.FCM_SERVICE_ACCOUNT = "{yarım";
    expect((await checkPush()).message).toContain("okunamadı");
    fakeGoogle();
    expect((await checkPush()).ok).toBe(true);
    const send = vi.mocked(fetch).mock.calls.find(([url]) => String(url).includes("messages:send"));
    expect(JSON.parse(String(send?.[1]?.body)).validate_only).toBe(true);
  });

  it("deneme bildirimi yalnızca kişinin kendi telefonuna gider", async () => {
    const other = await createUser("couple");
    await phone(other.id);
    const u = await createUser("couple");
    await loginAs(u.id);
    const sent = fakeGoogle();
    expect((await testPush())?.error).toBeTruthy();
    const { device } = await phone(u.id);
    expect((await testPush())?.ok).toBe(true);
    expect(sent.map((m) => m.token)).toEqual([device.token]);
  });

  it("kişinin bütün telefonlarına gider, tutar yazılmaz, bağlantı taşınır", async () => {
    const u = await createUser("couple");
    await phone(u.id);
    await phone(u.id);
    const sent = fakeGoogle();
    await notify(u.id, { type: "payment_due", title: "Yarın vadesi gelen ödeme: 25.000 TL", link: "/panel/odemeler" });
    // Gönderim yanıttan sonra, arka planda yapılır
    await vi.waitFor(() => expect(sent).toHaveLength(2));
    expect(sent[0].notification.title).not.toContain("25.000");
    expect(sent[0].data.link).toBe("/panel/odemeler");
  });

  it("kapatılan bildirim türü telefona gitmez; tercih formu telefon sütunu yokken eski tercihi korur", async () => {
    const u = await createUser("couple");
    await phone(u.id);
    await loginAs(u.id);
    await saveNotificationPrefs({}, form({ types: ["new_message", "new_bid"], pushShown: "1", push_new_bid: "on", email_new_message: "on" }));
    await saveNotificationPrefs({}, form({ types: ["new_message", "new_bid"] }));
    const sent = fakeGoogle();
    await notify(u.id, { type: "new_message", title: "İşletmeden yeni mesaj" });
    await notify(u.id, { type: "new_bid", title: "Yeni teklif" });
    await vi.waitFor(() => expect(sent.length).toBeGreaterThan(0));
    expect(sent.map((m) => m.notification.title)).toEqual(["Yeni teklif"]);
  });

  it("uygulamanın silindiği telefon listeden çıkar; geçici hatada kalır", async () => {
    const u = await createUser("couple");
    const a = await phone(u.id);
    const b = await phone(u.id);
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    fakeGoogle((t) => (t === a.device.token ? Response.json({ error: { details: [{ errorCode: "UNREGISTERED" }] } }, { status: 404 }) : new Response("meşgul", { status: 503 })));
    await sendPush(u.id, { type: "new_bid", title: "Yeni teklif" });
    const left = await db.select().from(s.pushDevices).where(eq(s.pushDevices.userId, u.id));
    expect(left.map((d) => d.id)).toEqual([b.device.id]);
  });

  it("çıkış yapılınca o telefona bildirim gitmez", async () => {
    const u = await createUser("couple");
    await loginAs(u.id);
    const [session] = await db.select().from(s.sessions).where(eq(s.sessions.userId, u.id));
    await db.insert(s.pushDevices).values({ userId: u.id, sessionId: session.id, token: `cikis-${Date.now()}`, platform: "ios" });
    await destroySession();
    expect(await db.$count(s.pushDevices, eq(s.pushDevices.userId, u.id))).toBe(0);
  });
});

describe("uygulama oturumu", () => {
  it("yarısı geçen oturum uzar, başkasının oturumu uzamaz", async () => {
    const u = await createUser("couple");
    await loginAs(u.id);
    const [mine] = await db.select().from(s.sessions).where(eq(s.sessions.userId, u.id));
    const other = await phone((await createUser("couple")).id);
    expect(await renewSession(other.session.id)).toBe(false);
    expect(await renewSession(mine.id)).toBe(true);
    const [after] = await db.select().from(s.sessions).where(eq(s.sessions.id, mine.id));
    expect(after.expiresAt.getTime()).toBeGreaterThan(Date.now() + 29 * 864e5);
    expect(await renewSession(mine.id)).toBe(false);
    expect(cookieJar.get("dos_session")).toBeTruthy();
  });
});

async function talk() {
  const cu = await createUser("couple", "Elif");
  const { couple, project } = await createCouple(cu.id);
  const bu = await createUser("business");
  const biz = await createBusiness(bu.id);
  const [r] = await db.insert(s.requests).values({ coupleId: couple.id, projectId: project.id, categoryId: biz.primaryCategoryId, cityId: 34, title: "Salon", createdBy: cu.id } as never).returning();
  await db.insert(s.tenders).values({ requestId: r.id, businessId: biz.id, status: "invited" } as never);
  const ids = { requestId: r.id, businessId: biz.id };
  const say = async (userId: string, body: string) => (await loginAs(userId), sendMessage({}, form({ ...ids, body })));
  return { cu, bu, biz, couple, ids, say };
}

describe("engelle ve bildir", () => {
  it("engel iki yönde keser, yalnızca koyan kaldırır", async () => {
    const { cu, bu, ids, say } = await talk();
    expect((await say(bu.id, "Merhaba"))?.ok).toBe(true);
    await loginAs(cu.id);
    expect((await toggleConversationBlock({}, form({ ...ids, engelle: "1" })))?.ok).toBe(true);
    expect((await say(bu.id, "Orada mısınız?"))?.error).toMatch(/kapatıldı/);
    expect((await say(cu.id, "Selam"))?.error).toMatch(/engellediniz/);
    await loginAs(bu.id);
    await toggleConversationBlock({}, form({ ...ids, engelle: "0" }));
    expect((await say(bu.id, "Deneme"))?.error).toBeTruthy();
    await loginAs(cu.id);
    await toggleConversationBlock({}, form({ ...ids, engelle: "0" }));
    expect((await say(bu.id, "Teşekkürler"))?.ok).toBe(true);
  });

  it("yazışmanın tarafı olmayan ne bildirebilir ne engelleyebilir", async () => {
    const { bu, ids, say } = await talk();
    await say(bu.id, "Merhaba");
    const stranger = await createUser("couple");
    await createCouple(stranger.id);
    await loginAs(stranger.id);
    expect((await toggleConversationBlock({}, form({ ...ids, engelle: "1" })))?.error).toBeTruthy();
    expect((await reportConversation({}, form({ ...ids, body: "Bu mesaj uygunsuz" })))?.error).toBeTruthy();
  });

  it("bildirim ekibe karşı tarafın mesajıyla düşer; hakaret içeren mesaj gönderilmez", async () => {
    const { cu, bu, biz, ids, say } = await talk();
    await say(bu.id, "Rahatsız edici mesaj");
    expect((await say(bu.id, "Sen şerefsiz misin"))?.error).toMatch(/uygunsuz/);
    await loginAs(cu.id);
    expect((await reportConversation({}, form({ ...ids, body: "Bu mesaj beni rahatsız etti" })))?.ok).toBe(true);
    const [t] = await db.select().from(s.supportTickets).where(and(eq(s.supportTickets.businessId, biz.id), eq(s.supportTickets.kind, "mesaj_bildirimi")));
    expect(t.body).toContain("Rahatsız edici mesaj");
    expect((await reportConversation({}, form({ ...ids, body: "Bu mesaj beni rahatsız etti" })))?.error).toMatch(/açık bir bildiriminiz/);
  });
});

describe("çevrimdışı özet", () => {
  it("çiftin akışını ve anlaştığı firmanın telefonunu verir, beklemedeki firmayı vermez", async () => {
    const u = await createUser("couple");
    const { couple, project } = await createCouple(u.id);
    const ok = await createBusiness((await createUser("business")).id);
    const waiting = await createBusiness((await createUser("business")).id);
    await db.insert(s.dayPlanItems).values({ projectId: project.id, startTime: "19:00", title: "Nikâh" });
    const at = { startsAt: new Date("2027-06-20T16:00:00Z"), endsAt: new Date("2027-06-20T20:00:00Z"), coupleId: couple.id, title: "Düğün" };
    await db.insert(s.reservations).values([{ ...at, businessId: ok.id, status: "confirmed" }, { ...at, businessId: waiting.id, status: "pending" }]);
    await loginAs(u.id);
    const sum = await offlineSummary((await getViewer())!);
    expect(sum.sections[0].items[0]).toMatchObject({ time: "19:00", title: "Nikâh" });
    expect(sum.phones.map((p) => p.name)).toEqual([ok.displayName]);
    expect(sum.date).toBe("2027-06-20");
  });
});
