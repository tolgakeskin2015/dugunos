import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { receiveEmail, signedMailRequest } from "../../cloudflare/email";
import { GET as fileRoute } from "@/app/api/v1/eposta/ek/[id]/route";
import { POST as inbound } from "@/app/api/v1/eposta/gelen/route";
import { deleteMailDraft, markMailRead, retryMailMessage, saveMailDraft, saveMailSettings, sendMailMessage, updateMailThreads } from "@/server/actions/mailbox";
import { purgeOldMail } from "@/server/mailbox/purge";
import { getThread, listThreads, unreadMailCount } from "@/server/queries/mailbox";
import { createUser, db, eq, form, loginAs, s } from "../support/factory";

const SECRET = "BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=";
const env = vi.hoisted(() => ({ key: "" as string | undefined }));
vi.mock("@/lib/env", async (orig) => {
  const m = await orig<typeof import("@/lib/env")>();
  return { ...m, env: new Proxy(m.env, { get: (t, k) => (k === "RESEND_API_KEY" ? env.key : Reflect.get(t, k)) }) };
});

async function adminWithRole(key: string) {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, key));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u.id;
}
const eml = (h: Record<string, string>, body = "Merhaba, fiyat alabilir miyim?") =>
  new TextEncoder().encode([...Object.entries({ From: "Ayşe Kaya <ayse@ornek.com>", To: "info@dugunos.com", Subject: "Salon fiyatı", "Message-ID": "<ilk@ornek.com>", ...h }).map(([k, v]) => `${k}: ${v}`), "", body].join("\r\n")).buffer as ArrayBuffer;
const deliverIn = async (raw: ArrayBuffer, from = "ayse@ornek.com") => inbound(await signedMailRequest("http://localhost:3000", SECRET, { from, to: "info@dugunos.com", raw }));
const threads = () => db.select().from(s.mailThreads);
const WITH_FILE = (cid = "") => ({
  headers: { "Content-Type": 'multipart/mixed; boundary="b"', "Message-ID": `<ek${cid}@ornek.com>` },
  body: ["--b", "Content-Type: text/plain; charset=utf-8", "", "Ek var", "--b", 'Content-Type: text/html; name="sayfa.html"', 'Content-Disposition: attachment; filename="sayfa.html"', "", "<script>alert(1)</script>", "--b--", ""].join("\r\n"),
});

let adminId: string;
let sent: { body: Record<string, unknown>; key: string }[];
let reply: () => Response;

describe("e-posta merkezi", () => {
  beforeAll(async () => {
    adminId = await adminWithRole("super_admin");
  });
  beforeEach(async () => {
    await db.delete(s.mailThreads);
    await db.delete(s.mailDrafts);
    await db.delete(s.siteContent).where(eq(s.siteContent.key, "mail.settings"));
    env.key = "test";
    sent = [];
    reply = () => Response.json({ id: `r-${sent.length}` });
    vi.stubGlobal("fetch", async (url: string, init: RequestInit = {}) => {
      if (init.method !== "POST") return Response.json({ message_id: `<giden-${sent.length}@dugunos.com>` });
      expect(url).toBe("https://api.resend.com/emails");
      sent.push({ body: JSON.parse(String(init.body)), key: new Headers(init.headers).get("Idempotency-Key")! });
      return reply();
    });
    await loginAs(adminId);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("imzasız, değiştirilmiş ya da eski istek kabul edilmez", async () => {
    const good = await signedMailRequest("http://localhost:3000", SECRET, { from: "a@b.com", to: "info@dugunos.com", raw: eml({}) });
    expect((await inbound(new Request(good.url, { method: "POST", headers: good.headers, body: "baska icerik" }))).status).toBe(404);
    expect((await inbound(await signedMailRequest("http://localhost:3000", "yanlis", { from: "a@b.com", to: "x", raw: eml({}) }))).status).toBe(404);
    expect((await inbound(await signedMailRequest("http://localhost:3000", SECRET, { from: "a@b.com", to: "x", raw: eml({}) }, Date.now() - 6 * 60_000))).status).toBe(404);
    expect(await threads()).toHaveLength(0);
  });

  it("gelen e-posta bir kez kaydedilir, bildirim düşer, açılınca okunur", async () => {
    expect((await deliverIn(eml({}))).status).toBe(200);
    expect(await (await deliverIn(eml({}))).json()).toMatchObject({ duplicate: true });
    const [t] = await threads();
    expect(t).toMatchObject({ contactEmail: "ayse@ornek.com", contactName: "Ayşe Kaya", subject: "Salon fiyatı", unread: true, messageCount: 1, folder: "inbox" });
    expect(await unreadMailCount()).toBe(1);
    const link = `/yonetim/e-posta?k=${t.id}`;
    expect(await db.select().from(s.notifications).where(eq(s.notifications.link, link))).not.toHaveLength(0);
    await markMailRead(t.id);
    expect(await unreadMailCount()).toBe(0);
  });

  it("yanıt doğru başlıklarla gider; karşı tarafın cevabı aynı yazışmaya düşer", async () => {
    await deliverIn(eml({}));
    const [t] = await threads();
    const r = await sendMailMessage(undefined, form({ threadId: t.id, kime: "Ayşe Kaya <ayse@ornek.com>", konu: "Re: Salon fiyatı", metin: "Merhaba Ayşe Hanım" }));
    expect(r).toMatchObject({ ok: true, data: { sent: true, threadId: t.id } });
    const b = sent[0].body as { from: string; to: string[]; headers: Record<string, string>; text: string };
    expect(b.from).toBe('"DüğünOS" <info@dugunos.com>');
    expect(b.to).toEqual(['"Ayşe Kaya" <ayse@ornek.com>']);
    expect(b.headers["In-Reply-To"]).toBe("<ilk@ornek.com>");
    expect(b.text).toContain("> Merhaba, fiyat alabilir miyim?");
    await deliverIn(eml({ "Message-ID": "<iki@ornek.com>", "In-Reply-To": "<giden-1@dugunos.com>", Subject: "Re: Salon fiyatı" }, "Teşekkürler"));
    expect(await threads()).toHaveLength(1);
    expect((await getThread(t.id))!.messages.map((m) => m.direction)).toEqual(["in", "out", "in"]);
  });

  it("kimliği bilinmeyen giden iletinin cevabı kişi ve konuyla eşleşir; yabancı aynı konuyla karışmaz", async () => {
    vi.stubGlobal("fetch", async (_: string, init: RequestInit = {}) => (init.method === "POST" ? Response.json({ id: "r" }) : new Response("", { status: 401 })));
    await sendMailMessage(undefined, form({ kime: "ayse@ornek.com", konu: "İş birliği", metin: "Merhaba" }));
    await deliverIn(eml({ Subject: "Ynt: İş birliği", "In-Reply-To": "<ses-1@amazonses.com>" }));
    expect(await threads()).toHaveLength(1);
    await deliverIn(eml({ From: "baska@ornek.com", Subject: "Re: İş birliği", "Message-ID": "<b@x.com>" }), "baska@ornek.com");
    expect(await threads()).toHaveLength(2);
  });

  it("gönderilemeyen e-posta kaybolmaz, aynı anahtarla yeniden denenir", async () => {
    reply = () => new Response('{"name":"daily_quota_exceeded"}', { status: 429 });
    const r = await sendMailMessage(undefined, form({ kime: "ayse@ornek.com", konu: "Deneme", metin: "Metin" }));
    expect(r?.data?.sent).toBe(false);
    expect(r?.message).toContain("Günlük");
    const [m] = await db.select().from(s.mailMessages);
    expect(m.status).toBe("failed");
    reply = () => Response.json({ id: "ok" });
    expect((await retryMailMessage(undefined, form({ id: m.id })))?.ok).toBe(true);
    expect(sent[1].key).toBe(sent[0].key);
    expect((await retryMailMessage(undefined, form({ id: m.id })))?.error).toBeTruthy();
  });

  it("ek saklanır, yalnızca yetkiliye ve indirme olarak sunulur; iletide yeniden gönderilir", async () => {
    const f = WITH_FILE();
    await deliverIn(eml(f.headers, f.body));
    const [a] = await db.select().from(s.mailAttachments);
    const get = () => fileRoute(new Request(`http://localhost:3000/api/v1/eposta/ek/${a.id}?satirici=1`), { params: Promise.resolve({ id: a.id }) });
    const res = await get();
    expect(res.headers.get("content-type")).toBe("application/octet-stream");
    expect(res.headers.get("content-disposition")).toContain("attachment");
    expect(await res.text()).toContain("alert(1)");
    const fd = form({ kime: "veli@ornek.com", konu: "Fwd: dosya", metin: "Bakar mısın", ekler: a.id });
    fd.append("dosyalar", new File(["abc"], "not.txt", { type: "text/plain" }));
    await sendMailMessage(undefined, fd);
    expect((sent[0].body.attachments as { filename: string }[]).map((x) => x.filename)).toEqual(["sayfa.html", "not.txt"]);
    await loginAs((await createUser("couple")).id);
    expect((await get()).status).toBe(404);
  });

  it("yetkisi olmayan yönetici ne okuyabilir ne gönderebilir; operasyon rolü gönderebilir", async () => {
    await deliverIn(eml({}));
    const [t] = await threads();
    await loginAs(await adminWithRole("content_editor"));
    expect((await sendMailMessage(undefined, form({ kime: "a@b.com", konu: "x", metin: "y" })))?.error).toBeTruthy();
    await expect(updateMailThreads(form({ id: t.id, op: "cop" }))).rejects.toThrow();
    expect(await saveMailDraft({ id: null, threadId: null, to: "a", cc: "", subject: "", body: "b" })).toHaveProperty("error");
    expect(sent).toHaveLength(0);
    await loginAs(await adminWithRole("operations"));
    expect((await sendMailMessage(undefined, form({ kime: "a@b.com", konu: "x", metin: "y" })))?.ok).toBe(true);
  });

  it("alıcı, konu ve metin doğrulanır", async () => {
    expect((await sendMailMessage(undefined, form({ kime: "", konu: "x", metin: "y" })))?.fieldErrors?.kime).toBeTruthy();
    expect((await sendMailMessage(undefined, form({ kime: "bozuk", konu: "x", metin: "y" })))?.fieldErrors?.kime).toContain("bozuk");
    expect((await sendMailMessage(undefined, form({ kime: "a@b.com", konu: " ", metin: "y" })))?.fieldErrors?.konu).toBeTruthy();
    expect(sent).toHaveLength(0);
  });

  it("klasörler: istenmeyen gönderen orada kalır, çöp 30 günde silinir, kalıcı silme yalnızca çöpte çalışır", async () => {
    await deliverIn(eml({}));
    const [t] = await threads();
    await updateMailThreads(form({ id: t.id, op: "kalici-sil" }));
    expect(await threads()).toHaveLength(1);
    await updateMailThreads(form({ id: t.id, op: "istenmeyen" }));
    await deliverIn(eml({ "Message-ID": "<yeni@ornek.com>", Subject: "Başka konu" }));
    expect((await threads()).every((x) => x.folder === "spam")).toBe(true);
    expect((await listThreads({ view: "gelen", page: 1 })).total).toBe(0);
    await updateMailThreads(form({ id: t.id, op: "cop" }));
    expect(await purgeOldMail()).toBe(0);
    expect(await purgeOldMail(new Date(Date.now() + 31 * 864e5))).toBe(2);
  });

  it("arama metin içinde bulur; özel karakterler joker sayılmaz", async () => {
    await deliverIn(eml({}));
    expect((await listThreads({ view: "gelen", q: "fiyat alabilir", page: 1 })).total).toBe(1);
    expect((await listThreads({ view: "gelen", q: "%", page: 1 })).total).toBe(0);
  });

  it("taslak kaydedilir, gönderilince silinir, boşalınca kalkar", async () => {
    const d = (await saveMailDraft({ id: null, threadId: null, to: "a@b.com", cc: "", subject: "K", body: "M" })) as { id: string };
    await sendMailMessage(undefined, form({ draftId: d.id, kime: "a@b.com", konu: "K", metin: "M" }));
    expect(await db.select().from(s.mailDrafts)).toHaveLength(0);
    const e = (await saveMailDraft({ id: null, threadId: null, to: "", cc: "", subject: "", body: "x" })) as { id: string };
    expect(await saveMailDraft({ id: e.id, threadId: null, to: "", cc: "", subject: "", body: "" })).toEqual({ id: null });
    const g = (await saveMailDraft({ id: null, threadId: null, to: "", cc: "", subject: "", body: "x" })) as { id: string };
    await deleteMailDraft(form({ id: g.id }));
    expect(await db.select().from(s.mailDrafts)).toHaveLength(0);
  });

  it("Worker: yedek kopya ayara bağlıdır; kayıt başarısızsa hata fırlatır ki gönderen yeniden denesin", async () => {
    const forward = vi.fn(async () => undefined);
    const msg = (id: string) => ({ from: "ayse@ornek.com", to: "info@dugunos.com", raw: new Response(eml({ "Message-ID": id })).body!, forward });
    const opts = { origin: "http://localhost:3000", secret: SECRET, fetch: inbound };
    await receiveEmail(msg("<w1@x>"), opts);
    expect(forward).not.toHaveBeenCalled();
    expect((await saveMailSettings(undefined, form({ senderName: "DüğünOS", signature: "Ekip", backupTo: "yedek@ornek.com" })))?.ok).toBe(true);
    await receiveEmail(msg("<w2@x>"), opts);
    expect(forward).toHaveBeenCalledWith("yedek@ornek.com");
    await expect(receiveEmail(msg("<w3@x>"), { ...opts, fetch: async () => new Response("", { status: 500 }) })).rejects.toThrow();
  });

  it("sahte gönderen uyarısı yalnızca Cloudflare'in başlığına bakar; NUL ve bozuk içerik kaydı engellemez", async () => {
    const raw = new TextEncoder().encode(`Authentication-Results: mx.cloudflare.net; dmarc=fail header.from=ornek.com\r\nFrom: a@ornek.com\r\nMessage-ID: <n@x>\r\nSubject: a\r\n\r\nx\u0000y`).buffer as ArrayBuffer;
    expect((await deliverIn(raw)).status).toBe(200);
    const [m] = await db.select().from(s.mailMessages);
    expect(m).toMatchObject({ authFailed: true, bodyText: "xy" });
    expect((await deliverIn(new TextEncoder().encode("tamamen bozuk").buffer as ArrayBuffer)).status).toBe(200);
  });
});
