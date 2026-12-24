import { beforeAll, describe, expect, it } from "vitest";
import { GET, PUT } from "@/app/api/v1/media/[id]/route";
import { deleteStored, readStored, storeUpload } from "@/server/storage";
import { SHRINK_HEADER, variantKey } from "@/lib/media-variants";
import { signedVariantRequest } from "../../cloudflare/media-variants";
import { createBusiness, createUser, loginAs, logout } from "../support/factory";

const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const JPG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]).buffer;
const SECRET = process.env.DATA_ENCRYPTION_KEY!;
const at = (id: string) => ({ params: Promise.resolve({ id }) });
const url = (id: string, q = "") => new URL(`http://localhost:3000/api/v1/media/${id}${q}`);
const get = (id: string, q = "") => GET(new Request(url(id, q)), at(id));

describe("fotoğrafın küçük kopyası", () => {
  let owner: string;
  let businessId: string;
  const upload = (accessLevel: "public" | "private") => storeUpload(new File([PNG], "a.png"), { purpose: "gallery", ownerUserId: owner, businessId, accessLevel, allow: ["image"] });
  beforeAll(async () => {
    owner = (await createUser("business")).id;
    businessId = (await createBusiness(owner)).id;
  });

  it("önce aslını işaretli verir, kaydedilen kopyayı sonra sunar; asıl dosya değişmez, silinince kopya da silinir", async () => {
    logout();
    const a = await upload("public");
    const first = await get(a.id, "?w=480");
    expect(first.headers.get(SHRINK_HEADER)).toBe("480");
    expect(Buffer.from(await first.arrayBuffer()).equals(PNG)).toBe(true);
    expect((await PUT(await signedVariantRequest(url(a.id), a.id, 480, JPG, SECRET), at(a.id))).status).toBe(204);
    const second = await get(a.id, "?w=480");
    expect(second.headers.get("content-type")).toBe("image/jpeg");
    expect(second.headers.has(SHRINK_HEADER)).toBe(false);
    expect((await second.arrayBuffer()).byteLength).toBe(7);
    const original = await get(a.id);
    expect(original.headers.has(SHRINK_HEADER)).toBe(false);
    expect(Buffer.from(await original.arrayBuffer()).equals(PNG)).toBe(true);
    await deleteStored(a.storageKey);
    await expect(readStored(variantKey(a.storageKey, 480))).rejects.toThrow();
  });

  it("imzasız, başka genişlik ya da eski imzayla ve görsel olmayan içerikle kopya yazılamaz", async () => {
    const a = await upload("public");
    const bad = [
      await signedVariantRequest(url(a.id), a.id, 480, JPG, "yanlis"),
      await signedVariantRequest(url(a.id), a.id, 480, JPG, SECRET, Date.now() - 3600_000),
      new Request(url(a.id, "?w=960"), { method: "PUT", body: JPG, headers: (await signedVariantRequest(url(a.id), a.id, 480, JPG, SECRET)).headers }),
      await signedVariantRequest(url(a.id), a.id, 481, JPG, SECRET),
    ];
    for (const r of bad) expect((await PUT(r, at(a.id))).status).toBe(404);
    expect((await PUT(await signedVariantRequest(url(a.id), a.id, 480, new TextEncoder().encode("<script>").buffer as ArrayBuffer, SECRET), at(a.id))).status).toBe(400);
    expect((await get(a.id, "?w=480")).headers.get(SHRINK_HEADER)).toBe("480");
  });

  it("özel fotoğrafın kopyası yapılmaz ve yetkisize açılmaz", async () => {
    const a = await upload("private");
    logout();
    expect((await get(a.id, "?w=480")).status).toBe(404);
    expect((await PUT(await signedVariantRequest(url(a.id), a.id, 480, JPG, SECRET), at(a.id))).status).toBe(404);
    await loginAs(owner);
    const r = await get(a.id, "?w=480");
    expect(r.status).toBe(200);
    expect(r.headers.has(SHRINK_HEADER)).toBe(false);
    expect(r.headers.get("cache-control")).toBe("private, no-store");
  });
});
