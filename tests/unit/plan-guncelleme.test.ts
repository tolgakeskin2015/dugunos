import { describe, expect, it } from "vitest";
import { firstDistribution } from "@/lib/budget";
import { DATE_TASK, buildTasks, planTaskChanges } from "@/lib/task-templates";

const row = (title: string, dueDate: string | null, status = "todo") => ({ id: title, title, dueDate, status });

describe("plan güncelleme", () => {
  it("tarih sonradan girilince hazır adımlara gün verir, kendi adımına ve bitene dokunmaz", () => {
    const old = buildTasks(null, ["salon"]).map((t) => row(t.title, null));
    old[0].status = "done";
    const { update, add } = planTaskChanges([...old, row("Kuzenime haber ver", null)], "2030-06-20", ["salon"], ["salon"]);
    expect(add).toEqual([]);
    expect(update.map((u) => u.id)).not.toContain("Kuzenime haber ver");
    expect(update.map((u) => u.id)).not.toContain(DATE_TASK);
    expect(update.find((u) => u.id === "Oturma planını hazırla")?.dueDate).toBe("2030-06-06");
  });
  it("yeni hizmetin adımını ekler, çiftin sildiği adımı geri getirmez", () => {
    const old = buildTasks("2030-06-20", ["salon"]).filter((t) => !t.title.startsWith("Düğün salonu")).map((t) => row(t.title, t.dueDate));
    const { update, add } = planTaskChanges(old, "2030-06-20", ["salon"], ["salon", "muzik"]);
    expect(update).toEqual([]);
    expect(add.map((t) => t.title)).toEqual(["Müzik / DJ ile anlaş"]);
  });
  it("bütçe ilk kez girilince dağıtır, elle ayrılmışsa dokunmaz", () => {
    const items = [{ id: "a", key: "salon", allocatedAmount: 0 }, { id: "b", key: "diger", allocatedAmount: 0 }];
    expect(firstDistribution(100_000, items).reduce((n, x) => n + x.amount, 0)).toBe(100_000);
    expect(firstDistribution(100_000, [{ ...items[0], allocatedAmount: 5 }, items[1]])).toEqual([]);
    expect(firstDistribution(0, items)).toEqual([]);
  });
});
