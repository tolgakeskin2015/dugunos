import { beforeAll, describe, expect, it } from "vitest";
import { regenerateGuestLink, saveInvitationCard, saveWeddingSite, setWeddingSitePublished, submitRsvp, unlockWeddingSite } from "@/server/actions/wedding-site";
import { getPublicWeddingSite, hasSiteAccess, loadGuestInvite } from "@/server/queries/wedding-site";
import { uniq, addMember, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";
import { cookieJar } from "../support/jar";
import { defaultCardDesign } from "@/lib/invitation-card";

/** Senaryo: çift düğün sitesi kurar, misafirler kişiye özel bağlantıyla yanıt verir; başka misafirin/çiftin verisine dokunulamaz. */
describe("düğün sitesi ve online davetiye", () => {
  let partnerA: { id: string };
  let projectA: string;
  let projectB: string;
  let slugA: string;
  let slugB: string;
  let g1: typeof s.guests.$inferSelect;
  let g2: typeof s.guests.$inferSelect;
  let gB: typeof s.guests.$inferSelect;

  const base = (slug: string, extra: Record<string, string> = {}) => form({ slug, title: "Elif & Ahmet", message: "Bekleriz", programme: "19:00 Karşılama\n20:00 Nikâh", theme: "klasik", rsvpDeadline: "", ...extra });

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    partnerA = await createUser("couple", "Elif");
    const a = await createCouple(partnerA.id);
    projectA = a.project.id;
    const partnerB = await createUser("couple", "Zeynep");
    const b = await createCouple(partnerB.id);
    projectB = b.project.id;
    const family = await createUser("couple", "Anne");
    await addMember(a.couple.id, family.id, "family", ["overview"], true);
    slugA = uniq("elif-ahmet").toLowerCase();
    slugB = uniq("zeynep-can").toLowerCase();
    [g1, g2] = await db.insert(s.guests).values([{ projectId: projectA, fullName: "Ayşe Yılmaz", partySize: 2 }, { projectId: projectA, fullName: "Mehmet Kaya", partySize: 1 }]).returning();
    [gB] = await db.insert(s.guests).values([{ projectId: projectB, fullName: "Başka Misafir", partySize: 3 }]).returning();

    // B çifti kendi sitesini kurup yayınlar
    await loginAs(partnerB.id);
    expect((await saveWeddingSite(undefined, base(slugB)))?.ok).toBe(true);
    await setWeddingSitePublished(form({ publish: "1" }));

    // Aile üyesi (misafir kapsamı yok) site oluşturamaz
    await loginAs(family.id);
    expect((await saveWeddingSite(undefined, base(slugA)))?.error).toBeTruthy();
  });

  it("çift siteyi oluşturur; başka çiftin adresini alamaz, bilinmeyen harita bağlantısı reddedilir", async () => {
    await loginAs(partnerA.id);
    expect((await saveWeddingSite(undefined, base(slugB)))?.fieldErrors?.slug).toBeTruthy();
    expect((await saveWeddingSite(undefined, base(slugA, { mapUrl: "https://kotu-site.example/maps" })))?.fieldErrors?.mapUrl).toBeTruthy();
    expect((await saveWeddingSite(undefined, base(slugA, { programme: "akşam yemek" })))?.fieldErrors?.programme).toBeTruthy();
    expect((await saveWeddingSite(undefined, base(slugA, { mapUrl: "https://maps.app.goo.gl/abc123" })))?.ok).toBe(true);
    const [inv] = await db.select().from(s.invitations).where(eq(s.invitations.projectId, projectA));
    expect(inv.programme).toHaveLength(2);
    expect(inv.isPublic).toBe(false);
  });

  it("davetiye tasarımı kaydedilir; geçersiz tasarım ve yetkisiz üye reddedilir, başka çiftin kaydına dokunulmaz", async () => {
    await loginAs(partnerA.id);
    const design = defaultCardDesign("botanik", { names: ["Elif", "Ahmet"], weddingDate: "2027-06-12" });
    expect((await saveInvitationCard({ ...design, colors: { ...design.colors, bg: "javascript:alert(1)" } }))?.error).toBeTruthy();
    expect((await saveInvitationCard({ ...design, name1: "", name2: "" }))?.error).toBeTruthy();
    expect((await saveInvitationCard(design))?.ok).toBe(true);
    const [inv] = await db.select().from(s.invitations).where(eq(s.invitations.projectId, projectA));
    expect((inv.card as { template: string }).template).toBe("botanik");
    const [other] = await db.select().from(s.invitations).where(eq(s.invitations.projectId, projectB));
    expect(other.card).toBeNull();
    const family = await createUser("couple", "Teyze");
    const [{ coupleId }] = await db.select({ coupleId: s.weddingProjects.coupleId }).from(s.weddingProjects).where(eq(s.weddingProjects.id, projectA));
    await addMember(coupleId, family.id, "family", ["overview"], true);
    await loginAs(family.id);
    expect((await saveInvitationCard(design))?.error).toBeTruthy();
    await loginAs(partnerA.id);
  });

  it("yayında olmayan sayfa ve bağlantılar açılmaz, yanıt alınmaz", async () => {
    expect(await getPublicWeddingSite(slugA)).toBeNull();
    expect(await loadGuestInvite(slugA, g1.inviteToken)).toBeNull();
    expect((await submitRsvp(undefined, form({ slug: slugA, token: g1.inviteToken, status: "yes" })))?.error).toBeTruthy();
  });

  it("yayından sonra misafir kendi yanıtını verir; kişi sayısı kontenjanla sınırlanır; çifte bildirim gider", async () => {
    await loginAs(partnerA.id);
    await setWeddingSitePublished(form({ publish: "1" }));
    expect(await getPublicWeddingSite(slugA)).not.toBeNull();
    cookieJar.clear(); // misafir giriş yapmamış
    const r = await submitRsvp(undefined, form({ slug: slugA, token: g1.inviteToken, status: "yes", attending: "9", meal: "vejetaryen", message: "Geliyoruz!" }));
    expect(r?.ok).toBe(true);
    const [after] = await db.select().from(s.guests).where(eq(s.guests.id, g1.id));
    expect(after).toMatchObject({ rsvpStatus: "yes", attendingCount: 2, mealPreference: "vejetaryen", rsvpSource: "guest" });
    const [other] = await db.select().from(s.guests).where(eq(s.guests.id, g2.id));
    expect(other.rsvpStatus).toBe("pending");
    const notes = await db.select().from(s.notifications).where(eq(s.notifications.userId, partnerA.id));
    expect(notes.some((n) => n.type === "guest_rsvp" && n.title.includes("Ayşe Yılmaz"))).toBe(true);
  });

  it("başka çiftin misafir bağlantısı bu sayfada çalışmaz; sahte anahtar reddedilir", async () => {
    expect(await loadGuestInvite(slugA, gB.inviteToken)).toBeNull();
    expect((await submitRsvp(undefined, form({ slug: slugA, token: gB.inviteToken, status: "no" })))?.error).toBeTruthy();
    expect((await submitRsvp(undefined, form({ slug: slugA, token: "0".repeat(32), status: "no" })))?.error).toBeTruthy();
    const [b] = await db.select().from(s.guests).where(eq(s.guests.id, gB.id));
    expect(b.rsvpStatus).toBe("pending");
  });

  it("bağlantı yenilenince eski bağlantı geçersiz olur", async () => {
    await loginAs(partnerA.id);
    await regenerateGuestLink(form({ id: g2.id }));
    expect(await loadGuestInvite(slugA, g2.inviteToken)).toBeNull();
    const [fresh] = await db.select().from(s.guests).where(eq(s.guests.id, g2.id));
    expect(fresh.inviteToken).not.toBe(g2.inviteToken);
    expect(await loadGuestInvite(slugA, fresh.inviteToken)).not.toBeNull();
    // B çifti A'nın misafirinin bağlantısını yenileyemez
    const [{ userId: partnerB }] = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).innerJoin(s.weddingProjects, eq(s.weddingProjects.coupleId, s.coupleMembers.coupleId)).where(eq(s.weddingProjects.id, projectB));
    await loginAs(partnerB);
    await regenerateGuestLink(form({ id: g1.id }));
    const [g1now] = await db.select().from(s.guests).where(eq(s.guests.id, g1.id));
    expect(g1now.inviteToken).toBe(g1.inviteToken);
  });

  it("son yanıt tarihi geçince yanıt alınmaz", async () => {
    await loginAs(partnerA.id);
    expect((await saveWeddingSite(undefined, base(slugA, { rsvpDeadline: "2020-01-01" })))?.ok).toBe(true);
    cookieJar.clear();
    expect((await submitRsvp(undefined, form({ slug: slugA, token: g1.inviteToken, status: "no" })))?.error).toMatch(/süresi/);
  });

  it("erişim kodlu genel sayfa yalnızca doğru kodla açılır", async () => {
    await loginAs(partnerA.id);
    expect((await saveWeddingSite(undefined, base(slugA, { accessCode: "Gizli2027" })))?.ok).toBe(true);
    cookieJar.clear();
    const row = (await getPublicWeddingSite(slugA))!;
    expect(await hasSiteAccess(row.invitation)).toBe(false);
    expect((await unlockWeddingSite(undefined, form({ slug: slugA, code: "yanlis" })))?.fieldErrors?.code).toBeTruthy();
    expect((await unlockWeddingSite(undefined, form({ slug: slugA, code: "gizli2027" })))?.ok).toBe(true);
    expect(await hasSiteAccess(row.invitation)).toBe(true);
    // B'nin sayfası için çerez işe yaramaz
    const rowB = (await getPublicWeddingSite(slugB))!;
    expect(await hasSiteAccess(rowB.invitation)).toBe(true); // B kodsuz
  });

  it("yayından kaldırınca bağlantılar kapanır", async () => {
    await loginAs(partnerA.id);
    await setWeddingSitePublished(form({ publish: "0" }));
    expect(await getPublicWeddingSite(slugA)).toBeNull();
    expect(await loadGuestInvite(slugA, g1.inviteToken)).toBeNull();
  });
});
