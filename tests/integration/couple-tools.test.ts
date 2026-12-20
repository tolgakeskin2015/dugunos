import { beforeAll, describe, expect, it } from "vitest";
import { addTrousseauItem, addTrousseauStarter, deleteAppointment, deleteTrousseauItem, markGuestsReminded, saveAppointment, setNikahDoc, setTrousseauStatus, toggleAppointmentDone } from "@/server/actions/couple-tools";
import { addMember, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";

/** Senaryo: çift çeyiz listesi, nikâh/prova randevuları ve LCV hatırlatmayı kullanır; başka çiftin ve yetkisiz üyenin verisine dokunulamaz. */
describe("çift araçları", () => {
  let partnerA: { id: string };
  let partnerB: { id: string };
  let viewer: { id: string };
  let projectA: string;
  let projectB: string;

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    partnerA = await createUser("couple", "Elif");
    const a = await createCouple(partnerA.id);
    projectA = a.project.id;
    partnerB = await createUser("couple", "Zeynep");
    projectB = (await createCouple(partnerB.id)).project.id;
    viewer = await createUser("couple", "Teyze");
    // Çeyizi görebilir ama düzenleyemez
    await addMember(a.couple.id, viewer.id, "family", ["trousseau", "documents", "tasks", "guests"], false);
  });

  it("çeyiz: ekleme, hazır liste (tekrarsız), durum, başka çiftin kalemine dokunulamaz", async () => {
    await loginAs(partnerA.id);
    expect((await addTrousseauItem(undefined, form({ category: "Mutfak", name: "Tencere seti", quantity: "1", side: "gelin", amount: "12.500" })))?.ok).toBe(true);
    expect((await addTrousseauItem(undefined, form({ category: "Mutfak", name: "X", amount: "on iki" })))?.fieldErrors?.amount).toBeTruthy();
    expect((await addTrousseauItem(undefined, form({ category: "Yok", name: "X" })))?.fieldErrors?.category).toBeTruthy();
    const r = await addTrousseauStarter(undefined, form({ cat: ["Mutfak", "Banyo"] }));
    expect(r?.ok).toBe(true);
    const items = await db.select().from(s.trousseauItems).where(eq(s.trousseauItems.projectId, projectA));
    expect(items.filter((i) => i.name === "Tencere seti")).toHaveLength(1);
    const pot = items.find((i) => i.name === "Tencere seti")!;
    expect(pot.amount).toBe(1_250_000);
    await setTrousseauStatus(form({ id: pot.id, status: "bought" }));
    const [after] = await db.select().from(s.trousseauItems).where(eq(s.trousseauItems.id, pot.id));
    expect(after.status).toBe("bought");
    expect(after.doneAt).not.toBeNull();

    await loginAs(partnerB.id);
    await setTrousseauStatus(form({ id: pot.id, status: "needed" }));
    await deleteTrousseauItem(form({ id: pot.id }));
    const [still] = await db.select().from(s.trousseauItems).where(eq(s.trousseauItems.id, pot.id));
    expect(still.status).toBe("bought");
    expect(await db.select().from(s.trousseauItems).where(eq(s.trousseauItems.projectId, projectB))).toHaveLength(0);

    await loginAs(viewer.id);
    expect((await addTrousseauItem(undefined, form({ category: "Mutfak", name: "Bardak" })))?.error).toBeTruthy();
    await expect(setTrousseauStatus(form({ id: pot.id, status: "needed" }))).rejects.toThrow();
  });

  it("randevular: alan ayrımı, düzenleme, tamamlandı, silme; başka çift ve yetkisiz üye engellenir", async () => {
    await loginAs(partnerA.id);
    expect((await saveAppointment(undefined, form({ area: "nikah", kind: "nikah", title: "Nikâh töreni", date: "2027-06-12", time: "19:00", who: "ortak" })))?.ok).toBe(true);
    expect((await saveAppointment(undefined, form({ area: "prova", kind: "uydurma", title: "Gelinlik provası", date: "2027-03-20", time: "25:00" })))?.fieldErrors?.time).toBeTruthy();
    expect((await saveAppointment(undefined, form({ area: "prova", kind: "uydurma", title: "Gelinlik provası", date: "2027-03-20", who: "gelin" })))?.ok).toBe(true);
    const rows = await db.select().from(s.coupleAppointments).where(eq(s.coupleAppointments.projectId, projectA));
    const prova = rows.find((r) => r.area === "prova")!;
    expect(prova.kind).toBe("diger");
    // Prova kaydı nikâh alanı üzerinden değiştirilemez
    expect((await saveAppointment(undefined, form({ area: "nikah", id: prova.id, kind: "nikah", title: "Değişti", date: "2027-01-01" })))?.error).toBeTruthy();
    await toggleAppointmentDone(form({ area: "prova", id: prova.id }));
    expect((await db.select().from(s.coupleAppointments).where(eq(s.coupleAppointments.id, prova.id)))[0].done).toBe(true);

    await loginAs(partnerB.id);
    expect((await saveAppointment(undefined, form({ area: "prova", id: prova.id, kind: "diger", title: "Ele geçir", date: "2027-01-01" })))?.error).toBeTruthy();
    await deleteAppointment(form({ area: "prova", id: prova.id }));
    expect(await db.select().from(s.coupleAppointments).where(eq(s.coupleAppointments.id, prova.id))).toHaveLength(1);

    await loginAs(viewer.id);
    expect((await saveAppointment(undefined, form({ area: "nikah", kind: "nikah", title: "X", date: "2027-01-01" })))?.error).toBeTruthy();

    await loginAs(partnerA.id);
    await deleteAppointment(form({ area: "prova", id: prova.id }));
    expect(await db.select().from(s.coupleAppointments).where(eq(s.coupleAppointments.id, prova.id))).toHaveLength(0);
  });

  it("nikâh belge listesi proje başına tutulur", async () => {
    await loginAs(partnerA.id);
    await setNikahDoc(form({ key: "saglik", value: "done" }));
    await setNikahDoc(form({ key: "riza", value: "na" }));
    await expect(setNikahDoc(form({ key: "yok", value: "done" }))).rejects.toThrow();
    const [row] = await db.select().from(s.coupleToolData).where(eq(s.coupleToolData.projectId, projectA));
    expect(row.data).toEqual({ saglik: "done", riza: "na" });
    await loginAs(viewer.id);
    await expect(setNikahDoc(form({ key: "kimlik", value: "done" }))).rejects.toThrow();
  });

  it("hatırlatma işareti yalnızca kendi misafirlerine uygulanır", async () => {
    const [g] = await db.insert(s.guests).values({ projectId: projectA, fullName: "Ayşe" }).returning();
    const [gb] = await db.insert(s.guests).values({ projectId: projectB, fullName: "Başka" }).returning();
    await loginAs(partnerA.id);
    expect((await markGuestsReminded([g.id, gb.id]))?.ok).toBe(true);
    expect((await markGuestsReminded(["x"]))?.error).toBeTruthy();
    const [a1] = await db.select().from(s.guests).where(eq(s.guests.id, g.id));
    const [b1] = await db.select().from(s.guests).where(eq(s.guests.id, gb.id));
    expect(a1.reminderCount).toBe(1);
    expect(a1.remindedAt).not.toBeNull();
    expect(b1.reminderCount).toBe(0);
    await loginAs(viewer.id);
    expect((await markGuestsReminded([g.id]))?.error).toBeTruthy();
  });
});
