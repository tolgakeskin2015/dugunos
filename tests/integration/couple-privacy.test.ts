import { beforeAll, describe, expect, it } from "vitest";
import { acceptInvitation, addExpense, addGuest, createInvitation } from "@/server/actions/couple";
import { getCoupleContext } from "@/server/authz";
import { getBudgetData } from "@/server/queries/couple";
import { addMember, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function ctx() {
  const c = await getCoupleContext();
  if (!c?.projectId) throw new Error("bağlam yok");
  return { ...c, projectId: c.projectId };
}

/** Senaryo 1, 2, 15: eş daveti, bağlı hesaplar, aile üyesi kısıtları ve özel harcamalar. */
describe("çift hesabı gizliliği ve yetkiler", () => {
  let elif: Awaited<ReturnType<typeof createUser>>, ahmet: Awaited<ReturnType<typeof createUser>>, anne: Awaited<ReturnType<typeof createUser>>;
  let data: Awaited<ReturnType<typeof createCouple>>;

  beforeAll(async () => {
    elif = await createUser("couple", "Elif");
    ahmet = await createUser("couple", "Ahmet");
    anne = await createUser("couple", "Anne");
    data = await createCouple(elif.id);
  });

  it("eş daveti yalnızca davet edilen e-posta ile kabul edilir", async () => {
    await loginAs(elif.id);
    const r = await createInvitation(undefined, form({ email: ahmet.email, role: "partner" }));
    expect(r?.ok).toBe(true);
    const token = String(r?.data?.link).split("/davet/")[1];

    const stranger = await createUser("couple", "Yabancı");
    await loginAs(stranger.id);
    const wrong = await acceptInvitation(undefined, form({ token }));
    expect(wrong?.error).toMatch(/adresine gönderildi/);

    await loginAs(ahmet.id);
    await expect(acceptInvitation(undefined, form({ token }))).rejects.toThrow(/REDIRECT:\/panel/);
    const c = await ctx();
    expect(c.coupleId).toBe(data.couple.id);
    expect(c.role).toBe("partner");

    // Aynı bağlantı ikinci kez kullanılamaz
    const again = await acceptInvitation(undefined, form({ token }));
    expect(again?.error).toMatch(/geçersiz/);
  });

  it("bir çift hesabında en fazla iki eş olabilir (veritabanı kuralı)", async () => {
    const third = await createUser("couple");
    await expect(addMember(data.couple.id, third.id, "partner")).rejects.toThrow();
  });

  it("özel harcama yalnızca sahibine görünür; ortak bütçeyi iki eş de görür", async () => {
    await loginAs(elif.id);
    const salon = data.items.find((i) => i.key === "salon")!;
    expect((await addExpense(undefined, form({ budgetItemId: salon.id, title: "Ortak salon", status: "planned", plannedAmount: "300.000", contractAmount: "", depositAmount: "", dueDate: "", payerLabel: "" })))?.ok).toBe(true);
    expect((await addExpense(undefined, form({ budgetItemId: salon.id, title: "Sürpriz hediye", status: "planned", plannedAmount: "20.000", contractAmount: "", depositAmount: "", dueDate: "", payerLabel: "", private: "on" })))?.ok).toBe(true);
    const mine = await getBudgetData(await ctx());
    expect(mine.expenses.map((e) => e.title).sort()).toEqual(["Ortak salon", "Sürpriz hediye"]);

    await loginAs(ahmet.id);
    const his = await getBudgetData(await ctx());
    expect(his.expenses.map((e) => e.title)).toEqual(["Ortak salon"]);
    // Bütçe özeti de özel harcamayı içermez
    expect(his.summary.planned).toBe(30_000_000);
  });

  it("aile üyesi yalnızca izin verilen bütçe kalemini görür ve düzenleme yetkisi yoksa değiştiremez", async () => {
    const gelinlik = data.items.find((i) => i.key === "gelinlik_damatlik")!;
    await addMember(data.couple.id, anne.id, "family", ["guests", `budget:${gelinlik.id}`], false);
    await loginAs(anne.id);
    const view = await getBudgetData(await ctx());
    expect(view.fullBudget).toBe(false);
    expect(view.items.map((i) => i.id)).toEqual([gelinlik.id]);
    expect(view.expenses).toHaveLength(0); // salon harcamaları görünmez
    expect(view.summary.total).toBe(gelinlik.allocatedAmount); // toplam bütçe gizli

    const r = await addGuest(undefined, form({ fullName: "Komşu", side: "ortak", groupName: "", partySize: "2" }));
    expect(r?.error).toBeTruthy();
    const guests = await db.select().from(s.guests).where(eq(s.guests.projectId, data.project.id));
    expect(guests).toHaveLength(0);
  });

  it("aile üyesi eş daveti gönderemez", async () => {
    await loginAs(anne.id);
    const r = await createInvitation(undefined, form({ email: "x@test.local", role: "partner" }));
    expect(r?.error).toBeTruthy();
  });
});
