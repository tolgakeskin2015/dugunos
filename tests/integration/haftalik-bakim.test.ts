import { constants, createDecipheriv, createSign, generateKeyPairSync, privateDecrypt } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { signedErrorRequest } from "../../cloudflare/cron";
import { POST as report } from "@/app/api/v1/sistem/rapor/route";
import { POST as errorRoute } from "@/app/api/v1/hata/route";
import { resolveSystemError } from "@/server/actions/system";
import { openErrors, purgeOldErrors, recordError } from "@/server/sistem/errors";
import { createUser, db, eq, form, loginAs, s } from "../support/factory";

const SECRET = "BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=";
const github = generateKeyPairSync("rsa", { modulusLength: 2048 });
const reader = generateKeyPairSync("rsa", { modulusLength: 3072 });
const now = () => Math.floor(Date.now() / 1000);
const CLAIMS = {
  iss: "https://token.actions.githubusercontent.com",
  aud: "dugunos-haftalik-rapor",
  repository_id: "1499317573",
  ref: "refs/heads/main",
  workflow_ref: "tolgakeskin2015/dugunos/.github/workflows/haftalik-rapor.yml@refs/heads/main",
};
function token(over: Record<string, unknown> = {}, key = github.privateKey) {
  const b = (o: unknown) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const head = `${b({ alg: "RS256", kid: "k1" })}.${b({ ...CLAIMS, nbf: now() - 5, exp: now() + 300, ...over })}`;
  return `${head}.${createSign("RSA-SHA256").update(head).sign(key).toString("base64url")}`;
}
const ask = (t: string | null) =>
  report(new Request("http://localhost:3000/api/v1/sistem/rapor", {
    method: "POST",
    headers: t ? { authorization: `Bearer ${t}` } : {},
    body: JSON.stringify({ publicKey: reader.publicKey.export({ type: "spki", format: "der" }).toString("base64") }),
  }));
const clientError = (body: unknown) => errorRoute(new Request("http://localhost:3000/api/v1/hata", { method: "POST", body: JSON.stringify(body) }));

describe("haftalık bakım", () => {
  beforeEach(async () => {
    await db.delete(s.systemErrors);
    await db.delete(s.rateLimits);
    vi.stubGlobal("fetch", async () => Response.json({ keys: [{ ...github.publicKey.export({ format: "jwk" }), kid: "k1" }] }));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("aynı hata tek satırda sayılır, çözülen hata yeniden görülünce açılır", async () => {
    await recordError("server", "/firma/[slug]", new Error("bağlantı koptu"));
    await recordError("server", "/firma/[slug]", new Error("bağlantı koptu"));
    let [e] = await openErrors();
    expect(e).toMatchObject({ count: 2, route: "/firma/[slug]", message: "bağlantı koptu" });

    const admin = await createUser("admin");
    const [role] = await db.select().from(s.roles).where(eq(s.roles.key, "super_admin"));
    await db.insert(s.userRoles).values({ userId: admin.id, roleId: role.id });
    await loginAs(admin.id);
    await resolveSystemError(form({ id: e.id }));
    expect(await openErrors()).toHaveLength(0);

    await recordError("server", "/firma/[slug]", new Error("bağlantı koptu"));
    [e] = await openErrors();
    expect(e.count).toBe(3);
  });

  it("yetkisiz kullanıcı hatayı çözüldü yapamaz; eski kayıtlar silinir", async () => {
    await recordError("client", "/ara", "x is not a function");
    const [e] = await openErrors();
    await loginAs((await createUser("couple")).id);
    await expect(resolveSystemError(form({ id: e.id }))).rejects.toThrow();
    await purgeOldErrors(Date.now() + 61 * 864e5);
    expect(await db.select().from(s.systemErrors)).toHaveLength(0);
  });

  it("tarayıcı bildirimi temizlenir ve sınırlanır; imzalı süre aşımı ayrı türdür", async () => {
    expect((await clientError({ path: "/dugun/ayse-mehmet", message: "ayse@ornek.com yüklenemedi" })).status).toBe(204);
    expect((await clientError({ path: 5 })).status).toBe(400);
    expect((await errorRoute(await signedErrorRequest("http://localhost:3000", SECRET, "/yonetim"))).status).toBe(204);
    expect((await errorRoute(await signedErrorRequest("http://localhost:3000", "yanlis", "/yonetim"))).status).toBe(204);
    const rows = await openErrors();
    expect(rows.find((r) => r.route === "/dugun/…")?.message).toBe("[e-posta] yüklenemedi");
    expect(rows.map((r) => r.source).sort()).toEqual(["client", "client", "timeout"]);
    for (let i = 0; i < 20; i++) await clientError({ path: "/ara", message: "a" });
    expect((await clientError({ path: "/ara", message: "a" })).status).toBe(429);
  });

  it("rapor yalnızca doğru iş akışına, şifreli döner", async () => {
    await recordError("server", "/ara", new Error("deneme hatası"));
    const other = generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey;
    for (const t of [null, "a.b.c", token({}, other), token({ exp: now() - 1 }), token({ aud: "baska" }), token({ repository_id: "1" }), token({ ref: "refs/heads/x" }), token({ workflow_ref: CLAIMS.workflow_ref.replace("haftalik-rapor", "ci") })])
      expect((await ask(t)).status).toBe(404);
    const res = await ask(token());
    expect(res.status).toBe(200);
    const text = await res.text();
    expect(text).not.toContain("deneme");
    const sealed = JSON.parse(text);
    const key = privateDecrypt({ key: reader.privateKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" }, Buffer.from(sealed.key, "base64"));
    const data = Buffer.from(sealed.data, "base64");
    const d = createDecipheriv("aes-256-gcm", key, Buffer.from(sealed.iv, "base64"));
    d.setAuthTag(data.subarray(-16));
    const open = JSON.parse(Buffer.concat([d.update(data.subarray(0, -16)), d.final()]).toString("utf8"));
    expect(open.errors[0]).toMatchObject({ route: "/ara", message: "deneme hatası", count: 1 });
    expect(JSON.stringify(open)).not.toContain("@");
  });
});
