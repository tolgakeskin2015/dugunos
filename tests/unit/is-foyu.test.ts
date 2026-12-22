import { describe, expect, it } from "vitest";
import { JOB_SHEETS, cleanSheet, materialNeed, perGuestFromSettings, stepStates } from "@/lib/job-sheets";
import { getProfession, navForProfession } from "@/lib/profession";
import { BUSINESS_NAV } from "@/components/panel/nav-config";

describe("iş föyü tanımları", () => {
  it("anahtarlar tekrarsız, seçim ve satır alanları eksiksiz", () => {
    for (const [k, x] of Object.entries(JOB_SHEETS)) {
      expect(getProfession(k).key).toBe(k);
      const fields = x.sections.flatMap((y) => y.fields);
      expect(new Set(fields.map((f) => f.key)).size, k).toBe(fields.length);
      expect(new Set(x.steps.map((f) => f.key)).size, k).toBe(x.steps.length);
      for (const f of fields) {
        if (f.type === "select") expect(f.options!.length).toBeGreaterThan(1);
        if (f.type === "rows") expect(f.columns!.length).toBeGreaterThan(1);
      }
    }
  });
  it("adım hedefleri başlangıç ve bitişe göre; geciken, atlanan ve biten ayrılır", () => {
    const st = stepStates(JOB_SHEETS.gelinlik, { olcu: "2027-03-01", prova1: "skip" }, "2027-06-10", "2027-06-14", "2027-06-15");
    const by = Object.fromEntries(st.map((x) => [x.key, x]));
    expect(by.teslim.due).toBe("2027-06-10");
    expect(by.temizlik.due).toBe("2027-06-17");
    expect(by.olcu).toMatchObject({ done: "2027-03-01", late: false });
    expect(by.prova1).toMatchObject({ done: null, skipped: true, late: false });
    expect(by.iade.late).toBe(true);
    expect(by.temizlik.late).toBe(false);
    // İş son anda alındıysa adımlar daha ilk günden "gecikti" görünmez
    const due = (created: string) => stepStates(JOB_SHEETS.gelinlik, {}, "2027-06-10", "2027-06-14", created, created).map((x) => x.due);
    expect(due("2027-05-20").slice(0, 4)).toEqual(["2027-05-22", "2027-05-22", "2027-05-27", "2027-06-03"]);
    expect(due("2027-06-09")[0]).toBe("2027-06-10");
  });
  it("form temizliği: boş satır atılır, saate göre sıralanır, bilinmeyen kayıt korunur, hatalı değer reddedilir", () => {
    const f: Record<string, string> = { masaSayisi: "30", akis: JSON.stringify([{ saat: "21:00", is: "Pasta" }, { saat: "", is: "" }, { saat: "19:30", is: "Giriş", kotu: "x" }]) };
    const r = cleanSheet(JOB_SHEETS.salon, (k) => f[k] ?? "", { eskiMeslek: "kalsın" });
    if (!("data" in r)) throw new Error();
    expect(r.data.akis).toEqual([{ saat: "19:30", is: "Giriş", kim: "" }, { saat: "21:00", is: "Pasta", kim: "" }]);
    expect(r.data.eskiMeslek).toBe("kalsın");
    expect(cleanSheet(JOB_SHEETS.salon, (k) => (k === "masaSayisi" ? "çok" : ""))).toMatchObject({ field: "masaSayisi" });
    expect(cleanSheet(JOB_SHEETS.gelinlik, (k) => (k === "islem" ? "Hediye" : ""))).toMatchObject({ field: "islem" });
    expect(cleanSheet(JOB_SHEETS.salon, (k) => (k === "akis" ? "{" : ""))).toMatchObject({ field: "akis" });
  });
  it("kişi sayısından malzeme hesabı", () => {
    expect(materialNeed({ name: "Ekmek", qty: 1.5, unit: "adet" }, 301)).toBe("452 adet");
    expect(materialNeed({ name: "Mum", qty: 0.1, unit: "adet" }, 30)).toBe("3 adet");
    expect(materialNeed({ name: "Pirinç", qty: 80, unit: "gram" }, 300)).toBe("24 kg");
    expect(perGuestFromSettings({ perGuest: [{ name: "a", qty: "1", unit: "adet" }] })).toEqual([]);
  });
  it("adımı olmayan meslekte iş takibi menüde görünmez", () => {
    const has = (k: string) => navForProfession(BUSINESS_NAV, getProfession(k), []).some((n) => n.href === "/isletme/isler");
    expect([has("salon"), has("gelinlik"), has("genel")]).toEqual([true, true, false]);
  });
});
