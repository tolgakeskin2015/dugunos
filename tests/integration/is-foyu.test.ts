import { beforeEach, describe, expect, it } from "vitest";
import { saveJobSheet, saveMeasurements, saveOptionUntil, savePerGuest, setJobStep } from "@/server/actions/job-sheets";
import { saveProgramView } from "@/server/actions/program";
import { JOB_SHEETS, perGuestFromSettings } from "@/lib/job-sheets";
import { todayISO } from "@/lib/dates";
import { jobsForToday, openJobs, resourceStatus } from "@/server/queries/job-sheets";
import { cookieJar } from "../support/jar";
import { createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

type Firm = { owner: { id: string }; id: string };
const DAY = 864e5;
const later = (n: number) => new Date(Date.now() + n * DAY);
const iso = (n: number) => new Date(Date.parse(`${todayISO()}T12:00:00Z`) + n * DAY).toISOString().slice(0, 10);

async function firm(): Promise<Firm> {
  const owner = await createUser("business");
  return { owner, id: (await createBusiness(owner.id)).id };
}
async function as(f: Firm) {
  await loginAs(f.owner.id);
  cookieJar.set("dos_biz", f.id);
}
async function job(f: Firm, from: number, to: number, extra: Partial<typeof s.reservations.$inferInsert> = {}) {
  const [r] = await db.insert(s.reservations).values({ businessId: f.id, title: "İş", startsAt: later(from), endsAt: later(to), status: "confirmed", ...extra }).returning();
  return r;
}
const sheetOf = async (id: string) => (await db.select().from(s.jobSheets).where(eq(s.jobSheets.reservationId, id)))[0];

describe("iş föyü ve adımlar", () => {
  let a: Firm;
  let b: Firm;
  beforeEach(async () => {
    await db.delete(s.rateLimits);
    a = await firm();
    b = await firm();
    await as(a);
    await saveProgramView(undefined, form({ profession: "gelinlik" }));
  });

  it("adım işaretlenir, atlanır, geri alınır; föy alanları korunur; başka firma dokunamaz", async () => {
    const r = await job(a, 10, 13);
    const go = (step: string, to: string) => setJobStep(form({ id: r.id, step, to }));
    await Promise.all([go("olcu", "done"), go("prova1", "skip")]);
    expect((await saveJobSheet(undefined, form({ id: r.id, islem: "Kiralama", depozito: "5.000" })))?.ok).toBe(true);
    expect(await sheetOf(r.id)).toMatchObject({ steps: { olcu: todayISO(), prova1: "skip" }, data: { islem: "Kiralama", depozito: "5.000" } });
    await go("prova1", "open");
    await go("uydurma", "done");
    expect((await sheetOf(r.id)).steps).toEqual({ olcu: todayISO() });
    await as(b);
    await saveProgramView(undefined, form({ profession: "gelinlik" }));
    await go("teslim", "done");
    expect((await saveJobSheet(undefined, form({ id: r.id, islem: "Satış" })))?.error).toBeTruthy();
    expect((await saveOptionUntil(undefined, form({ id: r.id, optionUntil: iso(1) })))?.error).toBeTruthy();
    expect(await sheetOf(r.id)).toMatchObject({ steps: { olcu: todayISO() }, data: { islem: "Kiralama" }, optionUntil: null });
  });

  it("açık işler: sıradaki adım, eski kayıtlar gürültü yapmaz, bütün adımlar bitince listeden çıkar", async () => {
    const r = await job(a, 5, 8, { createdAt: later(-30) });
    await job(a, -400, -399, { status: "completed" });
    await job(a, 5, 6, { status: "pending" });
    let jobs = await openJobs(a.id, JOB_SHEETS.gelinlik);
    expect(jobs.map((j) => [j.id, j.next!.key])).toEqual([[r.id, "olcu"]]);
    expect((await jobsForToday(a.id, "gelinlik", todayISO())).steps).toHaveLength(1);
    for (const x of JOB_SHEETS.gelinlik.steps) await setJobStep(form({ id: r.id, step: x.key, to: "done" }));
    jobs = await openJobs(a.id, JOB_SHEETS.gelinlik);
    expect(jobs).toHaveLength(0);
    expect(await openJobs(b.id, JOB_SHEETS.gelinlik)).toHaveLength(0);
  });

  it("kıyafet durumu: müşteride, iadesi geciken, seçilen tarihte boş veya dolu", async () => {
    const [d1, d2, d3] = await db.insert(s.bookableResources).values(["A", "B", "C"].map((n) => ({ businessId: a.id, kind: "dress", name: n }))).returning();
    await job(a, -1, 2, { resourceId: d1.id, title: "Şimdi" });
    const old = await job(a, -5, -2, { resourceId: d2.id, title: "Dönmedi" });
    await setJobStep(form({ id: old.id, step: "teslim", to: "done" }));
    await job(a, 10, 12, { resourceId: d3.id, title: "Sonra" });
    const now = await resourceStatus(a.id, "dress");
    expect(now.map((x) => [x.current?.title, x.overdue?.title, x.next?.title])).toEqual([["Şimdi", undefined, undefined], [undefined, "Dönmedi", undefined], [undefined, undefined, "Sonra"]]);
    const range = await resourceStatus(a.id, "dress", { from: iso(9), to: iso(11) });
    expect(range.map((x) => x.clash?.title)).toEqual([undefined, undefined, "Sonra"]);
    await setJobStep(form({ id: old.id, step: "iade", to: "done" }));
    expect((await resourceStatus(a.id, "dress"))[1].overdue).toBeNull();
    expect(await resourceStatus(b.id, "dress")).toHaveLength(0);
  });

  it("opsiyon süresi Bugün ekranına düşer; ölçü kartı ve kişi başı liste kaydedilir", async () => {
    const r = await job(a, 30, 31, { status: "pending" });
    expect((await saveOptionUntil(undefined, form({ id: r.id, optionUntil: iso(5) })))?.ok).toBe(true);
    expect((await jobsForToday(a.id, "gelinlik", todayISO())).options).toHaveLength(0);
    await saveOptionUntil(undefined, form({ id: r.id, optionUntil: iso(1) }));
    expect((await jobsForToday(a.id, "gelinlik", todayISO())).options).toHaveLength(1);
    expect((await saveOptionUntil(undefined, form({ id: r.id, optionUntil: "2027-99-99" })))?.fieldErrors).toBeTruthy();

    const [c] = await db.insert(s.customers).values({ businessId: a.id, fullName: "Ayşe" }).returning();
    expect((await saveMeasurements(undefined, form({ customerId: c.id, bel: "68", takenOn: iso(0) })))?.ok).toBe(true);
    await as(b);
    expect((await saveMeasurements(undefined, form({ customerId: c.id, bel: "99" })))?.error).toBeTruthy();
    expect((await db.select().from(s.customerMeasurements).where(eq(s.customerMeasurements.customerId, c.id)))[0].data).toEqual({ bel: "68" });

    await as(a);
    expect((await savePerGuest(undefined, form({ perGuest: JSON.stringify([{ name: "Ekmek", qty: "1,5", unit: "adet" }, { name: "", qty: "", unit: "adet" }]) })))?.ok).toBe(true);
    expect((await savePerGuest(undefined, form({ perGuest: JSON.stringify([{ name: "Su", qty: "çok", unit: "ml" }]) })))?.error).toBeTruthy();
    const [biz] = await db.select().from(s.businesses).where(eq(s.businesses.id, a.id));
    expect(perGuestFromSettings(biz.settings)).toEqual([{ name: "Ekmek", qty: 1.5, unit: "adet" }]);
  });
});
