import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { GET as csvRoute } from "@/app/yonetim/muhasebe/dokum.csv/route";
import { GET as mediaRoute } from "@/app/api/v1/media/[id]/route";
import { GET as connectRoute } from "@/app/yonetim/muhasebe/baglan/route";
import { GET as callbackRoute } from "@/app/yonetim/muhasebe/baglan/donus/route";
import { addEntry, addRecurring, confirmEntry, issueInvoice, markCancelled, markIssued, recordCollection, saveAccountingSettings, saveInvoice, saveParasutApp, sendMonthToAccountant } from "@/server/actions/accounting";
import { invoiceRef, postRecurring, runAccountingCron } from "@/server/accounting";
import { buildReport } from "@/server/otomatik/rapor";
import { accountingBadge, getInvoice, monthTotals, openWork } from "@/server/queries/accounting";
import { decrypt, encrypt } from "@/lib/crypto";
import { todayISO } from "@/lib/dates";
import { createUser, db, eq, form, loginAs, s } from "../support/factory";

const today = todayISO();
const month = today.slice(0, 7);
const PDF = Buffer.from("%PDF-1.4 ornek");

async function adminWithRole(key: string) {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, key));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u.id;
}

/** Paraşüt'ün bellekteki taklidi: hangi isteğin kaç kez geldiği sayılır. */
type Res = { id: string; attributes: Record<string, unknown> };
let p: { invoices: Res[]; docs: { invoiceId: string; type: string; body: Record<string, unknown> }[]; contacts: number; refresh: string[]; inbox: boolean; job: "done" | "running" | "error"; hook: (method: string, path: string) => Response | "lost" | null; totalShift: number };
const json = (b: unknown, status = 200) => Response.json(b, { status });

async function fakeParasut(input: string | URL, init: RequestInit = {}) {
  const url = new URL(String(input));
  const method = init.method ?? "GET";
  if (url.host === "dosya.parasut.test") return new Response(PDF);
  if (url.host === "id.parasut.com") {
    const b = new URLSearchParams(String(init.body));
    if (b.get("grant_type") === "refresh_token") p.refresh.push(b.get("refresh_token")!);
    return json({ access_token: "erisim", refresh_token: `yenileme-${p.refresh.length + 1}`, expires_in: 300 });
  }
  expect(url.origin).toBe("https://api.parasut.com");
  expect(new Headers(init.headers).get("Authorization")).toBe("Bearer erisim");
  const path = url.pathname.replace("/v4/", "").replace(/^42\//, "");
  const body = init.body ? (JSON.parse(String(init.body)) as { data: { attributes: Record<string, unknown>; relationships: Record<string, { data: { id: string } & { attributes: { quantity: number; unit_price: number; vat_rate: number } }[] }> } }).data : null;
  const forced = p.hook(method, path);
  if (forced && forced !== "lost") return forced;
  const done = (r: Response) => {
    if (forced === "lost") throw new Error("bağlantı koptu");
    return r;
  };
  if (path === "me") return json({ data: { id: "1", type: "users", attributes: {} }, included: [{ id: "42", type: "companies", attributes: { name: "DüğünOS Ltd" } }] });
  if (path === "contacts") return method === "GET" ? json({ data: [] }) : (p.contacts++, json({ data: { id: "c1", type: "contacts", attributes: {} } }, 201));
  if (path === "products") return method === "GET" ? json({ data: [] }) : json({ data: { id: "u1", type: "products", attributes: {} } }, 201);
  if (path === "sales_invoices") {
    if (method === "GET") return json({ data: p.invoices });
    const lines = body!.relationships.details.data as unknown as { attributes: { quantity: number; unit_price: number; vat_rate: number } }[];
    const net = lines.reduce((a, l) => a + l.attributes.quantity * l.attributes.unit_price, 0) + p.totalShift;
    const vat = lines.reduce((a, l) => a + (l.attributes.quantity * l.attributes.unit_price * l.attributes.vat_rate) / 100, 0);
    const inv = { id: `f${p.invoices.length + 1}`, attributes: { ...body!.attributes, gross_total: String(net), net_total: String(net + vat), total_vat: String(vat) } };
    p.invoices.push(inv);
    return done(json({ data: { ...inv, type: "sales_invoices" } }, 201));
  }
  const show = /^sales_invoices\/(\w+)$/.exec(path);
  if (show) {
    const inv = p.invoices.find((x) => x.id === show[1])!;
    const doc = p.job === "done" ? p.docs.find((d) => d.invoiceId === inv.id) : undefined;
    return json({ data: { ...inv, type: "sales_invoices", relationships: { active_e_document: { data: doc ? { id: "b1", type: doc.type } : null } } }, included: doc ? [{ id: "b1", type: doc.type, attributes: { invoice_number: "DOS2026000000001" } }] : [] });
  }
  if (path === "e_invoice_inboxes") return json({ data: p.inbox ? [{ id: "k", type: "e_invoice_inboxes", attributes: { vkn: url.searchParams.get("filter[vkn]"), e_invoice_address: "urn:mail:pk@firma.com" } }] : [] });
  if (method === "POST" && (path === "e_archives" || path === "e_invoices")) {
    p.docs.push({ invoiceId: (body!.relationships.sales_invoice ?? body!.relationships.invoice).data.id, type: path, body: body!.attributes });
    return done(json({ data: { id: "is1", type: "trackable_jobs", attributes: { status: "running" } } }, 201));
  }
  if (path.startsWith("trackable_jobs/")) return json({ data: { id: "is1", type: "trackable_jobs", attributes: { status: p.job, errors: p.job === "error" ? ["Mali mühür tanımlı değil"] : [] } } });
  if (path.endsWith("/pdf")) return json({ data: { id: "x", type: "e_document_pdfs", attributes: { url: "https://dosya.parasut.test/f.pdf" } } });
  throw new Error(`beklenmeyen istek ${method} ${path}`);
}

const invoiceForm = (o: Record<string, string | string[]> = {}) =>
  form({ kind: "company", name: "Örnek Salon Ltd. Şti.", taxNumber: "1234567890", taxOffice: "Kadıköy", email: "salon@ornek.com", phone: "", address: "Örnek Mah. No 1", city: "İstanbul", district: "Kadıköy", dueDate: today, note: "", lineTitle: "Öne çıkan ilan", lineQuantity: "2", linePrice: "500,50", lineVat: "20", ...o });
async function draft(o?: Record<string, string | string[]>) {
  const err = await saveInvoice(undefined, invoiceForm(o)).then((r) => { throw new Error(JSON.stringify(r)); }, (e: Error) => e);
  const id = /REDIRECT:.*\/([0-9a-f-]{36})$/.exec(err.message)?.[1];
  if (!id) throw err;
  return id;
}
const issue = (id: string) => issueInvoice(undefined, form({ id, confirm: "on" }));
const row = async (id: string) => (await getInvoice(id))!.invoice;
const makeDue = (id: string) => db.update(s.companyInvoices).set({ nextTryAt: new Date(Date.now() - 1000) }).where(eq(s.companyInvoices.id, id));
async function connect(token = { access: "erisim", refresh: "yenileme-1", expiresAt: Date.now() + 3600_000 }) {
  await db.insert(s.accountingConnections).values({ provider: "parasut", clientId: "kimlik", secretEnc: encrypt("gizli-anahtar"), tokenEnc: encrypt(JSON.stringify(token)), tokenAt: new Date(), companyId: "42", status: "connected" });
}

let adminId: string;
describe("muhasebe ve fatura", () => {
  beforeAll(async () => {
    adminId = await adminWithRole("super_admin");
  });
  beforeEach(async () => {
    for (const t of [s.companyLedger, s.companyRecurring, s.companyInvoices, s.companyCustomers, s.accountingConnections]) await db.delete(t);
    p = { invoices: [], docs: [], contacts: 0, refresh: [], inbox: false, job: "done", hook: () => null, totalShift: 0 };
    vi.stubGlobal("fetch", fakeParasut);
    await loginAs(adminId);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("yetkisi olmayan yönetici ne yazabilir ne döküm alabilir", async () => {
    await loginAs(await adminWithRole("operations"));
    expect((await addEntry(undefined, form({ direction: "in" })))?.error).toBeTruthy();
    expect((await csvRoute(new Request("http://x/?ay=2026-12"))).status).toBe(403);
    await expect(accountingBadge()).resolves.toBe(0);
  });

  it("gelir ve gider KDV'siyle yazılır; belgesiz giderin KDV'si indirime girmez", async () => {
    const e = { occurredOn: today, counterparty: "", method: "card", vatRate: "20" };
    expect(await addEntry(undefined, form({ ...e, direction: "out", title: "Alan adı", category: "yazilim", amount: "1.200", documentNo: "A1" }))).toMatchObject({ ok: true });
    expect(await addEntry(undefined, form({ ...e, direction: "out", title: "=Reklam", category: "reklam", amount: "600", documentNo: "" }))).toMatchObject({ ok: true });
    expect(await addEntry(undefined, form({ ...e, direction: "in", title: "Satış", category: "satis", amount: "2400,50", documentNo: "" }))).toMatchObject({ ok: true });
    expect((await addEntry(undefined, form({ ...e, direction: "in", title: "Yanlış tür", category: "vergi", amount: "10", documentNo: "" })))?.fieldErrors).toHaveProperty("category");
    expect((await addEntry(undefined, form({ ...e, direction: "out", title: "Eksi", category: "vergi", amount: "-5", documentNo: "" })))?.fieldErrors).toHaveProperty("amount");
    expect(await monthTotals(`${month}-01`, "2100-01-01")).toMatchObject({ income: 2400_50, expense: 1800_00, expenseVat: 200_00 });
    const csv = await (await csvRoute(new Request(`http://x/?ay=${month}`))).text();
    expect(csv).toContain(`"'=Reklam"`);
    expect(csv).toContain('"1200,00"');
  });

  it("düzenli gider günü gelince bir kez düşer, onaylanana kadar toplama girmez", async () => {
    expect(await addRecurring(undefined, form({ title: "Sunucu", category: "yazilim", counterparty: "", amount: "200", vatRate: "0", method: "card", everyMonths: "1", firstOn: today }))).toMatchObject({ ok: true });
    expect(await Promise.all([postRecurring(), postRecurring()]).then(([a, b]) => a + b)).toBe(1);
    expect(await postRecurring()).toBe(0);
    expect((await monthTotals(`${month}-01`, "2100-01-01")).expense).toBe(0);
    const [e] = await db.select().from(s.companyLedger);
    expect(await confirmEntry(undefined, form({ id: e.id, amount: "215,40", documentNo: "" }))).toMatchObject({ ok: true });
    expect((await monthTotals(`${month}-01`, "2100-01-01")).expense).toBe(215_40);
    expect(await openWork(today)).toMatchObject({ unconfirmed: 0, missingDocs: 1 });
  });

  it("fatura bilgileri doğrulanır", async () => {
    expect((await saveInvoice(undefined, invoiceForm({ taxNumber: "1234567891" })))?.fieldErrors).toHaveProperty("taxNumber");
    expect((await saveInvoice(undefined, invoiceForm({ linePrice: "0" })))?.error).toContain("1. satırda birim fiyat");
    expect((await saveInvoice(undefined, invoiceForm({ lineVat: "18" })))?.error).toContain("KDV");
    expect((await saveInvoice(undefined, invoiceForm({ internet: "on", paymentType: "EFT/HAVALE", platform: "", paymentDate: today })))?.fieldErrors).toHaveProperty("platform");
  });

  it("onaysız ve bağlantısız fatura kesilmez", async () => {
    const id = await draft();
    expect((await issueInvoice(undefined, form({ id })))?.fieldErrors).toHaveProperty("confirm");
    expect((await issue(id))?.error).toContain("Paraşüt'ü bağlayın");
    expect((await row(id)).status).toBe("draft");
  });

  it("e-Arşiv kesilir, numarası ve dosyası saklanır, ikinci kez kesilmez", async () => {
    await connect();
    const id = await draft({ internet: "on", paymentType: "KREDIKARTI/BANKAKARTI", platform: "Örnek Banka", paymentDate: today });
    expect(await issue(id)).toMatchObject({ ok: true, message: "Fatura kesildi: DOS2026000000001" });
    const inv = await row(id);
    expect(inv).toMatchObject({ status: "issued", documentType: "e_archive", number: "DOS2026000000001", total: 1201_20, net: 1001_00, issueDate: today });
    expect(p.invoices[0].attributes.order_no).toBe(invoiceRef(id));
    expect(p.docs).toEqual([{ invoiceId: "f1", type: "e_archives", body: { internet_sale: { url: "http://localhost:3000", payment_type: "KREDIKARTI/BANKAKARTI", payment_platform: "Örnek Banka", payment_date: today } } }]);
    expect((await issue(id))?.error).toBeTruthy();
    expect(p.docs).toHaveLength(1);
    const media = (viewer?: string) => (viewer ? loginAs(viewer) : Promise.resolve()).then(() => mediaRoute(new Request("http://x"), { params: Promise.resolve({ id: inv.pdfAssetId! }) }));
    expect(Buffer.from(await (await media()).arrayBuffer()).equals(PDF)).toBe(true);
    expect((await media(await adminWithRole("operations"))).status).toBe(404);
  });

  it("aynı anda iki onay tek fatura keser", async () => {
    await connect();
    const id = await draft();
    await Promise.all([issue(id), issue(id)]);
    expect(p.invoices).toHaveLength(1);
    expect(p.docs).toHaveLength(1);
  });

  it("alıcı e-Fatura mükellefiyse e-Fatura kesilir", async () => {
    await connect();
    p.inbox = true;
    const id = await draft();
    await issue(id);
    expect(p.docs[0]).toMatchObject({ type: "e_invoices", body: { scenario: "basic", to: "urn:mail:pk@firma.com" } });
    expect((await row(id)).documentType).toBe("e_invoice");
  });

  it("yanıtı kaybolan fatura yeniden oluşturulmaz, Paraşüt'te bulunup sürdürülür", async () => {
    await connect();
    let lost = true;
    p.hook = (m, path) => (lost && m === "POST" && path === "sales_invoices" ? ((lost = false), "lost") : null);
    const id = await draft();
    await issue(id);
    expect(await row(id)).toMatchObject({ status: "sending", pendingStep: "invoice", externalId: null });
    await makeDue(id);
    await runAccountingCron();
    expect((await row(id)).status).toBe("issued");
    expect(p.invoices).toHaveLength(1);
    expect(p.docs).toHaveLength(1);
  });

  it("yanıtı kaybolan resmî belge kör tekrar edilmez; belge oluştuysa kesildi sayılır", async () => {
    await connect();
    p.hook = (m, path) => (m === "POST" && path === "e_archives" ? "lost" : null);
    const id = await draft();
    await issue(id);
    expect(await row(id)).toMatchObject({ status: "sending", pendingStep: "document" });
    await makeDue(id);
    await runAccountingCron();
    expect((await row(id)).status).toBe("issued");
    expect(p.docs).toHaveLength(1);
  });

  it("belgenin durumu bilinmiyorsa durup yöneticiye sorar", async () => {
    await connect();
    p.job = "running";
    p.hook = (m, path) => (m === "POST" && path === "e_archives" ? "lost" : null);
    const id = await draft();
    await issue(id);
    await makeDue(id);
    await runAccountingCron();
    expect(await row(id)).toMatchObject({ status: "failed" });
    expect((await row(id)).error).toContain("kontrol edin");
    expect(p.docs).toHaveLength(1);
    // Paraşüt'e gitmiş fatura elle kesildi sayılamaz
    expect((await markIssued(undefined, form({ id, number: "X123", issueDate: today, documentType: "e_archive" })))?.error).toBeTruthy();
  });

  it("tutar uyuşmazsa ya da belge reddedilirse fatura kesilmez", async () => {
    await connect();
    p.totalShift = 1;
    const a = await draft();
    expect((await issue(a))?.error).toContain("aynı değil");
    expect(p.docs).toHaveLength(0);
    p.totalShift = 0;
    p.job = "error";
    const b = await draft({ taxNumber: "10000000146" });
    expect((await issue(b))?.error).toContain("Mali mühür");
    p.job = "done";
    p.docs = [];
    expect(await issue(b)).toMatchObject({ ok: true });
    expect(p.invoices).toHaveLength(2);
  });

  it("uzun süren belge zamanlayıcıyla tamamlanır", async () => {
    await connect();
    p.job = "running";
    const id = await draft();
    expect((await issue(id))?.message).toContain("hazırlıyor");
    p.job = "done";
    await makeDue(id);
    await runAccountingCron();
    expect((await row(id)).status).toBe("issued");
  });

  it("süresi dolan anahtar tek kez yenilenir ve yeni yenileme anahtarı saklanır", async () => {
    await connect({ access: "eski", refresh: "yenileme-1", expiresAt: 0 });
    await issue(await draft());
    expect(p.refresh).toEqual(["yenileme-1"]);
    const [c] = await db.select().from(s.accountingConnections);
    expect(JSON.parse(decrypt(c.tokenEnc!)).refresh).toBe("yenileme-2");
  });

  it("Paraşüt bağlantısı izin ekranı üzerinden kurulur; sahte dönüş reddedilir", async () => {
    await saveParasutApp(undefined, form({ clientId: "kimlik", secret: "gizli-anahtar" }));
    const to = new URL((await connectRoute()).headers.get("Location")!);
    expect(to.searchParams.get("code_challenge_method")).toBe("S256");
    expect((await callbackRoute(new Request("http://x/?code=k&state=baska"))).headers.get("Location")).toContain("gecersiz");
    const state = new URL((await connectRoute()).headers.get("Location")!).searchParams.get("state");
    expect((await callbackRoute(new Request(`http://x/?code=k&state=${state}`))).headers.get("Location")).toContain("sonuc=tamam");
    const [c] = await db.select().from(s.accountingConnections);
    expect(c).toMatchObject({ status: "connected", companyId: "42", companyName: "DüğünOS Ltd" });
    expect(c.secretEnc + c.tokenEnc).not.toContain("gizli-anahtar");
  });

  it("elle kesilen fatura, kısmi tahsilat ve iptal", async () => {
    const id = await draft();
    expect(await markIssued(undefined, form({ id, number: "GIB2026000000007", issueDate: today, documentType: "e_archive" }))).toMatchObject({ ok: true });
    const pay = (amount: string) => recordCollection(undefined, form({ id, amount, occurredOn: today, method: "bank" }));
    const both = await Promise.all([pay("1.000"), pay("1.000")]);
    expect(both.filter((x) => x?.ok)).toHaveLength(1);
    expect((await markCancelled(undefined, form({ id, confirm: "on" })))?.error).toContain("tahsilat");
    expect(await pay("201,20")).toMatchObject({ ok: true });
    expect(await openWork(today)).toMatchObject({ unpaid: 0, unpaidTotal: 0 });
    const t = await monthTotals(`${month}-01`, "2100-01-01");
    expect(t).toMatchObject({ income: 1201_20, invoiceVat: 200_20, invoices: 1 });

    await draft();
    const tomorrow = new Date(Date.parse(today) + 864e5).toISOString().slice(0, 10);
    const report = await buildReport(tomorrow);
    expect(report.sections.find((x) => x.key === "muhasebe")?.lines.map((l) => l.text)).toEqual(["Gelen para ₺1.201.", "1 fatura kesildi."]);
    expect(report.todos).toContainEqual({ text: "1 taslak fatura kesilmeyi bekliyor.", href: "/yonetim/muhasebe/faturalar?liste=taslak" });
  });

  it("ay dökümü mali müşavire iki dosyayla gider", async () => {
    expect((await sendMonthToAccountant(undefined, form({ ay: month })))?.error).toBeTruthy();
    await saveAccountingSettings(undefined, form({ accountantName: "Ali Veli", accountantEmail: "musavir@ornek.com" }));
    expect(await sendMonthToAccountant(undefined, form({ ay: month }))).toMatchObject({ ok: true });
    const [m] = await db.select().from(s.mailMessages).where(eq(s.mailMessages.sentBy, adminId));
    expect(m.toList).toEqual([{ email: "musavir@ornek.com", name: "Ali Veli" }]);
    expect(await db.select().from(s.mailAttachments).where(eq(s.mailAttachments.messageId, m.id))).toHaveLength(2);
    await db.delete(s.siteContent).where(eq(s.siteContent.key, "accounting.settings"));
  });
});
