import { beforeAll, describe, expect, it } from "vitest";
import { moderateListing } from "@/server/actions/admin";
import { approveContract, createContract } from "@/server/actions/contracts";
import { savePackage, saveService, setPackageStatus, setServiceStatus } from "@/server/actions/catalog";
import { requestPartnership, respondPartnership } from "@/server/actions/partners";
import { savePlannerItem, setPlannerItemStatus } from "@/server/actions/planner";
import { inviteTeamMember, registerTeamMember } from "@/server/actions/team";
import { listPublicPackages } from "@/server/queries/catalog";
import { findTeamInvite } from "@/server/queries/team";
import { cookieJar } from "../support/jar";
import { and, createBusiness, createCouple, createUser, db, eq, form, loginAs, logout, s, uniq } from "../support/factory";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");

async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}

/** Senaryo: "Yakında" olarak duran modüller artık çalışır; kiracı izolasyonu ve yönetici denetimi korunur. */
describe("açılan modüller", () => {
  let a: { owner: { id: string }; id: string; categoryId: string };
  let b: { owner: { id: string }; id: string };
  let pending: { owner: { id: string }; id: string; categoryId: string };

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    const mk = async (st: "approved" | "pending" = "approved") => {
      const owner = await createUser("business");
      const biz = await createBusiness(owner.id, st);
      return { owner, id: biz.id, categoryId: biz.primaryCategoryId! };
    };
    a = await mk();
    b = await mk();
    pending = await mk("pending");
  });

  it("hizmet ve paket: onaysız işletme yayınlayamaz, onaylı yayınlar ve paket herkese açık listede görünür", async () => {
    await asBusiness(pending.owner.id, pending.id);
    expect((await saveService(undefined, form({ name: "Düğün yemeği", categoryId: pending.categoryId, pricingModel: "per_person", basePrice: "1.500", publish: "1" })))?.error).toMatch(/onaylandıktan/);

    await asBusiness(a.owner.id, a.id);
    expect((await saveService(undefined, form({ name: "Düğün yemeği", categoryId: a.categoryId, pricingModel: "per_person", basePrice: "1.500", minGuests: "300", maxGuests: "100", publish: "1" })))?.fieldErrors?.maxGuests).toBeTruthy();
    expect((await saveService(undefined, form({ name: "Düğün yemeği", categoryId: a.categoryId, pricingModel: "per_person", basePrice: "1.500", publish: "1" })))?.ok).toBe(true);
    const items = JSON.stringify([{ description: "Salon kirası", amount: "100.000" }, { description: "Yemek", amount: "50.000" }]);
    expect((await savePackage(undefined, form({ name: "Standart düğün paketi", tier: "standart", items, publish: "1" })))?.ok).toBe(true);
    const pub = await listPublicPackages({ businessId: a.id });
    expect(pub.map((p) => p.name)).toContain("Standart düğün paketi");
  });

  it("başka işletme hizmeti değiştiremez", async () => {
    const [svc] = await db.select().from(s.services).where(eq(s.services.businessId, a.id));
    await asBusiness(b.owner.id, b.id);
    await setServiceStatus(form({ id: svc.id, op: "delete" }));
    const [still] = await db.select().from(s.services).where(eq(s.services.id, svc.id));
    expect(still.status).toBe("active");
  });

  it("yönetici paketi gerekçeyle yayından kaldırır; gerekçesiz kaldıramaz; işletme ancak düzeltip yeniden yayına alır", async () => {
    const [pkg] = await db.select().from(s.packages).where(eq(s.packages.ownerBusinessId, a.id));
    expect((await moderateListing(undefined, form({ kind: "package", id: pkg.id, status: "paused", reason: "Paket açıklamasında telefon numarası var" })))?.error).toBeTruthy();
    const admin = await createUser("admin");
    const [role] = await db.select().from(s.roles).where(eq(s.roles.key, "super_admin"));
    await db.insert(s.userRoles).values({ userId: admin.id, roleId: role.id });
    await loginAs(admin.id);
    expect((await moderateListing(undefined, form({ kind: "package", id: pkg.id, status: "paused", reason: "" })))?.error).toBeTruthy();
    expect((await moderateListing(undefined, form({ kind: "package", id: pkg.id, status: "paused", reason: "Paket açıklamasında telefon numarası var" })))?.ok).toBe(true);
    expect((await listPublicPackages({ businessId: a.id })).length).toBe(0);
    // İşletme yalnızca aç/kapa ile geri yayına alamaz; düzenleyip kaydedince yeniden yayına girer
    await asBusiness(a.owner.id, a.id);
    await expect(setPackageStatus(form({ id: pkg.id, op: "active" }))).rejects.toThrow(/denetim/);
    const items = JSON.stringify([{ description: "Salon kirası", amount: "100.000" }]);
    expect((await savePackage(undefined, form({ id: pkg.id, name: "Standart düğün paketi", tier: "standart", items, publish: "1" })))?.ok).toBe(true);
    expect((await listPublicPackages({ businessId: a.id })).length).toBe(1);
    const note = await db.select().from(s.notifications).where(and(eq(s.notifications.userId, a.owner.id), eq(s.notifications.type, "business_status")));
    expect(note.some((n) => n.title.includes("yayından kaldırıldı"))).toBe(true);
  });

  it("iş ortaklığı: iletişim bilgisi yazılamaz, karşı taraf kabul eder", async () => {
    await asBusiness(a.owner.id, a.id);
    expect((await requestPartnership(undefined, form({ partnerId: b.id, terms: "Bizi arayın 0532 111 22 33 lütfen" })))?.fieldErrors?.terms).toBeTruthy();
    expect((await requestPartnership(undefined, form({ partnerId: a.id, terms: "Kendi kendime ortaklık önerisi" })))?.error).toBeTruthy();
    expect((await requestPartnership(undefined, form({ partnerId: b.id, terms: "Birbirimize müşteri yönlendirelim", referral: "mutual" })))?.ok).toBe(true);
    const [p] = await db.select().from(s.businessPartnerships).where(eq(s.businessPartnerships.requesterBusinessId, a.id));
    // Talebi gönderen kendisi kabul edemez
    await expect(respondPartnership(form({ id: p.id, op: "accept" }))).rejects.toThrow();
    await asBusiness(b.owner.id, b.id);
    await respondPartnership(form({ id: p.id, op: "accept" }));
    const [after] = await db.select().from(s.businessPartnerships).where(eq(s.businessPartnerships.id, p.id));
    expect(after.status).toBe("active");
  });

  it("ekip daveti: bağlantıyla kayıt olan personel işletmeye eklenir, davet tek kullanımlıktır", async () => {
    await asBusiness(a.owner.id, a.id);
    const email = `${uniq("personel")}@test.local`;
    const r = await inviteTeamMember(undefined, form({ email, role: "staff", title: "Karşılama" }));
    expect(r?.ok).toBe(true);
    const token = String(r?.data?.link).split("/").pop()!;
    expect(await findTeamInvite(token)).toBeTruthy();
    logout();
    // Başarılı kayıt işletme paneline yönlendirir
    await expect(registerTeamMember(undefined, form({ token, firstName: "Ayşe", lastName: "Yılmaz", password: "Guclu-Sifre-2026!", kvkk: "on", terms: "on" }))).rejects.toThrow(/REDIRECT:\/isletme/);
    const [u] = await db.select().from(s.users).where(eq(s.users.email, email));
    const [m] = await db.select().from(s.businessMembers).where(and(eq(s.businessMembers.businessId, a.id), eq(s.businessMembers.userId, u.id)));
    expect(m.role).toBe("staff");
    expect(await findTeamInvite(token)).toBeFalsy();
  });

  it("balayı ve satın alım planlayıcı: çift kayıt ekler, siler; başka çiftin verisi etkilenmez", async () => {
    const p1 = await createUser("couple", "Elif");
    const c1 = await createCouple(p1.id);
    const p2 = await createUser("couple", "Zeynep");
    const c2 = await createCouple(p2.id);
    await loginAs(p1.id);
    expect((await savePlannerItem(undefined, form({ key: "honeymoon", title: "Kapadokya oteli", group: "konaklama", status: "booked", amount: "25.000" })))?.ok).toBe(true);
    expect((await savePlannerItem(undefined, form({ key: "purchases", title: "Buzdolabı", group: "", status: "ordered" })))?.fieldErrors?.group).toBeTruthy();
    expect((await savePlannerItem(undefined, form({ key: "honeymoon", title: "X", group: "uydurma", status: "booked" })))?.fieldErrors).toBeTruthy();
    const [row] = await db.select().from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, c1.project.id), eq(s.coupleToolData.key, "honeymoon")));
    const item = (row.data as { items: { id: string }[] }).items[0];
    await loginAs(p2.id);
    await setPlannerItemStatus(form({ key: "honeymoon", id: item.id, status: "__delete" })).catch(() => undefined);
    const [still] = await db.select().from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, c1.project.id), eq(s.coupleToolData.key, "honeymoon")));
    expect((still.data as { items: unknown[] }).items).toHaveLength(1);
    const [none] = await db.select().from(s.coupleToolData).where(eq(s.coupleToolData.projectId, c2.project.id));
    expect(none).toBeUndefined();
  });

  it("müşteri sözleşmesi: işletme yükler, yalnızca çiftin partneri onaylar, başka işletme rezervasyonuna yükleyemez", async () => {
    const p1 = await createUser("couple", "Elif");
    const { couple } = await createCouple(p1.id);
    const [res] = await db.insert(s.reservations).values({ businessId: a.id, coupleId: couple.id, title: "Düğün", startsAt: new Date("2027-08-20T17:00:00+03:00"), endsAt: new Date("2027-08-20T23:00:00+03:00"), status: "confirmed" }).returning();
    const mk = () => {
      const fd = form({ reservationId: res.id, title: "Düğün organizasyon sözleşmesi", totalAmount: "150.000", send: "1" });
      fd.append("file", new File([PNG], "sozlesme.png", { type: "image/png" }));
      return fd;
    };
    await asBusiness(b.owner.id, b.id);
    expect((await createContract(undefined, mk()))?.fieldErrors?.reservationId).toBeTruthy();
    await asBusiness(a.owner.id, a.id);
    expect((await createContract(undefined, mk()))?.ok).toBe(true);
    const [c] = await db.select().from(s.contracts).where(eq(s.contracts.reservationId, res.id));
    expect(c.status).toBe("sent");
    await loginAs(p1.id);
    expect((await approveContract(undefined, form({ id: c.id })))?.error).toBeTruthy();
    expect((await approveContract(undefined, form({ id: c.id, confirm: "on" })))?.ok).toBe(true);
    const [after] = await db.select().from(s.contracts).where(eq(s.contracts.id, c.id));
    expect(after.status).toBe("approved_by_customer");
  });
});
