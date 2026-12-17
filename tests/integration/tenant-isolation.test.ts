import { beforeAll, describe, expect, it } from "vitest";
import { addCustomer, createReservation, recordBusinessPayment, setCustomerStage, setReservationStatus, toggleBusinessTask } from "@/server/actions/business";
import { getBusinessContext } from "@/server/authz";
import { GET as mediaGET } from "@/app/api/v1/media/[id]/route";
import { and, createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";
import { cookieJar } from "../support/jar";

/** Senaryo 14: Bir işletme başka işletmenin verilerine URL/parametre değiştirerek erişemez. */
describe("işletmeler arası veri izolasyonu", () => {
  let ownerA: { id: string }, ownerB: { id: string };
  let bizA: { id: string }, bizB: { id: string };
  let customerB: { id: string }, resourceB: { id: string }, reservationB: { id: string }, taskB: { id: string }, assetB: { id: string };

  beforeAll(async () => {
    ownerA = await createUser("business", "Ayşe");
    ownerB = await createUser("business", "Bora");
    bizA = await createBusiness(ownerA.id);
    bizB = await createBusiness(ownerB.id);
    [customerB] = await db.insert(s.customers).values({ businessId: bizB.id, fullName: "B Müşterisi", stage: "lead" }).returning();
    [resourceB] = await db.insert(s.bookableResources).values({ businessId: bizB.id, kind: "hall", name: "B Salonu" }).returning();
    [reservationB] = await db.insert(s.reservations).values({ businessId: bizB.id, title: "B rezervasyonu", startsAt: new Date("2027-01-10T16:00:00Z"), endsAt: new Date("2027-01-10T21:00:00Z"), status: "pending" }).returning();
    [taskB] = await db.insert(s.businessTasks).values({ businessId: bizB.id, title: "B görevi" }).returning();
    [assetB] = await db.insert(s.mediaAssets).values({ businessId: bizB.id, ownerUserId: ownerB.id, accessLevel: "private", purpose: "license", storageKey: `private/test/${Date.now()}.pdf`, mimeType: "application/pdf", sizeBytes: 1, sha256: "x" }).returning();
    await loginAs(ownerA.id);
  });

  it("aktif işletme çerezi başka işletmeye ayarlansa bile kendi işletmesine döner", async () => {
    cookieJar.set("dos_biz", bizB.id);
    const ctx = await getBusinessContext();
    expect(ctx?.businessId).toBe(bizA.id);
  });

  it("başka işletmenin müşteri aşamasını değiştiremez", async () => {
    await setCustomerStage(form({ id: customerB.id, stage: "won" }));
    const [c] = await db.select().from(s.customers).where(eq(s.customers.id, customerB.id));
    expect(c.stage).toBe("lead");
  });

  it("başka işletmenin kaynağına veya müşterisine rezervasyon oluşturamaz", async () => {
    const base = { title: "Deneme", date: "2027-02-01", start: "18:00", endDate: "", end: "23:00", totalAmount: "", status: "pending" };
    const r1 = await createReservation(undefined, form({ ...base, resourceId: resourceB.id, customerId: "" }));
    expect(r1?.fieldErrors?.resourceId).toBeTruthy();
    const r2 = await createReservation(undefined, form({ ...base, resourceId: "", customerId: customerB.id }));
    expect(r2?.fieldErrors?.customerId).toBeTruthy();
    const mine = await db.select().from(s.reservations).where(and(eq(s.reservations.businessId, bizA.id), eq(s.reservations.title, "Deneme")));
    expect(mine).toHaveLength(0);
  });

  it("başka işletmenin rezervasyon durumunu değiştiremez ve tahsilat bağlayamaz", async () => {
    await setReservationStatus(form({ id: reservationB.id, status: "cancelled" }));
    const [r] = await db.select().from(s.reservations).where(eq(s.reservations.id, reservationB.id));
    expect(r.status).toBe("pending");
    const p = await recordBusinessPayment(undefined, form({ reservationId: reservationB.id, amount: "1000", kind: "deposit", method: "cash", paidAt: "2027-01-01" }));
    expect(p?.fieldErrors?.reservationId).toBeTruthy();
  });

  it("başka işletmenin görevini değiştiremez", async () => {
    await expect(toggleBusinessTask(form({ id: taskB.id }))).rejects.toThrow();
    const [t] = await db.select().from(s.businessTasks).where(eq(s.businessTasks.id, taskB.id));
    expect(t.status).toBe("todo");
  });

  it("başka işletmenin özel belgesini indiremez (404)", async () => {
    const res = await mediaGET(new Request("http://x"), { params: Promise.resolve({ id: assetB.id }) });
    expect(res.status).toBe(404);
  });

  it("kendi müşterisini ekleyebilir; kayıt yalnızca kendi işletmesine yazılır", async () => {
    const name = `A Müşterisi ${Date.now()}`;
    const r = await addCustomer(undefined, form({ fullName: name, eventDate: "" }));
    expect(r?.ok).toBe(true);
    const rows = await db.select().from(s.customers).where(eq(s.customers.fullName, name));
    expect(rows.map((c) => c.businessId)).toEqual([bizA.id]);
  });

  it("çift hesabı işletme eylemlerini çalıştıramaz", async () => {
    const couple = await createUser("couple");
    await loginAs(couple.id);
    const r = await addCustomer(undefined, form({ fullName: "Sızma", eventDate: "" }));
    expect(r?.error).toBeTruthy();
  });
});
