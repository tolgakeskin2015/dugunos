import { beforeAll, describe, expect, it } from "vitest";
import { eq, inArray, isNotNull } from "drizzle-orm";
import { createQuoteRequest } from "@/server/actions/quotes";
import { createBusiness, createCouple, createUser, db, form, loginAs, s } from "../support/factory";

async function run(fd: FormData): Promise<string> {
  try {
    await createQuoteRequest(undefined, fd);
    return "";
  } catch (e) {
    return String((e as { digest?: string }).digest ?? (e as Error).message);
  }
}

/** Tek taleple birden çok hizmet: her hizmet için o hizmetteki işletmelere ayrı talep gider. */
describe("çoklu hizmet teklif talebi", () => {
  let partner: { id: string };
  let coupleId: string;
  let catA: string;
  let catB: string;
  let bizA: string;
  let bizB: string;

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    partner = await createUser("couple");
    coupleId = (await createCouple(partner.id)).couple.id;
    // Başka testlerin işletmesi olmayan iki alt kategori seçilir (eşleşme listesi 10 firmayla sınırlı)
    const used = (await db.select({ id: s.businesses.primaryCategoryId }).from(s.businesses)).map((x) => x.id);
    const free = (await db.select().from(s.categories).where(isNotNull(s.categories.parentId))).filter((c) => !used.includes(c.id));
    catA = free[0].id;
    catB = free.find((c) => c.parentId !== free[0].parentId)!.id;
    const ownerA = await createUser("business");
    const a = await createBusiness(ownerA.id);
    await db.update(s.businesses).set({ primaryCategoryId: catA }).where(eq(s.businesses.id, a.id));
    bizA = a.id;
    const ownerB = await createUser("business");
    const b = await createBusiness(ownerB.id);
    await db.update(s.businesses).set({ primaryCategoryId: catB }).where(eq(s.businesses.id, b.id));
    bizB = b.id;
  });

  it("ana hizmet + ek hizmet için iki ayrı talep oluşturur; her işletme yalnızca kendi hizmetinin talebini alır", async () => {
    await loginAs(partner.id);
    const digest = await run(form({ categoryId: catA, extraCategoryIds: [catB], cityId: "34", eventDate: "2031-05-10", guestCount: "200", budget: "300.000", notes: "200 kişilik akşam düğünü için teklif istiyoruz." }));
    expect(digest).toMatch(/\/panel\/teklifler\?gonderildi=2/);
    const reqs = await db.select().from(s.requests).where(eq(s.requests.coupleId, coupleId));
    expect(reqs).toHaveLength(2);
    const items = await db.select().from(s.requestItems).where(inArray(s.requestItems.requestId, reqs.map((r) => r.id)));
    expect(items.map((i) => i.categoryId).sort()).toEqual([catA, catB].sort());
    // Bütçe yalnızca ana hizmet talebine yazılır
    const reqA = reqs.find((r) => items.find((i) => i.requestId === r.id)!.categoryId === catA)!;
    const reqB = reqs.find((r) => r.id !== reqA.id)!;
    expect(reqA.totalBudget).toBe(300_000_00);
    expect(reqB.totalBudget).toBeNull();
    const tA = await db.select().from(s.tenders).where(eq(s.tenders.requestId, reqA.id));
    const tB = await db.select().from(s.tenders).where(eq(s.tenders.requestId, reqB.id));
    expect(tA.map((t) => t.businessId)).toContain(bizA);
    expect(tA.map((t) => t.businessId)).not.toContain(bizB);
    expect(tB.map((t) => t.businessId)).toContain(bizB);
    expect(tB.map((t) => t.businessId)).not.toContain(bizA);
  });

  it("firma profilinden gelen talepte ek hizmetler yok sayılır", async () => {
    await loginAs(partner.id);
    const before = (await db.select().from(s.requests).where(eq(s.requests.coupleId, coupleId))).length;
    const digest = await run(form({ categoryId: catA, extraCategoryIds: [catB], businessIds: [bizA], cityId: "34", notes: "Yalnızca bu firmadan teklif istiyoruz." }));
    expect(digest).toMatch(/\/panel\/teklifler\/[0-9a-f-]{36}\?gonderildi=1/);
    expect((await db.select().from(s.requests).where(eq(s.requests.coupleId, coupleId))).length).toBe(before + 1);
  });
});
