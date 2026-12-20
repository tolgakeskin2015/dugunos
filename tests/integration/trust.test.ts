import { describe, expect, it } from "vitest";
import { appealBusinessDecision, reportBusiness } from "@/server/actions/trust";
import { and, createBusiness, createUser, db, eq, form, loginAs, logout, s } from "../support/factory";

describe("firma güven sistemi", () => {
  it("bildirim için giriş gerekir; kendi işletmesini bildiremez; aynı firmaya tek açık bildirim", async () => {
    const owner = await createUser("business");
    const b = await createBusiness(owner.id);
    const body = "Kapora aldı, sonra telefonlara hiç dönmedi ve adresinde yok.";
    logout();
    expect((await reportBusiness(undefined, form({ businessId: b.id, reason: "dolandiricilik", body })))?.error).toMatch(/giriş/);
    await loginAs(owner.id);
    expect((await reportBusiness(undefined, form({ businessId: b.id, reason: "dolandiricilik", body })))?.error).toMatch(/Kendi/);
    const u = await createUser("couple");
    await loginAs(u.id);
    expect((await reportBusiness(undefined, form({ businessId: b.id, reason: "dolandiricilik", body: "kısa" })))?.fieldErrors?.body).toBeTruthy();
    expect((await reportBusiness(undefined, form({ businessId: b.id, reason: "dolandiricilik", body })))?.ok).toBe(true);
    expect((await reportBusiness(undefined, form({ businessId: b.id, reason: "diger", body })))?.error).toMatch(/açık bir bildiriminiz/);
    const t = await db.select().from(s.supportTickets).where(and(eq(s.supportTickets.businessId, b.id), eq(s.supportTickets.kind, "firma_bildirimi")));
    expect(t).toHaveLength(1);
  });

  it("yalnızca askıya alınan veya reddedilen işletme itiraz edebilir", async () => {
    const owner = await createUser("business");
    const b = await createBusiness(owner.id);
    await loginAs(owner.id);
    const body = "Belgelerimiz günceldir, yeniden incelenmesini rica ederiz.";
    expect((await appealBusinessDecision(undefined, form({ body })))?.error).toMatch(/tiraz edilecek/);
    await db.update(s.businesses).set({ status: "suspended" }).where(eq(s.businesses.id, b.id));
    expect((await appealBusinessDecision(undefined, form({ body })))?.ok).toBe(true);
    expect((await appealBusinessDecision(undefined, form({ body })))?.error).toMatch(/inceleniyor/);
  });
});
