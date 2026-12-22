import { beforeEach, describe, expect, it } from "vitest";
import { controlSheetLink, saveGoldPrices } from "@/server/actions/orders";
import { saveJobSheet } from "@/server/actions/job-sheets";
import { saveProgramView } from "@/server/actions/program";
import { goldFromSettings } from "@/lib/order-calc";
import { followItems } from "@/server/queries/job-sheets";
import { sharedSheet } from "@/server/sheet-links";
import { cookieJar } from "../support/jar";
import { createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function firm(profession: string) {
  const owner = await createUser("business");
  const b = await createBusiness(owner.id);
  await db.update(s.businesses).set({ status: "approved" }).where(eq(s.businesses.id, b.id));
  await loginAs(owner.id);
  cookieJar.set("dos_biz", b.id);
  await saveProgramView(undefined, form({ profession }));
  return b.id;
}
const job = async (businessId: string) => (await db.insert(s.reservations).values({ businessId, title: "Maldivler", startsAt: new Date(), endsAt: new Date(Date.now() + 36e5), status: "confirmed" }).returning())[0].id;
const linkOf = async (id: string) => (await db.select().from(s.sheetLinks).where(eq(s.sheetLinks.reservationId, id)))[0];
beforeEach(async () => void (await db.delete(s.rateLimits)));

describe("müşteri özeti ve gram fiyatı", () => {
  it("bağlantı açılır, kapanır, yenilenir; iptal edilen iş görünmez; başka firma yönetemez", async () => {
    const b = await firm("balayi");
    const id = await job(b);
    await saveJobSheet(undefined, form({ id, oteller: JSON.stringify([{ otel: "Su üstü villa" }]), odemeler: JSON.stringify([{ kime: "Otel", tutar: "1.800", doviz: "EUR", vade: "2027-05-01", durum: "Ödenecek" }]) }));
    await controlSheetLink(form({ reservationId: id, op: "create" }));
    const { token } = await linkOf(id);
    expect(await sharedSheet(token)).toMatchObject({ title: "Maldivler" });
    expect((await followItems(b, "balayi")).map((x) => [x.what, x.day])).toEqual([["Otel", "2027-05-01"]]);
    await controlSheetLink(form({ reservationId: id, op: "close" }));
    expect(await sharedSheet(token)).toBeNull();
    await firm("balayi");
    await controlSheetLink(form({ reservationId: id, op: "open" }));
    expect((await linkOf(id)).isActive).toBe(false);
    await db.update(s.sheetLinks).set({ isActive: true }).where(eq(s.sheetLinks.reservationId, id));
    await db.update(s.reservations).set({ status: "cancelled" }).where(eq(s.reservations.id, id));
    expect(await sharedSheet(token)).toBeNull();
  });
  it("gram fiyatı kaydedilir, hatalı fiyat reddedilir, diğer ayarlar korunur", async () => {
    const b = await firm("kuyumcu");
    expect((await saveGoldPrices(undefined, form({ p3: "abc" })))?.fieldErrors).toHaveProperty("p3");
    expect((await saveGoldPrices(undefined, form({ p1: "6.250", p3: "3.980,50" })))?.ok).toBe(true);
    const [row] = await db.select({ settings: s.businesses.settings }).from(s.businesses).where(eq(s.businesses.id, b));
    expect(goldFromSettings(row.settings).prices).toEqual({ "22 ayar": 625000, "14 ayar": 398050 });
    expect(row.settings.profession).toBe("kuyumcu");
  });
});
