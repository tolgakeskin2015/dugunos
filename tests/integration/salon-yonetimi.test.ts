import { beforeAll, describe, expect, it } from "vitest";
import { createReservation } from "@/server/actions/business";
import {
  addExpense,
  addLeave,
  addStaff,
  addStaffPayment,
  addStockItem,
  addStockMovement,
  assignCustomer,
  createPaymentPlan,
  markSchedulePaid,
  saveAttendance,
  saveQuote,
  saveSessions,
  setQuoteStatus,
} from "@/server/actions/venue";
import { getProfitability, salesRepPerformance } from "@/server/queries/venue";
import { overlapsSession, sessionsFromSettings, splitInstallments, staffEarned, waPhone } from "@/lib/venue";
import { cookieJar } from "../support/jar";
import { and, createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}

describe("salon yönetimi yardımcıları", () => {
  it("taksitleri eşit böler, kuruş farkını son taksite ekler, ay sonlarını korur", () => {
    const p = splitInstallments(100_00, 3, "2027-01-31");
    expect(p.map((x) => x.amount)).toEqual([33_33, 33_33, 33_34]);
    expect(p.map((x) => x.dueDate)).toEqual(["2027-01-31", "2027-02-28", "2027-03-31"]);
  });
  it("seans çakışması ve telefon biçimi", () => {
    const [day, eve] = sessionsFromSettings({});
    const start = new Date("2027-05-01T19:30:00+03:00");
    const end = new Date("2027-05-01T23:30:00+03:00");
    expect(overlapsSession("2027-05-01", eve, start, end)).toBe(true);
    expect(overlapsSession("2027-05-01", day, start, end)).toBe(false);
    expect(waPhone("0532 123 45 67")).toBe("905321234567");
    expect(waPhone("12")).toBeNull();
    expect(staffEarned("daily", 1000_00, { present: 3, half: 1 })).toBe(3500_00);
  });
});

describe("salon yönetimi modülleri", () => {
  let a: { owner: { id: string }; id: string };
  let b: { owner: { id: string }; id: string };
  let reservationId: string;
  let customerId: string;

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    const mk = async () => {
      const owner = await createUser("business");
      const biz = await createBusiness(owner.id);
      return { owner, id: biz.id };
    };
    a = await mk();
    b = await mk();
    await asBusiness(a.owner.id, a.id);
    const [c] = await db.insert(s.customers).values({ businessId: a.id, fullName: "Ayşe Yılmaz", phone: "05321234567" }).returning();
    customerId = c.id;
    expect((await createReservation(undefined, form({ title: "Ayşe & Mehmet", resourceId: "", customerId, date: "2027-06-12", start: "19:00", endDate: "", end: "23:30", guestCount: "300", totalAmount: "300.000", status: "confirmed" })))?.ok).toBe(true);
    const [r] = await db.select().from(s.reservations).where(eq(s.reservations.businessId, a.id));
    reservationId = r.id;
  });

  it("seans ayarı doğrulanır ve kaydedilir", async () => {
    expect((await saveSessions(undefined, form({ label_0: "Gündüz", start_0: "18:00", end_0: "12:00" })))?.fieldErrors?.end_0).toBeTruthy();
    expect((await saveSessions(undefined, form({ label_0: "Öğle", start_0: "12:00", end_0: "16:00", label_1: "Akşam", start_1: "19:00", end_1: "23:59" })))?.ok).toBe(true);
    const [biz] = await db.select().from(s.businesses).where(eq(s.businesses.id, a.id));
    expect(sessionsFromSettings(biz.settings).map((x) => x.label)).toEqual(["Öğle", "Akşam"]);
  });

  it("ödeme planı: taksitler oluşur, 'ödendi' tahsilat kaydı açar; başka işletme işaretleyemez", async () => {
    expect((await createPaymentPlan(undefined, form({ reservationId, amount: "240.000", count: "3", firstDue: "2027-01-15", label: "" })))?.ok).toBe(true);
    const plan = await db.select().from(s.paymentSchedules).where(eq(s.paymentSchedules.reservationId, reservationId));
    expect(plan).toHaveLength(3);
    expect(plan.reduce((x, p) => x + p.amount, 0)).toBe(240_000_00);

    await asBusiness(b.owner.id, b.id);
    await markSchedulePaid(form({ id: plan[0].id, method: "cash" }));
    expect((await db.select().from(s.paymentSchedules).where(eq(s.paymentSchedules.id, plan[0].id)))[0].status).toBe("open");
    expect((await createPaymentPlan(undefined, form({ reservationId, amount: "1.000", count: "1", firstDue: "2027-01-15", label: "" })))?.fieldErrors?.reservationId).toBeTruthy();

    await asBusiness(a.owner.id, a.id);
    await markSchedulePaid(form({ id: plan[0].id, method: "transfer" }));
    const [paid] = await db.select().from(s.paymentSchedules).where(eq(s.paymentSchedules.id, plan[0].id));
    expect(paid.status).toBe("paid");
    const [pay] = await db.select().from(s.payments).where(eq(s.payments.id, paid.paymentId!));
    expect(pay.amount).toBe(80_000_00);
    expect(pay.reservationId).toBe(reservationId);
  });

  it("stok eksiye düşmez; satın alma gider olur; etkinliğe çıkış kârlılığa yansır", async () => {
    expect((await addStockItem(undefined, form({ name: "Peçete", kind: "consumable", unit: "paket", quantity: "10", reorderLevel: "5", unitCost: "", supplierId: "" })))?.ok).toBe(true);
    const [item] = await db.select().from(s.stockItems).where(eq(s.stockItems.businessId, a.id));
    expect((await addStockMovement(undefined, form({ itemId: item.id, direction: "out", quantity: "11", unitCost: "", supplierId: "", reservationId: "", movedOn: "2027-06-12", note: "" })))?.fieldErrors?.quantity).toMatch(/yeterli/);
    expect((await addStockMovement(undefined, form({ itemId: item.id, direction: "purchase", quantity: "20", unitCost: "50", supplierId: "", reservationId: "", movedOn: "2027-06-01", note: "", asExpense: "1" })))?.ok).toBe(true);
    expect((await addStockMovement(undefined, form({ itemId: item.id, direction: "out", quantity: "12", unitCost: "", supplierId: "", reservationId, movedOn: "2027-06-12", note: "" })))?.ok).toBe(true);
    const [after] = await db.select().from(s.stockItems).where(eq(s.stockItems.id, item.id));
    expect(after.quantity).toBe(18);
    const exp = await db.select().from(s.businessExpenses).where(and(eq(s.businessExpenses.businessId, a.id), eq(s.businessExpenses.category, "purchase")));
    expect(exp[0].amount).toBe(1000_00);

    expect((await addExpense(undefined, form({ spentOn: "2027-06-12", category: "food", title: "Pasta", amount: "5.000", method: "cash", supplierId: "", reservationId, note: "" })))?.ok).toBe(true);
    const p = (await getProfitability(a.id, [reservationId])).get(reservationId)!;
    expect(p.revenue).toBe(300_000_00);
    expect(p.expenses).toBe(5_000_00);
    expect(p.stockCost).toBe(12 * 50_00);
    expect(p.profit).toBe(300_000_00 - 5_000_00 - 600_00);
    expect(p.collected).toBe(80_000_00);

    // Başka işletme bu kaleme hareket giremez
    await asBusiness(b.owner.id, b.id);
    expect((await addStockMovement(undefined, form({ itemId: item.id, direction: "purchase", quantity: "1", unitCost: "", supplierId: "", reservationId: "", movedOn: "2027-06-01", note: "" })))?.fieldErrors?.itemId).toBeTruthy();
    await asBusiness(a.owner.id, a.id);
  });

  it("personel: puantaj, izin aralığı ve ödeme; başka işletmenin personeline yazılamaz", async () => {
    expect((await addStaff(undefined, form({ fullName: "Ali Garson", title: "Garson", phone: "", wageType: "daily", wageAmount: "1.500", startDate: "", note: "" })))?.ok).toBe(true);
    const [st] = await db.select().from(s.businessStaff).where(eq(s.businessStaff.businessId, a.id));
    expect((await saveAttendance(undefined, form({ workDate: "2027-06-12", reservationId, [`st_${st.id}`]: "present", [`ot_${st.id}`]: "2" })))?.ok).toBe(true);
    expect((await saveAttendance(undefined, form({ workDate: "2027-06-12", reservationId: "", [`st_${st.id}`]: "half" })))?.ok).toBe(true);
    expect((await addLeave(undefined, form({ staffId: st.id, from: "2027-06-20", to: "2027-06-22", status: "leave", note: "" })))?.ok).toBe(true);
    const att = await db.select().from(s.staffAttendance).where(eq(s.staffAttendance.staffId, st.id));
    expect(att).toHaveLength(4);
    expect(att.find((x) => x.workDate === "2027-06-12")?.status).toBe("half");
    expect((await addStaffPayment(undefined, form({ staffId: st.id, paidOn: "2027-06-13", kind: "daily", amount: "750", method: "cash", note: "", asExpense: "1" })))?.ok).toBe(true);
    expect((await db.select().from(s.businessExpenses).where(and(eq(s.businessExpenses.businessId, a.id), eq(s.businessExpenses.category, "staff")))).length).toBe(1);

    await asBusiness(b.owner.id, b.id);
    await saveAttendance(undefined, form({ workDate: "2027-06-14", reservationId: "", [`st_${st.id}`]: "present" }));
    expect((await db.select().from(s.staffAttendance).where(eq(s.staffAttendance.staffId, st.id))).length).toBe(4);
    expect((await addStaffPayment(undefined, form({ staffId: st.id, paidOn: "2027-06-13", kind: "bonus", amount: "100", method: "cash", note: "" })))?.fieldErrors?.staffId).toBeTruthy();
    await asBusiness(a.owner.id, a.id);
  });

  it("müşteri teklifi: alternatif, revizyon, kabul; CRM aşaması güncellenir", async () => {
    const lines = { desc_0: "Salon kirası", qty_0: "1", price_0: "100.000", desc_1: "Menü", qty_1: "300", price_1: "1.000" };
    expect((await saveQuote(undefined, form({ customerId, title: "Standart", discount: "", eventDate: "", validUntil: "", notes: "", mode: "new" })))?.error).toMatch(/kalem/);
    expect((await saveQuote(undefined, form({ customerId, title: "Standart", discount: "10.000", eventDate: "2027-06-12", validUntil: "", notes: "", mode: "new", ...lines })))?.ok).toBe(true);
    const [q1] = await db.select().from(s.customerQuotes).where(eq(s.customerQuotes.customerId, customerId));
    expect(q1.total).toBe(390_000_00);
    expect((await saveQuote(undefined, form({ customerId, title: "Premium", discount: "", eventDate: "", validUntil: "", notes: "", mode: "alt", fromId: q1.id, ...lines })))?.message).toMatch(/Alternatif B/);
    expect((await saveQuote(undefined, form({ customerId, title: "Standart", discount: "20.000", eventDate: "", validUntil: "", notes: "", mode: "rev", fromId: q1.id, ...lines })))?.message).toMatch(/Revizyon 2/);
    const all = await db.select().from(s.customerQuotes).where(eq(s.customerQuotes.customerId, customerId));
    expect(all).toHaveLength(3);
    expect(all.find((x) => x.id === q1.id)?.status).toBe("revised");
    const rev = all.find((x) => x.revision === 2)!;
    await setQuoteStatus(form({ id: rev.id, status: "sent" }));
    expect((await db.select().from(s.customers).where(eq(s.customers.id, customerId)))[0].stage).toBe("offer");
    await setQuoteStatus(form({ id: rev.id, status: "accepted" }));
    const final = await db.select().from(s.customerQuotes).where(eq(s.customerQuotes.customerId, customerId));
    expect(final.find((x) => x.variant === "B")?.status).toBe("rejected");
    expect((await db.select().from(s.customers).where(eq(s.customers.id, customerId)))[0].stage).toBe("won");

    // Başka işletme bu müşteriye teklif hazırlayamaz
    await asBusiness(b.owner.id, b.id);
    expect((await saveQuote(undefined, form({ customerId, title: "Sızma", discount: "", eventDate: "", validUntil: "", notes: "", mode: "new", ...lines })))?.error).toMatch(/bulunamadı/);
    await asBusiness(a.owner.id, a.id);
  });

  it("temsilci yalnızca işletme üyesi olabilir; performans raporu sayar", async () => {
    await expect(assignCustomer(form({ id: customerId, userId: b.owner.id }))).rejects.toThrow();
    await assignCustomer(form({ id: customerId, userId: a.owner.id }));
    const perf = await salesRepPerformance(a.id);
    const mine = perf.find((p) => p.userId === a.owner.id)!;
    expect(mine.won).toBe(1);
    expect(mine.revenue).toBe(300_000_00);
  });
});
