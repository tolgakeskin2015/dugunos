/** Çoklu etkinlik (söz, nişan, kına, nikâh, düğün…) ve hediye bölümü için saf yardımcılar. */

export const EVENT_KINDS = {
  soz: "Söz",
  nisan: "Nişan",
  kina: "Kına gecesi",
  nikah: "Nikâh",
  dugun: "Düğün",
  after: "After party",
  diger: "Diğer",
} as const;
export type EventKind = keyof typeof EVENT_KINDS;

export type EventRow = { id: string; allGuests: boolean };
export type GuestEventRow = { guestId: string; eventId: string; invited: boolean; status: string; attendingCount: number | null };

/** Misafir bu etkinliğe davetli mi? Tüm misafirlere açık etkinlikte istisna kaydı yoksa davetlidir. */
export function isInvited(event: EventRow, row: Pick<GuestEventRow, "invited"> | undefined): boolean {
  return event.allGuests ? row?.invited !== false : row?.invited === true;
}

/**
 * Etkinlik bazlı yanıtlardan genel LCV durumunu türetir: en az bir "evet" → yes,
 * hepsi "hayır" → no, "belki" varsa maybe, aksi halde pending.
 */
export function overallStatus(statuses: string[]): "pending" | "yes" | "no" | "maybe" {
  if (!statuses.length) return "pending";
  if (statuses.includes("yes")) return "yes";
  if (statuses.includes("maybe")) return "maybe";
  if (statuses.every((s) => s === "no")) return "no";
  return "pending";
}

/** Etkinlik başına gelecek kişi, yanıt bekleyen hane ve davetli hane sayısı */
export function eventHeadcounts(
  events: EventRow[],
  guests: { id: string; partySize: number }[],
  rows: GuestEventRow[],
): Map<string, { invitedHouseholds: number; invitedPeople: number; yesPeople: number; pendingHouseholds: number; noHouseholds: number }> {
  const key = (g: string, e: string) => `${g}:${e}`;
  const idx = new Map(rows.map((r) => [key(r.guestId, r.eventId), r]));
  const out = new Map();
  for (const e of events) {
    const c = { invitedHouseholds: 0, invitedPeople: 0, yesPeople: 0, pendingHouseholds: 0, noHouseholds: 0 };
    for (const g of guests) {
      const r = idx.get(key(g.id, e.id));
      if (!isInvited(e, r)) continue;
      c.invitedHouseholds++;
      c.invitedPeople += g.partySize;
      if (r?.status === "yes") c.yesPeople += r.attendingCount ?? g.partySize;
      else if (r?.status === "no") c.noHouseholds++;
      else if (!r || r.status === "pending") c.pendingHouseholds++;
    }
    out.set(e.id, c);
  }
  return out;
}

// ───────────── IBAN ─────────────

/** Boşlukları atar, büyük harfe çevirir. */
export const compactIban = (v: string) => v.replace(/\s+/g, "").toUpperCase();

/** "TR33 0006 1005 1978 6457 8413 26" biçiminde 4'erli gruplar */
export const formatIban = (v: string) => compactIban(v).replace(/(.{4})/g, "$1 ").trim();

/** Türkiye IBAN'ı: TR + 2 kontrol + 22 rakam (toplam 26), ISO 13616 mod-97 doğrulaması. */
export function isValidTrIban(input: string): boolean {
  const v = compactIban(input);
  if (!/^TR\d{24}$/.test(v)) return false;
  const rearranged = v.slice(4) + v.slice(0, 4);
  const digits = rearranged.replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  let rem = 0;
  for (const ch of digits) rem = (rem * 10 + Number(ch)) % 97;
  return rem === 1;
}
