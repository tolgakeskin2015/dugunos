import { beforeAll, describe, expect, it } from "vitest";
import { addGalleryPhotos, removeGalleryPhoto, saveBusinessVideos, saveServiceAreas, setCoverPhoto } from "@/server/actions/business-gallery";
import { businessAvailableOn } from "@/server/queries/search";
import { parseVideoUrl, readVideos } from "@/lib/video";
import { cookieJar } from "../support/jar";
import { and, createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAAABJRU5ErkJggg==", "base64");
const png = (name: string) => new File([PNG], name, { type: "image/png" });

async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}

describe("video bağlantıları", () => {
  it("yalnızca YouTube ve Vimeo adreslerini tanır", () => {
    expect(parseVideoUrl("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3")).toEqual({ provider: "youtube", id: "dQw4w9WgXcQ" });
    expect(parseVideoUrl("youtu.be/dQw4w9WgXcQ")).toEqual({ provider: "youtube", id: "dQw4w9WgXcQ" });
    expect(parseVideoUrl("https://youtube.com/shorts/dQw4w9WgXcQ")).toEqual({ provider: "youtube", id: "dQw4w9WgXcQ" });
    expect(parseVideoUrl("https://vimeo.com/123456789")).toEqual({ provider: "vimeo", id: "123456789" });
    expect(parseVideoUrl("https://ornek.com/video.mp4")).toBeNull();
    expect(parseVideoUrl("javascript:alert(1)")).toBeNull();
    expect(readVideos({ videos: [{ provider: "evil", id: "x" }, { provider: "youtube", id: "dQw4w9WgXcQ", title: "Tur" }] })).toEqual([{ provider: "youtube", id: "dQw4w9WgXcQ", title: "Tur" }]);
  });
});

describe("firma galerisi, video, hizmet bölgesi ve müsaitlik", () => {
  let a: { owner: { id: string }; id: string };
  let b: { owner: { id: string }; id: string };

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    const mk = async () => {
      const owner = await createUser("business");
      const biz = await createBusiness(owner.id);
      return { owner, id: biz.id };
    };
    a = await mk();
    b = await mk();
  });

  it("fotoğraf ekler, kapak seçer; başka firmanın fotoğrafını silemez ya da kapak yapamaz", async () => {
    await asBusiness(a.owner.id, a.id);
    const fd = new FormData();
    fd.append("photos", png("1.png"));
    fd.append("photos", png("2.png"));
    expect(await addGalleryPhotos({}, fd)).toMatchObject({ ok: true });
    const photos = await db.select().from(s.mediaAssets).where(and(eq(s.mediaAssets.businessId, a.id), eq(s.mediaAssets.purpose, "gallery")));
    expect(photos).toHaveLength(2);
    expect(photos.every((p) => p.accessLevel === "public")).toBe(true);

    await setCoverPhoto(form({ id: photos[1].id }));
    expect((await db.select().from(s.businesses).where(eq(s.businesses.id, a.id)))[0].coverAssetId).toBe(photos[1].id);

    // B firması A'nın fotoğrafına dokunamaz
    await asBusiness(b.owner.id, b.id);
    await removeGalleryPhoto(form({ id: photos[0].id }));
    await setCoverPhoto(form({ id: photos[0].id }));
    const [p0] = await db.select().from(s.mediaAssets).where(eq(s.mediaAssets.id, photos[0].id));
    expect(p0.deletedAt).toBeNull();
    expect((await db.select().from(s.businesses).where(eq(s.businesses.id, b.id)))[0].coverAssetId).toBeNull();

    // A kapak fotoğrafını silince kapak temizlenir
    await asBusiness(a.owner.id, a.id);
    await removeGalleryPhoto(form({ id: photos[1].id }));
    const [p1] = await db.select().from(s.mediaAssets).where(eq(s.mediaAssets.id, photos[1].id));
    expect(p1.deletedAt).not.toBeNull();
    expect((await db.select().from(s.businesses).where(eq(s.businesses.id, a.id)))[0].coverAssetId).toBeNull();
  });

  it("PDF ya da sahte uzantılı dosyayı galeriye kabul etmez", async () => {
    await asBusiness(a.owner.id, a.id);
    const fd = new FormData();
    fd.append("photos", new File([Buffer.from("%PDF-1.4 x")], "belge.png", { type: "image/png" }));
    expect(await addGalleryPhotos({}, fd)).toMatchObject({ error: expect.stringMatching(/Desteklenmeyen/) });
  });

  it("video bağlantılarını doğrular ve kaydeder; diğer ayarları silmez", async () => {
    await asBusiness(a.owner.id, a.id);
    await db.update(s.businesses).set({ settings: { parallelBookings: 2 } }).where(eq(s.businesses.id, a.id));
    expect(await saveBusinessVideos({}, form({ videos: "https://ornek.com/x.mp4" }))).toMatchObject({ fieldErrors: { videos: expect.any(String) } });
    expect(await saveBusinessVideos({}, form({ videos: "https://youtu.be/dQw4w9WgXcQ | Salon turu\nhttps://vimeo.com/123456789" }))).toMatchObject({ ok: true });
    const [row] = await db.select().from(s.businesses).where(eq(s.businesses.id, a.id));
    expect(readVideos(row.settings)).toEqual([
      { provider: "youtube", id: "dQw4w9WgXcQ", title: "Salon turu" },
      { provider: "vimeo", id: "123456789", title: "" },
    ]);
    expect(row.settings.parallelBookings).toBe(2);
  });

  it("hizmet bölgelerini günceller, firmanın kendi ilini korur", async () => {
    await asBusiness(a.owner.id, a.id);
    expect(await saveServiceAreas({}, form({ cityIds: ["6", "35", "999"] }))).toMatchObject({ ok: true });
    const areas = (await db.select().from(s.serviceAreas).where(eq(s.serviceAreas.businessId, a.id))).map((x) => x.cityId).sort((x, y) => x - y);
    expect(areas).toEqual([6, 34, 35]);
  });

  it("müsaitlik: kapalı gün ve dolu kapasite tarihi dolu gösterir", async () => {
    const day = "2031-06-14";
    expect(await businessAvailableOn(a.id, day)).toBe(true);
    await db.insert(s.availability).values({ businessId: a.id, kind: "blocked", startsAt: new Date(`${day}T00:00:00+03:00`), endsAt: new Date(`${day}T23:59:00+03:00`) });
    expect(await businessAvailableOn(a.id, day)).toBe(false);
    expect(await businessAvailableOn(a.id, "2031-06-15")).toBe(true);
  });
});
