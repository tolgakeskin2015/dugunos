import { describe, expect, it } from "vitest";
import { autoArrange, nextTableName, seatsNeeded, summarizeSeating, type SeatGuest } from "@/lib/seating";
import { eventHeadcounts, formatIban, isInvited, isValidTrIban, overallStatus } from "@/lib/wedding-events";

const g = (id: string, o: Partial<SeatGuest> = {}): SeatGuest => ({ id, fullName: id, side: "gelin", groupName: null, partySize: 1, rsvpStatus: "pending", attendingCount: null, seatingTableId: null, ...o });

describe("masa planı", () => {
  it("koltuk ihtiyacı LCV'ye göre hesaplanır", () => {
    expect(seatsNeeded(g("a", { rsvpStatus: "no", partySize: 4 }))).toBe(0);
    expect(seatsNeeded(g("a", { rsvpStatus: "yes", partySize: 4, attendingCount: 2 }))).toBe(2);
    expect(seatsNeeded(g("a", { rsvpStatus: "pending", partySize: 3 }))).toBe(3);
  });

  it("dolu ve taşan masaları, yerleşmemiş misafirleri raporlar", () => {
    const tables = [{ id: "t1", name: "Masa 1", capacity: 4, shape: "round", sortOrder: 0 }];
    const r = summarizeSeating(tables, [g("a", { partySize: 3, seatingTableId: "t1" }), g("b", { partySize: 2, seatingTableId: "t1" }), g("c"), g("d", { rsvpStatus: "no" })]);
    expect(r.tables[0]).toMatchObject({ used: 5, free: -1, over: true });
    expect(r.overTables).toBe(1);
    expect(r.unseated.map((x) => x.id)).toEqual(["c"]);
    expect(r.unseatedPeople).toBe(1);
  });

  it("otomatik yerleştirme grupları birlikte tutar, haneyi bölmez, kapasiteyi aşmaz, mevcut yerleşime dokunmaz", () => {
    const tables = [
      { id: "h", name: "Gelin-damat", capacity: 2, shape: "head", sortOrder: 0 },
      { id: "t1", name: "Masa 1", capacity: 6, shape: "round", sortOrder: 1 },
      { id: "t2", name: "Masa 2", capacity: 6, shape: "round", sortOrder: 2 },
    ];
    const guests = [
      g("fixed", { partySize: 2, seatingTableId: "t1" }),
      g("k1", { side: "damat", groupName: "Kuzenler", partySize: 2 }),
      g("k2", { side: "damat", groupName: "kuzenler", partySize: 2 }),
      g("i1", { side: "gelin", groupName: "İş", partySize: 4 }),
      g("big", { side: "ortak", partySize: 7 }),
    ];
    const m = autoArrange(tables, guests);
    expect(m.has("fixed")).toBe(false);
    expect(m.get("k1")).toBe(m.get("k2"));
    expect([...m.values()]).not.toContain("h");
    expect(m.has("big")).toBe(false); // 7 kişilik hane 6 kişilik masaya sığmaz
    const load = new Map<string, number>([["t1", 2]]);
    for (const [gid, t] of m) load.set(t, (load.get(t) ?? 0) + seatsNeeded(guests.find((x) => x.id === gid)!));
    for (const v of load.values()) expect(v).toBeLessThanOrEqual(6);
  });

  it("sıradaki masa adını önerir", () => {
    expect(nextTableName(["Masa 1", "masa 2", "Aile"])).toBe("Masa 3");
  });
});

describe("çoklu etkinlik", () => {
  it("davet kuralı: herkese açık etkinlikte istisna, seçili etkinlikte açık davet", () => {
    expect(isInvited({ id: "e", allGuests: true }, undefined)).toBe(true);
    expect(isInvited({ id: "e", allGuests: true }, { invited: false })).toBe(false);
    expect(isInvited({ id: "e", allGuests: false }, undefined)).toBe(false);
    expect(isInvited({ id: "e", allGuests: false }, { invited: true })).toBe(true);
  });

  it("genel durum etkinlik yanıtlarından türetilir", () => {
    expect(overallStatus([])).toBe("pending");
    expect(overallStatus(["no", "yes"])).toBe("yes");
    expect(overallStatus(["no", "maybe"])).toBe("maybe");
    expect(overallStatus(["no", "no"])).toBe("no");
    expect(overallStatus(["no", "pending"])).toBe("pending");
  });

  it("etkinlik başına kişi sayısı", () => {
    const events = [{ id: "kina", allGuests: false }, { id: "dugun", allGuests: true }];
    const guests = [{ id: "a", partySize: 3 }, { id: "b", partySize: 2 }];
    const rows = [
      { guestId: "a", eventId: "kina", invited: true, status: "yes", attendingCount: 2 },
      { guestId: "a", eventId: "dugun", invited: true, status: "yes", attendingCount: null },
      { guestId: "b", eventId: "dugun", invited: true, status: "no", attendingCount: 0 },
    ];
    const c = eventHeadcounts(events, guests, rows);
    expect(c.get("kina")).toMatchObject({ invitedHouseholds: 1, yesPeople: 2 });
    expect(c.get("dugun")).toMatchObject({ invitedHouseholds: 2, invitedPeople: 5, yesPeople: 3, noHouseholds: 1, pendingHouseholds: 0 });
  });
});

describe("IBAN", () => {
  it("Türkiye IBAN'ını mod-97 ile doğrular", () => {
    expect(isValidTrIban("TR33 0006 1005 1978 6457 8413 26")).toBe(true);
    expect(isValidTrIban("tr330006100519786457841326")).toBe(true);
    expect(isValidTrIban("TR33 0006 1005 1978 6457 8413 27")).toBe(false);
    expect(isValidTrIban("DE89370400440532013000")).toBe(false);
    expect(formatIban("TR330006100519786457841326")).toBe("TR33 0006 1005 1978 6457 8413 26");
  });
});
