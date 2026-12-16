/** Masa planı için saf yardımcılar (sunucu, arayüz ve testlerde ortak). */

export const TABLE_SHAPES = {
  round: { label: "Yuvarlak", defaultCapacity: 10 },
  rect: { label: "Dikdörtgen", defaultCapacity: 12 },
  head: { label: "Gelin-damat masası", defaultCapacity: 2 },
} as const;
export type TableShape = keyof typeof TABLE_SHAPES;

export type SeatGuest = {
  id: string;
  fullName: string;
  side: string | null;
  groupName: string | null;
  partySize: number;
  rsvpStatus: string;
  attendingCount: number | null;
  seatingTableId: string | null;
};
export type SeatTable = { id: string; name: string; capacity: number; shape: string; sortOrder: number };

/**
 * Misafirin masada kaplayacağı yer: katılmayacaksa 0, "katılacak" dediyse beyan ettiği sayı,
 * henüz yanıt yoksa davet edilen kişi sayısı (planlama için en kötü durum).
 */
export function seatsNeeded(g: Pick<SeatGuest, "rsvpStatus" | "attendingCount" | "partySize">): number {
  if (g.rsvpStatus === "no") return 0;
  if (g.rsvpStatus === "yes" && g.attendingCount != null) return Math.max(0, g.attendingCount);
  return Math.max(1, g.partySize);
}

export type TableSummary = SeatTable & { guests: SeatGuest[]; used: number; free: number; over: boolean };

export function summarizeSeating(tables: SeatTable[], guests: SeatGuest[]) {
  const byTable = new Map<string, SeatGuest[]>();
  for (const g of guests) if (g.seatingTableId) byTable.set(g.seatingTableId, [...(byTable.get(g.seatingTableId) ?? []), g]);
  const rows: TableSummary[] = [...tables]
    .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "tr", { numeric: true }))
    .map((t) => {
      const list = (byTable.get(t.id) ?? []).sort((a, b) => a.fullName.localeCompare(b.fullName, "tr"));
      const used = list.reduce((n, g) => n + seatsNeeded(g), 0);
      return { ...t, guests: list, used, free: t.capacity - used, over: used > t.capacity };
    });
  const tableIds = new Set(tables.map((t) => t.id));
  const unseated = guests.filter((g) => (!g.seatingTableId || !tableIds.has(g.seatingTableId)) && seatsNeeded(g) > 0);
  const capacity = tables.reduce((n, t) => n + t.capacity, 0);
  const seatedPeople = rows.reduce((n, t) => n + t.used, 0);
  const unseatedPeople = unseated.reduce((n, g) => n + seatsNeeded(g), 0);
  return { tables: rows, unseated, capacity, seatedPeople, unseatedPeople, overTables: rows.filter((t) => t.over).length };
}

/**
 * Otomatik yerleştirme: yerleşmemiş misafirleri taraf + grup birlikte kalacak şekilde
 * boş yeri olan masalara dağıtır. Mevcut yerleşimlere dokunmaz. Büyük gruplar önce yerleşir
 * (first-fit decreasing); bir hane asla bölünmez. Sonuç: misafir id → masa id.
 */
export function autoArrange(tables: SeatTable[], guests: SeatGuest[]): Map<string, string> {
  const { tables: rows, unseated } = summarizeSeating(tables, guests);
  const free = new Map(rows.filter((t) => t.shape !== "head").map((t) => [t.id, t.free]));
  const order = rows.filter((t) => t.shape !== "head").map((t) => t.id);
  const groups = new Map<string, SeatGuest[]>();
  for (const g of unseated) {
    const key = `${g.side ?? "ortak"}|${(g.groupName ?? "").trim().toLocaleLowerCase("tr")}`;
    groups.set(key, [...(groups.get(key) ?? []), g]);
  }
  const sorted = [...groups.values()].sort((a, b) => total(b) - total(a));
  const out = new Map<string, string>();
  for (const grp of sorted) {
    const need = total(grp);
    // Önce grubun tamamının sığacağı ilk masa; yoksa haneleri tek tek en uygun masalara
    const whole = order.find((id) => (free.get(id) ?? 0) >= need);
    if (whole) {
      for (const g of grp) out.set(g.id, whole);
      free.set(whole, (free.get(whole) ?? 0) - need);
      continue;
    }
    for (const g of [...grp].sort((a, b) => seatsNeeded(b) - seatsNeeded(a))) {
      const n = seatsNeeded(g);
      const id = order.find((t) => (free.get(t) ?? 0) >= n);
      if (!id) continue; // yer yok: yerleşmemiş kalır, arayüz uyarır
      out.set(g.id, id);
      free.set(id, (free.get(id) ?? 0) - n);
    }
  }
  return out;
}

const total = (gs: SeatGuest[]) => gs.reduce((n, g) => n + seatsNeeded(g), 0);

/** "Masa 1", "Masa 2"… sıradaki boş masa adını önerir. */
export function nextTableName(existing: string[]): string {
  const used = new Set(existing.map((n) => n.trim().toLocaleLowerCase("tr")));
  for (let i = 1; i < 1000; i++) if (!used.has(`masa ${i}`)) return `Masa ${i}`;
  return `Masa ${existing.length + 1}`;
}
