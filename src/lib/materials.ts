/** Malzemenin tarihe göre boş miktarı. Günler YYYY-MM-DD, dahil. Saf modül. */
export type HoldRow = { itemId: string; reservationId: string; planned: number; loaded: number; start: string; end: string };
export type Holdable = { id: string; kind: string; quantity: number };

/**
 * holds: kapanmamış (dönmemiş veya henüz yüklenmemiş) kayıtlar. Ekipman yalnızca aynı günlerde çıkan işleri etkiler;
 * günü geçtiği hâlde dönmeyen ekipman ise ne zaman geleceği belli olmadığı için dolu sayılır. Sarf malzemesi geri dönmez.
 */
export function freeOn(item: Holdable, holds: HoldRow[], from: string, to: string, today: string, exceptReservation?: string) {
  // Günü geçmiş ve hiç yüklenmemiş plan malzemeyi tutmaz
  const mine = holds.filter((h) => h.itemId === item.id && (h.loaded > 0 || h.end >= today));
  const owned = item.quantity + mine.reduce((a, h) => a + h.loaded, 0);
  const busy = mine.filter((h) => h.reservationId !== exceptReservation && (item.kind !== "equipment" || (h.start <= to && h.end >= from) || (h.loaded > 0 && h.end < today)));
  return { owned, free: owned - busy.reduce((a, h) => a + Math.max(h.planned, h.loaded), 0), busy };
}
