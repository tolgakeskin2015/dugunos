import { beforeAll, describe, expect, it } from "vitest";
import { saveModel, setModelStatus, toggleModelFavorite } from "@/server/actions/models";
import { getPublicModel, listPublicModels } from "@/server/queries/models";
import { readAttributes } from "@/lib/model-catalog";
import { cookieJar } from "../support/jar";
import { createBusiness, createUser, db, eq, loginAs, s } from "../support/factory";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAAABJRU5ErkJggg==", "base64");
const png = (name: string) => new File([PNG], name, { type: "image/png" });

function fd(data: Record<string, string>, files: File[] = []) {
  const f = new FormData();
  for (const [k, v] of Object.entries(data)) f.append(k, v);
  for (const x of files) f.append("newPhotos", x);
  return f;
}

async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}

/** Senaryo: gelinlikçi modelini yükler; stil ve beden filtreleriyle bulunur; çift favorilere ekler; başka işletme dokunamaz. */
describe("gelinlik model kataloğu", () => {
  let store: { id: string; owner: string; catId: string };
  let other: { id: string; owner: string };
  let couple: string;

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    const [cat] = await db.select().from(s.categories).where(eq(s.categories.slug, "gelinlik"));
    const [salon] = await db.select().from(s.categories).where(eq(s.categories.slug, "dugun-salonlari"));
    const o1 = await createUser("business");
    const b1 = await createBusiness(o1.id);
    await db.update(s.businesses).set({ primaryCategoryId: cat.id }).where(eq(s.businesses.id, b1.id));
    store = { id: b1.id, owner: o1.id, catId: cat.id };
    const o2 = await createUser("business");
    const b2 = await createBusiness(o2.id);
    await db.update(s.businesses).set({ primaryCategoryId: salon.id }).where(eq(s.businesses.id, b2.id));
    other = { id: b2.id, owner: o2.id };
    couple = (await createUser("couple")).id;
  });

  const base = () => ({ name: "Lâl – prenses kesim dantel gelinlik", categoryId: store.catId, forSale: "1", forRent: "1", price: "45.000", rentalPrice: "12.000", deposit: "5.000", rentalDays: "3", styles: JSON.stringify(["prenses", "kalp-yaka", "uydurma"]), sizes: JSON.stringify(["36", "38", "40", "99"]), fabrics: JSON.stringify(["Dantel", "Tül"]), color: "Kırık beyaz" });

  it("fotoğrafsız model yayına alınamaz; satış/kiralama seçilmeden kaydedilmez", async () => {
    await asBusiness(store.owner, store.id);
    expect((await saveModel(undefined, fd({ ...base(), publish: "1" })))?.fieldErrors?.photos).toMatch(/fotoğraf/);
    expect((await saveModel(undefined, fd({ ...base(), forSale: "", forRent: "" })))?.fieldErrors?.forSale).toBeTruthy();
  });

  it("salon işletmesi model ekleyemez", async () => {
    await asBusiness(other.owner, other.id);
    expect((await saveModel(undefined, fd({ ...base() })))?.fieldErrors?.categoryId).toBeTruthy();
  });

  it("modeli fotoğraflarıyla yayınlar; geçersiz stil ve beden atılır; filtrelerle bulunur", async () => {
    await asBusiness(store.owner, store.id);
    const r = await saveModel(undefined, fd({ ...base(), newPhotoLabels: JSON.stringify(["Mankende ön", "Mankende arka"]), publish: "1" }, [png("on.png"), png("arka.png")]));
    expect(r?.ok).toBe(true);
    const [p] = await db.select().from(s.products).where(eq(s.products.businessId, store.id));
    const a = readAttributes(p.attributes);
    expect(a.styles).toEqual(["prenses", "kalp-yaka"]);
    expect(a.sizes).toEqual(["36", "38", "40"]);
    expect(a.photos.map((x) => x.label)).toEqual(["Mankende ön", "Mankende arka"]);
    expect(p).toMatchObject({ price: 4500000, rentalPrice: 1200000, depositAmount: 500000, status: "active" });
    expect((await listPublicModels({ catalog: "gelinlik", style: "prenses", size: "38", offer: "kiralik" })).some((m) => m.id === p.id)).toBe(true);
    expect((await listPublicModels({ style: "balik" })).some((m) => m.id === p.id)).toBe(false);
    expect((await listPublicModels({ maxPrice: 1_000_000, offer: "kiralik" })).some((m) => m.id === p.id)).toBe(false);
  });

  it("çift favoriye ekler ve çıkarır; başka işletme modeli silemez", async () => {
    const [p] = await db.select().from(s.products).where(eq(s.products.businessId, store.id));
    await loginAs(couple);
    cookieJar.delete("dos_biz");
    const f = new FormData();
    f.set("productId", p.id);
    await toggleModelFavorite(f);
    expect(await db.select().from(s.favorites).where(eq(s.favorites.targetId, p.id))).toHaveLength(1);
    await toggleModelFavorite(f);
    expect(await db.select().from(s.favorites).where(eq(s.favorites.targetId, p.id))).toHaveLength(0);

    await asBusiness(other.owner, other.id);
    await setModelStatus(fd({ id: p.id, op: "delete" }));
    expect(await getPublicModel(p.id)).not.toBeNull();
  });

  it("silinen modelin fotoğrafları silinmiş işaretlenir", async () => {
    const [p] = await db.select().from(s.products).where(eq(s.products.businessId, store.id));
    const ids = readAttributes(p.attributes).photos.map((x) => x.id);
    await asBusiness(store.owner, store.id);
    await setModelStatus(fd({ id: p.id, op: "delete" }));
    expect(await getPublicModel(p.id)).toBeNull();
    const assets = await db.select().from(s.mediaAssets).where(eq(s.mediaAssets.id, ids[0]));
    expect(assets[0].deletedAt).not.toBeNull();
  });
});
