import { describe, expect, it } from "vitest";
import { countdown, expenseFigures, splitBudget, summarizeBudget, type ExpenseIn } from "@/lib/budget";

const item = (id: string, allocated: number) => ({ id, key: id, name: id, allocated });
const exp = (p: Partial<ExpenseIn> & { id: string }): ExpenseIn => ({ budgetItemId: "salon", status: "planned", planned: 0, contract: null, deposit: null, dueDate: null, ...p });

describe("bütçe hesapları", () => {
  it("ödemeyi yalnızca bir kez sayar: kapora ödenince planlanan tutardan düşer", () => {
    const e = exp({ id: "e1", status: "contracted", planned: 300_000, contract: 280_000 });
    const f = expenseFigures(e, [{ expenseId: "e1", kind: "deposit", amount: 50_000 }]);
    expect(f.paid).toBe(50_000);
    expect(f.remainingDebt).toBe(230_000);
    expect(f.plannedOnly).toBe(0);
  });

  it("toplam: kalan = toplam − gerçekleşen − planlanan", () => {
    const s = summarizeBudget(
      1_000_000,
      [item("salon", 400_000), item("foto", 50_000)],
      [exp({ id: "e1", status: "contracted", planned: 300_000, contract: 280_000 }), exp({ id: "e2", budgetItemId: "foto", planned: 45_000 })],
      [{ expenseId: "e1", kind: "deposit", amount: 50_000 }],
    );
    expect(s.spent).toBe(50_000);
    expect(s.planned).toBe(230_000 + 45_000);
    expect(s.available).toBe(1_000_000 - 50_000 - 275_000);
    expect(s.overBudget).toBe(false);
  });

  it("iade gerçekleşen tutardan düşer, iptal edilen harcama taahhüt sayılmaz", () => {
    const s = summarizeBudget(100_000, [item("salon", 100_000)], [exp({ id: "e1", status: "cancelled", planned: 80_000 })], [
      { expenseId: "e1", kind: "deposit", amount: 20_000 },
      { expenseId: "e1", kind: "refund", amount: 20_000 },
    ]);
    expect(s.spent).toBe(0);
    expect(s.planned).toBe(0);
    expect(s.available).toBe(100_000);
  });

  it("kategori aşımını işaretler", () => {
    const s = summarizeBudget(1_000, [item("salon", 500)], [exp({ id: "e1", planned: 700 })], []);
    expect(s.categories[0].over).toBe(true);
  });

  it("bütçe dağılımı kuruşu kuruşuna toplamı korur", () => {
    for (const total of [1_000_000_00, 123_456_78, 99]) {
      const parts = splitBudget(total);
      expect(parts.reduce((a, b) => a + b.amount, 0)).toBe(total);
    }
  });

  it("geri sayım Türkiye saatine göre hesaplanır", () => {
    const now = new Date("2027-05-14T17:30:00+03:00");
    expect(countdown("2027-05-15", "20:00", now)).toEqual({ days: 1, hours: 2, minutes: 30, past: false });
    expect(countdown("2027-05-13", "20:00", now)?.past).toBe(true);
  });
});
