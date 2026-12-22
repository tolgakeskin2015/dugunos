import { describe, expect, it } from "vitest";
import { getJobSheet } from "@/lib/job-sheets";
import { freeOn, type HoldRow } from "@/lib/materials";
import { PROFESSIONS } from "@/lib/profession";
import { feeRows, feesOf } from "@/lib/staff-day";
import { vehicleAlerts } from "@/lib/vehicle";
import { PLAN, vehicleUse } from "@/lib/week-plan";

const today = "2027-06-01";
const hold = (p: Partial<HoldRow>): HoldRow => ({ itemId: "a", reservationId: "r1", planned: 60, loaded: 0, start: "2027-06-12", end: "2027-06-12", ...p });

describe("tarihe göre malzeme", () => {
  const chair = { id: "a", kind: "equipment", quantity: 100 };
  it("aynı gün ayrılan düşer, başka gün ve işin kendisi düşmez", () => {
    expect(freeOn(chair, [hold({})], "2027-06-12", "2027-06-12", today).free).toBe(40);
    expect(freeOn(chair, [hold({})], "2027-06-13", "2027-06-13", today).free).toBe(100);
    expect(freeOn(chair, [hold({})], "2027-06-12", "2027-06-12", today, "r1").free).toBe(100);
  });
  it("yüklenen malzeme depodan düşmüş olsa da toplamda sayılır; dönmeyen her tarihte dolu görünür", () => {
    const out = hold({ loaded: 60, start: "2027-05-20", end: "2027-05-20" });
    expect(freeOn({ ...chair, quantity: 40 }, [out], "2027-07-01", "2027-07-01", today)).toMatchObject({ owned: 100, free: 40 });
    const now = hold({ loaded: 60, start: today, end: today });
    expect(freeOn({ ...chair, quantity: 40 }, [now], "2027-07-01", "2027-07-01", today).free).toBe(100);
  });
  it("sarf malzemesi tarihe bakmadan düşer, günü geçen boş plan tutmaz", () => {
    expect(freeOn({ ...chair, kind: "consumable" }, [hold({})], "2027-09-01", "2027-09-01", today).free).toBe(40);
    expect(freeOn({ ...chair, kind: "consumable" }, [hold({ start: "2027-05-01", end: "2027-05-01" })], "2027-09-01", "2027-09-01", today).free).toBe(100);
  });
});

describe("ücret, araç ve föy tanımları", () => {
  it("iş başı ücretler ada göre toplanır", () => {
    const rows = feeRows([{ id: "1", title: "Düğün", day: today, time: "19:00", data: { kadro: [{ personel: "Mert", gorev: "Solist", ucret: "4.000" }, { personel: "", ucret: "9" }] } }, { id: "2", title: "Kına", day: today, time: "20:00", data: { kadro: [{ personel: " mert ", ucret: "1.500,50" }] } }]);
    expect(rows).toHaveLength(2);
    expect(feesOf(rows, "Mert").reduce((a, r) => a + r.amount, 0)).toBe(550050);
  });
  it("30 gün içinde biten veya geçen belgeyi uyarır", () => {
    expect(vehicleAlerts({ muayene: "2027-05-30", sigorta: "2027-06-20", kasko: "2027-12-01" }, today).map((a) => [a.key, a.expired])).toEqual([["muayene", true], ["sigorta", false]]);
  });
  it("kilometre farkı ve yakıt toplanır, eksik yazılan iş sayıyı bozmaz", () => {
    const jobs = [{ resource: "Mercedes", data: { kmCikis: "45.200", kmDonus: "45.320", yakit: "750" } }, { resource: "Mercedes", data: { kmDonus: "46.000" } }, { resource: "Audi", data: { kmCikis: "1", kmDonus: "9" } }];
    expect(vehicleUse(jobs, "Mercedes")).toEqual({ count: 2, km: 120, fuel: 75000 });
  });
  it("dört mesleğin föyü ve menü adı var; otomatik işaretlenen adımlar föyde tanımlı", () => {
    for (const k of ["organizasyon", "muzik", "ulasim", "ikram"]) {
      const sheet = getJobSheet(k)!;
      expect(PROFESSIONS[k].nav["/isletme/isler"]).toBeTruthy();
      expect(sheet.title.endsWith("föyü")).toBe(true);
      const keys = sheet.steps.map((x) => x.key);
      for (const need of [sheet.materials?.load, sheet.materials?.back, sheet.design && "onay", k === "muzik" ? "sarki" : undefined]) if (need) expect(keys).toContain(need);
    }
    expect(PLAN.ulasim.where({ akis: [{ saat: "14:00", yer: "Gelin evi" }, { yer: "Salon" }] })).toBe("14:00 Gelin evi\nSalon");
  });
});
