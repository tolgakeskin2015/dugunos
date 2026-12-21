import { beforeAll, describe, expect, it } from "vitest";
import { and } from "drizzle-orm";
import { savePackage, setPackageStatus } from "@/server/actions/catalog";
import { getOwnPackagePreview, getPublicPackage, listPublicPackages } from "@/server/queries/catalog";
import { readDetails } from "@/lib/package-kinds";
import { cookieJar } from "../support/jar";
import { createBusiness, createUser, db, eq, loginAs, s } from "../support/factory";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const png = (name: string) => new File([PNG], name, { type: "image/png" });

function fd(data: Record<string, string>, files: File[] = []) {
  const f = new FormData();
  for (const [k, v] of Object.entries(data)) f.append(k, v);
  for (const x of files) f.append("newPhotos", x);
  return f;
}

const honeymoon = {
  fields: { destination: "Maldivler", region: "Yurt dışı", nights: "7", board: "Her şey dahil", transport: ["Uçak", "Özel transfer", "Uydurma"] },
  lists: { included: ["Gidiş-dönüş uçak bileti", "Sürat teknesi transferi"], excluded: ["Vize ücreti"] },
  extras: ["Romantik akşam yemeği", "Olmayan seçenek"],
  hotels: [{ name: "Örnek Resort", location: "Güney Male Atolü", stars: "5", nights: "7", room: "Su üstü villa", board: "Her şey dahil" }],
  itinerary: [{ title: "İstanbul – Malé", text: "Uçuş ve otele transfer" }, { title: "Serbest gün", text: "" }],
  currency: "EUR",
  basis: "Kişi başı (2 kişilik odada)",
  prices: [
    { label: "Erken rezervasyon", start: "2027-05-01", end: "2027-06-15", price: "2.450", note: "" },
    { label: "Yüksek sezon", start: "2027-06-16", end: "2027-09-15", price: "2.990", note: "" },
  ],
  terms: { cancellation: "Tur tarihinden 30 gün öncesine kadar ücretsiz iptal." },
};

async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}

/** Senaryo: balayı acentesi türe özel paket girer; alanlar türün tanımına göre süzülür, fotoğraflar pakete bağlanır. */
describe("kategoriye özel paketler", () => {
  let biz: { id: string; owner: string };
  let salon: { id: string; owner: string };

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    const [cat] = await db.select().from(s.categories).where(eq(s.categories.slug, "balayi"));
    const [salonCat] = await db.select().from(s.categories).where(eq(s.categories.slug, "dugun-salonlari"));
    const o1 = await createUser("business");
    const b1 = await createBusiness(o1.id);
    await db.update(s.businesses).set({ primaryCategoryId: cat.id }).where(eq(s.businesses.id, b1.id));
    biz = { id: b1.id, owner: o1.id };
    const o2 = await createUser("business");
    const b2 = await createBusiness(o2.id);
    await db.update(s.businesses).set({ primaryCategoryId: salonCat.id }).where(eq(s.businesses.id, b2.id));
    salon = { id: b2.id, owner: o2.id };
  });

  it("zorunlu alan eksikse kaydetmez", async () => {
    await asBusiness(biz.owner, biz.id);
    const bad = { ...honeymoon, fields: { region: "Yurt dışı" } };
    const r = await savePackage(undefined, fd({ name: "Maldivler balayı", tier: "premium", kind: "balayi", details: JSON.stringify(bad), publish: "1" }));
    expect(r?.fieldErrors?.destination).toMatch(/Destinasyon/);
  });

  it("bitiş tarihi başlangıçtan önceyse ve metinde telefon varsa reddeder", async () => {
    const r1 = await savePackage(undefined, fd({ name: "Maldivler balayı", tier: "premium", kind: "balayi", details: JSON.stringify({ ...honeymoon, prices: [{ label: "Sezon", start: "2027-08-01", end: "2027-07-01", price: "100" }] }) }));
    expect(r1?.fieldErrors?.prices).toMatch(/bitiş/);
    const r2 = await savePackage(undefined, fd({ name: "Maldivler balayı", tier: "premium", kind: "balayi", details: JSON.stringify({ ...honeymoon, terms: { notes: "Bilgi için 0532 123 45 67" } }) }));
    expect(r2?.fieldErrors?.details).toMatch(/telefon/);
  });

  it("firmanın kategorisine uymayan türü kabul etmez", async () => {
    const r = await savePackage(undefined, fd({ name: "Salon paketi", tier: "standart", kind: "salon", details: "{}" }));
    expect(r?.error).toMatch(/uygun değil/);
  });

  it("balayı paketini fotoğraflarıyla kaydeder, tanımsız seçenekleri atar ve herkese açık gösterir", async () => {
    const r = await savePackage(undefined, fd({ name: "7 Gece Maldivler Balayı", tier: "premium", kind: "balayi", details: JSON.stringify(honeymoon), newPhotoLabels: JSON.stringify(["Otel", "Oda"]), publish: "1" }, [png("otel.png"), png("oda.png")]));
    expect(r?.ok).toBe(true);
    const [p] = await db.select().from(s.packages).where(eq(s.packages.ownerBusinessId, biz.id));
    expect(p.kind).toBe("balayi");
    const d = readDetails(p.details);
    expect(d.fields.transport).toEqual(["Uçak", "Özel transfer"]);
    expect(d.extras).toEqual(["Romantik akşam yemeği"]);
    expect(d.currency).toBe("EUR");
    expect(d.prices[0]).toMatchObject({ label: "Erken rezervasyon", start: "2027-05-01", price: 245000 });
    expect(d.photos.map((x) => x.label)).toEqual(["Otel", "Oda"]);
    const assets = await db.select().from(s.mediaAssets).where(eq(s.mediaAssets.id, d.photos[0].id));
    expect(assets[0]).toMatchObject({ purpose: "package_photo", accessLevel: "public", businessId: biz.id });

    const pub = await getPublicPackage(p.id);
    expect(pub?.price).toMatchObject({ amount: 245000, currency: "EUR", from: true });
    expect(pub?.highlights.map((h) => h.value)).toContain("7 gece");
    expect(pub?.cover).toBe(d.photos[0].id);
    expect((await listPublicPackages({ kind: "balayi" })).some((x) => x.id === p.id)).toBe(true);
  });

  it("fotoğraf kaldırılınca dosya silinmiş işaretlenir; başka paketin fotoğrafı eklenemez", async () => {
    const [p] = await db.select().from(s.packages).where(eq(s.packages.ownerBusinessId, biz.id));
    const d = readDetails(p.details);
    const [keep, drop] = d.photos;
    const r = await savePackage(undefined, fd({ id: p.id, name: p.name, tier: "premium", kind: "balayi", details: JSON.stringify(honeymoon), photos: JSON.stringify([{ id: keep.id, label: "Tesis" }, { id: "00000000-0000-4000-8000-000000000000", label: "Oda" }]) }));
    expect(r?.ok).toBe(true);
    const [after] = await db.select().from(s.packages).where(eq(s.packages.id, p.id));
    expect(readDetails(after.details).photos).toEqual([{ id: keep.id, label: "Tesis" }]);
    const [gone] = await db.select().from(s.mediaAssets).where(eq(s.mediaAssets.id, drop.id));
    expect(gone.deletedAt).not.toBeNull();
  });

  it("başka işletme paketi düzenleyemez ya da silemez", async () => {
    const [p] = await db.select().from(s.packages).where(eq(s.packages.ownerBusinessId, biz.id));
    await asBusiness(salon.owner, salon.id);
    const r = await savePackage(undefined, fd({ id: p.id, name: "Ele geçirildi", tier: "standart", kind: "salon", details: JSON.stringify({ fields: { events: ["Düğün"], maxGuests: "300" } }) }));
    expect(r?.error).toBeTruthy();
    await setPackageStatus(fd({ id: p.id, op: "delete" }));
    const [still] = await db.select().from(s.packages).where(eq(s.packages.id, p.id));
    expect(still.name).toBe("7 Gece Maldivler Balayı");
  });

  it("salon paketi: kişi başı gün/seans fiyatı ve menü; en az > en çok kişi reddedilir", async () => {
    const base = { fields: { events: ["Düğün", "Nişan"], maxGuests: "400", minGuests: "100", menuType: "Yemekli" }, lists: { menu: ["Mercimek çorbası", "Izgara köfte"] }, prices: [{ label: "Hafta içi akşam", days: "Hafta içi", session: "Akşam", price: "850" }, { label: "Cumartesi akşam", days: "Cumartesi", session: "Akşam", price: "1.250" }] };
    const bad = await savePackage(undefined, fd({ name: "Akşam yemekli düğün", tier: "standart", kind: "salon", details: JSON.stringify({ ...base, fields: { ...base.fields, minGuests: "500" } }) }));
    expect(bad?.fieldErrors?.maxGuests).toBeTruthy();
    expect((await savePackage(undefined, fd({ name: "Akşam yemekli düğün", tier: "standart", kind: "salon", details: JSON.stringify(base), publish: "1" })))?.ok).toBe(true);
    const [p] = await db.select().from(s.packages).where(eq(s.packages.ownerBusinessId, salon.id));
    const pub = await getPublicPackage(p.id);
    expect(pub?.price).toMatchObject({ amount: 85000, currency: "TRY", basis: "Kişi başı" });
    expect(pub?.details.prices[1]).toMatchObject({ days: "Cumartesi", session: "Akşam" });
    expect(pub?.details.lists.menu).toHaveLength(2);
  });

  it("yayında olmayan paketi yalnızca işletmenin kendi ekibi önizleyebilir", async () => {
    await asBusiness(biz.owner, biz.id);
    const r = await savePackage(undefined, fd({ name: "Taslak Fethiye balayı", tier: "ekonomik", kind: "balayi", details: JSON.stringify(honeymoon) }));
    expect(r).toMatchObject({ ok: true });
    const [p] = await db.select().from(s.packages).where(and(eq(s.packages.name, "Taslak Fethiye balayı"), eq(s.packages.ownerBusinessId, biz.id)));
    expect(p.status).toBe("draft");
    expect(await getPublicPackage(p.id)).toBeNull();
    const own = await getOwnPackagePreview(p.id, biz.owner);
    expect(own).toMatchObject({ id: p.id, status: "draft" });
    expect(await getOwnPackagePreview(p.id, salon.owner)).toBeNull();
  });

  it("taslak paketi düzenleyip yayına alır (tek bağlantılı ortamda da kilitlenmez)", async () => {
    await asBusiness(biz.owner, biz.id);
    const [p] = await db.select().from(s.packages).where(and(eq(s.packages.name, "Taslak Fethiye balayı"), eq(s.packages.ownerBusinessId, biz.id)));
    const r = await savePackage(undefined, fd({ id: p.id, name: p.name, tier: "ekonomik", kind: "balayi", details: JSON.stringify(honeymoon), publish: "1" }));
    expect(r).toMatchObject({ ok: true, message: "Paket yayında." });
    const [after] = await db.select().from(s.packages).where(eq(s.packages.id, p.id));
    expect(after.status).toBe("active");
  }, 15000);
});
