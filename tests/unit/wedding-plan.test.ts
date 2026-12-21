import { describe, expect, it } from "vitest";
import { DEFAULT_BUDGET_SPLIT } from "@/lib/budget";
import { budgetSplitForNeeds, buildBudget, buildRoadmap, parsePlanParams, planInsights } from "@/lib/wedding-plan";

const today = new Date("2026-12-21T09:00:00Z");

describe("Düğününü Planla", () => {
  it("URL parametrelerini güvenle ayrıştırır, bütçeyi kuruşa çevirir", () => {
    const p = parsePlanParams({ tarih: "2027-09-18", il: "34", misafir: "300", butce: "1.000.000", hizmet: ["salon", "kotu", "fotograf"] }, today);
    expect(p).toMatchObject({ date: "2027-09-18", cityId: 34, guests: 300, budget: 100_000_000, needs: ["salon", "fotograf"] });
    expect(parsePlanParams({ tarih: "2020-01-01", misafir: "-5", butce: "abc" }, today)).toMatchObject({ date: null, guests: null, budget: null });
  });

  it("yalnızca seçilen hizmetlerin bütçe kalemlerini tutar, Diğer her zaman kalır", () => {
    const keys = budgetSplitForNeeds(["salon", "fotograf"]).map((x) => x.key);
    expect(keys).toEqual(["salon", "foto_video", "diger"]);
    expect(budgetSplitForNeeds([])).toBe(DEFAULT_BUDGET_SPLIT);
  });

  it("bütçe toplamı kuruşu kuruşuna korunur ve yüzdeler 100'e yakındır", () => {
    const b = buildBudget({ date: null, guests: 250, budget: 75_000_000, needs: ["salon", "organizasyon", "gelinlik"] })!;
    expect(b.rows.reduce((s, r) => s + r.amount, 0)).toBe(75_000_000);
    expect(Math.round(b.rows.reduce((s, r) => s + r.pct, 0))).toBe(100);
    expect(b.perGuest).toBe(300_000);
    expect(b.salonPerGuest).toBeGreaterThan(0);
  });

  it("tarih varsa adımları aylara, yoksa dönemlere gruplar", () => {
    const dated = buildRoadmap({ date: "2027-12-18", guests: null, budget: null, needs: ["salon"] }, today);
    expect(dated[0].label).toMatch(/2026|2027/);
    expect(dated.flatMap((p) => p.tasks).some((t) => t.title.includes("salonu"))).toBe(true);
    const undated = buildRoadmap({ date: null, guests: null, budget: null, needs: ["salon"] }, today);
    expect(undated[0].label).toBe("12 – 9 ay kala");
  });

  it("yakın tarihte geç kalan adımları işaretler ve uyarır", () => {
    const r = buildRoadmap({ date: "2027-02-20", guests: null, budget: null, needs: ["salon"] }, today);
    expect(r.flatMap((p) => p.tasks).filter((t) => t.late).length).toBeGreaterThan(0);
    const ins = planInsights({ date: "2027-02-20", guests: null, budget: null, needs: [], topMonths: ["Ağustos", "Eylül", "Temmuz"], cityName: "İzmir" }, today);
    expect(ins[0].tone).toBe("warning");
  });

  it("yoğun sezon uyarısını TÜİK aylarından verir, doğru hâl ekiyle", () => {
    const ins = planInsights({ date: "2027-08-21", guests: null, budget: null, needs: [], topMonths: ["Ağustos", "Eylül", "Temmuz"], cityName: "İzmir" }, today);
    const s = ins.find((i) => i.title.includes("yoğun sezon"))!;
    expect(s.text).toContain("İzmir'de");
  });
});
