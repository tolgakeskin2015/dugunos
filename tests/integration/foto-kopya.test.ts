import { createSign, generateKeyPairSync } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/v1/media/[id]/route";
import { GET as pending, POST as done, PUT as save } from "@/app/api/v1/sistem/fotograf-kopyalari/route";
import { deleteStored, readStored, storeUpload } from "@/server/storage";
import { variantKey } from "@/lib/media-variants";
import { createBusiness, createUser, db, eq, loginAs, logout, s } from "../support/factory";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const JPG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
const github = generateKeyPairSync("rsa", { modulusLength: 2048 });
const BASE = "http://localhost:3000/api/v1/sistem/fotograf-kopyalari";
function token(file = "fotograf-kopyalari", aud = "dugunos-fotograf-kopyalari") {
  const b = (o: unknown) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const t = Math.floor(Date.now() / 1000);
  const head = `${b({ alg: "RS256", kid: "foto" })}.${b({ iss: "https://token.actions.githubusercontent.com", aud, repository_id: "1499317573", ref: "refs/heads/main", workflow_ref: `tolgakeskin2015/dugunos/.github/workflows/${file}.yml@refs/heads/main`, nbf: t - 5, exp: t + 300 })}`;
  return `${head}.${createSign("RSA-SHA256").update(head).sign(github.privateKey).toString("base64url")}`;
}
const call = (query: string, init: RequestInit, t = token()) => new Request(`${BASE}${query}`, { ...init, headers: { authorization: `Bearer ${t}` } });
const put = (id: string, w: number, body: BodyInit = JPG, t?: string) => save(call(`?id=${id}&w=${w}`, { method: "PUT", body }, t));
const finish = (id: string, width = 1, t?: string) => done(call("", { method: "POST", body: JSON.stringify({ id, width, height: width }) }, t));
const view = (id: string, q = "") => GET(new Request(`http://localhost:3000/api/v1/media/${id}${q}`), { params: Promise.resolve({ id }) });

describe("fotoğrafın küçük kopyası", () => {
  let owner: string;
  let businessId: string;
  const upload = (accessLevel: "public" | "private") => storeUpload(new File([PNG], "a.png"), { purpose: "gallery", ownerUserId: owner, businessId, accessLevel, allow: ["image"] });
  beforeAll(async () => {
    vi.stubGlobal("fetch", async () => Response.json({ keys: [{ ...github.publicKey.export({ format: "jwk" }), kid: "foto" }] }));
    await db.update(s.mediaAssets).set({ width: 0 });
    owner = (await createUser("business")).id;
    businessId = (await createBusiness(owner)).id;
  });
  afterAll(() => vi.unstubAllGlobals());

  it("hazır olana kadar aslı kısa önbellekle, sonra kopya sunulur; asıl dosya değişmez, silinince kopya da silinir", async () => {
    logout();
    const a = await upload("public");
    const hidden = await upload("private");
    const { ids } = await (await pending(call("", {}))).json();
    expect(ids).toContain(a.id);
    expect(ids).not.toContain(hidden.id);
    const first = await view(a.id, "?w=480");
    expect(first.headers.get("cache-control")).toBe("public, max-age=300");
    expect(Buffer.from(await first.arrayBuffer()).equals(PNG)).toBe(true);
    expect((await put(a.id, 480)).status).toBe(204);
    expect((await finish(a.id)).status).toBe(204);
    const second = await view(a.id, "?w=480");
    expect(second.headers.get("content-type")).toBe("image/jpeg");
    expect(second.headers.get("cache-control")).toBe("public, max-age=86400");
    expect((await second.arrayBuffer()).byteLength).toBe(7);
    expect(Buffer.from(await (await view(a.id)).arrayBuffer()).equals(PNG)).toBe(true);
    expect((await (await pending(call("", {}))).json()).ids).not.toContain(a.id);
    await deleteStored(a.storageKey);
    await expect(readStored(variantKey(a.storageKey, 480))).rejects.toThrow();
  });

  it("işlenemeyen fotoğraf yeniden denenmez, aslı gösterilir", async () => {
    const a = await upload("public");
    await finish(a.id, 0);
    expect((await (await pending(call("", {}))).json()).ids).not.toContain(a.id);
    const r = await view(a.id, "?w=480");
    expect([r.status, r.headers.get("content-type"), r.headers.get("cache-control")]).toEqual([200, "image/png", "public, max-age=86400"]);
  });

  it("başka iş akışı ya da kimliksiz istek yazamaz; tanımsız genişlik ve görsel olmayan içerik reddedilir", async () => {
    const a = await upload("public");
    for (const t of ["x", token("haftalik-rapor"), token("fotograf-kopyalari", "dugunos-haftalik-rapor")]) {
      expect((await pending(call("", {}, t))).status).toBe(404);
      expect((await put(a.id, 480, JPG, t)).status).toBe(404);
      expect((await finish(a.id, 1, t)).status).toBe(404);
    }
    expect((await put(a.id, 481)).status).toBe(400);
    expect((await put(a.id, 480, "<script>")).status).toBe(400);
    expect((await db.select().from(s.mediaAssets).where(eq(s.mediaAssets.id, a.id)))[0].width).toBeNull();
  });

  it("özel fotoğrafın kopyası yapılmaz ve yetkisize açılmaz", async () => {
    const a = await upload("private");
    logout();
    expect((await view(a.id, "?w=480")).status).toBe(404);
    expect((await put(a.id, 480)).status).toBe(404);
    await loginAs(owner);
    expect((await view(a.id, "?w=480")).headers.get("cache-control")).toBe("private, no-store");
  });
});
