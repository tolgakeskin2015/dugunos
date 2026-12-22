import { beforeEach, describe, expect, it } from "vitest";
import { recordBusinessPayment } from "@/server/actions/business";
import { convertQuoteToReservation, importRows, markInvoiced, saveCashOpening, saveProgramView, unmarkInvoiced } from "@/server/actions/program";
import { addExpense } from "@/server/actions/venue";
import { openingFromSettings } from "@/lib/cashbook";
import { OPTIONAL_MODULES } from "@/lib/profession";
import { todayISO } from "@/lib/dates";
import { cashBalances, cashMovements } from "@/server/queries/cashbook";
import { invoiceRows } from "@/server/queries/invoices";
import { professionOf } from "@/server/queries/profession";
import { monthlyReport } from "@/server/queries/reports";
import { todayBoard } from "@/server/queries/today";
import { cookieJar } from "../support/jar";
import { and, createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

type Firm = { owner: { id: string }; id: string };
const today = todayISO();
const year = Number(today.slice(0, 4));
const range = [`${year}-01-01`, `${year + 1}-01-01`] as const;
const biz = async (id: string) => (await db.select().from(s.businesses).where(eq(s.businesses.id, id)))[0];
const reservations = (id: string) => db.select().from(s.reservations).where(eq(s.reservations.businessId, id));

async function firm(): Promise<Firm> {
  const owner = await createUser("business");
  return { owner, id: (await createBusiness(owner.id)).id };
}
async function as(f: Firm) {
  await loginAs(f.owner.id);
  cookieJar.set("dos_biz", f.id);
}
async function quote(f: Firm, total = 90_000_00) {
  const [c] = await db.insert(s.customers).values({ businessId: f.id, fullName: "Elif Ak", partnerName: "Can", phone: "05320000001" }).returning();
  const [q] = await db.insert(s.customerQuotes).values({ businessId: f.id, customerId: c.id, number: 1, title: "Düğün paketi", items: [], subtotal: total, total, status: "sent", guestCount: 120 } as typeof s.customerQuotes.$inferInsert).returning();
  return { c, q };
}

describe("işletme programı ortak temel", () => {
  let a: Firm;
  let b: Firm;
  beforeEach(async () => {
    await db.delete(s.rateLimits);
    a = await firm();
    b = await firm();
    await as(a);
  });

  it("meslek görünümü kaydedilir, boş seçim kategoriye döner, diğer ayarlar korunur", async () => {
    await saveCashOpening(undefined, form({ date: today, cash: "100", bank: "" }));
    expect((await saveProgramView(undefined, form({ profession: "fotograf", modules: "/isletme/stok" })))?.ok).toBe(true);
    expect((await professionOf(await biz(a.id))).key).toBe("fotograf");
    const settingsOf = (await biz(a.id)).settings;
    expect(settingsOf).toMatchObject({ cashOpening: { cash: 100_00, bank: 0 } });
    expect((await biz(a.id)).settings.secondaryModules).not.toContain("/isletme/stok");
    // Bölümlere dokunmadan meslek değişirse yeni mesleğin varsayılan düzeni gelir
    const fd = form({ profession: "kuyumcu" });
    const shown = OPTIONAL_MODULES.filter((m) => !((settingsOf.secondaryModules as string[]) ?? []).includes(m));
    shown.forEach((m) => fd.append("modules", m));
    await saveProgramView(undefined, fd);
    expect((await biz(a.id)).settings).not.toHaveProperty("secondaryModules");
    expect((await saveProgramView(undefined, form({ profession: "" })))?.ok).toBe(true);
    expect((await biz(a.id)).settings).not.toHaveProperty("profession");
    expect((await saveProgramView(undefined, form({ profession: "uydurma" })))?.fieldErrors?.profession).toBeTruthy();
    expect((await biz(b.id)).settings).not.toHaveProperty("secondaryModules");
  });

  it("kasa: giriş, iade ve gider doğru hesaba yazılır; başka firmaya sızmaz; aylık rapora gider düşer", async () => {
    await saveCashOpening(undefined, form({ date: today, cash: "1.000", bank: "2.000" }));
    const pay = (amount: string, method: string, kind: string) => recordBusinessPayment(undefined, form({ amount, method, kind, payerLabel: "Test", reservationId: "", paidAt: today }));
    expect((await pay("500", "cash", "full"))?.ok).toBe(true);
    expect((await pay("300", "transfer", "deposit"))?.ok).toBe(true);
    expect((await pay("50", "cash", "refund"))?.ok).toBe(true);
    expect((await addExpense(undefined, form({ title: "Çiçek", category: "other", amount: "200", method: "cash", spentOn: today, supplierId: "", reservationId: "" })))?.ok).toBe(true);
    const rows = await cashMovements(a.id, ...range);
    expect(rows.map((r) => (r.type === "in" ? r.amount : -r.amount)).reduce((x, y) => x + y, 0)).toBe(550_00);
    expect(await cashBalances(a.id, openingFromSettings((await biz(a.id)).settings)!)).toEqual({ cash: 1250_00, bank: 2300_00, other: 0 });
    expect(await cashMovements(b.id, ...range)).toHaveLength(0);
    const m = (await monthlyReport(a.id, 12)).find((x) => x.month === today.slice(0, 7))!;
    expect(m).toMatchObject({ collected: 750_00, expenses: 200_00 });
  });

  it("fatura takibi: kısmi, tam, tekrar ve geri alma; başka firmanın kaydı işaretlenemez", async () => {
    await recordBusinessPayment(undefined, form({ amount: "1.000", method: "cash", kind: "full", payerLabel: "Peşin", reservationId: "", paidAt: today }));
    const [p] = await db.select().from(s.payments).where(eq(s.payments.businessId, a.id));
    const mark = (amount: string) => markInvoiced(undefined, form({ source: "payment", id: p.id, kind: "invoice", number: "A1", issuedOn: today, amount }));
    await as(b);
    expect((await mark("1.000"))?.error).toBeTruthy();
    await as(a);
    expect((await invoiceRows(a.id, ...range))[0]).toMatchObject({ amount: 1000_00, invoiced: 0 });
    expect((await mark("1.000"))?.ok).toBe(true);
    expect((await mark("1.000"))?.error).toBeTruthy();
    const [row] = await invoiceRows(a.id, ...range);
    expect(row.invoiced).toBe(1000_00);
    await as(b);
    await unmarkInvoiced(form({ id: row.documents[0].id }));
    expect((await invoiceRows(a.id, ...range))[0].invoiced).toBe(1000_00);
    await as(a);
    await unmarkInvoiced(form({ id: row.documents[0].id }));
    expect((await invoiceRows(a.id, ...range))[0].invoiced).toBe(0);
  });

  it("teklif tek kez rezervasyona çevrilir; başka firma çeviremez", async () => {
    const { c, q } = await quote(a);
    const go = () => convertQuoteToReservation(undefined, form({ id: q.id, date: `${year + 1}-06-14`, start: "19:00", end: "23:30", resourceId: "", status: "confirmed" }));
    await as(b);
    expect((await go())?.error).toBe("Teklif bulunamadı.");
    await as(a);
    const both = await Promise.all([go(), go()]);
    expect(both.filter((r) => r?.ok)).toHaveLength(1);
    const list = await reservations(a.id);
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ customerId: c.id, totalAmount: 90_000_00, guestCount: 120, status: "confirmed" });
    expect((await db.select().from(s.customerQuotes).where(eq(s.customerQuotes.id, q.id)))[0].status).toBe("accepted");
    expect((await db.select().from(s.customers).where(eq(s.customers.id, c.id)))[0].stage).toBe("won");
    // İptal edilen iş yeniden açılabilir
    await db.update(s.reservations).set({ status: "cancelled" }).where(eq(s.reservations.id, list[0].id));
    expect((await go())?.ok).toBe(true);
  });

  it("Excel aktarımı: ekler, tekrarını atlar, hatalı satır diğerlerini durdurmaz, kapora kasaya düşer", async () => {
    await db.insert(s.bookableResources).values({ businessId: a.id, name: "Büyük Salon", kind: "hall", capacity: 100 } as typeof s.bookableResources.$inferInsert);
    const rows: Record<string, string>[] = [
      { name: "Ayşe Yılmaz", phone: "0532 111 22 33", date: `14.06.${year + 1}`, start: "19:00", end: "23:00", resource: "büyük salon", total: "150.000", paid: "30.000", notes: "Pencere kenarı" },
      { name: "Tarihsiz" },
      { name: "Fatma Ak", date: `14.06.${year + 1}`, start: "20:00", end: "22:00", resource: "Büyük Salon" },
      { name: "Eski İş", date: "01.02.2020" },
      { name: "Yanlış Salon", date: `15.06.${year + 1}`, resource: "Yok Salonu" },
    ];
    const r = await importRows({ kind: "reservations", offset: 0, rows });
    if ("error" in r) throw new Error(r.error);
    expect(r.results.map((x) => x.status)).toEqual(["added", "error", "error", "added", "error"]);
    expect((await reservations(a.id)).map((x) => x.status).sort()).toEqual(["completed", "confirmed"]);
    expect((await cashMovements(a.id, ...range)).map((x) => x.amount)).toEqual([30_000_00]);
    const again = await importRows({ kind: "reservations", offset: 0, rows: [rows[0]] });
    expect("results" in again && again.results[0].status).toBe("skipped");
    const cust = await importRows({ kind: "customers", offset: 0, rows: [{ name: "Ayşe Y.", phone: "+90 532 111 22 33" }, { name: "Yeni Kişi" }] });
    expect("results" in cust && cust.results.map((x) => x.status)).toEqual(["skipped", "added"]);
    // Kayıtlı müşterinin ikinci işi: not müşteriye eklenir, eskisi silinmez
    await importRows({ kind: "reservations", offset: 0, rows: [{ name: "Ayşe Yılmaz", phone: "05321112233", date: `20.07.${year + 1}`, notes: "Nişan" }] });
    const [c] = await db.select().from(s.customers).where(and(eq(s.customers.businessId, a.id), eq(s.customers.fullName, "Ayşe Yılmaz")));
    expect(c.notes).toBe("Pencere kenarı\nNişan");
    expect(await db.select().from(s.customers).where(eq(s.customers.businessId, b.id))).toHaveLength(0);
    expect(await importRows({ kind: "customers", offset: 0, rows: Array(41).fill({ name: "Çok" }) })).toHaveProperty("error");
  });

  it("Bugün ekranı yalnızca firmanın kendi işini gösterir", async () => {
    const at = new Date(`${today}T10:00:00+03:00`);
    await db.insert(s.reservations).values({ businessId: a.id, code: `T-${Date.now()}`, title: "Bugünkü iş", startsAt: at, endsAt: new Date(at.getTime() + 36e5), status: "confirmed" } as typeof s.reservations.$inferInsert);
    const { q } = await quote(a);
    await db.execute(`update customer_quotes set updated_at = now() - interval '5 days' where id = '${q.id}'`);
    const board = await todayBoard(a.id, today, { finance: true });
    expect(board.jobs.map((j) => j.title)).toEqual(["Bugünkü iş"]);
    expect(board.quotes).toHaveLength(1);
    const other = await todayBoard(b.id, today, { finance: true });
    expect([other.jobs, other.quotes, other.leads, other.due, other.tasks].flat()).toHaveLength(0);
  });
});
