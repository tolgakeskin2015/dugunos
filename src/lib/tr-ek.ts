/**
 * Özel isimlere Türkçe hâl eki ekler (kesme işaretiyle): Kadıköy'de, Van'da, Erciş'in, Kars'tan.
 * Ünlü uyumu son ünlüye, ünsüz benzeşmesi son harfe göre yapılır. Yer adları için yeterlidir.
 */
const KALIN = "aıou";
const INCE = "eiöü";
const SERT = "çfhkpsşt";

function sonUnlu(s: string): string {
  const k = s.toLocaleLowerCase("tr");
  for (let i = k.length - 1; i >= 0; i--) if (KALIN.includes(k[i]) || INCE.includes(k[i])) return k[i];
  return "e";
}

function sonHarf(s: string): string {
  const k = s.toLocaleLowerCase("tr").replace(/[^a-zçğıöşü]/g, "");
  return k[k.length - 1] ?? "";
}

const unluMu = (h: string) => KALIN.includes(h) || INCE.includes(h);

export type Hal = "de" | "den" | "e" | "in";

export function ek(ad: string, hal: Hal): string {
  const u = sonUnlu(ad);
  const h = sonHarf(ad);
  const kalin = KALIN.includes(u);
  const a = kalin ? "a" : "e";
  const d = SERT.includes(h) ? "t" : "d";
  switch (hal) {
    case "de":
      return `${ad}'${d}${a}`;
    case "den":
      return `${ad}'${d}${a}n`;
    case "e":
      return `${ad}'${unluMu(h) ? "y" : ""}${a}`;
    case "in": {
      const i = "aı".includes(u) ? "ı" : "ei".includes(u) ? "i" : "ou".includes(u) ? "u" : "ü";
      return `${ad}'${unluMu(h) ? "n" : ""}${i}n`;
    }
  }
}
