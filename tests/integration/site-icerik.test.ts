import { beforeAll, describe, expect, it } from "vitest";
import { GET as guestImage } from "@/app/dugun/[slug]/gorsel/[id]/route";
import { GET as panelImage } from "@/app/panel/gorsel/[id]/route";
import { defaultCardDesign } from "@/lib/invitation-card";
import { emptyContent, type SiteContent, type SitePhoto } from "@/lib/site-content";
import { saveSiteContent, uploadSitePhoto } from "@/server/actions/site-content";
import { saveInvitationCard, saveWeddingSite, setWeddingSitePublished } from "@/server/actions/wedding-site";
import { getSiteContent } from "@/server/queries/site-content";
import { createCouple, createUser, db, eq, form, loginAs, s, uniq } from "../support/factory";

const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4]);
const upload = async (kind = "site_photo", bytes: Uint8Array = JPEG) => {
  const fd = new FormData();
  fd.set("kind", kind);
  fd.set("w", "1200");
  fd.set("h", "800");
  fd.set("file", new File([bytes as BlobPart], "a.jpg", { type: "image/jpeg" }));
  if (kind === "site_photo") fd.set("thumb", new File([bytes as BlobPart], "k.jpg", { type: "image/jpeg" }));
  return uploadSitePhoto(fd);
};
const ok = async (kind?: string) => ((await upload(kind)) as { photo: SitePhoto }).photo;

/** Senaryo: çift anı ve fotoğraf ekler; fotoğraflar yalnızca hakkı olan ziyaretçiye açılır. */
describe("düğün sitesi içeriği", () => {
  let a: { id: string };
  let b: { id: string };
  let projectA: string;
  let slug: string;
  let token: string;
  let tokenB: string;
  let cover: SitePhoto;
  let mem: SitePhoto;
  let content: SiteContent;
  const img = async (id: string, t?: string) => (await guestImage(new Request(`http://x/dugun/${slug}/gorsel/${id}${t ? `?t=${t}` : ""}`), { params: Promise.resolve({ slug, id }) })).status;

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    a = await createUser("couple", "Elif");
    b = await createUser("couple", "Zeynep");
    const ca = await createCouple(a.id);
    const cb = await createCouple(b.id);
    projectA = ca.project.id;
    slug = uniq("anilar").toLowerCase();
    const [g] = await db.insert(s.guests).values({ projectId: projectA, fullName: "Ayşe", partySize: 2 }).returning();
    const [g2] = await db.insert(s.guests).values({ projectId: cb.project.id, fullName: "Can", partySize: 1 }).returning();
    token = g.inviteToken;
    tokenB = g2.inviteToken;
    await loginAs(a.id);
    expect((await saveWeddingSite(undefined, form({ slug, title: "Elif & Ahmet", programme: "", theme: "zumrut", rsvpDeadline: "" })))?.ok).toBe(true);
    cover = await ok();
    mem = await ok();
    content = { ...emptyContent(), cover, memories: [{ key: "k1", title: "İlk buluşma", date: "2022", text: "", photo: mem }] };
  });

  it("görsel olmayan dosya ve başka çiftin fotoğrafı reddedilir", async () => {
    await loginAs(a.id);
    expect(await upload("site_photo", new Uint8Array([60, 115, 118, 103]))).toHaveProperty("error");
    await loginAs(b.id);
    expect(await saveSiteContent({ rev: 0, content })).toHaveProperty("error");
    expect((await panelImage(new Request("http://x"), { params: Promise.resolve({ id: cover.id }) })).status).toBe(404);
  });

  it("içerik kaydedilir; eski sürümle gelen kayıt üzerine yazmaz", async () => {
    await loginAs(a.id);
    expect(await saveSiteContent({ rev: 0, content })).toEqual({ rev: 1 });
    expect(await saveSiteContent({ rev: 0, content: emptyContent() })).toMatchObject({ conflict: true });
    expect((await getSiteContent(projectA)).content.memories[0].title).toBe("İlk buluşma");
    expect((await panelImage(new Request("http://x"), { params: Promise.resolve({ id: cover.id }) })).status).toBe(200);
  });

  it("fotoğraflar taslakta kapalı; yayında yalnızca izinli ziyaretçiye açılır", async () => {
    await loginAs(a.id);
    expect(await img(cover.id, token)).toBe(404);
    await setWeddingSitePublished(form({ publish: "1" }));
    expect(await img(cover.id)).toBe(200);
    expect(await img(mem.thumb)).toBe(200);
    // "Yalnızca davetliler" açılınca anı fotoğrafı genel sayfaya kapanır, misafire açık kalır
    expect(await saveSiteContent({ rev: 1, content: { ...content, guestsOnly: true } })).toEqual({ rev: 2 });
    expect(await img(cover.id)).toBe(200);
    expect(await img(mem.id)).toBe(404);
    expect(await img(mem.id, tokenB)).toBe(404);
    expect(await img(mem.id, token)).toBe(200);
    // Siteden çıkarılan fotoğraf artık sunulmaz
    expect(await saveSiteContent({ rev: 2, content: { ...content, memories: [] } })).toEqual({ rev: 3 });
    expect(await img(mem.id, token)).toBe(404);
  });

  it("erişim kodu varken genel ziyaretçi fotoğrafları göremez", async () => {
    await db.update(s.invitations).set({ accessCodeHash: "x".repeat(64) }).where(eq(s.invitations.slug, slug));
    expect(await img(cover.id)).toBe(404);
    expect(await img(cover.id, token)).toBe(200);
  });

  it("fotoğraflı davetiye fotoğrafsız kaydedilmez; davetiye fotoğrafı yalnızca misafire açıktır", async () => {
    await loginAs(a.id);
    const d = defaultCardDesign("foto_kemer", { names: ["Elif", "Ahmet"] });
    expect((await saveInvitationCard(d))?.error).toContain("fotoğraf");
    expect((await saveInvitationCard({ ...d, photo: { id: cover.id, w: 10, h: 10 } }))?.error).toBeTruthy();
    const p = await ok("card_photo");
    expect((await saveInvitationCard({ ...d, photo: { id: p.id, w: p.w, h: p.h } }))?.ok).toBe(true);
    expect(await img(p.id, token)).toBe(200);
    expect(await img(p.id)).toBe(404);
  });
});
