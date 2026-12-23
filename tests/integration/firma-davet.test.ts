import { beforeAll, describe, expect, it } from "vitest";
import { adminCreateInvite, adminImportInvites, coupleCreateInvite, optOutInvite } from "@/server/actions/vendor-invites";
import { registerBusiness } from "@/server/actions/auth";
import { loadInvite, markInviteOpened, sendInviteEmail } from "@/server/vendor-invites";
import { renderInviteImage } from "@/server/vendor-invite-image";
import { desc } from "drizzle-orm";
import { createBusiness, createCouple, createUser, db, eq, form, loginAs, s, uniq } from "../support/factory";

async function admin() {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, "super_admin"));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u;
}

describe("firma davet sistemi", () => {
  let adminId: string;
  beforeAll(async () => {
    await db.delete(s.rateLimits);
    adminId = (await admin()).id;
  });

  it("yönetici tek firma davet eder; davet e-postası gönderilir, görsel üretilir", async () => {
    await loginAs(adminId);
    const [cat] = await db.select().from(s.categories).where(eq(s.categories.slug, "fotograf-ve-video"));
    const email = `${uniq("foto")}@ornek.com`;
    const r = await adminCreateInvite(undefined, form({ businessName: "Işık Fotoğraf", email, phone: `0532 ${String(Date.now()).slice(-7)}`, categoryId: cat.id, cityId: "35", design: "foto", sendEmail: "on" }));
    expect(r?.ok).toBe(true);
    const code = r!.data!.code as string;
    const loaded = await loadInvite(code);
    expect(loaded?.view).toMatchObject({ businessName: "Işık Fotoğraf", categoryName: "Fotoğraf & Video", cityName: "İzmir", design: "foto" });
    expect(loaded?.photoPath).toBe("/og/kategori/fotograf.jpg");
    expect(loaded?.invite.emailSentAt).toBeTruthy();

    const res = await renderInviteImage(loaded!.view, "kare", { photoPath: loaded!.photoPath });
    const png = new Uint8Array(await res.arrayBuffer());
    expect(res.headers.get("content-type")).toBe("image/png");
    expect(png.byteLength).toBeGreaterThan(20_000);

    // aynı e-posta ikinci kez davet edilmez
    const dup = await adminCreateInvite(undefined, form({ businessName: "Işık Fotoğraf 2", email }));
    expect(dup?.error).toContain("daha önce davet");
  });

  it("toplu listede kategori/il/ilçe eşlenir, kayıtlı firmalar atlanır", async () => {
    await loginAs(adminId);
    const e1 = `${uniq("a")}@ornek.com`;
    const existing = await createBusiness((await createUser("business")).id);
    const text = `firma;e-posta;kategori;il;ilçe\nA Gelinlik;${e1};gelinlik;istanbul;kadıköy\nKayıtlı Firma;${existing.email};;;\nB Kuaför;;Olmayan Kategori;Ankara;`;
    const r = await adminImportInvites(undefined, form({ rows: text, design: "murdum" }));
    expect(r?.ok).toBe(true);
    expect(r?.message).toContain("2 firma eklendi");
    expect(r?.message).toContain("1 firma zaten");
    expect(r?.message).toContain("Olmayan Kategori");
    const [row] = await db.select().from(s.vendorInvites).where(eq(s.vendorInvites.email, e1));
    expect(row.cityId).toBe(34);
    expect(row.districtId).toBeTruthy();
    expect(row.categoryId).toBeTruthy();
    expect(row.design).toBe("murdum");
  });

  it("abonelikten çıkan adrese tekrar e-posta gitmez", async () => {
    await loginAs(adminId);
    const email = `${uniq("cik")}@ornek.com`;
    const r = await adminCreateInvite(undefined, form({ businessName: "Çıkan Firma", email }));
    const code = r!.data!.code as string;
    expect((await optOutInvite(undefined, form({ code })))?.ok).toBe(true);
    const sent = await sendInviteEmail(code);
    expect(sent).toMatchObject({ ok: false, reason: "opted_out" });
  });

  it("çift firmasını davet eder; firma davetle kaydolunca çifte bildirim gider", async () => {
    const u = await createUser("couple", "Ayşe");
    const { couple } = await createCouple(u.id);
    await loginAs(u.id);
    const r = await coupleCreateInvite(undefined, form({ businessName: "Mavi Organizasyon", phone: `0533 ${String(Date.now()).slice(-7)}`, design: "foto" }));
    expect(r?.ok).toBe(true);
    const code = r!.data!.code as string;
    const loaded = await loadInvite(code);
    expect(loaded?.view).toMatchObject({ source: "couple", coupleName: couple.displayName });
    await markInviteOpened(loaded!.invite.id);

    // firma bağlantıdan kaydolur
    const [district] = await db.select().from(s.districts).where(eq(s.districts.cityId, 34)).limit(1);
    const [cat] = await db.select().from(s.categories).where(eq(s.categories.slug, "organizasyon"));
    const fd = form({
      inviteCode: code, firstName: "Mavi", lastName: "Yetkili", email: `${uniq("mavi")}@ornek.com`, password: "GucluSifre2026",
      legalName: "Mavi Organizasyon Ltd", displayName: "Mavi Organizasyon", taxOffice: "Kadıköy", taxNumber: "1234567890", phone: "05332223344",
      businessEmail: `${uniq("mavi-is")}@ornek.com`, cityId: "34", districtId: String(district.id), address: "Örnek Mah. Deneme Sok. No: 1", categoryId: cat.id, kvkk: "on", terms: "on",
    });
    fd.append("licenses", new File([Buffer.from("%PDF-1.4 test")], "vergi.pdf", { type: "application/pdf" }));
    await expect(registerBusiness(undefined, fd)).rejects.toThrow(/REDIRECT/);
    const after = await loadInvite(code);
    expect(after?.invite.registeredAt).toBeTruthy();
    expect(after?.invite.businessId).toBeTruthy();
    const notes = await db.select().from(s.notifications).where(eq(s.notifications.userId, u.id));
    expect(notes.some((n) => n.type === "vendor_invite_joined")).toBe(true);
  });

  it("eksik başvuru firma oluşturmaz; takılan alanlar girilen bilgiler olmadan denetim kaydına düşer", async () => {
    const email = `${uniq("eksik")}@ornek.com`;
    const r = await registerBusiness(undefined, form({ firstName: "Eksik", lastName: "Firma", email, password: "kisa", kvkk: "on", terms: "on" }));
    expect(r?.fieldErrors).toMatchObject({ categoryId: "Sektör seçin.", cityId: "İl seçin.", districtId: "İlçe seçin." });
    expect(r?.fieldErrors?.password).toBeTruthy();
    const [log] = await db.select().from(s.auditLogs).where(eq(s.auditLogs.action, "business.register_incomplete")).orderBy(desc(s.auditLogs.createdAt)).limit(1);
    expect(log.metadata.eksik).toEqual(expect.arrayContaining(["password", "districtId", "taxNumber"]));
    expect(JSON.stringify(log.metadata)).not.toContain(email);
  });
});
