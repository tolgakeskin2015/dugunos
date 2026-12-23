import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { env } from "@/lib/env";
import { iysLine } from "@/lib/auto-invite";
import { importIysResult, markOptoutsReported, saveAutoInviteSettings } from "@/server/actions/auto-invite";
import { approveAllSocialPosts } from "@/server/actions/social";
import { adminImportInvites, adminSendPending } from "@/server/actions/vendor-invites";
import { invitesToCheck, runAutoInvites, sendQueuedInvites, unreportedOptouts } from "@/server/auto-invite";
import { remindSocialStock, socialStock } from "@/server/social/stock";
import { saveAccount } from "@/server/social";
import { createUser, db, eq, form, loginAs, s } from "../support/factory";

/** Çarşamba 16:55 (Türkiye): gün içindeki pay en yüksek, tur başına 3 davet */
const LATE = new Date("2027-01-06T13:55:00Z");
const company = { title: "Örnek Turizm Ltd. Şti.", mersis: "0123456789012345", daily: "20", from: "10", to: "17" };
const DATE = "2026-12-23 10:00:00";
const iysFile = (rows: [string, "ONAY" | "RET"][]) => new File([rows.map(([e, st]) => `EPOSTA,HS_WEB,${e},${st},${DATE},TACIR`).join("\n")], "iys.csv", { type: "text/csv" });
const withFile = (f: File) => {
  const fd = new FormData();
  fd.set("file", f);
  return fd;
};
const emails = ["bir@ornek.com", "iki@ornek.com", "uc@ornek.com"];
const byEmail = async (e: string) => (await db.select().from(s.vendorInvites).where(eq(s.vendorInvites.email, e)))[0];

describe("tanıtım ve davet otomasyonu", () => {
  let adminId: string;
  let mails: { to: string[]; text: string; html: string }[];
  let status: number;
  beforeAll(async () => {
    const u = await createUser("admin");
    const [role] = await db.select().from(s.roles).where(eq(s.roles.key, "super_admin"));
    await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
    adminId = u.id;
  });
  beforeEach(async () => {
    await db.delete(s.vendorInvites);
    await db.delete(s.marketingOptouts);
    await db.delete(s.notifications).where(eq(s.notifications.userId, adminId));
    await db.delete(s.siteContent).where(eq(s.siteContent.key, "tanitim.davet"));
    await loginAs(adminId);
    mails = [];
    status = 200;
    vi.stubGlobal("fetch", async (_: string, init: RequestInit) => {
      if (status === 200) mails.push(JSON.parse(String(init.body)));
      return new Response("{}", { status });
    });
    (env as { RESEND_API_KEY?: string }).RESEND_API_KEY = "test";
    await adminImportInvites(undefined, form({ rows: `firma;e-posta\nBir;${emails[0]}\nİki;${emails[1]}\nÜç;${emails[2]}`, sendEmail: "on" }));
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    delete (env as { RESEND_API_KEY?: string }).RESEND_API_KEY;
  });
  const toFirms = () => mails.filter((m) => emails.includes(m.to[0]));

  it("İYS denetimi olmadan toplu davet hiçbir yoldan gitmez", async () => {
    expect((await saveAutoInviteSettings(undefined, form({ ...company, mersis: "", enabled: "on" })))?.error).toMatch(/MERSİS/);
    expect((await saveAutoInviteSettings(undefined, form({ ...company, enabled: "on" })))?.ok).toBe(true);
    expect(await runAutoInvites(LATE)).toBe(0);
    expect((await adminSendPending())?.error).toMatch(/İYS/);
    // Panelin İYS'ye yüklenecek dosyası geri yüklenirse onay sayılmaz
    const own = new File([(await invitesToCheck()).map((e) => iysLine(e, "ONAY", null)).join("\r\n")], "kendi.csv");
    expect((await importIysResult(undefined, withFile(own)))?.error).toBeTruthy();
    expect(toFirms()).toHaveLength(0);
  });

  it("onaylılara tek kez gider, ret verene ve listede olmayana gitmez; kapalıyken durur", async () => {
    await saveAutoInviteSettings(undefined, form(company));
    expect((await importIysResult(undefined, withFile(iysFile([[emails[0], "ONAY"], [emails[1], "RET"]]))))?.message).toContain("1 davet İYS onaylı, 1 davet ret");
    expect(await runAutoInvites()).toBe(0);
    const [a, b] = await Promise.all([sendQueuedInvites(3), sendQueuedInvites(3)]);
    expect(a.sent + b.sent).toBe(1);
    expect(toFirms().map((m) => m.to[0])).toEqual([emails[0]]);
    expect(toFirms()[0].html).toContain("MERSİS: 0123456789012345");
    expect(toFirms()[0].text).toContain("Örnek Turizm");
    expect((await byEmail(emails[1])).emailSentAt).toBeNull();
    expect(await invitesToCheck()).toEqual([emails[2]]);
  });

  it("denetim eskiyince gönderim durur ve yöneticiye bir kez haber verilir", async () => {
    await saveAutoInviteSettings(undefined, form({ ...company, enabled: "on" }));
    await importIysResult(undefined, withFile(iysFile([[emails[0], "ONAY"]])));
    await db.update(s.vendorInvites).set({ iysCheckedAt: new Date(LATE.getTime() - 4 * 86_400_000) }).where(eq(s.vendorInvites.email, emails[0]));
    expect(await runAutoInvites(LATE)).toBe(0);
    await db.update(s.vendorInvites).set({ iysCheckedAt: new Date(LATE.getTime() - 86_400_000) }).where(eq(s.vendorInvites.email, emails[0]));
    expect(await runAutoInvites(LATE)).toBe(1);
    await runAutoInvites(LATE);
    expect((await db.select().from(s.notifications).where(eq(s.notifications.userId, adminId))).filter((n) => n.type === "auto_invite_iys")).toHaveLength(1);
  });

  it("e-posta servisi reddederse davet sırada kalır, adres hatalıysa sıradan çıkar", async () => {
    await saveAutoInviteSettings(undefined, form(company));
    await importIysResult(undefined, withFile(iysFile([[emails[0], "ONAY"], [emails[1], "ONAY"]])));
    status = 429;
    expect(await sendQueuedInvites(3)).toMatchObject({ sent: 0, failed: 0, stopped: expect.stringContaining("429") });
    expect(await byEmail(emails[0])).toMatchObject({ emailSentAt: null, emailError: null });
    status = 422;
    expect(await sendQueuedInvites(1)).toMatchObject({ sent: 0, failed: 1 });
    expect((await byEmail(emails[0])).emailError).toContain("422");
    status = 200;
    expect(await sendQueuedInvites(3)).toMatchObject({ sent: 1 });
  });

  it("abonelikten çıkan sıradan düşer ve İYS bildirimi izlenir", async () => {
    await saveAutoInviteSettings(undefined, form(company));
    await importIysResult(undefined, withFile(iysFile([[emails[0], "ONAY"]])));
    await db.insert(s.marketingOptouts).values({ email: emails[0] });
    expect(await sendQueuedInvites(3)).toMatchObject({ sent: 0, failed: 0 });
    const outs = await unreportedOptouts();
    expect(outs).toHaveLength(1);
    await runAutoInvites(LATE);
    expect((await db.select().from(s.notifications).where(eq(s.notifications.userId, adminId))).map((n) => n.type)).toContain("iys_optout");
    expect((await markOptoutsReported(undefined, form({ ids: outs[0].id })))?.ok).toBe(true);
    expect(await unreportedOptouts()).toHaveLength(0);
  });

  it("yetkisiz kişi ayarları değiştiremez", async () => {
    await loginAs((await createUser("couple")).id);
    expect((await saveAutoInviteSettings(undefined, form({ ...company, enabled: "on" })))?.error).toBeTruthy();
    expect((await approveAllSocialPosts())?.error).toBeTruthy();
  });

  it("taslakların hepsi ayrı saatlere yerleşir; takvim boşsa haftada bir haber verilir", async () => {
    await db.delete(s.socialPosts);
    await db.delete(s.socialAccounts);
    await db.delete(s.siteContent).where(eq(s.siteContent.key, "social.settings"));
    await saveAccount({ platform: "instagram", displayName: "@x", externalId: "ig", profileUrl: null, token: "t", userId: adminId });
    await db.insert(s.socialPosts).values(["Bir", "İki", "Üç"].map((title) => ({ title, kind: "image" as const, captions: { ortak: "Merhaba" }, media: [], platforms: ["instagram" as const] })));
    expect(await remindSocialStock()).toBe(true);
    expect(await remindSocialStock()).toBe(false);
    expect((await approveAllSocialPosts())?.message).toContain("3 gönderi sıraya girdi");
    const times = (await db.select({ at: s.socialPosts.scheduledAt }).from(s.socialPosts)).map((r) => r.at!.getTime());
    expect(new Set(times).size).toBe(3);
    expect(await socialStock()).toMatchObject({ drafts: 0, planned: 3 });
    await db.delete(s.socialPosts);
    await db.delete(s.socialAccounts);
  });
});
