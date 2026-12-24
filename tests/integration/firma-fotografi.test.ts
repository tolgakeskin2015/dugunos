import { beforeAll, describe, expect, it } from "vitest";
import { randomUUID } from "node:crypto";
import { shareImage } from "@/lib/share-image";
import { getBusinessPackages, getPublicPackage, listPublicPackages } from "@/server/queries/catalog";
import { listPublicBusinesses } from "@/server/queries/public";
import { compareBusinesses, searchBusinesses } from "@/server/queries/search";
import { createBusiness, createUser, db, eq, s } from "../support/factory";

async function photo(businessId: string, purpose: string, extra: Partial<typeof s.mediaAssets.$inferInsert> = {}) {
  const [a] = await db.insert(s.mediaAssets).values({ businessId, purpose, accessLevel: "public", storageKey: `test/${randomUUID()}`, mimeType: "image/png", sizeBytes: 1, sha256: "x", ...extra }).returning();
  return a.id;
}
const addPackage = async (businessId: string, name: string, photos: string[], status = "active", kind = "balayi") =>
  (await db.insert(s.packages).values({ ownerBusinessId: businessId, name, tier: "standart", kind, status, details: { photos: photos.map((id) => ({ id, label: "Otel" })), prices: [{ label: "Yaz", price: 5000000 }] } }).returning())[0].id;

/** Kural: firmanın yüklediği fotoğraf paketin ve firmanın göründüğü her yerde kullanılır; hazır görsel yalnızca hiçbiri yoksa. */
describe("firmanın kendi fotoğrafı", () => {
  let biz: Awaited<ReturnType<typeof createBusiness>>;
  const card = async () => (await listPublicBusinesses({ cityId: biz.cityId, limit: 1000 })).find((b) => b.id === biz.id)!.thumbId;
  const found = async () => (await searchBusinesses({ q: biz.displayName, sirala: "onerilen", sayfa: 1 }, {})).items.find((b) => b.id === biz.id)!.thumbId;
  const favourite = async () => (await compareBusinesses([biz.id]))[0].thumbId;

  beforeAll(async () => {
    const owner = await createUser("business");
    const b = await createBusiness(owner.id);
    [biz] = await db.update(s.businesses).set({ status: "approved", displayName: `Foto ${randomUUID()}` }).where(eq(s.businesses.id, b.id)).returning();
  });

  it("hiç fotoğraf yoksa görsel boş kalır (hazır görsele düşer)", async () => {
    const p = await addPackage(biz.id, "Fotoğrafsız", []);
    expect((await getPublicPackage(p))!.image).toBeNull();
    expect([await card(), await found(), await favourite()]).toEqual([null, null, null]);
  });

  it("paketin ilk fotoğrafı her listede kullanılır; taslak paketin fotoğrafı sızmaz", async () => {
    await addPackage(biz.id, "Taslak", [await photo(biz.id, "package_photo")], "draft");
    expect(await card()).toBeNull();
    const first = await photo(biz.id, "package_photo");
    for (const kind of ["balayi", "salon", "gelinlik", "genel"]) {
      const id = await addPackage(biz.id, `Tür ${kind}`, [first, await photo(biz.id, "package_photo")], "active", kind);
      expect((await getPublicPackage(id))!.image).toBe(first);
    }
    expect((await getBusinessPackages(biz.id)).some((p) => p.name === "Taslak")).toBe(false);
    expect((await getBusinessPackages(biz.id))[0]).toMatchObject({ image: first });
    expect([await card(), await found(), await favourite()]).toEqual([first, first, first]);
    // Fotoğrafsız paket, başka paketin fotoğrafını kendi fotoğrafıymış gibi göstermez
    expect((await listPublicPackages({ businessId: biz.id })).find((p) => p.name === "Fotoğrafsız")!.image).toBeNull();
  });

  it("galeri ve kapak önceliklidir; silinen ve özel dosyalar kullanılmaz, logo küçük görselde öne geçer", async () => {
    await photo(biz.id, "gallery", { deletedAt: new Date() });
    await photo(biz.id, "gallery", { accessLevel: "private" });
    const g1 = await photo(biz.id, "gallery", { createdAt: new Date("2026-01-01") });
    const g2 = await photo(biz.id, "gallery", { createdAt: new Date("2026-01-02") });
    expect(await card()).toBe(g1);
    await db.update(s.businesses).set({ coverAssetId: g2 }).where(eq(s.businesses.id, biz.id));
    expect(await card()).toBe(g2);
    expect((await listPublicPackages({ businessId: biz.id })).find((p) => p.name === "Fotoğrafsız")!.image).toBe(g2);
    const logo = await photo(biz.id, "logo");
    await db.update(s.businesses).set({ logoAssetId: logo }).where(eq(s.businesses.id, biz.id));
    expect([await card(), await found(), await favourite()]).toEqual([logo, logo, logo]);
  });

  it("paylaşım önizlemesi hem Open Graph hem X için firmanın fotoğrafını verir", () => {
    expect(shareImage("a")).toMatchObject({ openGraph: { images: ["/api/v1/media/a?w=1200"] }, twitter: { images: ["/api/v1/media/a?w=1200"] } });
    expect(shareImage(null)).toEqual({});
  });
});
