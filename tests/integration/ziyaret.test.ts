import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { GET as go } from "@/app/r/[code]/route";
import { todayISO } from "@/lib/dates";
import { postCode } from "@/lib/traffic";
import { createTrackingLink, saveLinkSpend, toggleLinkArchive } from "@/server/actions/otomatik";
import { SECTIONS } from "@/server/otomatik/bolumler";
import { buildReport, runDailyReport } from "@/server/otomatik/rapor";
import { addDays, linksWithResults, recordSignup, recordVisit, trafficByCampaign } from "@/server/otomatik/traffic";
import { and, createUser, db, eq, form, loginAs, logout, s } from "../support/factory";

const UA = vi.hoisted(() => ({ value: "Mozilla/5.0 (Windows NT 10.0) Chrome/140 Safari/537.36" }));
vi.mock("@/lib/request", () => ({ requestMeta: async () => ({ ip: "127.0.0.1", userAgent: UA.value }) }));

async function admin(role: string) {
  const u = await createUser("admin");
  const [r] = await db.select().from(s.roles).where(eq(s.roles.key, role));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: r.id });
  return u.id;
}
const rows = () => db.select().from(s.trafficDaily);
const today = todayISO();

describe("ziyaret ve reklam takibi", () => {
  let adminId: string;
  beforeAll(async () => {
    adminId = await admin("super_admin");
  });
  beforeEach(async () => {
    logout();
    await db.delete(s.trafficDaily);
    await db.delete(s.dailyReports);
  });

  it("aynı kaynaktan gelenleri tek satırda toplar, yöneticiyi saymaz", async () => {
    await recordVisit({ r: "www.google.com", p: "/rehber" });
    await recordVisit({ r: "www.google.com", p: "/rehber" });
    await loginAs(adminId);
    expect(await recordVisit({ r: "www.google.com", p: "/rehber" })).toBe(false);
    expect(await rows()).toEqual([{ day: today, source: "google", medium: "arama", campaign: "", landing: "/rehber", visits: 2, coupleSignups: 0, businessSignups: 0 }]);
  });

  it("bozuk veri üyeliği engellemez, kaynağı bilinmiyor yazılır", async () => {
    await recordSignup("couple", "{bozuk");
    await recordSignup("couple", null);
    await recordSignup("business", JSON.stringify({ k: 5 }));
    const [r] = await rows();
    expect(r).toMatchObject({ source: "bilinmiyor", coupleSignups: 2, businessSignups: 1, visits: 0 });
  });

  it("davetle gelen firmayı firma daveti sayar", async () => {
    await recordSignup("business", null, { invited: true });
    expect((await rows())[0]).toMatchObject({ source: "firma-davet", medium: "davet", businessSignups: 1 });
  });

  it("reklam bağlantısı: oluştur, tıkla, üye ol, harcamayı yaz, üye maliyeti", async () => {
    await loginAs(adminId);
    const ad = `Ocak Reklamı ${Date.now().toString(36)}`;
    expect(await createTrackingLink(undefined, form({ ad, kanal: "instagram", tur: "reklam", hedef: "https://dugunos.com/isletmeler-icin" }))).toMatchObject({ ok: true });
    // Aynı adla ikinci bağlantı farklı kod alır
    expect(await createTrackingLink(undefined, form({ ad, kanal: "instagram", tur: "reklam", hedef: "" }))).toMatchObject({ ok: true });
    expect(await createTrackingLink(undefined, form({ ad, kanal: "instagram", tur: "reklam", hedef: "https://kotu.com" }))).toMatchObject({ fieldErrors: { hedef: expect.any(String) } });
    const [link] = await db.select().from(s.trackingLinks).where(and(eq(s.trackingLinks.name, ad), eq(s.trackingLinks.target, "/isletmeler-icin")));

    const res = await go(new Request("http://localhost"), { params: Promise.resolve({ code: link.code }) });
    expect(res.status).toBe(302);
    expect(res.headers.get("location")).toBe(`http://localhost:3000/isletmeler-icin?k=${link.code}`);
    logout();
    const raw = { k: link.code, r: "l.instagram.com", p: "/isletmeler-icin" };
    await recordVisit(raw);
    await recordSignup("business", JSON.stringify(raw));
    await recordSignup("couple", JSON.stringify(raw));

    await loginAs(adminId);
    expect(await saveLinkSpend(undefined, form({ id: link.id, harcama: "1.250,50" }))).toMatchObject({ ok: true });
    expect(await saveLinkSpend(undefined, form({ id: link.id, harcama: "-5" }))).toMatchObject({ error: expect.any(String) });
    const [r] = (await linksWithResults()).filter((l) => l.id === link.id);
    expect(r).toMatchObject({ visits: 1, couples: 1, businesses: 1, members: 2, costPerMember: 62525 });
    expect((await trafficByCampaign(today, today))[0]).toMatchObject({ name: ad, medium: "reklam", kind: "baglanti" });

    await toggleLinkArchive(form({ id: link.id, op: "arsivle" }));
    expect((await linksWithResults()).some((l) => l.id === link.id)).toBe(false);
  });

  it("bilinmeyen kod yönlendirmede ana sayfaya gider, sayımda yok sayılır", async () => {
    const res = await go(new Request("http://localhost"), { params: Promise.resolve({ code: "boyle-kod-yok" }) });
    expect(res.headers.get("location")).toBe("http://localhost:3000/");
    await recordVisit({ k: "boyle-kod-yok", r: "t.co", p: "/" });
    expect((await rows())[0]).toMatchObject({ source: "x", campaign: "" });
  });

  it("üye getiren sosyal medya gönderisini adıyla gösterir", async () => {
    const [p] = await db.insert(s.socialPosts).values({ title: "Salon videosu", kind: "image", captions: { ortak: "x" }, media: [], platforms: ["youtube"] }).returning();
    await recordSignup("couple", JSON.stringify({ k: postCode("youtube", p.id), p: "/" }));
    expect((await trafficByCampaign(today, today))[0]).toMatchObject({ name: "Salon videosu", source: "youtube", medium: "sosyal", couples: 1, kind: "gonderi" });
    await db.delete(s.socialPosts).where(eq(s.socialPosts.id, p.id));
  });

  it("yetkisiz yönetici bağlantı oluşturamaz", async () => {
    await loginAs(await admin("auditor"));
    expect(await createTrackingLink(undefined, form({ ad: "Deneme", kanal: "x", tur: "reklam", hedef: "" }))).toMatchObject({ error: expect.any(String) });
  });
});

describe("sabah özeti", () => {
  const at = (hhmm: string) => new Date(`${today}T${hhmm}:00+03:00`);
  const mine = (userId: string) => db.select().from(s.notifications).where(and(eq(s.notifications.userId, userId), eq(s.notifications.type, "daily_report")));
  beforeEach(async () => {
    await db.delete(s.dailyReports);
    await db.delete(s.trafficDaily);
  });

  it("saat 08.00'den önce çıkmaz, sonra günde bir kez ve yalnızca yetkili yöneticiye gider", async () => {
    const boss = await admin("super_admin");
    const auditor = await admin("auditor");
    expect(await runDailyReport(at("07:59"))).toBe(false);
    const both = await Promise.all([runDailyReport(at("08:01")), runDailyReport(at("08:01"))]);
    expect(both.filter(Boolean)).toHaveLength(1);
    expect(await runDailyReport(at("12:00"))).toBe(false);
    expect(await mine(boss)).toHaveLength(1);
    expect(await mine(auditor)).toHaveLength(0);
  });

  it("dünkü ziyaret ve üyeleri ortalamayla karşılaştırır", async () => {
    const y = addDays(today, -1);
    await db.insert(s.trafficDaily).values([
      ...[2, 3, 4, 5].map((i) => ({ day: addDays(today, -i), source: "google", medium: "arama" as const, visits: 20 })),
      { day: y, source: "google", medium: "arama" as const, visits: 50, coupleSignups: 2 },
      { day: today, source: "google", medium: "arama" as const, visits: 999 },
    ]);
    const sec = (await buildReport(today)).sections.find((x) => x.key === "ziyaret")!;
    expect(sec.lines.map((l) => l.text)).toEqual(["50 ziyaret (önceki 4 günün ortalaması 20).", "Yeni üye: 2 çift.", "En çok ziyaret: Google 50."]);
    expect(sec.lines[0].tone).toBe("good");
  });

  it("üye getirmeyen reklam için öneri yazar, bir bölüm bozulsa da özet çıkar", async () => {
    const code = `zayif-${Date.now().toString(36)}`;
    await db.insert(s.trackingLinks).values({ code, name: "Zayıf reklam", channel: "facebook", medium: "reklam", spent: 500_00 });
    await db.insert(s.trafficDaily).values({ day: today, source: "facebook", medium: "reklam", campaign: `k:${code}`, visits: 150 });
    const spy = vi.spyOn(SECTIONS.find((x) => x.key === "sosyal")!, "build").mockRejectedValueOnce(new Error("x"));
    vi.spyOn(console, "error").mockImplementationOnce(() => {});
    const r = await buildReport(today);
    spy.mockRestore();
    expect(r.todos.some((t) => t.text.includes("Zayıf reklam") && t.text.includes("Durdurmayı"))).toBe(true);
    expect(r.sections.find((x) => x.key === "sosyal")).toMatchObject({ failed: true });
    await db.delete(s.trackingLinks).where(eq(s.trackingLinks.code, code));
  });
});
