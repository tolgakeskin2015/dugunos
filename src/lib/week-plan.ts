import { sheetRows, sheetText } from "@/lib/job-sheets";
import { parseTRYToKurus } from "@/lib/money";

/** Haftalık "kim, nerede" görünümü ve araç kullanım toplamı. Saf modül. */
type Data = Record<string, unknown>;
const crew = (d: Data) => sheetRows(d, "kadro").map((r) => r.personel).filter(Boolean).join(", ");

export const PLAN: Record<string, { title: string; who: (d: Data) => string; where: (d: Data) => string; noWho: string; fill: string }> = {
  fotograf: { title: "Bu hafta hangi ekip nerede?", who: (d) => sheetText(d, "ekip"), where: (d) => sheetText(d, "yer"), noWho: "Ekip seçilmedi", fill: "Çekim yerini yaz" },
  organizasyon: { title: "Bu haftaki kurulumlar", who: (d) => [...new Set(sheetRows(d, "akis").map((r) => r.kim).filter(Boolean))].join(", "), where: (d) => sheetText(d, "yer"), noWho: "Sorumlu yazılmadı", fill: "Kurulum yerini yaz" },
  muzik: { title: "Bu haftaki sahneler", who: crew, where: (d) => sheetText(d, "kurulum"), noWho: "Kadro yazılmadı", fill: "Kurulum saatini yaz" },
  ulasim: { title: "Bu hafta hangi araç nerede?", who: crew, where: (d) => sheetRows(d, "akis").map((r) => [r.saat, r.yer].filter(Boolean).join(" ")).filter(Boolean).join("\n"), noWho: "Şoför seçilmedi", fill: "Yol planını yaz" },
};

const num = (v: string) => Number(v.replace(/[.\s]/g, "").replace(",", ".")) || 0;

/** Aracın yaptığı işler, dönüşte yazılan kilometre farkı ve yakıt (kuruş). */
export function vehicleUse(jobs: { resource: string | null; data: Data | null }[], name: string) {
  const mine = jobs.filter((j) => j.resource === name).map((j) => j.data ?? {});
  return {
    count: mine.length,
    km: mine.reduce((a, d) => {
      const [out, back] = [num(sheetText(d, "kmCikis")), num(sheetText(d, "kmDonus"))];
      return a + (out && back > out ? back - out : 0);
    }, 0),
    fuel: mine.reduce((a, d) => a + (parseTRYToKurus(sheetText(d, "yakit")) ?? 0), 0),
  };
}
