import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { signedMailRequest } from "../../cloudflare/email";
import { GET, POST } from "@/app/api/v1/destek/route";
import { POST as inbound } from "@/app/api/v1/eposta/gelen/route";
import { DAILY_NEURON_CAP, SUPPORT_SETTINGS_KEY, type SupportState } from "@/lib/support";
import { saveMailDraft } from "@/server/actions/mailbox";
import { replyToChat, saveSupportEntry, saveSupportSettings, suggestChatReply, suggestMailReply, tryAssistant } from "@/server/actions/support-desk";
import { reserveNeurons, runModel } from "@/server/support/ai";
import { supportCron, waitingChatCount } from "@/server/support/chat";
import { createUser, db, eq, form, loginAs, s } from "../support/factory";
import { cookieJar as jar } from "../support/jar";

const SECRET = "BwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwc=";
const env = vi.hoisted(() => ({ key: undefined as string | undefined }));
vi.mock("@/lib/env", async (orig) => {
  const m = await orig<typeof import("@/lib/env")>();
  return { ...m, env: new Proxy(m.env, { get: (t, k) => (k === "RESEND_API_KEY" ? env.key : Reflect.get(t, k)) }) };
});

const CTX = Symbol.for("__cloudflare-context__");
const g = globalThis as unknown as Record<symbol, unknown>;
const run = vi.fn<(model: string, input: { messages: { role: string; content: string }[] }) => Promise<unknown>>();
const says = (content: string, usage = { prompt_tokens: 1000, completion_tokens: 50 }) => run.mockResolvedValue({ choices: [{ message: { content }, finish_reason: "stop" }], usage });
const settings = (v: object) => db.insert(s.siteContent).values({ key: SUPPORT_SETTINGS_KEY, value: v }).onConflictDoUpdate({ target: s.siteContent.key, set: { value: v } });
const get = async (q = "?acik=1") => (await (await GET(new Request(`http://localhost:3000/api/v1/destek${q}`))).json()) as SupportState;
const post = async (body: object, headers: Record<string, string> = {}) => {
  const r = await POST(new Request("http://localhost:3000/api/v1/destek", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) }));
  return { status: r.status, d: (await r.json()) as SupportState & { hata?: string } };
};
async function admin(role = "super_admin") {
  const u = await createUser("admin");
  const [r] = await db.select().from(s.roles).where(eq(s.roles.key, role));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: r.id });
  return u.id;
}
const chats = () => db.select().from(s.supportChats);

beforeEach(async () => {
  jar.clear();
  run.mockReset();
  env.key = undefined;
  g[CTX] = { env: { AI: { run } } };
  await db.delete(s.supportChats);
  await db.delete(s.supportEntries);
  await db.delete(s.aiDailyUsage);
  await settings({ chat: true, mailDrafts: true });
});
afterEach(() => {
  delete g[CTX];
  vi.unstubAllGlobals();
});

describe("sohbet", () => {
  it("kapalıyken ve başka kaynaktan mesaj almaz", async () => {
    expect((await post({ islem: "yaz", metin: "x" }, { origin: "https://kotu.site" })).status).toBe(400);
    await settings({ chat: false });
    expect((await post({ islem: "yaz", metin: "Merhaba" })).status).toBe(503);
    expect(await chats()).toHaveLength(0);
  });

  it("hazır soru yapay zekâsız yanıtlanır, sohbet çerezle sürer", async () => {
    const { d } = await post({ islem: "hazir", id: "ucret", sayfa: "/" });
    expect(d.messages.map((m) => m.role)).toEqual(["visitor", "bot"]);
    expect(run).not.toHaveBeenCalled();
    expect((await get()).messages).toHaveLength(2);
    jar.clear();
    expect((await get()).messages).toHaveLength(0);
  });

  it("serbest soruda kişisel bilgi modele gitmez, kaynak bağlantısı düğme olur", async () => {
    says("Evet, çiftler için tamamı ücretsizdir. [B1]");
    const { d } = await post({ islem: "yaz", metin: "Çift üyeliği ücretli mi? Numaram 0532 123 45 67" });
    expect(d.messages[1]).toMatchObject({ role: "bot", body: "Evet, çiftler için tamamı ücretsizdir." });
    expect(d.messages[1].links).toHaveLength(1);
    expect(JSON.stringify(run.mock.calls)).not.toContain("532");
    expect(d.offerHuman).toBe(false);
  });

  it("model çalışmazsa onaylı bilgiyle ya da ekibe aktarma önerisiyle yanıtlar", async () => {
    run.mockRejectedValue(new Error("bozuk"));
    expect((await post({ islem: "yaz", metin: "Mobil uygulamanız var mı?" })).d.messages[1].body).toContain("Ana ekrana ekle");
    const { d } = await post({ islem: "yaz", metin: "zxqw plorf hangisi" });
    expect(d.offerHuman).toBe(true);
  });

  it("öğretilen yanıt modele bilgi olarak gider", async () => {
    await loginAs(await admin());
    expect(await saveSupportEntry(undefined, form({ soru: "Fuar standınız hangi salonda?", cevap: "Fuarda 4. salondayız, bekleriz." }))).toMatchObject({ ok: true });
    says("4. salondayız. [B1]");
    await tryAssistant(undefined, form({ soru: "Fuar standınız nerede?", model: "@cf/google/gemma-4-26b-a4b-it" }));
    expect(run.mock.calls[0][1].messages[0].content).toContain("Fuarda 4. salondayız");
  });

  it("ekibe aktarılır: yönetici bildirim alır, asistan susar, yanıt pencerede görünür", async () => {
    const id = await admin();
    says("[INSAN]");
    expect((await post({ islem: "yaz", metin: "Özel bir durumum var" })).d.offerHuman).toBe(true);
    expect((await post({ islem: "aktar", ad: "A", eposta: "x" })).status).toBe(400);
    const { d } = await post({ islem: "aktar", ad: "Ayşe Kaya", eposta: "ayse@ornek.com" });
    expect(d).toMatchObject({ status: "waiting", offerHuman: false });
    expect(await waitingChatCount()).toBe(1);
    expect((await db.select().from(s.notifications).where(eq(s.notifications.userId, id))).map((n) => n.type)).toContain("support_chat");
    run.mockClear();
    await post({ islem: "yaz", metin: "Bir de şunu sorayım" });
    expect(run).not.toHaveBeenCalled();

    const visitor = jar.get("dos_destek");
    const [c] = await chats();
    await loginAs(id);
    expect(await replyToChat(undefined, form({ id: c.id, metin: "Merhaba, hallettik." }))).toMatchObject({ ok: true, message: "Yanıt gönderildi." });
    jar.clear();
    jar.set("dos_destek", visitor!);
    const after = await get();
    expect(after.status).toBe("human");
    expect(after.messages.at(-1)).toMatchObject({ role: "human", body: "Merhaba, hallettik." });
  });

  it("görülmeyen ekip yanıtı bir kez e-postalanır", async () => {
    const id = await admin();
    await post({ islem: "aktar", ad: "Ayşe Kaya", eposta: "ayse@ornek.com" });
    const [c] = await chats();
    await loginAs(id);
    await db.update(s.supportChats).set({ visitorSeenAt: new Date(Date.now() - 600_000) });
    const send = vi.fn(async () => Response.json({ id: "x" }));
    vi.stubGlobal("fetch", send);
    env.key = "re_test";
    expect((await replyToChat(undefined, form({ id: c.id, metin: "Yanıtımız" })))?.message).toContain("e-postayla");
    const n = send.mock.calls.length;
    expect(n).toBeGreaterThan(0);
    await db.update(s.supportMessages).set({ createdAt: new Date(Date.now() - 300_000) });
    await supportCron();
    expect(send.mock.calls.length).toBe(n);
  });

  it("üyenin sohbeti çıkıştan sonra aynı tarayıcıda görünmez", async () => {
    const u = await createUser("couple");
    await loginAs(u.id);
    await post({ islem: "hazir", id: "ucret" });
    const t = jar.get("dos_destek");
    jar.clear();
    jar.set("dos_destek", t!);
    expect((await get()).messages).toHaveLength(0);
  });
});

describe("ücretsiz hak sınırı", () => {
  it("eşzamanlı isteklerde aşılmaz ve dolunca model çağrılmaz", async () => {
    const day = new Date().toISOString().slice(0, 10);
    const ok = await Promise.all(Array.from({ length: 12 }, () => reserveNeurons(day, 1000)));
    expect(ok.filter(Boolean)).toHaveLength(DAILY_NEURON_CAP / 1000);
    expect(await runModel("@cf/google/gemma-4-26b-a4b-it", [{ role: "user", content: "x" }], 100)).toBeNull();
    expect(run).not.toHaveBeenCalled();
  });
});

describe("yetki", () => {
  it("yetkisi olmayan kullanıcı yanıtlayamaz, ayar değiştiremez", async () => {
    await loginAs((await createUser("couple")).id);
    for (const f of [replyToChat, saveSupportEntry, saveSupportSettings, tryAssistant]) expect(await f(undefined, form({}))).toHaveProperty("error");
    expect(await suggestChatReply(crypto.randomUUID())).toHaveProperty("error");
    expect(await suggestMailReply(crypto.randomUUID())).toHaveProperty("error");
  });
});

describe("e-posta taslağı", () => {
  let n = 0;
  const mail = async (body: string, h: Record<string, string> = {}, from = `musteri${++n}@ornek.com`) => {
    const raw = new TextEncoder().encode([...Object.entries({ From: `Zeynep Ak <${from}>`, To: "info@dugunos.com", Subject: "Soru", "Message-ID": `<d${++n}-${Date.now()}@ornek.com>`, "Content-Type": "text/plain; charset=utf-8", ...h }).map(([k, v]) => `${k}: ${v}`), "", body].join("\r\n")).buffer as ArrayBuffer;
    const r = await inbound(await signedMailRequest("http://localhost:3000", SECRET, { from, to: "info@dugunos.com", raw }));
    expect(r.status).toBe(200);
    return ((await r.json()) as { threadId: string }).threadId;
  };
  const drafts = (id: string) => db.select().from(s.mailDrafts).where(eq(s.mailDrafts.threadId, id));

  it("soruya taslak hazırlar, göndermez", async () => {
    says("SORU\nÜyelik çiftler için tamamen ücretsizdir, kart bilgisi istenmez. [B1]");
    const id = await mail("Çift üyeliği ücretli mi? Zeynep");
    const [d] = await drafts(id);
    expect(d).toMatchObject({ ai: true, subject: "Re: Soru", body: "Merhaba Zeynep Ak,\n\nÜyelik çiftler için tamamen ücretsizdir, kart bilgisi istenmez." });
    expect(d.toText).toContain("@ornek.com");
    expect(JSON.stringify(run.mock.calls)).not.toContain("Zeynep");
    expect((await db.select().from(s.mailMessages).where(eq(s.mailMessages.threadId, id))).every((m) => m.direction === "in")).toBe(true);
  });

  it("şikâyet, reklam, bülten ve kapalı ayarda taslak yok", async () => {
    says("SORU\nBu taslak oluşmamalı, oluşursa hata var.");
    expect(await drafts(await mail("Kaporamı geri istiyorum, şikayetçiyim"))).toHaveLength(0);
    expect(await drafts(await mail("Kampanya", { "List-Unsubscribe": "<mailto:x@y.com>" }))).toHaveLength(0);
    expect(run).not.toHaveBeenCalled();
    says("REKLAM");
    expect(await drafts(await mail("SEO hizmetimizi tanıtmak isteriz"))).toHaveLength(0);
    await settings({ chat: true, mailDrafts: false });
    says("SORU\nBu taslak oluşmamalı, oluşursa hata var.");
    expect(await drafts(await mail("Üyelik ücretli mi?"))).toHaveLength(0);
  });

  it("yöneticinin yazdığı taslağın üzerine yazmaz", async () => {
    says("SORU\nÜyelik çiftler için tamamen ücretsizdir.");
    const from = "tekrar@ornek.com";
    const id = await mail("Üyelik ücretli mi?", { "Message-ID": "<tekrar1@ornek.com>" }, from);
    const [d] = await drafts(id);
    await loginAs(await admin());
    await saveMailDraft({ id: d.id, threadId: id, to: d.toText, cc: "", subject: d.subject, body: "Kendi yanıtım" });
    expect(await mail("Bir de davetiye var mı?", { "Message-ID": `<t2-${Date.now()}@ornek.com>`, "In-Reply-To": "<tekrar1@ornek.com>" }, from)).toBe(id);
    expect(await drafts(id)).toMatchObject([{ body: "Kendi yanıtım", ai: false }]);
  });
});
