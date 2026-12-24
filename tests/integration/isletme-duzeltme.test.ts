import { beforeAll, describe, expect, it, vi } from "vitest";
import { addAppointment, createReservation } from "@/server/actions/business";
import {
  deleteBusinessPayment,
  deleteCustomer,
  editReservation,
  saveBusinessCategories,
  setAppointmentStatus,
  updateAppointment,
  updateCustomer,
  updateResource,
} from "@/server/actions/business-edit";
import { submitBid } from "@/server/actions/quotes";
import { saveSessions } from "@/server/actions/venue";
import { eventEnd, overlapsSession } from "@/lib/venue";
import { cleanImportRow } from "@/lib/import-sheet";
import { collectReminders, runReminders } from "@/server/hatirlatma";
import { cookieJar } from "../support/jar";
import { and, createBusiness, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";

vi.mock("next/navigation", async (orig) => ({
  ...(await orig<typeof import("next/navigation")>()),
  redirect: (to: string) => {
    throw new Error(`REDIRECT ${to}`);
  },
}));

type Biz = { id: string; slug: string; owner: string };
async function newBiz(status: "approved" | "pending" = "approved"): Promise<Biz> {
  const u = await createUser("business");
  const b = await createBusiness(u.id, status);
  return { id: b.id, slug: b.slug, owner: u.id };
}
async function as(b: Biz) {
  await loginAs(b.owner);
  cookieJar.set("dos_biz", b.id);
}
const customer = async (b: Biz, fullName = "Ayşe Yılmaz") => (await db.insert(s.customers).values({ businessId: b.id, fullName }).returning())[0];
const reservation = { title: "Düğün", resourceId: "", customerId: "", date: "2027-08-14", start: "19:00", endDate: "", end: "23:00", guestCount: "200", totalAmount: "100.000", status: "confirmed" };

describe("gece yarısını geçen etkinlik", () => {
  it("ertesi güne taşar, yazım hatası olan saatleri reddeder", () => {
    expect(eventEnd("2027-08-14", "19:00", "01:00")?.toISOString()).toBe("2027-08-14T22:00:00.000Z");
    expect(eventEnd("2027-08-14", "19:00", "23:00")?.toISOString()).toBe("2027-08-14T20:00:00.000Z");
    expect(eventEnd("2027-08-14", "14:00", "13:00")).toBeNull();
    const night = { key: "g", label: "Gece", start: "19:00", end: "02:00" };
    expect(overlapsSession("2027-08-14", night, new Date("2027-08-15T00:30:00+03:00"), new Date("2027-08-15T01:30:00+03:00"))).toBe(true);
    expect(overlapsSession("2027-08-15", night, new Date("2027-08-14T19:00:00+03:00"), new Date("2027-08-15T01:30:00+03:00"))).toBe(false);
    expect(cleanImportRow("reservations", { name: "Ayşe Yılmaz", date: "14.08.2027", start: "19:00", end: "01:00" })).toMatchObject({ start: "19:00", end: "01:00" });
  });

  it("rezervasyon ve seans formları kabul eder", async () => {
    const a = await newBiz();
    await as(a);
    expect(await createReservation(undefined, form({ ...reservation, end: "01:00" }))).toMatchObject({ ok: true });
    const [r] = await db.select().from(s.reservations).where(eq(s.reservations.businessId, a.id));
    expect(r.endsAt.toISOString()).toBe("2027-08-14T22:00:00.000Z");
    expect((await createReservation(undefined, form({ ...reservation, start: "14:00", end: "13:00" })))?.fieldErrors?.end).toBeTruthy();
    expect(await saveSessions(undefined, form({ label_0: "Akşam", start_0: "19:00", end_0: "01:00" }))).toMatchObject({ ok: true });
  });
});

describe("firma kayıtlarını düzeltme", () => {
  let a: Biz;
  let b: Biz;
  beforeAll(async () => {
    a = await newBiz();
    b = await newBiz();
  });

  it("müşteri düzeltilir; rezervasyonu olan silinmez, başka firma dokunamaz", async () => {
    const c = await customer(a);
    const data = { id: c.id, fullName: "Ayşe Kaya", partnerName: "Ali", phone: "0532 111 22 33", email: "", eventDate: "2027-08-14", notes: "" };
    await as(b);
    expect((await updateCustomer(undefined, form(data)))?.error).toBeTruthy();
    expect((await deleteCustomer(undefined, form({ id: c.id })))?.error).toBeTruthy();
    await as(a);
    expect(await updateCustomer(undefined, form(data))).toMatchObject({ ok: true });
    const [saved] = await db.select().from(s.customers).where(eq(s.customers.id, c.id));
    expect(saved).toMatchObject({ fullName: "Ayşe Kaya", partnerName: "Ali", email: null });
    await createReservation(undefined, form({ ...reservation, date: "2027-09-01", customerId: c.id }));
    expect((await deleteCustomer(undefined, form({ id: c.id })))?.error).toContain("silinemez");
    const free = await customer(a, "Boş Aday");
    await expect(deleteCustomer(undefined, form({ id: free.id }))).rejects.toThrow("REDIRECT /isletme/musteriler");
    expect(await db.select().from(s.customers).where(eq(s.customers.id, free.id))).toHaveLength(0);
  });

  it("randevu taşınır, yapıldı ya da iptal işaretlenir", async () => {
    await as(a);
    await addAppointment(undefined, form({ title: "Görüşme", kind: "meeting", date: "2027-03-01", start: "14:00", customerId: "" }));
    const [x] = await db.select().from(s.appointments).where(eq(s.appointments.businessId, a.id));
    expect(await updateAppointment(undefined, form({ id: x.id, title: "Tadım", kind: "tasting", date: "2027-03-02", start: "15:30", customerId: "" }))).toMatchObject({ ok: true });
    await setAppointmentStatus(form({ id: x.id, status: "cancelled" }));
    const [y] = await db.select().from(s.appointments).where(eq(s.appointments.id, x.id));
    expect(y).toMatchObject({ title: "Tadım", kind: "tasting", status: "cancelled" });
    expect(y.startsAt.toISOString()).toBe("2027-03-02T12:30:00.000Z");
    await as(b);
    await setAppointmentStatus(form({ id: x.id, status: "done" }));
    expect((await db.select().from(s.appointments).where(eq(s.appointments.id, x.id)))[0].status).toBe("cancelled");
  });

  it("rezervasyonun kaynağı değişirken çakışma engellenir, tutar değişince çift ve bütçe güncellenir", async () => {
    await as(a);
    const [hall] = await db.insert(s.bookableResources).values({ businessId: a.id, kind: "hall", name: "Salon 1" }).returning();
    expect(await updateResource(undefined, form({ id: hall.id, name: "Kristal Salon", kind: "hall", capacity: "400", bufferHours: "0", active: "1" }))).toMatchObject({ ok: true });
    await createReservation(undefined, form({ ...reservation, date: "2027-10-02", title: "Dolu", resourceId: hall.id }));
    await createReservation(undefined, form({ ...reservation, date: "2027-10-02", title: "Taşınacak" }));
    const [r] = await db.select().from(s.reservations).where(and(eq(s.reservations.businessId, a.id), eq(s.reservations.title, "Taşınacak")));
    const base = { id: r.id, title: "Taşınacak", guestCount: "150", totalAmount: "120.000", customerId: "" };
    expect((await editReservation(undefined, form({ ...base, resourceId: hall.id })))?.error).toContain("çakış");

    const partner = await createUser("couple");
    const { couple, project } = await createCouple(partner.id);
    await db.update(s.reservations).set({ coupleId: couple.id }).where(eq(s.reservations.id, r.id));
    await db.insert(s.expenses).values({ projectId: project.id, title: "Salon", ownerUserId: partner.id, status: "contracted", contractAmount: 100_000_00, sourceType: "reservation", sourceId: r.id });
    expect(await editReservation(undefined, form({ ...base, resourceId: "" }))).toMatchObject({ ok: true });
    const [exp] = await db.select().from(s.expenses).where(eq(s.expenses.sourceId, r.id));
    expect(exp.contractAmount).toBe(120_000_00);
    expect((await db.select().from(s.notifications).where(eq(s.notifications.userId, partner.id)))[0].title).toContain("120.000");
  });

  it("silinen tahsilatın taksiti yeniden açılır, faturalı tahsilat silinmez", async () => {
    await as(a);
    const [p] = await db.insert(s.payments).values({ businessId: a.id, kind: "installment", amount: 500_00, paidAt: new Date(), recordedBy: a.owner }).returning();
    const [sch] = await db.insert(s.paymentSchedules).values({ businessId: a.id, label: "1. taksit", dueDate: "2027-01-01", amount: 500_00, status: "paid", paymentId: p.id }).returning();
    const [inv] = await db.insert(s.businessInvoices).values({ businessId: a.id, paymentId: p.id, issuedOn: "2027-01-01", amount: 500_00 }).returning();
    expect((await deleteBusinessPayment(undefined, form({ id: p.id })))?.error).toContain("fatura");
    await db.delete(s.businessInvoices).where(eq(s.businessInvoices.id, inv.id));
    expect(await deleteBusinessPayment(undefined, form({ id: p.id }))).toMatchObject({ ok: true });
    expect((await db.select().from(s.paymentSchedules).where(eq(s.paymentSchedules.id, sch.id)))[0]).toMatchObject({ status: "open", paymentId: null });
  });

  it("ek hizmet dalları: ana dal kalır, üst kategori ve fazlası alınmaz", async () => {
    await as(a);
    const cats = await db.select().from(s.categories).where(eq(s.categories.isActive, true));
    const [me] = await db.select().from(s.businesses).where(eq(s.businesses.id, a.id));
    const leaves = cats.filter((c) => c.parentId && c.id !== me.primaryCategoryId).map((c) => c.id);
    expect((await saveBusinessCategories(undefined, form({ categoryIds: leaves.slice(0, 7) })))?.error).toBeTruthy();
    expect(await saveBusinessCategories(undefined, form({ categoryIds: [leaves[0], leaves[1], cats.find((c) => !c.parentId)!.id] }))).toMatchObject({ ok: true });
    const saved = (await db.select().from(s.businessCategories).where(eq(s.businessCategories.businessId, a.id))).map((x) => x.categoryId).sort();
    expect(saved).toEqual([me.primaryCategoryId, leaves[0], leaves[1]].sort());
  });
});

describe("teklif ve hatırlatmalar", () => {
  it("yayında olmayan firma ve süresi geçen talep teklif alamaz; hatırlatma günde bir kez gider", async () => {
    const a = await newBiz();
    const partner = await createUser("couple");
    const { couple, project } = await createCouple(partner.id);
    const [cat] = await db.select({ id: s.businesses.primaryCategoryId }).from(s.businesses).where(eq(s.businesses.id, a.id));
    const [req] = await db.insert(s.requests).values({ coupleId: couple.id, projectId: project.id, createdBy: partner.id, cityId: 34, status: "open", closesAt: new Date(Date.now() - 1000) }).returning();
    await db.insert(s.requestItems).values({ requestId: req.id, categoryId: cat.id });
    const [t] = await db.insert(s.tenders).values({ requestId: req.id, businessId: a.id }).returning();
    const bid = { tenderId: t.id, lines: "", total: "50.000", validDays: "7", message: "Merhaba, teklifimiz ektedir." };
    await as(a);
    expect((await submitBid(undefined, form(bid)))?.error).toContain("son teklif günü");
    await db.update(s.requests).set({ closesAt: new Date(Date.now() + 86_400_000) }).where(eq(s.requests.id, req.id));
    await db.update(s.businesses).set({ status: "suspended" }).where(eq(s.businesses.id, a.id));
    expect((await submitBid(undefined, form(bid)))?.error).toContain("yayında değil");
    await db.update(s.businesses).set({ status: "approved" }).where(eq(s.businesses.id, a.id));
    expect(await submitBid(undefined, form(bid))).toMatchObject({ ok: true });

    // Çok ileri bir gün: diğer testlerin kayıtlarıyla karışmaz
    const at = (h: string) => new Date(`2031-05-11T${h}:00+03:00`);
    await db.update(s.bids).set({ validUntil: at("18:00") }).where(eq(s.bids.requestId, req.id));
    await db.insert(s.appointments).values({ businessId: a.id, coupleId: couple.id, kind: "fitting", title: "Prova", startsAt: at("14:00") });
    await db.insert(s.reservations).values({ businessId: a.id, title: "Düğün", startsAt: at("19:00"), endsAt: at("23:00"), status: "confirmed" });
    await db.insert(s.paymentSchedules).values({ businessId: a.id, label: "2. taksit", dueDate: "2031-05-11", amount: 10_000_00 });
    await db.insert(s.expenses).values([
      { projectId: project.id, title: "Fotoğraf", ownerUserId: partner.id, dueDate: "2031-05-11", plannedAmount: 5_000_00 },
      { projectId: project.id, title: "Ödenmesi gerekmeyen", ownerUserId: partner.id, dueDate: "2031-05-11", plannedAmount: 0 },
    ]);
    const all = await collectReminders("2031-05-10");
    const mine = (u: string) => all.filter((r) => r.userId === u).map((r) => `${r.type}: ${r.title}`).sort();
    expect(mine(a.owner)).toEqual(["appointment_soon: Yarın 1 işiniz ve 1 randevunuz var", "bid_expiring: Teklifinizin süresi yarın doluyor: Test & Çift", expect.stringContaining("payment_due: Yarın vadesi gelen ödeme")]);
    expect(mine(partner.id)).toEqual([expect.stringContaining("bid_expiring"), expect.stringContaining("fitting: Yarın provanız var"), "payment_due: Yarın ödeme günü: Fotoğraf"]);

    await db.delete(s.auditLogs).where(eq(s.auditLogs.entityType, "reminder")); // aynı veritabanında yeniden çalıştırılabilsin
    expect(await runReminders(new Date("2031-05-10T05:00:00Z"))).toBe(0);
    expect(await runReminders(new Date("2031-05-10T07:00:00Z"))).toBe(all.length);
    expect(await runReminders(new Date("2031-05-10T07:05:00Z"))).toBe(0);
  });
});
