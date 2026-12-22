import { sheetRows } from "@/lib/job-sheets";
import { parseTRYToKurus } from "@/lib/money";

/** Kuaför randevularındaki kişi satırlarından günlük personel listesi ve prim hesabı. Saf modül. */
export type WorkRow = { reservationId: string; title: string; day: string; time: string; who: string; service: string; staff: string; amount: number };
type Job = { id: string; title: string; day: string; time: string; data: Record<string, unknown> | null };

export const nameKey = (v: string) => v.trim().replace(/\s+/g, " ").toLocaleLowerCase("tr-TR");

/** Föyü doldurulmamış randevu da kaybolmasın diye tek satır olarak, personelsiz gösterilir. */
export function workRows(jobs: Job[]): WorkRow[] {
  return jobs
    .flatMap((j) => {
      const base = { reservationId: j.id, title: j.title, day: j.day };
      const rows = sheetRows(j.data ?? {}, "kisiler");
      if (!rows.length) return [{ ...base, time: j.time, who: j.title, service: "", staff: "", amount: 0 }];
      return rows.map((r) => ({ ...base, time: r.saat || j.time, who: r.ad || j.title, service: r.hizmet ?? "", staff: (r.personel ?? "").trim(), amount: parseTRYToKurus(r.tutar) ?? 0 }));
    })
    .sort((a, b) => a.day.localeCompare(b.day) || a.time.localeCompare(b.time));
}

export function byStaff(rows: WorkRow[], staff: string[]): { name: string; rows: WorkRow[] }[] {
  const groups = new Map(staff.map((n) => [nameKey(n), { name: n, rows: [] as WorkRow[] }]));
  for (const r of rows) {
    const k = nameKey(r.staff);
    if (!groups.has(k)) groups.set(k, { name: r.staff, rows: [] });
    groups.get(k)!.rows.push(r);
  }
  return [...groups.values()];
}

/** Personelin yaptığı işlerin sayısı, cirosu ve primi (kuruş). */
export function commissionOf(rows: WorkRow[], name: string, rate: number) {
  const mine = rows.filter((r) => nameKey(r.staff) === nameKey(name));
  const revenue = mine.reduce((a, r) => a + r.amount, 0);
  return { count: mine.length, revenue, commission: Math.round((revenue * rate) / 100) };
}
