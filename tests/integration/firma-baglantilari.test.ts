import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/v1/firma-baglanti/route";
import { addDays } from "@/server/otomatik/traffic";
import { saveBusinessLinks } from "@/server/actions/business-links";
import { updateBusinessProfile } from "@/server/actions/business";
import { linkClicks } from "@/server/link-clicks";
import { todayISO } from "@/lib/dates";
import { readFirmLinks } from "@/lib/firm-links";
import { cookieJar } from "../support/jar";
import { createBusiness, createUser, db, eq, form, loginAs, logout, s } from "../support/factory";

const request = vi.hoisted(() => ({ ip: "10.0.0.1", userAgent: "Mozilla/5.0 (iPhone)" }));
vi.mock("@/lib/request", async (original) => ({ ...(await original<typeof import("@/lib/request")>()), requestMeta: async () => ({ ...request }) }));

const click = (b: string, k: string, site = "same-origin") => POST(new Request("http://localhost/api/v1/firma-baglanti", { method: "POST", headers: { "sec-fetch-site": site }, body: JSON.stringify({ b, k }) }));

describe("firma profilindeki bağlantılar", () => {
  let owner: { id: string };
  let id: string;
  const row = async () => (await db.select().from(s.businesses).where(eq(s.businesses.id, id)))[0];
  const total = async () => (await linkClicks(addDays(todayISO(), -29), id)).total;
  const asOwner = async () => {
    await loginAs(owner.id);
    cookieJar.set("dos_biz", id);
  };

  beforeAll(async () => {
    owner = await createUser("business");
    id = (await createBusiness(owner.id)).id;
    await db.update(s.businesses).set({ settings: { parallelBookings: 2 } }).where(eq(s.businesses.id, id));
  });
  beforeEach(async () => {
    await db.delete(s.rateLimits);
    vi.stubGlobal("fetch", vi.fn(async () => new Response("ok")));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("bir alan hatalıysa hiçbirini kaydetmez", async () => {
    await asOwner();
    expect(await saveBusinessLinks(undefined, form({ instagram: "@salon", website: "https://wa.me/90555" }))).toEqual({ fieldErrors: { website: expect.any(String) } });
    expect(readFirmLinks(await row())).toEqual([]);
  });

  it("kaydeder, diğer ayarlara dokunmaz; firma bilgileri formu web sitesini silmez", async () => {
    await asOwner();
    expect(await saveBusinessLinks(undefined, form({ instagram: "@salon", google: "https://maps.app.goo.gl/AbCdEf123456", website: "salon.com.tr" }))).toMatchObject({ ok: true, message: expect.stringContaining("3 bağlantı") });
    expect((await row()).settings.parallelBookings).toBe(2);
    expect(await updateBusinessProfile(undefined, form({ displayName: "Beyaz Salon", phone: "02160000000", email: "a@ornek.com", address: "Test adresi 12345" }))).toMatchObject({ ok: true });
    expect(readFirmLinks(await row()).map((l) => l.kind)).toEqual(["instagram", "google", "website"]);
  });

  it("açılmayan site kaydedilir ama firma uyarılır; yavaş site uyarı vermez", async () => {
    await asOwner();
    const save = (website: string) => saveBusinessLinks(undefined, form({ instagram: "@salon", google: "https://maps.app.goo.gl/AbCdEf123456", website }));
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new TypeError("fetch failed"))));
    expect(await save("yok-boyle-site.com.tr")).toMatchObject({ ok: true, message: expect.stringMatching(/açılmıyor: Web sitesi/) });
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new DOMException("t", "TimeoutError"))));
    expect(await save("yavas-site.com.tr")).toMatchObject({ ok: true, message: expect.not.stringContaining("açılmıyor") });
  });

  it("çalışan rolü bağlantıları değiştiremez", async () => {
    const staff = await createUser("business");
    await db.insert(s.businessMembers).values({ businessId: id, userId: staff.id, role: "staff" });
    await loginAs(staff.id);
    cookieJar.set("dos_biz", id);
    expect(await saveBusinessLinks(undefined, form({ instagram: "@baska" }))).toMatchObject({ error: expect.any(String) });
  });

  it("tıklamayı bir kez sayar; tekrar, bot, başka site, kendi ekibi ve eklenmemiş bağlantı sayılmaz", async () => {
    logout();
    expect((await click(id, "instagram")).status).toBe(204);
    await click(id, "instagram");
    expect(await total()).toBe(1);
    request.ip = "10.0.0.2";
    await click(id, "instagram", "cross-site");
    await click(id, "tiktok");
    await click(id, "whatsapp");
    request.userAgent = "Googlebot/2.1";
    await click(id, "google");
    request.userAgent = "Mozilla/5.0 (iPhone)";
    await asOwner();
    await click(id, "google");
    expect(await total()).toBe(1);
    logout();
    request.ip = "10.0.0.3";
    await click(id, "instagram");
    await click(id, "google");
    expect(await linkClicks(todayISO(), id)).toMatchObject({ total: 3, byKind: { instagram: 2, google: 1, website: 0 } });
  });

  it("boş bırakılan bağlantılar kaldırılır", async () => {
    await asOwner();
    expect(await saveBusinessLinks(undefined, form({}))).toMatchObject({ ok: true, message: "Bağlantılar kaldırıldı." });
    expect(readFirmLinks(await row())).toEqual([]);
  });
});
