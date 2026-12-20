import { beforeAll, describe, expect, it } from "vitest";
import { addResource, changeReservationDate, changeReservationStatus, createReservation, saveParallelBookings } from "@/server/actions/business";
import { adminReservationAction, coupleReservationAction } from "@/server/actions/reservations";
import { and, createBusiness, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function adminWithRole(key: string) {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, key));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u;
}

/** P0: rezervasyon iş akışı, rezervasyon numarası, işlem geçmişi, kaynak seçilmemiş kayıtlarda çifte rezervasyon engeli. */
describe("rezervasyon iş akışı", () => {
  let ownerId: string;
  let bizId: string;
  let partnerId: string;
  let coupleId: string;
  const at = (d: string, t: string) => new Date(`${d}T${t}:00+03:00`);
  async function seed(title: string, day: string, status: "pending" | "confirmed" = "pending", withCouple = true) {
    const [r] = await db
      .insert(s.reservations)
      .values({ businessId: bizId, coupleId: withCouple ? coupleId : null, title, startsAt: at(day, "18:00"), endsAt: at(day, "23:59"), status, createdBy: ownerId })
      .returning();
    return r;
  }
  const get = async (id: string) => (await db.select().from(s.reservations).where(eq(s.reservations.id, id)))[0];

  beforeAll(async () => {
    const owner = await createUser("business");
    ownerId = owner.id;
    bizId = (await createBusiness(owner.id)).id;
    const partner = await createUser("couple");
    partnerId = partner.id;
    coupleId = (await createCouple(partner.id)).couple.id;
  });

  it("her rezervasyona benzersiz numara verilir", async () => {
    const a = await seed("Numara A", "2028-01-10");
    const b = await seed("Numara B", "2028-01-11");
    expect(a.code).toMatch(/^DOS-[0-9A-F]{8}$/);
    expect(a.code).not.toBe(b.code);
  });

  it("onay → kapora bekleniyor → kesinleşti; her adım geçmişe yazılır", async () => {
    const r = await seed("Akış", "2028-02-01");
    await loginAs(ownerId);
    expect((await changeReservationStatus(undefined, form({ id: r.id, status: "awaiting_deposit", depositAmount: "25.000" })))?.ok).toBe(true);
    let cur = await get(r.id);
    expect(cur.status).toBe("awaiting_deposit");
    expect(cur.depositAmount).toBe(2_500_000);
    expect(cur.confirmedByBusinessAt).not.toBeNull();
    expect((await changeReservationStatus(undefined, form({ id: r.id, status: "confirmed" })))?.ok).toBe(true);
    cur = await get(r.id);
    expect(cur.status).toBe("confirmed");
    expect(cur.depositReceivedAt).not.toBeNull();
    const ev = await db.select().from(s.reservationEvents).where(eq(s.reservationEvents.reservationId, r.id));
    expect(ev.map((e) => e.toStatus)).toEqual(expect.arrayContaining(["awaiting_deposit", "confirmed"]));
  });

  it("geçersiz geçişleri reddeder (iptal edilen tekrar onaylanamaz, tarih gelmeden tamamlanamaz)", async () => {
    const r = await seed("Geçiş", "2028-03-01");
    await loginAs(ownerId);
    expect((await changeReservationStatus(undefined, form({ id: r.id, status: "completed" })))?.error).toBeTruthy();
    expect((await changeReservationStatus(undefined, form({ id: r.id, status: "cancelled" })))?.ok).toBe(true);
    expect((await changeReservationStatus(undefined, form({ id: r.id, status: "confirmed" })))?.error).toMatch(/alınamaz/);
    expect((await get(r.id)).status).toBe("cancelled");
  });

  it("kaynak seçilmemiş kayıtlarda aynı saate ikinci kesin rezervasyonu engeller", async () => {
    const a = await seed("Çifte A", "2028-04-05");
    const b = await seed("Çifte B", "2028-04-05");
    await loginAs(ownerId);
    expect((await changeReservationStatus(undefined, form({ id: a.id, status: "confirmed" })))?.ok).toBe(true);
    expect((await changeReservationStatus(undefined, form({ id: b.id, status: "confirmed" })))?.error).toMatch(/kesinleşmiş başka/);
    expect((await changeReservationStatus(undefined, form({ id: b.id, status: "awaiting_deposit" })))?.error).toMatch(/kesinleşmiş başka/);
    // Firma doğrudan kesin rezervasyon açarken de aynı kural
    const direct = await createReservation(undefined, form({ title: "Elle kesin", resourceId: "", customerId: "", date: "2028-04-05", start: "20:00", endDate: "", end: "22:00", totalAmount: "", status: "confirmed" }));
    expect(direct?.error).toMatch(/kesinleşmiş başka/);
    // Eşzamanlı hizmet sınırı 2 yapılınca ikinci kayıt kabul edilir
    expect((await saveParallelBookings(undefined, form({ parallelBookings: "2" })))?.ok).toBe(true);
    expect((await changeReservationStatus(undefined, form({ id: b.id, status: "confirmed" })))?.ok).toBe(true);
    await saveParallelBookings(undefined, form({ parallelBookings: "1" }));
  });

  it("onay sırasında kaynak atanırsa veritabanı çakışma koruması devreye girer", async () => {
    await loginAs(ownerId);
    await addResource(undefined, form({ name: "Bahçe", kind: "hall", capacity: "300", bufferHours: "0" }));
    const [hall] = await db.select().from(s.bookableResources).where(and(eq(s.bookableResources.businessId, bizId), eq(s.bookableResources.name, "Bahçe")));
    const a = await seed("Kaynak A", "2028-05-10");
    const b = await seed("Kaynak B", "2028-05-10");
    expect((await changeReservationStatus(undefined, form({ id: a.id, status: "confirmed", resourceId: hall.id })))?.ok).toBe(true);
    expect((await get(a.id)).resourceId).toBe(hall.id);
    expect((await changeReservationStatus(undefined, form({ id: b.id, status: "confirmed", resourceId: hall.id })))?.error).toMatch(/çakışıyor/);
  });

  it("tarih değişikliği süreyi korur, çakışmayı denetler ve geçmişe yazılır", async () => {
    const a = await seed("Taşı A", "2028-06-01", "confirmed");
    const b = await seed("Taşı B", "2028-06-02", "confirmed");
    await loginAs(ownerId);
    expect((await changeReservationDate(undefined, form({ id: b.id, date: "2028-06-01", start: "19:00" })))?.error).toMatch(/kesinleşmiş başka/);
    expect((await changeReservationDate(undefined, form({ id: b.id, date: "2028-06-03", start: "18:00", note: "Çiftin isteğiyle" })))?.ok).toBe(true);
    const cur = await get(b.id);
    expect(cur.startsAt.toISOString()).toBe(at("2028-06-03", "18:00").toISOString());
    expect(cur.endsAt.getTime() - cur.startsAt.getTime()).toBe(b.endsAt.getTime() - b.startsAt.getTime());
    const ev = await db.select().from(s.reservationEvents).where(and(eq(s.reservationEvents.reservationId, b.id), eq(s.reservationEvents.kind, "reschedule")));
    expect(ev[0]?.note).toBe("Çiftin isteğiyle");
    expect(a.id).toBeTruthy();
  });

  it("çift gerekçeyle iptal eder; başka çiftin kaydına dokunamaz", async () => {
    const r = await seed("Çift iptal", "2028-07-01");
    await loginAs(partnerId);
    expect((await coupleReservationAction(undefined, form({ id: r.id, status: "cancelled", note: "" })))?.error).toBeTruthy();
    expect((await coupleReservationAction(undefined, form({ id: r.id, status: "confirmed", note: "x" })))?.error).toBeTruthy();
    const other = await createUser("couple");
    await createCouple(other.id);
    await loginAs(other.id);
    expect((await coupleReservationAction(undefined, form({ id: r.id, status: "cancelled", note: "Başkasının kaydı" })))?.error).toMatch(/bulunamadı/);
    await loginAs(partnerId);
    expect((await coupleReservationAction(undefined, form({ id: r.id, status: "cancelled", note: "Tarihimiz değişti" })))?.ok).toBe(true);
    const cur = await get(r.id);
    expect(cur.status).toBe("cancelled");
    expect(cur.cancellationReason).toBe("Tarihimiz değişti");
  });

  it("anlaşmazlık: çift bildirir, firma değiştiremez, yönetici notla sonuçlandırır", async () => {
    const r = await seed("Uyuşmazlık", "2028-08-01", "confirmed");
    await loginAs(partnerId);
    expect((await coupleReservationAction(undefined, form({ id: r.id, status: "disputed", note: "Kapora ödendi ancak firma yanıt vermiyor" })))?.ok).toBe(true);
    await loginAs(ownerId);
    expect((await changeReservationStatus(undefined, form({ id: r.id, status: "confirmed" })))?.error).toBeTruthy();
    // Yorum moderasyon yetkisi olan içerik editörü uyuşmazlığa karar veremez
    await loginAs((await adminWithRole("content_editor")).id);
    expect((await adminReservationAction(undefined, form({ id: r.id, status: "confirmed", note: "Deneme" })))?.error).toBeTruthy();
    await loginAs((await adminWithRole("operations")).id);
    expect((await adminReservationAction(undefined, form({ id: r.id, status: "confirmed", note: "Dekont incelendi, rezervasyon geçerli" })))?.ok).toBe(true);
    expect((await get(r.id)).status).toBe("confirmed");
  });

  it("firma başka firmanın rezervasyonunu yönetemez", async () => {
    const r = await seed("İzolasyon", "2028-09-01");
    const other = await createUser("business");
    await createBusiness(other.id);
    await loginAs(other.id);
    expect((await changeReservationStatus(undefined, form({ id: r.id, status: "cancelled" })))?.error).toMatch(/bulunamadı/);
    expect((await get(r.id)).status).toBe("pending");
  });
});
