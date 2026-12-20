import { beforeAll, describe, expect, it } from "vitest";
import { saveWeddingSite, setWeddingSitePublished, submitRsvp } from "@/server/actions/wedding-site";
import { addWeddingEvent, moderateGuestbook, saveEventInvites, saveGuestExperience, submitGuestbook } from "@/server/actions/wedding-extras";
import { addTables, assignGuestToTable, autoArrangeSeating } from "@/server/actions/seating";
import { approvedGuestbook, eventsForGuest, publicEvents } from "@/server/queries/wedding-extras";
import { uniq, addMember, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";
import { cookieJar } from "../support/jar";

/** Senaryo: masa planı, çoklu etkinlik LCV, anı defteri ve hediye bölümü; başka çiftin verisine dokunulamaz. */
describe("masa planı, etkinlikler, anı defteri, hediye", () => {
  let partnerA: { id: string };
  let partnerB: { id: string };
  let family: { id: string };
  let projectA: string;
  let projectB: string;
  let slugA: string;
  let g1: typeof s.guests.$inferSelect;
  let g2: typeof s.guests.$inferSelect;
  let gB: typeof s.guests.$inferSelect;

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    partnerA = await createUser("couple", "Elif");
    const a = await createCouple(partnerA.id);
    projectA = a.project.id;
    partnerB = await createUser("couple", "Zeynep");
    projectB = (await createCouple(partnerB.id)).project.id;
    family = await createUser("couple", "Anne");
    await addMember(a.couple.id, family.id, "family", ["guests"], true);
    [g1, g2] = await db
      .insert(s.guests)
      .values([
        { projectId: projectA, fullName: "Ayşe Yılmaz", partySize: 2, side: "gelin", groupName: "Aile" },
        { projectId: projectA, fullName: "Mehmet Kaya", partySize: 1, side: "damat" },
      ])
      .returning();
    [gB] = await db.insert(s.guests).values([{ projectId: projectB, fullName: "Başka Misafir", partySize: 3 }]).returning();
    slugA = uniq("elif-ahmet").toLowerCase();
    await loginAs(partnerA.id);
    expect((await saveWeddingSite(undefined, form({ slug: slugA, title: "Elif & Ahmet", programme: "", theme: "klasik", rsvpDeadline: "" })))?.ok).toBe(true);
    await setWeddingSitePublished(form({ publish: "1" }));
  });

  it("masa planı: masa eklenir, başka çiftin misafiri yerleştirilemez, otomatik yerleştirme kapasiteyi aşmaz", async () => {
    await loginAs(partnerA.id);
    expect((await addTables(undefined, form({ shape: "round", capacity: "2", count: "2" })))?.ok).toBe(true);
    const tables = await db.select().from(s.seatingTables).where(eq(s.seatingTables.projectId, projectA));
    expect(tables.map((t) => t.name).sort()).toEqual(["Masa 1", "Masa 2"]);
    expect((await assignGuestToTable(gB.id, tables[0].id))?.error).toBeTruthy();
    expect((await autoArrangeSeating())?.ok).toBe(true);
    const seated = await db.select().from(s.guests).where(eq(s.guests.projectId, projectA));
    expect(seated.every((g) => g.seatingTableId)).toBe(true);
    expect(new Set(seated.map((g) => g.seatingTableId)).size).toBe(2); // 2 kişilik hane + 1 kişi, 2'şer kişilik masalar
    // B çifti A'nın masasına kendi misafirini koyamaz
    await loginAs(partnerB.id);
    expect((await assignGuestToTable(gB.id, tables[0].id))?.error).toBeTruthy();
  });

  it("çoklu etkinlik: seçili davetli kına yalnızca davetliye görünür; yanıtlar etkinlik bazında kaydedilir", async () => {
    await loginAs(partnerA.id);
    expect((await addWeddingEvent(undefined, form({ kind: "kina", eventDate: "2027-06-10", eventTime: "20:00" })))?.ok).toBe(true);
    expect((await addWeddingEvent(undefined, form({ kind: "dugun", eventDate: "2027-06-12", allGuests: "on" })))?.ok).toBe(true);
    expect((await addWeddingEvent(undefined, form({ kind: "nikah", mapUrl: "https://kotu.example/x" })))?.fieldErrors?.mapUrl).toBeTruthy();
    const events = await db.select().from(s.weddingEvents).where(eq(s.weddingEvents.projectId, projectA));
    const kina = events.find((e) => e.kind === "kina")!;
    const dugun = events.find((e) => e.kind === "dugun")!;
    expect(kina.title).toBe("Kına gecesi");
    expect((await publicEvents(projectA)).map((e) => e.id)).toEqual([dugun.id]);

    // Ayşe kınaya davet edilir; başka çiftin misafiri sessizce yok sayılır
    const cells = [`${g1.id}:${kina.id}`, `${g2.id}:${kina.id}`, `${gB.id}:${kina.id}`].join(",");
    expect((await saveEventInvites(undefined, form({ cells, [`inv:${g1.id}:${kina.id}`]: "on", [`inv:${gB.id}:${kina.id}`]: "on" })))?.ok).toBe(true);
    expect((await db.select().from(s.guestEventRsvps).where(eq(s.guestEventRsvps.guestId, gB.id))).length).toBe(0);
    expect((await eventsForGuest(projectA, g1.id)).map((e) => e.event.kind).sort()).toEqual(["dugun", "kina"]);
    expect((await eventsForGuest(projectA, g2.id)).map((e) => e.event.kind)).toEqual(["dugun"]);

    cookieJar.clear();
    // Etkinlik yanıtı eksikse hata
    expect((await submitRsvp(undefined, form({ slug: slugA, token: g1.inviteToken, [`ev_${dugun.id}`]: "yes" })))?.fieldErrors?.[`ev_${kina.id}`]).toBeTruthy();
    // Davetli olmadığı etkinliğe yanıt veremez (alan yok sayılır)
    const r = await submitRsvp(undefined, form({ slug: slugA, token: g2.inviteToken, [`ev_${dugun.id}`]: "no", [`ev_${kina.id}`]: "yes" }));
    expect(r?.ok).toBe(true);
    const [m] = await db.select().from(s.guests).where(eq(s.guests.id, g2.id));
    expect(m.rsvpStatus).toBe("no");
    const g2rows = await db.select().from(s.guestEventRsvps).where(eq(s.guestEventRsvps.guestId, g2.id));
    expect(g2rows.find((x) => x.eventId === kina.id)).toMatchObject({ invited: false, status: "pending" });
    expect(g2rows.find((x) => x.eventId === dugun.id)).toMatchObject({ status: "no" });

    const r2 = await submitRsvp(undefined, form({ slug: slugA, token: g1.inviteToken, [`ev_${kina.id}`]: "no", [`ev_${dugun.id}`]: "yes", attending: "2" }));
    expect(r2?.ok).toBe(true);
    const [a] = await db.select().from(s.guests).where(eq(s.guests.id, g1.id));
    expect(a).toMatchObject({ rsvpStatus: "yes", attendingCount: 2 });
  });

  it("anı defteri: yalnızca geçerli bağlantıyla yazılır, onaylanmadan görünmez, başka çift onaylayamaz", async () => {
    cookieJar.clear();
    expect((await submitGuestbook(undefined, form({ slug: slugA, token: "x".repeat(32), authorName: "Sahte", message: "Merhaba" })))?.error).toBeTruthy();
    expect((await submitGuestbook(undefined, form({ slug: slugA, token: g1.inviteToken, authorName: "Ayşe", message: "Mutluluklar dileriz!" })))?.ok).toBe(true);
    const [inv] = await db.select().from(s.invitations).where(eq(s.invitations.projectId, projectA));
    expect(await approvedGuestbook(inv.id)).toHaveLength(0);
    const [entry] = await db.select().from(s.guestbookEntries).where(eq(s.guestbookEntries.invitationId, inv.id));

    await loginAs(partnerB.id);
    await moderateGuestbook(form({ id: entry.id, op: "approved" }));
    expect(await approvedGuestbook(inv.id)).toHaveLength(0);

    await loginAs(partnerA.id);
    await moderateGuestbook(form({ id: entry.id, op: "approved" }));
    expect((await approvedGuestbook(inv.id)).map((e) => e.message)).toEqual(["Mutluluklar dileriz!"]);
  });

  it("hediye bölümü: geçersiz IBAN reddedilir, IBAN'ı yalnızca eşler değiştirebilir", async () => {
    await loginAs(partnerA.id);
    expect((await saveGuestExperience(undefined, form({ giftEnabled: "on", giftIban: "TR00 1234", giftAccountName: "Elif" })))?.fieldErrors?.giftIban).toBeTruthy();
    expect((await saveGuestExperience(undefined, form({ giftEnabled: "on", giftIban: "TR33 0006 1005 1978 6457 8413 26" })))?.fieldErrors?.giftAccountName).toBeTruthy();
    expect((await saveGuestExperience(undefined, form({ giftEnabled: "on", guestbookEnabled: "on", giftIban: "TR33 0006 1005 1978 6457 8413 26", giftAccountName: "Elif Yılmaz" })))?.ok).toBe(true);
    const [inv] = await db.select().from(s.invitations).where(eq(s.invitations.projectId, projectA));
    expect(inv.giftIban).toBe("TR330006100519786457841326");

    await loginAs(family.id);
    expect((await saveGuestExperience(undefined, form({ giftEnabled: "on", giftIban: "TR330006100519786457841326", giftAccountName: "Başkası" })))?.error).toBeTruthy();
  });
});
