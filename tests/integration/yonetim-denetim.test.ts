import { afterEach, describe, expect, it, vi } from "vitest";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { changePassword, openNotification, requestAccountDeletion, saveNotificationPrefs, startTotpSetup } from "@/server/actions/account";
import { answerTicket, eraseUserData, resendAdminInvite, reviewBusiness, saveCategory, saveContentPage, setBusinessStatus } from "@/server/actions/admin";
import { appealBusinessDecision } from "@/server/actions/trust";
import { uploadBusinessDocument } from "@/server/actions/business";
import { adminIds } from "@/server/admins";
import * as mail from "@/server/mail";
import { notify, retryNotificationMails } from "@/server/notify";
import { cronState, purgeExpired, runCron } from "@/server/sistem/cron";
import { addMember, and, createBusiness, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function admin(role = "super_admin") {
  const u = await createUser("admin");
  const [r] = await db.select().from(s.roles).where(eq(s.roles.key, role));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: r.id });
  return u;
}
const notes = (userId: string, type?: string) => db.select().from(s.notifications).where(and(eq(s.notifications.userId, userId), type ? eq(s.notifications.type, type) : undefined));
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");

afterEach(() => vi.restoreAllMocks());

describe("yönetici bildirimleri", () => {
  it("yalnızca izni olan ve hesabı açık yöneticilere gider", async () => {
    const ops = await admin("operations");
    const editor = await admin("content_editor");
    const closed = await admin("operations");
    await db.update(s.users).set({ status: "suspended" }).where(eq(s.users.id, closed.id));
    const ids = await adminIds("admin.support.manage");
    expect(ids).toContain(ops.id);
    expect(ids).not.toContain(editor.id);
    expect(ids).not.toContain(closed.id);
  });
});

describe("firma askıya alma ve yeniden başvuru", () => {
  it("gerekçesiz askıya alınamaz; firma gerekçeyi görür, itiraz yöneticiye düşer, yanıt firmaya ulaşır", async () => {
    const ops = await admin("operations");
    const owner = await createUser("business");
    const b = await createBusiness(owner.id);
    const status = async () => (await db.select().from(s.businesses).where(eq(s.businesses.id, b.id)))[0];
    await loginAs(ops.id);
    expect((await setBusinessStatus(undefined, form({ id: b.id, status: "suspended", reason: "kısa" })))?.fieldErrors?.reason).toBeTruthy();
    expect((await status()).status).toBe("approved");
    expect((await setBusinessStatus(undefined, form({ id: b.id, status: "suspended", reason: "Fotoğraflar size ait değil." })))?.ok).toBe(true);
    expect(await status()).toMatchObject({ status: "suspended", rejectionReason: "Fotoğraflar size ait değil." });
    expect((await notes(owner.id, "business_status"))[0].body).toContain("Fotoğraflar size ait değil.");

    await loginAs(owner.id);
    expect((await appealBusinessDecision(undefined, form({ body: "Fotoğrafların asıllarını ve sözleşmeyi ekliyoruz." })))?.ok).toBe(true);
    await vi.waitFor(async () => expect((await notes(ops.id, "admin_case")).length).toBe(1));

    await loginAs(ops.id);
    const [t] = await db.select().from(s.supportTickets).where(eq(s.supportTickets.businessId, b.id));
    expect((await answerTicket(undefined, form({ id: t.id, status: "resolved", note: "" })))?.fieldErrors?.note).toBeTruthy();
    expect((await answerTicket(undefined, form({ id: t.id, status: "resolved", note: "İtirazınız kabul edildi, profiliniz yayında." })))?.ok).toBe(true);
    expect((await notes(owner.id, "ticket"))[0]).toMatchObject({ body: "İtirazınız kabul edildi, profiliniz yayında.", link: "/isletme/bildirimler" });

    expect((await setBusinessStatus(undefined, form({ id: b.id, status: "approved" })))?.ok).toBe(true);
    expect(await status()).toMatchObject({ status: "approved", rejectionReason: null });
    // Bekleyen başvuru bu yoldan onaylanamaz
    await db.update(s.businesses).set({ status: "pending" }).where(eq(s.businesses.id, b.id));
    expect((await setBusinessStatus(undefined, form({ id: b.id, status: "approved" })))?.error).toBeTruthy();
  });

  it("reddedilen firma belge yükleyince yeniden onay sırasına girer", async () => {
    const ops = await admin("operations");
    const owner = await createUser("business");
    const b = await createBusiness(owner.id, "pending");
    await loginAs(ops.id);
    expect((await reviewBusiness(undefined, form({ id: b.id, decision: "reject", reason: "Vergi levhası okunmuyor." })))?.ok).toBe(true);
    expect((await reviewBusiness(undefined, form({ id: b.id, decision: "reject", reason: "Vergi levhası okunmuyor." })))?.error).toBeTruthy();
    await loginAs(owner.id);
    const fd = form({ docType: "vergi_levhasi" });
    fd.append("file", new File([PNG], "levha.png", { type: "image/png" }));
    expect(await uploadBusinessDocument(undefined, fd)).toMatchObject({ ok: true });
    expect((await db.select().from(s.businesses).where(eq(s.businesses.id, b.id)))[0]).toMatchObject({ status: "pending", rejectionReason: null });
    await vi.waitFor(async () => expect((await notes(ops.id, "admin_business")).length).toBe(1));
  });
});

describe("hesap güvenliği", () => {
  it("şifre değişince diğer oturumlar kapanır, bu oturum açık kalır", async () => {
    const u = await createUser("couple");
    await db.update(s.users).set({ passwordHash: await hashPassword("EskiSifre2026!") }).where(eq(s.users.id, u.id));
    await loginAs(u.id);
    await loginAs(u.id);
    const go = (cur: string, a: string, b = a) => changePassword(undefined, form({ currentPassword: cur, newPassword: a, newPassword2: b }));
    expect((await go("yanlis", "YeniSifre2026!"))?.fieldErrors?.currentPassword).toBeTruthy();
    expect((await go("EskiSifre2026!", "YeniSifre2026!", "baska"))?.fieldErrors?.newPassword2).toBeTruthy();
    expect((await go("EskiSifre2026!", "123"))?.fieldErrors?.newPassword).toBeTruthy();
    expect((await db.select().from(s.sessions).where(eq(s.sessions.userId, u.id))).length).toBe(2);
    expect((await go("EskiSifre2026!", "YeniSifre2026!"))?.ok).toBe(true);
    expect((await db.select().from(s.sessions).where(eq(s.sessions.userId, u.id))).length).toBe(1);
    const [after] = await db.select().from(s.users).where(eq(s.users.id, u.id));
    expect(await verifyPassword(after.passwordHash, "YeniSifre2026!")).toBe(true);
  });

  it("açık iki aşamalı doğrulama yeniden kurulumla kapatılamaz", async () => {
    const u = await createUser("couple");
    await db.update(s.users).set({ totpEnabled: true, totpSecretEnc: "x" }).where(eq(s.users.id, u.id));
    await loginAs(u.id);
    expect((await startTotpSetup())?.error).toBeTruthy();
    expect((await db.select().from(s.users).where(eq(s.users.id, u.id)))[0].totpEnabled).toBe(true);
  });

  it("bildirim tercihi kaydetmek kampanya iznini kendiliğinden geri almaz", async () => {
    const u = await createUser("couple");
    await db.insert(s.consentRecords).values({ userId: u.id, consentType: "ticari_ileti", version: "1", granted: true });
    await loginAs(u.id);
    const n = () => db.select().from(s.consentRecords).where(eq(s.consentRecords.userId, u.id));
    await saveNotificationPrefs(undefined, form({ types: ["new_bid"], marketingShown: "1", marketing: "on" }));
    await saveNotificationPrefs(undefined, form({ types: ["new_bid"] }));
    expect((await n()).length).toBe(1);
    await saveNotificationPrefs(undefined, form({ types: ["new_bid"], marketingShown: "1" }));
    expect((await n()).length).toBe(2);
  });

  it("bildirim yalnızca sahibince açılır ve site içine yönlendirir", async () => {
    const a = await createUser("couple");
    const b = await createUser("couple");
    const [n] = await db.insert(s.notifications).values({ userId: a.id, type: "new_bid", title: "Teklif", link: "/panel/teklifler" }).returning();
    await loginAs(b.id);
    await openNotification(form({ id: n.id }));
    expect((await notes(a.id))[0].readAt).toBeNull();
    await loginAs(a.id);
    await expect(openNotification(form({ id: n.id }))).rejects.toThrow("REDIRECT:/panel/teklifler");
    expect((await notes(a.id))[0].readAt).not.toBeNull();
    await db.update(s.notifications).set({ link: "//kotu.example" }).where(eq(s.notifications.id, n.id));
    await expect(openNotification(form({ id: n.id }))).resolves.toBeUndefined();
  });
});

describe("KVKK veri silme", () => {
  const close = async (userId: string) => {
    await db.update(s.users).set({ passwordHash: await hashPassword("Sifre2026!") }).where(eq(s.users.id, userId));
    await loginAs(userId);
    await expect(requestAccountDeletion(undefined, form({ password: "Sifre2026!" }))).rejects.toThrow("REDIRECT:/giris?hesap=kapatildi");
  };

  it("yalnızca kapatılmış hesapta, yetkili yöneticiyle ve onay yazısıyla çalışır; eşin planı korunur", async () => {
    const boss = await admin();
    const ops = await admin("operations");
    const a = await createUser("couple", "Elif");
    const partner = await createUser("couple", "Ahmet");
    const { couple, project } = await createCouple(a.id);
    await addMember(couple.id, partner.id, "partner");
    await loginAs(boss.id);
    expect((await eraseUserData(undefined, form({ userId: a.id, onay: "SİL" })))?.error).toBeTruthy();
    await close(a.id);
    await vi.waitFor(async () => expect((await notes(ops.id, "admin_case")).some((n) => n.title.includes("veri silme"))).toBe(true));
    await loginAs(ops.id);
    expect((await eraseUserData(undefined, form({ userId: a.id, onay: "SİL" })))?.error).toBeTruthy();
    await loginAs(boss.id);
    expect((await eraseUserData(undefined, form({ userId: a.id, onay: "evet" })))?.fieldErrors?.onay).toBeTruthy();
    expect((await eraseUserData(undefined, form({ userId: a.id, onay: "sil" })))?.ok).toBe(true);
    const [gone] = await db.select().from(s.users).where(eq(s.users.id, a.id));
    expect(gone).toMatchObject({ email: `${a.id}@silindi.invalid`, phone: null, status: "deleted" });
    expect((await db.select().from(s.userProfiles).where(eq(s.userProfiles.userId, a.id)))[0].firstName).toBe("Silinmiş");
    expect((await db.select().from(s.supportTickets).where(eq(s.supportTickets.openedBy, a.id)))[0].status).toBe("resolved");
    expect((await db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, project.id))).length).toBe(1);

    // Eş de kapatınca ortak plan silinir, çift adı kalmaz
    await close(partner.id);
    await loginAs(boss.id);
    expect((await eraseUserData(undefined, form({ userId: partner.id, onay: "SİL" })))?.ok).toBe(true);
    expect((await db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, project.id))).length).toBe(0);
    expect((await db.select().from(s.couples).where(eq(s.couples.id, couple.id)))[0].displayName).toBe("Silinmiş hesap");
    expect((await eraseUserData(undefined, form({ userId: partner.id, onay: "SİL" })))?.error).toMatch(/zaten/);
  });

  it("tek başına yürütülen firma, sahibi hesabını kapatınca yayından kalkar ve sahipsiz yayına alınamaz", async () => {
    const boss = await admin();
    const owner = await createUser("business");
    const b = await createBusiness(owner.id);
    await close(owner.id);
    expect((await db.select().from(s.businesses).where(eq(s.businesses.id, b.id)))[0].status).toBe("suspended");
    await loginAs(boss.id);
    expect((await setBusinessStatus(undefined, form({ id: b.id, status: "approved" })))?.error).toMatch(/hesabı kalmamış/);
    expect((await eraseUserData(undefined, form({ userId: owner.id, onay: "SİL" })))?.ok).toBe(true);
    expect((await db.select().from(s.businesses).where(eq(s.businesses.id, b.id)))[0]).toMatchObject({ phone: "", email: "", contactName: "Silinmiş hesap" });
  });
});

describe("e-posta teslimi ve zamanlayıcı", () => {
  it("gönderilemeyen bildirim e-postası yeniden denenir, iki kez gitmez ve 24 saatten sonra bırakılır", async () => {
    const u = await createUser("couple");
    const state = async () => (await notes(u.id))[0].channels;
    const send = vi.spyOn(mail, "sendMail").mockRejectedValue(new Error("Resend 429"));
    await notify(u.id, { type: "new_bid", title: "Yeni teklif", link: "/panel" });
    await vi.waitFor(async () => expect((await state()).email).toBe("failed"));
    const at = (m: number) => new Date(Date.now() + m * 60_000);
    const mine = () => send.mock.calls.filter(([m]) => m.to === u.email).length;
    await retryNotificationMails(at(5), 100);
    expect(mine()).toBe(1);
    await retryNotificationMails(at(11), 1);
    send.mockResolvedValue({ delivered: true } as Awaited<ReturnType<typeof mail.sendMail>>);
    await Promise.all([retryNotificationMails(at(60), 100), retryNotificationMails(at(60), 100)]);
    expect((await state()).email).toBe("sent");
    const n = mine();
    await retryNotificationMails(at(120), 100);
    expect(mine()).toBe(n);
    await db.update(s.notifications).set({ channels: { email: "failed" }, createdAt: at(-25 * 60) }).where(eq(s.notifications.userId, u.id));
    await retryNotificationMails(at(0), 100);
    expect(mine()).toBe(n);
  });

  it("bir iş hata verince diğerleri çalışır, hata kaydı ve pano durumu tutulur", async () => {
    const ran: string[] = [];
    const r = await runCron([
      { key: "a", label: "Bozuk iş", run: async () => { throw new Error("deneme arızası"); } },
      { key: "b", label: "Sağlam iş", run: async () => { ran.push("b"); return 3; } },
    ]);
    expect(ran).toEqual(["b"]);
    expect(r.failed).toEqual([{ key: "a", label: "Bozuk iş" }]);
    expect((await cronState())?.failed[0].label).toBe("Bozuk iş");
    expect((await db.select().from(s.systemErrors).where(eq(s.systemErrors.route, "/zamanlayici/a"))).length).toBe(1);
  });

  it("süresi dolan oturumlar silinir, açık olanlar kalır", async () => {
    const u = await createUser("couple");
    await loginAs(u.id);
    await db.insert(s.sessions).values({ userId: u.id, tokenHash: `eski-${u.id}`, mfaPassed: true, expiresAt: new Date(Date.now() - 3 * 864e5) });
    await purgeExpired();
    expect((await db.select().from(s.sessions).where(eq(s.sessions.userId, u.id))).length).toBe(1);
  });
});

describe("içerik ve yetki düzeltmeleri", () => {
  it("kategori kendi alt dalına bağlanamaz; sayfa düzeltmesi ilk yayın tarihini korur; davet yeniden gönderilir", async () => {
    const boss = await admin();
    await loginAs(boss.id);
    const k = Date.now().toString(36);
    const [a] = await db.insert(s.categories).values({ name: `A${k}`, slug: `a-${k}` }).returning();
    const [b] = await db.insert(s.categories).values({ name: `B${k}`, slug: `b-${k}`, parentId: a.id }).returning();
    expect((await saveCategory(undefined, form({ id: a.id, name: `A${k}`, slug: a.slug, parentId: b.id })))?.fieldErrors?.parentId).toBeTruthy();
    expect((await saveCategory(undefined, form({ id: a.id, name: `A${k}`, slug: a.slug, parentId: "" })))?.ok).toBe(true);

    const first = new Date("2026-01-05T10:00:00Z");
    const [p] = await db.insert(s.contentPages).values({ title: `Sayfa ${k}`, slug: `sayfa-${k}`, section: "sayfa", body: "Metin", isPublished: true, publishedAt: first }).returning();
    expect((await saveContentPage(undefined, form({ id: p.id, title: p.title, slug: p.slug, section: "sayfa", body: "Yeni metin", isPublished: "on" })))?.ok).toBe(true);
    expect((await db.select().from(s.contentPages).where(eq(s.contentPages.id, p.id)))[0].publishedAt).toEqual(first);

    const invited = await admin("auditor");
    expect((await resendAdminInvite(undefined, form({ userId: invited.id })))?.ok).toBe(true);
    await db.update(s.users).set({ lastLoginAt: new Date() }).where(eq(s.users.id, invited.id));
    expect((await resendAdminInvite(undefined, form({ userId: invited.id })))?.error).toBeTruthy();
  });
});
