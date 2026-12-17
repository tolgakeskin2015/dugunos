import { beforeAll, describe, expect, it } from "vitest";
import { addResource, createReservation, setReservationStatus } from "@/server/actions/business";
import { and, createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

/** Senaryo 17: Aynı kaynak için aynı saatlere çift rezervasyon yapılamaz; iptal edilen rezervasyon saati serbest bırakır. */
describe("rezervasyon çakışma koruması", () => {
  let bizId: string;
  let hallId: string;
  beforeAll(async () => {
    const owner = await createUser("business");
    const b = await createBusiness(owner.id);
    bizId = b.id;
    await loginAs(owner.id);
    expect((await addResource(undefined, form({ name: "Ana Salon", kind: "hall", capacity: "500", bufferHours: "2" })))?.ok).toBe(true);
    [{ id: hallId }] = await db.select().from(s.bookableResources).where(eq(s.bookableResources.businessId, bizId));
  });
  const res = (title: string, date: string, start: string, end: string) =>
    createReservation(undefined, form({ title, resourceId: hallId, customerId: "", date, start, endDate: "", end, totalAmount: "250.000", status: "confirmed" }));

  it("ilk rezervasyonu kabul eder ve tutarı kuruş olarak saklar", async () => {
    expect((await res("Düğün 1", "2027-06-20", "18:00", "21:00"))?.ok).toBe(true);
    const [r] = await db.select().from(s.reservations).where(and(eq(s.reservations.title, "Düğün 1"), eq(s.reservations.businessId, bizId)));
    expect(r.totalAmount).toBe(25_000_000);
    // 2 saatlik tampon süre kaynak meşguliyetine eklenir
    expect(r.endsAt.getTime() - r.startsAt.getTime()).toBe(5 * 3600_000);
  });

  it("çakışan saati reddeder", async () => {
    const r = await res("Düğün 2", "2027-06-20", "20:00", "23:30");
    expect(r?.error).toMatch(/çakışıyor/);
  });

  it("tampon süre içinde başlayan rezervasyonu da reddeder", async () => {
    expect((await res("Düğün 3", "2027-06-20", "22:00", "23:30"))?.error).toMatch(/çakışıyor/);
  });

  it("tampon süre bittikten sonra kabul eder", async () => {
    expect((await res("Düğün 4", "2027-06-20", "23:00", "23:59"))?.ok).toBe(true);
  });

  it("iptal edilen rezervasyonun saati yeniden kullanılabilir", async () => {
    const [r1] = await db.select().from(s.reservations).where(and(eq(s.reservations.title, "Düğün 1"), eq(s.reservations.businessId, bizId)));
    await setReservationStatus(form({ id: r1.id, status: "cancelled" }));
    expect((await res("Düğün 5", "2027-06-20", "18:30", "20:30"))?.ok).toBe(true);
  });

  it("bitişi başlangıçtan önce olan rezervasyonu reddeder", async () => {
    expect((await res("Hatalı", "2027-07-01", "20:00", "19:00"))?.fieldErrors?.end).toBeTruthy();
  });
});
