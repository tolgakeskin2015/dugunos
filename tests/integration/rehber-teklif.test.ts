import { createHash } from "node:crypto";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "@/lib/env";
import type { ActionState } from "@/lib/action";
import { adminFirmMessage } from "@/lib/directory";
import { reviewBusiness } from "@/server/actions/admin";
import { requestDirectoryRemoval } from "@/server/actions/directory";
import { cancelQuoteRequest, createQuoteRequest } from "@/server/actions/quotes";
import { runAutoInvites } from "@/server/auto-invite";
import { finishImport, matchDirectoryFirm } from "@/server/directory";
import { deliverDirectoryRequests, listWaitingFirms, waitingRequestCount } from "@/server/directory-requests";
import { loadInvite, sendInviteEmail } from "@/server/vendor-invites";
import { createBusiness, createCouple, createUser, db, eq, form, loginAs, s, uniq } from "../support/factory";

const LATE = new Date("2027-01-06T13:55:00Z");
const EMAIL = "info@rehber-ornek.com";

describe("üye olmayan firmadan teklif isteme", () => {
  let categoryId: string;
  let districtId: number;
  let adminId: string;
  let couple: Awaited<ReturnType<typeof createCouple>>["couple"];
  let partner: string;
  let mails: string[];

  const firm = async (o: Partial<typeof s.directoryFirms.$inferInsert> = {}) => {
    const name = uniq("Rehber Kuaför");
    const [f] = await db.insert(s.directoryFirms).values({ key: createHash("sha256").update(name).digest("hex"), sourceId: name.slice(-20), slug: uniq("rehber-kuafor"), name, categoryId, cityId: 34, districtId, release: "2026-12-16.0", ...o }).returning();
    return f;
  };
  const ask = async (slug: string, o: Record<string, string> = {}): Promise<ActionState> => {
    try {
      return await createQuoteRequest(undefined, form({ rehberKaydi: slug, categoryId, cityId: "34", eventDate: "2027-06-20", notes: "Gelin saçı ve makyajı istiyoruz.", ...o }));
    } catch (e) {
      if (!String((e as { digest?: string }).digest).startsWith("NEXT_REDIRECT")) throw e;
      return { ok: true };
    }
  };
  const rowOf = async (firmId: string) => (await db.select().from(s.directoryRequests).where(eq(s.directoryRequests.firmId, firmId)))[0];

  beforeAll(async () => {
    [{ id: categoryId }] = await db.select({ id: s.categories.id }).from(s.categories).where(eq(s.categories.slug, "kuafor"));
    [{ id: districtId }] = await db.select({ id: s.districts.id }).from(s.districts).where(eq(s.districts.cityId, 34)).limit(1);
    const admin = await createUser("admin");
    const [role] = await db.select().from(s.roles).where(eq(s.roles.key, "super_admin"));
    await db.insert(s.userRoles).values({ userId: admin.id, roleId: role.id });
    adminId = admin.id;
  });
  beforeEach(async () => {
    await db.delete(s.directoryFirms);
    await db.delete(s.vendorInvites);
    await db.delete(s.siteContent).where(eq(s.siteContent.key, "tanitim.davet"));
    partner = (await createUser("couple", "Ayşegül")).id;
    couple = (await createCouple(partner)).couple;
    await db.update(s.couples).set({ displayName: "Ayşegül & Kerem" }).where(eq(s.couples.id, couple.id));
    await loginAs(partner);
    mails = [];
    vi.stubGlobal("fetch", async (_: string, init?: RequestInit) => {
      mails.push(String(init?.body ?? ""));
      return new Response("{}", { status: 200 });
    });
    (env as { RESEND_API_KEY?: string }).RESEND_API_KEY = "test";
  });
  afterAll(async () => {
    vi.unstubAllGlobals();
    delete (env as { RESEND_API_KEY?: string }).RESEND_API_KEY;
    await db.delete(s.directoryFirms);
    await db.delete(s.vendorInvites);
    await db.delete(s.siteContent).where(eq(s.siteContent.key, "tanitim.davet"));
  });

  it("talep kaydedilir, kimseye iletilmez, aynı firmadan ikinci kez istenmez", async () => {
    const f = await firm();
    expect(await ask(f.slug)).toEqual({ ok: true });
    const r = await rowOf(f.id);
    expect(await db.select().from(s.tenders).where(eq(s.tenders.requestId, r.requestId))).toHaveLength(0);
    expect(await waitingRequestCount(f.id)).toBe(1);
    expect((await ask(f.slug))?.error).toMatch(/zaten/);
    expect((await ask("olmayan-firma-kaydi"))?.error).toMatch(/yayında değil/);
    // Yönetici bildirimi yanıttan sonra yazılır
    await vi.waitFor(async () => expect(await db.select().from(s.notifications).where(eq(s.notifications.userId, adminId))).not.toHaveLength(0));
    // İptal edilen talep firmaya "bekleyen çift" diye gösterilmez
    await cancelQuoteRequest(form({ id: r.requestId }));
    expect(await waitingRequestCount(f.id)).toBe(0);
  });

  it("onaylanınca talep firmanın paneline bir kez düşer ve çifte haber gider", async () => {
    const f = await firm({ phone: "02165550011" });
    await ask(f.slug);
    const { requestId } = await rowOf(f.id);
    const owner = await createUser("business");
    const b = await createBusiness(owner.id, "pending");
    await db.update(s.businesses).set({ phone: "0216 555 00 11" }).where(eq(s.businesses.id, b.id));
    await matchDirectoryFirm(b.id, null);
    expect(await deliverDirectoryRequests(b.id)).toBe(0);
    await loginAs(adminId);
    expect((await reviewBusiness(undefined, form({ id: b.id, decision: "approve" })))?.ok).toBe(true);
    expect(await db.select().from(s.tenders).where(eq(s.tenders.requestId, requestId))).toMatchObject([{ businessId: b.id }]);
    expect(await deliverDirectoryRequests(b.id)).toBe(0);
    const notes = await db.select().from(s.notifications).where(eq(s.notifications.userId, partner));
    expect(notes.filter((n) => n.type === "vendor_invite_joined")).toHaveLength(1);
  });

  it("telefon birden çok kayda uyuyorsa hiçbiri kendiliğinden bağlanmaz", async () => {
    const a = await firm({ phone: "02165550022" });
    await firm({ phone: "02165550022" });
    const b = await createBusiness((await createUser("business")).id, "pending");
    await db.update(s.businesses).set({ phone: "02165550022" }).where(eq(s.businesses.id, b.id));
    await matchDirectoryFirm(b.id, null);
    expect((await db.select().from(s.directoryFirms).where(eq(s.directoryFirms.id, a.id)))[0].businessId).toBeNull();
  });

  it("firmaya e-posta İYS denetimi olmadan hiçbir yoldan gitmez; giderse çiftin bilgisini taşımaz", async () => {
    const f = await firm({ email: EMAIL });
    await ask(f.slug);
    const [inv] = await db.select().from(s.vendorInvites).where(eq(s.vendorInvites.directoryFirmId, f.id));
    const toFirm = () => mails.filter((m) => m.includes(EMAIL) && m.includes('"to"'));
    expect((await sendInviteEmail(inv.code)).ok).toBe(false);
    await db.insert(s.siteContent).values({ key: "tanitim.davet", value: { enabled: true, daily: 20, from: 10, to: 17, sender: { title: "Örnek Ltd.", mersis: "0123456789012345" }, ownerId: adminId } });
    expect((await sendInviteEmail(inv.code)).ok).toBe(false);
    expect(await runAutoInvites(LATE)).toBe(0);
    expect(toFirm()).toHaveLength(0);

    await db.update(s.vendorInvites).set({ iysStatus: "onay", iysCheckedAt: LATE }).where(eq(s.vendorInvites.id, inv.id));
    // Talep kapandıysa "çift bekliyor" denmez, gönderilmez
    const { requestId } = await rowOf(f.id);
    await db.update(s.requests).set({ status: "cancelled" }).where(eq(s.requests.id, requestId));
    expect(await runAutoInvites(LATE)).toBe(0);
    await db.update(s.requests).set({ status: "open" }).where(eq(s.requests.id, requestId));
    expect(await runAutoInvites(LATE)).toBe(1);
    expect(await runAutoInvites(LATE)).toBe(0);
    expect(toFirm()).toHaveLength(1);
    expect(toFirm()[0]).toContain("teklif istiyor");
    expect(toFirm()[0]).not.toMatch(/Ayşegül|Kerem|makyajı/);
    expect(adminFirmMessage(f.name, 1, "u")).not.toMatch(/Ayşegül|Kerem/);
    expect(JSON.stringify(await listWaitingFirms())).not.toMatch(/Ayşegül|Kerem|makyajı/);
  });

  it("davet kodu ile kaydolan firma kendi kaydına bağlanır", async () => {
    const f = await firm({ email: EMAIL });
    await ask(f.slug);
    const [inv] = await db.select().from(s.vendorInvites).where(eq(s.vendorInvites.directoryFirmId, f.id));
    expect((await loadInvite(inv.code))?.view.requested).toBe(true);
    const b = await createBusiness((await createUser("business")).id, "pending");
    await matchDirectoryFirm(b.id, inv.code);
    expect((await db.select().from(s.directoryFirms).where(eq(s.directoryFirms.id, f.id)))[0].businessId).toBe(b.id);
  });

  it("talebi olan kayıt yenilemede silinmez; kaldırılan firma aranacaklar listesinden çıkar", async () => {
    const f = await firm({ release: "2026-11-18.0" });
    await ask(f.slug);
    for (let i = 0; i < 4; i++) await firm();
    expect(await finishImport("2026-12-16.0")).toMatchObject({ ok: true, deleted: 0 });
    expect((await listWaitingFirms()).map((x) => x.id)).toEqual([f.id]);
    await requestDirectoryRemoval(undefined, form({ slug: f.slug, yetki: "on" }));
    expect(await listWaitingFirms()).toEqual([]);
  });

  it("çift isterse aynı talep bölgedeki üye firmalara da gider", async () => {
    const f = await firm();
    const b = await createBusiness((await createUser("business")).id);
    await db.update(s.businesses).set({ primaryCategoryId: categoryId }).where(eq(s.businesses.id, b.id));
    await db.insert(s.businessCategories).values({ businessId: b.id, categoryId }).onConflictDoNothing();
    await db.insert(s.serviceAreas).values({ businessId: b.id, cityId: 34, districtId: null }).onConflictDoNothing();
    await ask(f.slug, { uyelereDe: "on" });
    const { requestId } = await rowOf(f.id);
    expect((await db.select().from(s.tenders).where(eq(s.tenders.requestId, requestId))).length).toBeGreaterThan(0);
  });
});
