import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { registerCouple } from "@/server/actions/auth";
import { reviewBusiness } from "@/server/actions/admin";
import { acceptCustomerInvite, createCustomerInvite, deleteCustomerInvite, markCustomerInviteWhatsapp } from "@/server/actions/customer-invites";
import { inviteCoupleToReservation, respondReservationInvite } from "@/server/actions/reviews";
import { businessCreateInvite, businessDeleteInvite, optOutInvite } from "@/server/actions/vendor-invites";
import { generalInvite, invitingFirms, linkInvitesToCouple, loadCustomerInvite } from "@/server/customer-invites";
import { renderCustomerInviteImage } from "@/server/customer-invite-image";
import { featuredFirms, rewardInviter } from "@/server/firm-referral";
import { searchBusinesses } from "@/server/queries/search";
import { parseSearchParams } from "@/lib/search";
import { isOptedOut, loadInvite, markInviteRegistered } from "@/server/vendor-invites";
import { and, createBusiness, createCouple, createUser, db, eq, form, loginAs, logout, s, uniq } from "../support/factory";

const DAY = 86400_000;
let tel = Date.now() % 10_000_000;
const phone = () => `0533${String(tel++ % 10_000_000).padStart(7, "0")}`;
const firm = async (status: "approved" | "pending" = "approved") => {
  const u = await createUser("business");
  const b = await createBusiness(u.id, status);
  // Fabrika herkese aynı vergi numarasını verir; "aynı sahip" denetimi için ayrıştırılır
  const [x] = await db.update(s.businesses).set({ taxNumber: String(Math.random()).slice(2, 12), phone: phone() }).where(eq(s.businesses.id, b.id)).returning();
  return { user: u, firm: x };
};
const byCode = async (code: string) => (await db.select().from(s.customerInvites).where(eq(s.customerInvites.code, code)))[0];
const until = async (id: string) => (await db.select({ u: s.businesses.featuredUntil }).from(s.businesses).where(eq(s.businesses.id, id)))[0].u;

beforeEach(async () => {
  await db.delete(s.rateLimits);
});

describe("müşteri daveti", () => {
  it("firma davetiye hazırlar; müşteri kartı açılır, görsel üretilir, ikinci davet açılmaz", async () => {
    const { user, firm: b } = await firm();
    await loginAs(user.id);
    const p = phone();
    const r = await createCustomerInvite(undefined, form({ fullName: "Elif Yılmaz", partnerName: "Ahmet", phone: p, addCustomer: "on" }));
    expect(r?.ok).toBe(true);
    const code = r!.data!.code as string;
    expect(String(r!.data!.text)).toContain(b.displayName);
    const inv = await byCode(code);
    expect(inv.customerId).toBeTruthy();
    const loaded = await loadCustomerInvite(code);
    const res = await renderCustomerInviteImage(loaded!.view, "kare", { photoPath: "/og/kategori/salon.jpg" });
    expect(res.headers.get("content-type")).toBe("image/png");
    expect((await res.arrayBuffer()).byteLength).toBeGreaterThan(20_000);

    const again = await createCustomerInvite(undefined, form({ fullName: "Elif Y.", phone: p }));
    expect(again?.data?.code).toBe(code);
    await markCustomerInviteWhatsapp(code);
    expect((await byCode(code)).whatsappAt).toBeTruthy();
  });

  it("e-posta için müşteri onayı şarttır; onaysız firma ve muhasebeci davet gönderemez", async () => {
    const { user, firm: b } = await firm();
    await loginAs(user.id);
    const email = `${uniq("cift")}@ornek.com`;
    expect((await createCustomerInvite(undefined, form({ fullName: "Ayşe Demir", email, sendEmail: "on" })))?.fieldErrors?.confirm).toBeTruthy();
    const r = await createCustomerInvite(undefined, form({ fullName: "Ayşe Demir", email, sendEmail: "on", confirm: "on" }));
    expect((await byCode(r!.data!.code as string)).emailSentAt).toBeTruthy();

    await db.update(s.businessMembers).set({ role: "accountant" }).where(eq(s.businessMembers.businessId, b.id));
    await loginAs(user.id);
    expect((await createCustomerInvite(undefined, form({ fullName: "Can Kaya" })))?.error).toBeTruthy();
    const other = await firm("pending");
    await loginAs(other.user.id);
    expect((await createCustomerInvite(undefined, form({ fullName: "Can Kaya" })))?.error).toContain("onaylandıktan sonra");
  });

  it("çift davetle kaydolur, plan oluşunca müşteri kartı bağlanır, firmaya bildirim gider", async () => {
    const { user, firm: b } = await firm();
    await loginAs(user.id);
    const r = await createCustomerInvite(undefined, form({ fullName: "Zeynep Ak", addCustomer: "on" }));
    const code = r!.data!.code as string;
    logout();
    const email = `${uniq("zeynep")}@ornek.com`;
    await expect(registerCouple(undefined, form({ firstName: "Zeynep", lastName: "Ak", email, phone: "", password: "GucluSifre2026", kvkk: "on", terms: "on", inviteCode: code }))).rejects.toThrow(/REDIRECT/);
    let inv = await byCode(code);
    expect(inv.registeredAt).toBeTruthy();
    expect(inv.coupleId).toBeNull();
    const { couple } = await createCouple(inv.userId!);
    await linkInvitesToCouple(inv.userId!);
    inv = await byCode(code);
    expect(inv.coupleId).toBe(couple.id);
    const [card] = await db.select().from(s.customers).where(eq(s.customers.id, inv.customerId!));
    expect(card.coupleId).toBe(couple.id);
    expect((await invitingFirms(couple.id, 30)).map((f) => f.id)).toEqual([b.id]);
    const notes = await db.select().from(s.notifications).where(eq(s.notifications.userId, user.id));
    expect(notes.some((n) => n.type === "customer_invite_joined")).toBe(true);

    // Rezervasyon, adres yazılmadan çiftin hesabına önerilir ve çift onaylar
    const [res] = await db.insert(s.reservations).values({ businessId: b.id, customerId: card.id, code: uniq("R").slice(0, 20), title: "Zeynep düğün", startsAt: new Date(Date.now() + 30 * DAY), endsAt: new Date(Date.now() + 30 * DAY + 3600_000), status: "confirmed", createdBy: user.id }).returning();
    await loginAs(user.id);
    const asked = await inviteCoupleToReservation(undefined, form({ id: res.id }));
    expect(asked?.ok).toBe(true);
    expect(JSON.stringify(asked)).not.toContain(email);
    await loginAs(inv.userId!);
    expect((await respondReservationInvite(undefined, form({ id: res.id, decision: "accept" })))?.ok).toBe(true);
    expect((await db.select().from(s.reservations).where(eq(s.reservations.id, res.id)))[0].coupleId).toBe(couple.id);
  });

  it("genel bağlantıdan her çift ayrı satır olur; aynı çift iki kez sayılmaz; kişisel davet bir kez kullanılır", async () => {
    const { user, firm: b } = await firm();
    const open = await generalInvite(b.id, user.id);
    expect((await generalInvite(b.id, user.id)).id).toBe(open.id);
    const people = [];
    for (let i = 0; i < 2; i++) {
      const u = await createUser("couple", `Çift${i}`);
      await createCouple(u.id);
      await loginAs(u.id);
      expect((await acceptCustomerInvite(undefined, form({ code: open.code })))?.ok).toBe(true);
      expect((await acceptCustomerInvite(undefined, form({ code: open.code })))?.ok).toBe(true);
      people.push(u);
    }
    const rows = await db.select().from(s.customerInvites).where(and(eq(s.customerInvites.businessId, b.id), eq(s.customerInvites.kind, "link")));
    expect(rows).toHaveLength(2);
    const cards = await db.select().from(s.customers).where(eq(s.customers.businessId, b.id));
    expect(cards).toHaveLength(2);
    expect(cards.every((c) => c.source === "invite" && !c.email && !c.phone)).toBe(true);

    const other = await firm();
    await loginAs(other.user.id);
    const code = (await createCustomerInvite(undefined, form({ fullName: "Tek Kişi" })))!.data!.code as string;
    await loginAs(people[0].id);
    expect((await acceptCustomerInvite(undefined, form({ code })))?.ok).toBe(true);
    await loginAs(people[1].id);
    expect((await acceptCustomerInvite(undefined, form({ code })))?.error).toBeTruthy();
  });

  it("başka firmanın daveti silinemez; istemeyen adrese e-posta gitmez", async () => {
    const a = await firm();
    const b = await firm();
    await loginAs(a.user.id);
    const email = `${uniq("ret")}@ornek.com`;
    const code = (await createCustomerInvite(undefined, form({ fullName: "Ret Eden", email })))!.data!.code as string;
    const inv = await byCode(code);
    await loginAs(b.user.id);
    await deleteCustomerInvite(form({ id: inv.id }));
    expect(await byCode(code)).toBeTruthy();
    logout();
    expect((await optOutInvite(undefined, form({ code })))?.ok).toBe(true);
    expect(await isOptedOut(email, null)).toBe(true);
    await loginAs(b.user.id);
    const r = await createCustomerInvite(undefined, form({ fullName: "Ret Eden", email, sendEmail: "on", confirm: "on" }));
    expect(r?.message).toContain("almak istemiyor");
  });
});

describe("firma daveti ve ödül", () => {
  let adminId: string;
  beforeAll(async () => {
    adminId = (await createUser("admin")).id;
    const [role] = await db.select().from(s.roles).where(eq(s.roles.key, "super_admin"));
    await db.insert(s.userRoles).values({ userId: adminId, roleId: role.id });
  });
  const invite = async (userId: string, email: string) => {
    await loginAs(userId);
    const r = await businessCreateInvite(undefined, form({ businessName: "Davetli Firma", email }));
    expect(r?.ok).toBe(true);
    return r!.data!.code as string;
  };
  const approve = async (id: string) => {
    await loginAs(adminId);
    return reviewBusiness(undefined, form({ id, decision: "approve" }));
  };

  it("ödül kayıtta değil onayda verilir, süre üst üste eklenir, ortaklık önerisi açılır", async () => {
    const me = await firm();
    const joined = await firm("pending");
    const code = await invite(me.user.id, `${uniq("yeni")}@ornek.com`);
    expect((await loadInvite(code))?.view).toMatchObject({ source: "business", inviterName: me.firm.displayName });
    await markInviteRegistered(code, joined.firm.id, joined.firm.email, joined.firm.phone);
    expect(await until(me.firm.id)).toBeNull();
    expect((await approve(joined.firm.id))?.ok).toBe(true);
    const first = (await until(me.firm.id))!;
    expect(Math.round((first.getTime() - Date.now()) / DAY)).toBe(30);
    expect(await rewardInviter(joined.firm.id)).toBe(false);
    const [pair] = await db.select().from(s.businessPartnerships).where(eq(s.businessPartnerships.partnerBusinessId, joined.firm.id));
    expect(pair).toMatchObject({ requesterBusinessId: me.firm.id, status: "pending" });
    const notes = await db.select().from(s.notifications).where(eq(s.notifications.userId, me.user.id));
    expect(notes.map((n) => n.type)).toEqual(expect.arrayContaining(["vendor_invite_joined", "invite_reward"]));

    // Bağlantıya dokunmadan aynı telefonla kaydolan firma da tanınır
    const second = await firm("pending");
    await loginAs(me.user.id);
    await businessCreateInvite(undefined, form({ businessName: "İkinci", phone: second.firm.phone }));
    await markInviteRegistered(null, second.firm.id, second.firm.email, second.firm.phone);
    await approve(second.firm.id);
    expect(Math.round(((await until(me.firm.id))!.getTime() - first.getTime()) / DAY)).toBe(30);

    // Kaydolmuş firmanın daveti silinemez
    const [inv] = await db.select().from(s.vendorInvites).where(eq(s.vendorInvites.code, code));
    await loginAs(me.user.id);
    await businessDeleteInvite(form({ id: inv.id }));
    expect(await loadInvite(code)).toBeTruthy();

    // Öne çıkan bölümünde görünür, olağan listede yalnızca etiket alır
    const feat = await featuredFirms({ cityId: 34, limit: 500 });
    expect(feat.some((f) => f.id === me.firm.id)).toBe(true);
    expect((await featuredFirms({ cityId: 35, limit: 500 })).some((f) => f.id === me.firm.id)).toBe(false);
    const found = await searchBusinesses({ ...parseSearchParams({}), q: me.firm.displayName }, { cityId: 34 });
    expect(found.items[0]).toMatchObject({ id: me.firm.id, featured: true });
  });

  it("aynı vergi numarası ya da ortak yönetici ödül kazandırmaz; onay yine tamamlanır", async () => {
    for (const how of ["vergi", "ekip"] as const) {
      const me = await firm();
      const own = await firm("pending");
      if (how === "vergi") await db.update(s.businesses).set({ taxNumber: me.firm.taxNumber }).where(eq(s.businesses.id, own.firm.id));
      else await db.insert(s.businessMembers).values({ businessId: own.firm.id, userId: me.user.id, role: "manager" });
      const code = await invite(me.user.id, `${uniq("kendi")}@ornek.com`);
      await markInviteRegistered(code, own.firm.id, own.firm.email, own.firm.phone);
      expect((await approve(own.firm.id))?.ok).toBe(true);
      expect(await until(me.firm.id)).toBeNull();
    }
  });

  it("aynı firmayı iki firma davet ettiyse yalnızca kaydın geldiği davet kazanır", async () => {
    const a = await firm();
    const b = await firm();
    const joined = await firm("pending");
    const email = `${uniq("ortak")}@ornek.com`;
    await invite(a.user.id, email);
    const codeB = await invite(b.user.id, email);
    await markInviteRegistered(codeB, joined.firm.id, email, null);
    await approve(joined.firm.id);
    expect(await until(b.firm.id)).toBeTruthy();
    expect(await until(a.firm.id)).toBeNull();
  });

  it("kayıtlı firma davet edilmez; iletişim bilgisi olmadan davet açılmaz", async () => {
    const me = await firm();
    const other = await firm();
    await loginAs(me.user.id);
    expect((await businessCreateInvite(undefined, form({ businessName: "Var Olan", email: other.firm.email })))?.error).toContain("zaten DüğünOS'ta");
    expect((await businessCreateInvite(undefined, form({ businessName: "Bilgisiz" })))?.fieldErrors?.phone).toBeTruthy();
  });
});
