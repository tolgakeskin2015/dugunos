import { createSign, createHash, generateKeyPairSync } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/v1/sistem/firma-rehberi/route";
import { requestDirectoryRemoval, setDirectoryStatus } from "@/server/actions/directory";
import { finishImport, importDirectory, linkDirectoryFirm, purgeRemovedDirectory } from "@/server/directory";
import { countDirectory, getDirectoryFirm, listDirectory } from "@/server/queries/directory";
import { indexableCategoryPaths } from "@/server/queries/geo-seo";
import { createBusiness, createUser, db, eq, form, loginAs, logout, s } from "../support/factory";

const github = generateKeyPairSync("rsa", { modulusLength: 2048 });
function token(file = "firma-rehberi") {
  const b = (o: unknown) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const t = Math.floor(Date.now() / 1000);
  const head = `${b({ alg: "RS256", kid: "rehber" })}.${b({ iss: "https://token.actions.githubusercontent.com", aud: "dugunos-firma-rehberi", repository_id: "1499317573", ref: "refs/heads/main", workflow_ref: `tolgakeskin2015/dugunos/.github/workflows/${file}.yml@refs/heads/main`, nbf: t - 5, exp: t + 300 })}`;
  return `${head}.${createSign("RSA-SHA256").update(head).sign(github.privateKey).toString("base64url")}`;
}
const post = (body: unknown, t = token()) => POST(new Request("http://localhost:3000/api/v1/sistem/firma-rehberi", { method: "POST", headers: { authorization: `Bearer ${t}` }, body: JSON.stringify(body) }));

const R1 = "2026-11-18.0";
const R2 = "2026-12-16.0";
const MUS = 49;

describe("firma rehberi", () => {
  let district: { id: number; slug: string };
  let citySlug: string;
  let kuafor: string;
  const row = (name: string, o: Record<string, unknown> = {}) => ({
    key: createHash("sha256").update(name).digest("hex"), sourceId: `kaynak-${createHash("sha256").update(name).digest("hex").slice(0, 12)}`, name, category: "kuafor", city: MUS, district: district.slug,
    address: "Atatürk Cd. No:1", phone: "04362120000", website: null, email: null, score: 200, sources: ["meta"], ...o,
  });
  const slugOf = async (name: string) => (await db.select().from(s.directoryFirms).where(eq(s.directoryFirms.name, name)))[0]?.slug;
  const here = () => ({ cityId: MUS, categoryIds: [kuafor] });

  beforeAll(async () => {
    vi.stubGlobal("fetch", async () => Response.json({ keys: [{ ...github.publicKey.export({ format: "jwk" }), kid: "rehber" }] }));
    await db.delete(s.directoryFirms);
    [district] = await db.select({ id: s.districts.id, slug: s.districts.slug }).from(s.districts).where(eq(s.districts.cityId, MUS)).limit(1);
    [{ slug: citySlug }] = await db.select({ slug: s.cities.slug }).from(s.cities).where(eq(s.cities.id, MUS));
    [{ id: kuafor }] = await db.select({ id: s.categories.id }).from(s.categories).where(eq(s.categories.slug, "kuafor"));
  });
  afterAll(async () => {
    vi.unstubAllGlobals();
    await db.delete(s.directoryFirms);
  });

  it("yalnızca kendi iş akışından kayıt alır; cep telefonunu reddeder", async () => {
    expect((await post({ release: R1, rows: [row("Kuaför Bir")] }, token("fotograf-kopyalari"))).status).toBe(404);
    expect((await post({ release: R1, rows: [row("Kuaför Bir", { phone: "05321234567" })] })).status).toBe(400);
    const res = await post({ release: R1, rows: [row("Kuaför Bir"), row("Kuaför İki", { score: 300 }), row("Kuaför Üç"), row("Kuaför Dört"), row("Yersiz Kuaför", { district: "olmayan" })] });
    expect(await res.json()).toEqual({ written: 4, skipped: 1 });
    expect((await listDirectory(here())).map((f) => f.name)[0]).toBe("Kuaför İki");
  });

  it("rehber kayıtları sayfayı arama motoruna açmaz (en az 3 onaylı üye kuralı)", async () => {
    expect(await indexableCategoryPaths({ id: MUS, slug: citySlug }, 3)).not.toContain(`${citySlug}/${district.slug}/kuafor`);
  });

  it("kaldırılan kayıt hemen gizlenir, yenilemede geri gelmez, süre sonunda bilgileri silinir", async () => {
    logout();
    const slug = (await slugOf("Kuaför Bir"))!;
    expect((await requestDirectoryRemoval(undefined, form({ slug })))?.fieldErrors?.yetki).toBeTruthy();
    expect((await requestDirectoryRemoval(undefined, form({ slug, yetki: "on" })))?.ok).toBe(true);
    expect(await getDirectoryFirm(slug)).toBeNull();
    // Aynı kayıt ve aynı firmanın adı değişmiş hâli
    await importDirectory({ release: R2, rows: [row("Kuaför Bir"), { ...row("Kuaför Bir Yeni"), sourceId: row("Kuaför Bir").sourceId }] });
    expect(await countDirectory(here())).toBe(3);
    await purgeRemovedDirectory(Date.now() + 31 * 864e5);
    const [gone] = await db.select().from(s.directoryFirms).where(eq(s.directoryFirms.status, "removed"));
    expect(gone).toMatchObject({ name: "Kaldırıldı", phone: null, address: null });
  });

  it("yönetici kaydı kaldırıp geri alabilir, yetkisiz kişi alamaz", async () => {
    const [f] = await db.select().from(s.directoryFirms).where(eq(s.directoryFirms.name, "Kuaför Dört"));
    await loginAs((await createUser("couple")).id);
    await expect(setDirectoryStatus(form({ id: f.id, status: "removed" }))).rejects.toThrow();
    const admin = await createUser("admin");
    const [role] = await db.select().from(s.roles).where(eq(s.roles.key, "operations"));
    await db.insert(s.userRoles).values({ userId: admin.id, roleId: role.id });
    await loginAs(admin.id);
    await setDirectoryStatus(form({ id: f.id, status: "removed" }));
    expect(await getDirectoryFirm(f.slug)).toBeNull();
    await setDirectoryStatus(form({ id: f.id, status: "listed" }));
    expect(await countDirectory(here())).toBe(3);
  });

  it("sahiplenilen kayıt, başvuru onaylanana kadar yayında kalır", async () => {
    const slug = (await slugOf("Kuaför İki"))!;
    const owner = await createUser("business");
    const b = await createBusiness(owner.id, "pending");
    await linkDirectoryFirm(slug, b.id);
    expect(await getDirectoryFirm(slug)).not.toBeNull();
    await db.update(s.businesses).set({ status: "approved" }).where(eq(s.businesses.id, b.id));
    expect(await getDirectoryFirm(slug)).toBeNull();
    // Onaylı üyeye bağlı kayıt başka başvuruyla el değiştirmez
    const other = await createBusiness(owner.id, "pending");
    await linkDirectoryFirm(slug, other.id);
    expect((await db.select().from(s.directoryFirms).where(eq(s.directoryFirms.slug, slug)))[0].businessId).toBe(b.id);
    await db.update(s.businesses).set({ status: "suspended" }).where(eq(s.businesses.id, b.id));
  });

  it("yarım kalan yenileme kayıtları silmez; tam yenileme kaynakta olmayanı siler", async () => {
    expect(await finishImport("2027-01-20.0")).toMatchObject({ ok: false, deleted: 0 });
    await importDirectory({ release: R2, rows: [row("Kuaför İki"), row("Kuaför Üç"), row("Kuaför Beş")] });
    expect(await finishImport(R2)).toMatchObject({ ok: true, deleted: 1 });
    expect(await slugOf("Kuaför Dört")).toBeUndefined();
  });
});
