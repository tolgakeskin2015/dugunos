import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { saveSeoText, setDistrictSeo, setGeoSeoBulk } from "@/server/actions/geo-seo";
import { indexableCategoryPaths, priceRows } from "@/server/queries/geo-seo";
import { priceStats } from "@/lib/price-stats";
import { createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function adminWithRole(key: string) {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, key));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u;
}

/** Tüm Türkiye il/ilçe SEO yayını: yönetici anahtarları, eşik kuralı ve yerel metin. */
describe("il/ilçe SEO yayını", () => {
  const VAN = 65;
  let city: { id: number; slug: string };
  let district: { id: number; slug: string };
  const created: string[] = [];

  beforeAll(async () => {
    [city] = await db.select({ id: s.cities.id, slug: s.cities.slug }).from(s.cities).where(eq(s.cities.id, VAN));
    [district] = await db.select({ id: s.districts.id, slug: s.districts.slug }).from(s.districts).where(eq(s.districts.cityId, VAN)).limit(1);
    const [gelinlik] = await db.select().from(s.categories).where(eq(s.categories.slug, "gelinlik"));
    const owner = await createUser("business");
    for (let i = 0; i < 3; i++) {
      const b = await createBusiness(owner.id, "approved");
      await db.update(s.businesses).set({ cityId: VAN, districtId: district.id, primaryCategoryId: gelinlik.id }).where(eq(s.businesses.id, b.id));
      created.push(b.id);
    }
  });

  afterAll(async () => {
    for (const id of created) await db.update(s.businesses).set({ status: "suspended" }).where(eq(s.businesses.id, id));
    await db.delete(s.seoTexts).where(eq(s.seoTexts.path, `${city.slug}/${district.slug}/dugun-salonlari`));
  });

  it("içerik editörü il/ilçe yayınını değiştiremez", async () => {
    await loginAs((await adminWithRole("content_editor")).id);
    await expect(setGeoSeoBulk(form({ scope: "city", id: String(VAN), value: "true" }))).rejects.toThrow();
    await expect(setDistrictSeo(form({ id: String(district.id), value: "true" }))).rejects.toThrow();
  });

  it("operasyon rolü bir ili tüm ilçeleriyle açar ve kapatır; denetim kaydı düşülür", async () => {
    const ops = await adminWithRole("operations");
    await loginAs(ops.id);
    await setGeoSeoBulk(form({ scope: "city", id: String(VAN), value: "true" }));
    const [c] = await db.select().from(s.cities).where(eq(s.cities.id, VAN));
    expect(c.seoEnabled).toBe(true);
    const ds = await db.select().from(s.districts).where(eq(s.districts.cityId, VAN));
    expect(ds.every((d) => d.seoEnabled)).toBe(true);
    const logs = await db.select().from(s.auditLogs).where(eq(s.auditLogs.actorUserId, ops.id));
    expect(logs.some((l) => l.action === "geo.seo.city_districts")).toBe(true);

    await setDistrictSeo(form({ id: String(district.id), value: "false" }));
    const paths = await indexableCategoryPaths(city, 3);
    expect(paths).toContain(`${city.slug}/gelinlik`);
    expect(paths).toContain(`${city.slug}/gelinlik-ve-damatlik`);
    expect(paths).not.toContain(`${city.slug}/${district.slug}/gelinlik`);

    await setDistrictSeo(form({ id: String(district.id), value: "true" }));
    expect(await indexableCategoryPaths(city, 3)).toContain(`${city.slug}/${district.slug}/gelinlik`);
    // Firma eşiği rehbersiz hizmetlerde geçerlidir; ile özgü rehberi olan hizmet ve adet sayfası her zaman haritadadır
    const esikli = await indexableCategoryPaths(city, 100_000);
    expect(esikli).not.toContain(`${city.slug}/gelinlik-ve-damatlik`);
    expect(esikli).not.toContain(`${city.slug}/${district.slug}/gelinlik`);
    expect(esikli).toEqual(expect.arrayContaining([`${city.slug}/gelinlik`, `${city.slug}/dugun-adetleri`]));
  });

  it("yerel metin yalnızca var olan bir sayfaya yazılır; firma eşiği yoksa sayfayı tek başına indekslenebilir yapmaz", async () => {
    await loginAs((await adminWithRole("content_editor")).id);
    const bad = await saveSeoText(undefined, form({ path: `${city.slug}/olmayan-yer`, title: "", metaDescription: "", intro: "x" }));
    expect(bad?.fieldErrors?.path).toBeTruthy();
    const path = `${city.slug}/${district.slug}/dugun-salonlari`;
    expect(await indexableCategoryPaths(city, 100_000)).not.toContain(path);
    const ok = await saveSeoText(undefined, form({ path, title: "", metaDescription: "", intro: "İlçedeki salonlar hakkında doğrulanmış yerel bilgi." }));
    expect(ok?.ok).toBe(true);
    // Kural: üçten az uygun firma varsa yerel metin olsa da noindex kalır ve haritaya girmez
    expect(await indexableCategoryPaths(city, 100_000)).not.toContain(path);
    const cleared = await saveSeoText(undefined, form({ path, title: "", metaDescription: "", intro: "" }));
    expect(cleared?.ok).toBe(true);
    expect(await db.select().from(s.seoTexts).where(eq(s.seoTexts.path, path))).toHaveLength(0);
  });

  it("fiyat aralığı yalnızca bölgedeki onaylı işletmelerin kendi fiyatlarından hesaplanır", async () => {
    const [gelinlik] = await db.select().from(s.categories).where(eq(s.categories.slug, "gelinlik"));
    expect(priceStats(await priceRows([gelinlik.id], city.id, district.id))).toEqual([]);
    const prices = [20_000_00, 35_000_00, 50_000_00];
    for (let i = 0; i < 3; i++) await db.update(s.businesses).set({ priceFrom: prices[i], priceUnit: "paket" }).where(eq(s.businesses.id, created[i]));
    // Bekleyen (onaysız) işletmenin fiyatı sayılmaz
    const pending = await createBusiness((await createUser("business")).id, "pending");
    await db.update(s.businesses).set({ cityId: VAN, districtId: district.id, primaryCategoryId: gelinlik.id, priceFrom: 1_00, priceUnit: "paket" }).where(eq(s.businesses.id, pending.id));
    created.push(pending.id);
    const stats = priceStats(await priceRows([gelinlik.id], city.id, district.id));
    expect(stats).toEqual([{ unit: "paket", firms: 3, min: 20_000_00, median: 35_000_00, max: 50_000_00 }]);
    // Başka kategori için fiyat yok
    const [salon] = await db.select().from(s.categories).where(eq(s.categories.slug, "dugun-salonlari"));
    expect(await priceRows([salon.id], city.id, district.id)).toEqual([]);
  });
});
