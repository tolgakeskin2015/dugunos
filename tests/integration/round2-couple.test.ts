import { beforeAll, describe, expect, it } from "vitest";
import { giftAction, saveGift } from "@/server/actions/gifts";
import { applyStarterPlan, saveDayItem, setDayPlanSharing } from "@/server/actions/day-plan";
import { moderateRealWedding, saveRealWedding, uploadRealWeddingPhoto } from "@/server/actions/real-weddings";
import { moderateGuestPhoto, submitGuestPhoto } from "@/server/actions/guest-photos";
import { getSharedDayPlan, listBusinessDayTasks, listDayPlan } from "@/server/queries/day-plan";
import { getPublishedRealWedding, listPublishedRealWeddings } from "@/server/queries/real-weddings";
import { approvedGuestPhotos } from "@/server/queries/guest-photos";
import { addMember, and, createBusiness, createCouple, createUser, db, eq, form, loginAs, s, uniq } from "../support/factory";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const png = (name = "foto.png") => new File([PNG], name, { type: "image/png" });

async function adminWithRole(key: string) {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, key));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u;
}

/** Senaryo: çift hediye defteri, düğün günü akışı, gerçek düğün hikâyesi ve misafir fotoğraflarını kullanır. */
describe("çift: hediye defteri, düğün günü, hikâye, misafir fotoğrafları", () => {
  let partner: { id: string };
  let family: { id: string };
  let coupleId: string;
  let projectId: string;
  let vendor: { owner: { id: string }; id: string };
  let stranger: { owner: { id: string }; id: string };

  beforeAll(async () => {
    partner = await createUser("couple", "Elif");
    const c = await createCouple(partner.id);
    coupleId = c.couple.id;
    projectId = c.project.id;
    family = await createUser("couple", "Anne");
    await addMember(coupleId, family.id, "family", ["guests", "wedding_day"], true);
    const mk = async () => {
      const owner = await createUser("business");
      return { owner, id: (await createBusiness(owner.id)).id };
    };
    vendor = await mk();
    stranger = await mk();
    await db.insert(s.reservations).values({ businessId: vendor.id, coupleId, title: "Düğün", startsAt: new Date("2027-06-20T17:00:00+03:00"), endsAt: new Date("2027-06-20T23:59:00+03:00"), status: "confirmed" });
  });

  it("hediye defteri: tür kuralları, yalnızca çift görür, teşekkür işaretlenir", async () => {
    await loginAs(family.id);
    expect((await saveGift(undefined, form({ giverName: "Ayşe Teyze", kind: "altin", goldType: "ceyrek", quantity: "2" })))?.error).toMatch(/yalnızca çift/);
    await loginAs(partner.id);
    expect((await saveGift(undefined, form({ giverName: "Ayşe Teyze", kind: "altin", goldType: "" })))?.fieldErrors?.goldType).toBeTruthy();
    expect((await saveGift(undefined, form({ giverName: "Mehmet Amca", kind: "para", amount: "" })))?.fieldErrors?.amount).toBeTruthy();
    expect((await saveGift(undefined, form({ giverName: "Ayşe Teyze", kind: "altin", goldType: "ceyrek", quantity: "2" })))?.ok).toBe(true);
    expect((await saveGift(undefined, form({ giverName: "Mehmet Amca", kind: "para", amount: "2.500", currency: "TRY", goldType: "tam" })))?.ok).toBe(true);
    const rows = await db.select().from(s.giftRecords).where(eq(s.giftRecords.projectId, projectId));
    expect(rows).toHaveLength(2);
    const cash = rows.find((r) => r.kind === "para")!;
    expect(cash.amount).toBe(250000);
    expect(cash.goldType).toBeNull();
    await giftAction(form({ id: cash.id, op: "thanked" }));
    expect((await db.select().from(s.giftRecords).where(eq(s.giftRecords.id, cash.id)))[0].thankedAt).toBeTruthy();
    // Başka bir çift bu kayda dokunamaz
    const other = await createUser("couple");
    await createCouple(other.id);
    await loginAs(other.id);
    await giftAction(form({ id: cash.id, op: "delete" }));
    expect(await db.select().from(s.giftRecords).where(eq(s.giftRecords.id, cash.id))).toHaveLength(1);
  });

  it("düğün günü: örnek akış, yalnızca rezervasyonlu firma atanır, paylaşım bağlantısı ve firma görünümü", async () => {
    await loginAs(family.id);
    await applyStarterPlan();
    const items = await listDayPlan(projectId);
    expect(items.length).toBeGreaterThan(5);
    await applyStarterPlan(); // dolu akışa ikinci kez eklenmez
    expect(await listDayPlan(projectId)).toHaveLength(items.length);
    expect((await saveDayItem(undefined, form({ startTime: "15:00", title: "Çiçekler salona", businessId: stranger.id })))?.fieldErrors?.businessId).toBeTruthy();
    expect((await saveDayItem(undefined, form({ startTime: "15:00", endTime: "14:00", title: "Çiçekler salona" })))?.fieldErrors?.endTime).toBeTruthy();
    expect((await saveDayItem(undefined, form({ startTime: "15:00", endTime: "16:00", title: "Salon süsleme", businessId: vendor.id, notes: "Sorun olursa 0532 111 22 33" })))?.ok).toBe(true);
    const mine = (await listDayPlan(projectId)).find((i) => i.title === "Salon süsleme")!;
    expect(mine.notes).not.toMatch(/0532/);
    expect((await listBusinessDayTasks(vendor.id)).map((t) => t.id)).toContain(mine.id);
    expect(await listBusinessDayTasks(stranger.id)).toHaveLength(0);
    // Paylaşım
    expect(await getSharedDayPlan("yok-boyle-bir-anahtar-123")).toBeNull();
    await setDayPlanSharing(form({ op: "on" }));
    const [p] = await db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, projectId));
    const shared = await getSharedDayPlan(p.dayPlanKey!);
    expect(shared?.items.length).toBe(items.length + 1);
    await setDayPlanSharing(form({ op: "rotate" }));
    expect(await getSharedDayPlan(p.dayPlanKey!)).toBeNull();
    // Rezervasyon iptal edilirse firma artık görmez
    await db.update(s.reservations).set({ status: "cancelled" }).where(and(eq(s.reservations.coupleId, coupleId), eq(s.reservations.businessId, vendor.id)));
    expect(await listBusinessDayTasks(vendor.id)).toHaveLength(0);
    await db.update(s.reservations).set({ status: "confirmed" }).where(and(eq(s.reservations.coupleId, coupleId), eq(s.reservations.businessId, vendor.id)));
  });

  it("gerçek düğün: aile yazamaz; 3 foto + onay olmadan gönderilemez; içerik ekibi yayınlar", async () => {
    const story = "Düğünümüzü İstanbul'da, deniz kenarında küçük bir bahçede yaptık. ".repeat(6);
    await loginAs(family.id);
    expect((await saveRealWedding(undefined, form({ title: "Deniz kenarında düğün", story })))?.error).toBeTruthy();
    await loginAs(partner.id);
    expect((await saveRealWedding(undefined, form({ title: "Deniz kenarında düğün", story: "Bizi arayın 0532 111 22 33" })))?.fieldErrors?.story).toBeTruthy();
    expect((await saveRealWedding(undefined, form({ title: "Deniz kenarında düğün", story, vendorIds: [vendor.id, stranger.id], styleTags: ["sahil"] })))?.ok).toBe(true);
    expect((await saveRealWedding(undefined, form({ title: "Deniz kenarında düğün", story, op: "submit", consent: "on" })))?.error).toMatch(/3 fotoğraf/);
    for (let i = 0; i < 3; i++) {
      const fd = form({ caption: `Foto ${i}` });
      fd.append("file", png());
      expect((await uploadRealWeddingPhoto(undefined, fd))?.ok).toBe(true);
    }
    expect((await saveRealWedding(undefined, form({ title: "Deniz kenarında düğün", story, op: "submit", vendorIds: [vendor.id, stranger.id] })))?.fieldErrors?.consent).toBeTruthy();
    expect((await saveRealWedding(undefined, form({ title: "Deniz kenarında düğün", story, op: "submit", consent: "on", vendorIds: [vendor.id, stranger.id] })))?.ok).toBe(true);
    const [rw] = await db.select().from(s.realWeddings).where(eq(s.realWeddings.coupleId, coupleId));
    expect(rw.status).toBe("submitted");
    const tagged = await db.select().from(s.realWeddingVendors).where(eq(s.realWeddingVendors.realWeddingId, rw.id));
    expect(tagged.map((x) => x.businessId)).toEqual([vendor.id]); // rezervasyonu olmayan firma etiketlenemez
    expect(await getPublishedRealWedding(rw.slug)).toBeFalsy();
    const editor = await adminWithRole("content_editor");
    await loginAs(editor.id);
    const rej = await moderateRealWedding(undefined, form({ id: rw.id, decision: "reject", note: "" }));
    expect(rej?.fieldErrors?.note || rej?.error).toBeTruthy(); // ret gerekçesiz olmaz
    expect((await moderateRealWedding(undefined, form({ id: rw.id, decision: "publish", note: "" })))?.ok).toBe(true);
    expect(await getPublishedRealWedding(rw.slug)).toBeTruthy();
    expect((await listPublishedRealWeddings({ businessId: vendor.id })).map((x) => x.slug)).toContain(rw.slug);
    // Yayındaki hikâye düzenlenirse yeniden incelemeye düşer
    await loginAs(partner.id);
    expect((await saveRealWedding(undefined, form({ title: "Deniz kenarında düğünümüz", story, vendorIds: [vendor.id] })))?.ok).toBe(true);
    expect((await db.select().from(s.realWeddings).where(eq(s.realWeddings.id, rw.id)))[0].status).toBe("submitted");
  });

  it("misafir fotoğrafı: anahtarla yüklenir, çift onaylayınca galeride görünür", async () => {
    const slug = uniq("dugun");
    const key = "a".repeat(32);
    const [inv] = await db.insert(s.invitations).values({ projectId, slug, isPublic: true, title: "Elif & Can", photoUploadEnabled: true, photoUploadKey: key }).returning();
    const send = async (k: string) => {
      const fd = form({ slug, k, name: "Zeynep" });
      fd.append("files", png("a.png"));
      fd.append("files", png("b.png"));
      return submitGuestPhoto(undefined, fd);
    };
    expect((await send("b".repeat(32)))?.error).toBeTruthy();
    expect((await send(key))?.ok).toBe(true);
    const photos = await db.select().from(s.guestPhotos).where(eq(s.guestPhotos.invitationId, inv.id));
    expect(photos).toHaveLength(2);
    expect(await approvedGuestPhotos(inv.id)).toHaveLength(0);
    await loginAs(partner.id);
    await moderateGuestPhoto(form({ id: photos[0].id, op: "approved" }));
    expect((await approvedGuestPhotos(inv.id)).map((x) => x.id)).toEqual([photos[0].id]);
    // Başka çift onaylayamaz
    const other = await createUser("couple");
    await createCouple(other.id);
    await loginAs(other.id);
    await moderateGuestPhoto(form({ id: photos[1].id, op: "approved" }));
    expect(await approvedGuestPhotos(inv.id)).toHaveLength(1);
    // Paylaşım kapatılınca yükleme reddedilir
    await db.update(s.invitations).set({ photoUploadEnabled: false }).where(eq(s.invitations.id, inv.id));
    expect((await send(key))?.error).toBeTruthy();
  });
});
