import { beforeAll, describe, expect, it } from "vitest";
import { parseSearchParams } from "@/lib/search";
import { compareBusinesses, searchBusinesses } from "@/server/queries/search";
import { toggleFavorite } from "@/server/actions/favorites";
import { createBusiness, createUser, db, eq, form, loginAs, s, uniq } from "../support/factory";

/** Arama: müsaitlik takvimden, kapasite ve fiyat beyandan/kaynaklardan; favoriler yalnızca çiftler için. */
describe("akıllı arama ve favoriler", () => {
  const BURSA = 16;
  let hall: { id: string };
  let caterer: { id: string };
  let tag: string;
  const day = "2031-05-17";

  beforeAll(async () => {
    tag = uniq("Arama");
    const [district] = await db.select().from(s.districts).where(eq(s.districts.cityId, BURSA)).limit(1);
    const owner = await createUser("business");
    const mk = async (name: string, values: Partial<typeof s.businesses.$inferInsert>) => {
      const b = await createBusiness(owner.id);
      await db.update(s.businesses).set({ displayName: `${tag} ${name}`, cityId: BURSA, districtId: district.id, ...values }).where(eq(s.businesses.id, b.id));
      return b;
    };
    hall = await mk("Salon", { priceFrom: 90_000, priceUnit: "kisi" });
    caterer = await mk("İkram", { priceFrom: 300_000, capacity: 150 });
    const [r1] = await db.insert(s.bookableResources).values({ businessId: hall.id, kind: "hall", name: "Büyük salon", capacity: 500 }).returning();
    await db.insert(s.reservations).values({ businessId: hall.id, resourceId: r1.id, title: "Dolu gün", startsAt: new Date(`${day}T17:00:00+03:00`), endsAt: new Date(`${day}T23:00:00+03:00`), status: "confirmed" });
  });

  const run = (p: Record<string, string>) => searchBusinesses(parseSearchParams({ q: tag, ...p }, new Date("2030-01-01")), { cityId: BURSA });

  it("filtresiz ikisini de bulur", async () => {
    const r = await run({});
    expect(r.items.map((i) => i.id).sort()).toEqual([hall.id, caterer.id].sort());
    expect(r.items.find((i) => i.id === hall.id)?.capacity).toBe(500);
    expect(r.items.find((i) => i.id === hall.id)?.hasCalendar).toBe(true);
  });
  it("kapasite ve fiyat filtresi", async () => {
    expect((await run({ misafir: "300" })).items.map((i) => i.id)).toEqual([hall.id]);
    expect((await run({ fiyat: "1000" })).items.map((i) => i.id)).toEqual([hall.id]);
    expect((await run({ sirala: "fiyat" })).items[0].id).toBe(hall.id);
  });
  it("dolu günde takvimli işletme elenir, takvimi olmayan kalır", async () => {
    const r = await run({ tarih: day });
    expect(r.items.map((i) => i.id)).toEqual([caterer.id]);
    const other = await run({ tarih: "2031-05-18" });
    expect(other.items).toHaveLength(2);
    await db.insert(s.availability).values({ businessId: caterer.id, startsAt: new Date("2031-05-18T00:00:00+03:00"), endsAt: new Date("2031-05-19T00:00:00+03:00"), kind: "blocked" });
    expect((await run({ tarih: "2031-05-18" })).items.map((i) => i.id)).toEqual([hall.id]);
  });
  it("karşılaştırma tarihteki takvim durumunu gösterir", async () => {
    const rows = await compareBusinesses([hall.id, caterer.id], day);
    expect(rows.find((r) => r.id === hall.id)?.freeOnDate).toBe(false);
  });
  it("favori yalnızca çift hesabı içindir ve aç/kapa çalışır", async () => {
    const biz = await createUser("business");
    await loginAs(biz.id);
    await expect(toggleFavorite(form({ businessId: hall.id }))).rejects.toThrow();
    const c = await createUser("couple");
    await loginAs(c.id);
    await toggleFavorite(form({ businessId: hall.id }));
    expect(await db.select().from(s.favorites).where(eq(s.favorites.userId, c.id))).toHaveLength(1);
    await toggleFavorite(form({ businessId: hall.id }));
    expect(await db.select().from(s.favorites).where(eq(s.favorites.userId, c.id))).toHaveLength(0);
  });
});
