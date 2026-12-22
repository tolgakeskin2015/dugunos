import { beforeEach, describe, expect, it } from "vitest";
import { loadMaterials, planMaterial, removeMaterial, returnMaterials } from "@/server/actions/materials";
import { decideAlbum, saveProof } from "@/server/actions/photo-proofs";
import { saveProgramView } from "@/server/actions/program";
import { controlSongs, submitSongs } from "@/server/actions/songs";
import { saveVehicleDates } from "@/server/actions/vehicles";
import { assertBusiness } from "@/server/authz";
import { addProofItem } from "@/server/photo-proofs";
import { lostItems, openHolds } from "@/server/queries/materials";
import { cookieJar } from "../support/jar";
import { createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

type Firm = { owner: { id: string }; id: string };
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
async function as(f: Firm) {
  await loginAs(f.owner.id);
  cookieJar.set("dos_biz", f.id);
}
async function firm(profession: string): Promise<Firm> {
  const owner = await createUser("business");
  const b = await createBusiness(owner.id);
  await db.update(s.businesses).set({ status: "approved" }).where(eq(s.businesses.id, b.id));
  const f = { owner, id: b.id };
  await as(f);
  await saveProgramView(undefined, form({ profession }));
  return f;
}
const job = async (f: Firm) => (await db.insert(s.reservations).values({ businessId: f.id, title: "Düğün", startsAt: new Date(), endsAt: new Date(Date.now() + 36e5), status: "confirmed" }).returning())[0];
const stock = async (f: Firm, name: string, quantity: number, kind = "equipment") => (await db.insert(s.stockItems).values({ businessId: f.id, name, unit: "adet", quantity, kind, unitCost: 1000 }).returning())[0];
const qty = async (id: string) => (await db.select().from(s.stockItems).where(eq(s.stockItems.id, id)))[0].quantity;
const stepsOf = async (id: string) => (await db.select().from(s.jobSheets).where(eq(s.jobSheets.reservationId, id)))[0]?.steps ?? {};
const rowsOf = (id: string) => db.select().from(s.reservationItems).where(eq(s.reservationItems.reservationId, id));
beforeEach(async () => void (await db.delete(s.rateLimits)));

describe("malzeme yükleme ve dönüş", () => {
  it("yükleme stoktan düşer, dönüşte fark kırık/eksik kalır ve adımlar işaretlenir", async () => {
    const f = await firm("organizasyon");
    const r = await job(f);
    const chair = await stock(f, "Sandalye", 100);
    const candle = await stock(f, "Mum", 50, "consumable");
    await planMaterial(undefined, form({ reservationId: r.id, itemId: chair.id, planned: "40" }));
    await planMaterial(undefined, form({ reservationId: r.id, itemId: chair.id, planned: "60" }));
    await planMaterial(undefined, form({ reservationId: r.id, itemId: candle.id, planned: "20" }));
    expect(await rowsOf(r.id)).toHaveLength(2);
    // İki kez basılırsa ikinci yükleme stoktan yeniden düşmez
    const both = await Promise.all([loadMaterials(undefined, form({ reservationId: r.id })), loadMaterials(undefined, form({ reservationId: r.id }))]);
    expect(both.filter((x) => x?.ok)).toHaveLength(1);
    expect([await qty(chair.id), await qty(candle.id)]).toEqual([40, 30]);
    expect(await stepsOf(r.id)).toHaveProperty("yukleme");
    const [c] = (await rowsOf(r.id)).filter((x) => x.itemId === chair.id);
    await removeMaterial(form({ id: c.id }));
    expect(await rowsOf(r.id)).toHaveLength(2);
    expect((await returnMaterials(undefined, form({ reservationId: r.id, [`ret_${c.id}`]: "61" })))?.fieldErrors).toBeTruthy();
    expect(await qty(chair.id)).toBe(40);
    expect((await returnMaterials(undefined, form({ reservationId: r.id, [`ret_${c.id}`]: "57", [`note_${c.id}`]: "3 kırık" })))?.ok).toBe(true);
    expect(await qty(chair.id)).toBe(97);
    expect(await stepsOf(r.id)).toHaveProperty("donus");
    expect((await lostItems(f.id)).map((x) => [x.loaded - x.returned!, x.note])).toEqual([[3, "3 kırık"]]);
  });

  it("bir kalem yetmezse hiçbiri düşmez; iptal edilen işin planı malzeme tutmaz", async () => {
    const f = await firm("organizasyon");
    const r = await job(f);
    const [a, b] = [await stock(f, "Fon", 10), await stock(f, "Taht", 1)];
    await planMaterial(undefined, form({ reservationId: r.id, itemId: a.id, planned: "5" }));
    await planMaterial(undefined, form({ reservationId: r.id, itemId: b.id, planned: "2" }));
    expect((await loadMaterials(undefined, form({ reservationId: r.id })))?.error).toContain("Taht");
    expect([await qty(a.id), await qty(b.id)]).toEqual([10, 1]);
    expect(await openHolds(f.id)).toHaveLength(2);
    await db.update(s.reservations).set({ status: "cancelled" }).where(eq(s.reservations.id, r.id));
    expect(await openHolds(f.id)).toHaveLength(0);
  });

  it("başka firmanın işi ve malzemesi kullanılamaz", async () => {
    const f = await firm("organizasyon");
    const r = await job(f);
    const item = await stock(f, "Fon", 10);
    const other = await firm("organizasyon");
    expect((await planMaterial(undefined, form({ reservationId: r.id, itemId: item.id, planned: "1" })))?.error).toBeTruthy();
    const mine = await job(other);
    expect((await planMaterial(undefined, form({ reservationId: mine.id, itemId: item.id, planned: "1" })))?.fieldErrors).toBeTruthy();
    expect(await rowsOf(r.id)).toHaveLength(0);
  });
});

describe("şarkı listesi, tasarım onayı ve araç", () => {
  it("çift bağlantıdan gönderir, firma kesinleştirince değişmez, yenilenen bağlantı eskisini kapatır", async () => {
    const f = await firm("muzik");
    const r = await job(f);
    await controlSongs(form({ reservationId: r.id, op: "open" }));
    const list = async () => (await db.select().from(s.songLists).where(eq(s.songLists.reservationId, r.id)))[0];
    const { token } = await list();
    cookieJar.clear();
    expect((await submitSongs(undefined, form({ token })))?.error).toBeTruthy();
    expect((await submitSongs(undefined, form({ token, ilkDans: "Perfect", yasak: "Halay\r\nPop" })))?.ok).toBe(true);
    expect((await submitSongs(undefined, form({ token, ilkDans: "Senden Daha Güzel" })))?.ok).toBe(true);
    expect((await list()).data).toEqual({ ilkDans: "Senden Daha Güzel" });
    expect(await stepsOf(r.id)).toHaveProperty("sarki");
    // Arka arkaya düzeltmede tek bildirim gider
    expect(await db.select().from(s.notifications).where(eq(s.notifications.userId, f.owner.id))).toHaveLength(1);
    await as(f);
    await controlSongs(form({ reservationId: r.id, op: "lock" }));
    expect((await submitSongs(undefined, form({ token, ilkDans: "X" })))?.error).toContain("kesinleşti");
    await controlSongs(form({ reservationId: r.id, op: "unlock" }));
    await controlSongs(form({ reservationId: r.id, op: "renew" }));
    expect((await submitSongs(undefined, form({ token, ilkDans: "X" })))?.error).toBeTruthy();
  });

  it("davetiye tasarımı onaylanınca adım işaretlenir", async () => {
    const f = await firm("ikram");
    const r = await job(f);
    expect((await saveProof(undefined, form({ reservationId: r.id, message: "" })))?.ok).toBe(true);
    const [p] = await db.select().from(s.photoProofs).where(eq(s.photoProofs.reservationId, r.id));
    const fd = form({ proofId: p.id, kind: "album", name: "1.png" });
    fd.set("file", new File([PNG], "1.png", { type: "image/png" }));
    fd.set("thumb", new File([PNG], "1.png", { type: "image/png" }));
    expect(await addProofItem(await assertBusiness(), fd)).toHaveProperty("id");
    cookieJar.clear();
    expect((await decideAlbum(undefined, form({ token: p.token, decision: "approved" })))?.ok).toBe(true);
    expect(await stepsOf(r.id)).toHaveProperty("onay");
    const [n] = await db.select().from(s.notifications).where(eq(s.notifications.userId, f.owner.id));
    expect(n.title).toContain("Tasarım onaylandı");
  });

  it("araç tarihleri yalnızca firmanın kendi aracına yazılır", async () => {
    const f = await firm("ulasim");
    const [v] = await db.insert(s.bookableResources).values({ businessId: f.id, name: "Mercedes", kind: "vehicle" }).returning();
    expect((await saveVehicleDates(undefined, form({ id: v.id, muayene: "2027-05-01" })))?.ok).toBe(true);
    await firm("ulasim");
    expect((await saveVehicleDates(undefined, form({ id: v.id, muayene: "2028-05-01" })))?.error).toBeTruthy();
    expect((await db.select().from(s.bookableResources).where(eq(s.bookableResources.id, v.id)))[0].details).toEqual({ muayene: "2027-05-01" });
  });
});
