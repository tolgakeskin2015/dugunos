import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { BUSINESS_NAV } from "@/components/panel/nav-config";
import { accountOf, monthRange, openingFromSettings } from "@/lib/cashbook";
import { cleanImportRow, decodeText, guessMapping, parseDelimited, parseSheetDate, parseSheetMoney, parseSheetTime, parseXlsx } from "@/lib/import-sheet";
import { OPTIONAL_MODULES, PROFESSIONS, contractFor, getProfession, navForProfession, secondaryModules } from "@/lib/profession";
import { PACKAGE_KINDS } from "@/lib/package-kinds";

describe("meslek görünümü", () => {
  it("her paket türünün bir meslek karşılığı vardır; metinler tekrar etmez, menü bağlantıları gerçektir", () => {
    for (const k of Object.keys(PACKAGE_KINDS)) expect(PROFESSIONS, k).toHaveProperty(k);
    const hrefs = new Set(BUSINESS_NAV.map((n) => n.href));
    for (const m of OPTIONAL_MODULES) expect(hrefs.has(m), m).toBe(true);
    for (const p of Object.values(PROFESSIONS)) {
      for (const h of [...Object.keys(p.nav), ...p.secondary]) expect(hrefs.has(h), h).toBe(true);
      expect(contractFor(p)).toContain("{musteri}");
    }
    expect(getProfession("yok").key).toBe("genel");
  });
  it("hiçbir bölüm menüden silinmez, ikinci plandakiler sona iner", () => {
    const p = getProfession("fotograf");
    const nav = navForProfession(BUSINESS_NAV, p, ["/isletme/stok"]);
    // Randevu bağlantısı yalnızca kuaför ve gelinlikte var; onun dışında her bölüm menüdedir
    expect(nav.map((x) => x.href).sort()).toEqual(BUSINESS_NAV.map((x) => x.href).filter((x) => x !== "/isletme/randevular").sort());
    expect(navForProfession(BUSINESS_NAV, getProfession("kuafor"), [])).toHaveLength(BUSINESS_NAV.length);
    expect(nav.at(-1)).toMatchObject({ href: "/isletme/stok", group: "Diğer bölümler" });
    expect(secondaryModules({ secondaryModules: ["/isletme/stok", "/isletme", 5] }, p)).toEqual(["/isletme/stok"]);
    expect(secondaryModules({}, p)).toEqual(p.secondary);
  });
});

describe("kasa yardımcıları", () => {
  it("hesap, açılış ve ay aralığı", () => {
    expect([accountOf("cash"), accountOf("card"), accountOf("transfer"), accountOf(null)]).toEqual(["cash", "bank", "bank", "other"]);
    expect(openingFromSettings({})).toBeNull();
    expect(openingFromSettings({ cashOpening: { date: "2027-01-01", cash: 5, bank: "x" } })).toEqual({ date: "2027-01-01", cash: 5, bank: 0 });
    expect(monthRange("2027-12", "2027-05-05")).toMatchObject({ from: "2027-12-01", to: "2028-01-01", prev: "2027-11", next: "2028-01" });
    expect(monthRange("bozuk", "2027-05-05").key).toBe("2027-05");
  });
});

describe("Excel aktarımı", () => {
  it("tarih, saat ve tutar biçimleri", () => {
    expect(["14.06.2027", "14/6/27", "2027-06-14", "46552"].map(parseSheetDate)).toEqual(["2027-06-14", "2027-06-14", "2027-06-14", "2027-06-14"]);
    expect(["31.02.2027", "haziran", "1.1.1800"].map(parseSheetDate)).toEqual([null, null, null]);
    expect(["19:30", "9.05", "0.8125", "19", "25:00"].map(parseSheetTime)).toEqual(["19:30", "09:05", "19:30", "19:00", null]);
    expect(["150.000 TL", "150000", "150000.5", "1.500,50"].map(parseSheetMoney)).toEqual([15000000, 15000000, 15000050, 150050]);
  });
  it("gerçek .xlsx dosyasını okur: Türkçe, özel karakter, tarih ve saat hücreleri", async () => {
    const rows = await parseXlsx(new Uint8Array(readFileSync("tests/support/ornek-liste.xlsx")));
    expect(rows[0][0]).toBe("Gül Düğün Salonu 2027 listesi");
    const map = guessMapping("reservations", rows[1]);
    const row = (r: string[]) => Object.fromEntries(Object.entries(map).map(([k, i]) => [k, r[i] ?? ""]));
    expect(cleanImportRow("reservations", row(rows[2]), "2027-01-01")).toMatchObject({ name: "Ayşe & Çağrı <Öz>", phone: "5321112233", date: "2027-06-14", start: "19:30", end: "23:30", total: 15000050, paid: 3000000, guests: 300, past: false });
    expect(cleanImportRow("reservations", row(rows[3]), "2027-01-01")).toMatchObject({ date: "2027-06-20", start: "14:00", end: "17:00", total: 9500000 });
  });
  it("CSV: ayırıcıyı bulur, tırnaklı alanı ve windows-1254 metnini okur", () => {
    expect(parseDelimited('Ad;Not\r\n"Ay;şe";"iki ""satır"""\r\n\r\n')).toEqual([["Ad", "Not"], ["Ay;şe", 'iki "satır"']]);
    expect(decodeText(new Uint8Array([0xde, 0x61, 0x68, 0x69, 0x6e]))).toBe("Şahin");
  });
  it("hatalı satır anlaşılır mesaj verir", () => {
    expect(cleanImportRow("customers", { name: "" })).toHaveProperty("error");
    expect(cleanImportRow("customers", { name: "Ali", email: "yok" })).toHaveProperty("error");
    expect(cleanImportRow("reservations", { name: "Ali" })).toEqual({ error: "Tarih boş" });
  });
});
