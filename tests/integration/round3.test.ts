import { beforeAll, describe, expect, it } from "vitest";
import { saveDayItem } from "@/server/actions/day-plan";
import { submitGuestPhoto } from "@/server/actions/guest-photos";
import { withdrawRealWedding } from "@/server/actions/real-weddings";
import { and, createBusiness, createCouple, createUser, db, eq, form, loginAs, s, uniq } from "../support/factory";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const count = (userId: string, type: string) => db.$count(s.notifications, and(eq(s.notifications.userId, userId), eq(s.notifications.type, type)));

/** Senaryo: bildirimler gereken anda ve gereğinden fazla değil; çift hikâyesini kendisi kaldırabilir. */
describe("bildirimler ve hikâyeyi geri çekme", () => {
  let partner: { id: string };
  let coupleId: string;
  let projectId: string;
  let vendor: { owner: { id: string }; id: string };

  beforeAll(async () => {
    partner = await createUser("couple", "Elif");
    const c = await createCouple(partner.id);
    coupleId = c.couple.id;
    projectId = c.project.id;
    const owner = await createUser("business");
    vendor = { owner, id: (await createBusiness(owner.id)).id };
    await db.insert(s.reservations).values({ businessId: vendor.id, coupleId, title: "Düğün", startsAt: new Date("2027-06-20T17:00:00+03:00"), endsAt: new Date("2027-06-20T23:00:00+03:00"), status: "confirmed" });
  });

  it("firmaya akışta görev atanınca ve saati değişince haber gider; başka değişiklikte gitmez", async () => {
    await loginAs(partner.id);
    expect((await saveDayItem(undefined, form({ startTime: "12:00", title: "Gelinlik teslim", businessId: vendor.id })))?.ok).toBe(true);
    expect(await count(vendor.owner.id, "wedding_day_task")).toBe(1);
    const [item] = await db.select().from(s.dayPlanItems).where(eq(s.dayPlanItems.projectId, projectId));
    expect((await saveDayItem(undefined, form({ id: item.id, startTime: "12:00", title: "Gelinlik teslim ve prova", businessId: vendor.id })))?.ok).toBe(true);
    expect(await count(vendor.owner.id, "wedding_day_task")).toBe(1);
    expect((await saveDayItem(undefined, form({ id: item.id, startTime: "13:00", title: "Gelinlik teslim ve prova", businessId: vendor.id })))?.ok).toBe(true);
    expect(await count(vendor.owner.id, "wedding_day_task")).toBe(2);
  });

  it("misafir fotoğrafında çifte yalnızca onay kuyruğu boşken haber verilir", async () => {
    const slug = uniq("dugun");
    const key = "c".repeat(32);
    await db.insert(s.invitations).values({ projectId, slug, isPublic: true, title: "Elif & Can", photoUploadEnabled: true, photoUploadKey: key });
    const send = async () => {
      const fd = form({ slug, k: key });
      fd.append("files", new File([PNG], "a.png", { type: "image/png" }));
      return submitGuestPhoto(undefined, fd);
    };
    expect((await send())?.ok).toBe(true);
    expect((await send())?.ok).toBe(true);
    expect(await count(partner.id, "guest_photo")).toBe(1);
  });

  it("çift yayındaki hikâyesini kaldırır; fotoğraflar yeniden özel olur", async () => {
    const [media] = await db.insert(s.mediaAssets).values({ ownerUserId: partner.id, coupleId, purpose: "real_wedding", storageKey: `public/${uniq("x")}.png`, mimeType: "image/png", sizeBytes: 10, sha256: "0".repeat(64), accessLevel: "public" }).returning();
    const [rw] = await db.insert(s.realWeddings).values({ coupleId, slug: uniq("hikaye"), title: "Bahçe düğünü", story: "x", status: "published", publishedAt: new Date() }).returning();
    await db.insert(s.realWeddingPhotos).values({ realWeddingId: rw.id, mediaId: media.id });
    await loginAs(partner.id);
    await withdrawRealWedding();
    expect((await db.select().from(s.realWeddings).where(eq(s.realWeddings.id, rw.id)))[0].status).toBe("draft");
    expect((await db.select().from(s.mediaAssets).where(eq(s.mediaAssets.id, media.id)))[0].accessLevel).toBe("private");
  });
});
