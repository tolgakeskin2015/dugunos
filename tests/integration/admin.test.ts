import { beforeAll, describe, expect, it } from "vitest";
import { reviewBusiness, saveJsonContent } from "@/server/actions/admin";
import { createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function adminWithRole(key: string) {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, key));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u;
}

/** Senaryo 13: Yönetici denetimi; rol bazlı yetkiler sunucuda uygulanır. */
describe("yönetim paneli yetkileri", () => {
  let bizId: string;
  let ownerId: string;
  beforeAll(async () => {
    const owner = await createUser("business");
    ownerId = owner.id;
    bizId = (await createBusiness(owner.id, "pending")).id;
  });

  it("işletme kullanıcısı işletme onaylayamaz", async () => {
    await loginAs(ownerId);
    const r = await reviewBusiness(undefined, form({ id: bizId, decision: "approve" }));
    expect(r?.error).toBeTruthy();
    const [b] = await db.select().from(s.businesses).where(eq(s.businesses.id, bizId));
    expect(b.status).toBe("pending");
  });

  it("içerik editörü işletme onaylayamaz ama ana sayfa içeriği düzenleyebilir", async () => {
    await loginAs((await adminWithRole("content_editor")).id);
    expect((await reviewBusiness(undefined, form({ id: bizId, decision: "approve" })))?.error).toBeTruthy();
    const ok = await saveJsonContent(undefined, form({ key: "home.stats", value: JSON.stringify({ minBusinesses: 50, minCouples: 100, show: true }) }));
    expect(ok?.ok).toBe(true);
    const bad = await saveJsonContent(undefined, form({ key: "home.features", value: "[{\"title\":1}]" }));
    expect(bad?.fieldErrors?.value).toBeTruthy();
  });

  it("ret için gerekçe zorunludur; operasyon rolü onaylar, işletme bilgilendirilir ve kayıt düşülür", async () => {
    const ops = await adminWithRole("operations");
    await loginAs(ops.id);
    expect((await reviewBusiness(undefined, form({ id: bizId, decision: "reject", reason: "kısa" })))?.fieldErrors?.reason).toBeTruthy();
    expect((await reviewBusiness(undefined, form({ id: bizId, decision: "approve" })))?.ok).toBe(true);
    const [b] = await db.select().from(s.businesses).where(eq(s.businesses.id, bizId));
    expect(b.status).toBe("approved");
    expect(b.verifiedBy).toBe(ops.id);
    const notes = await db.select().from(s.notifications).where(eq(s.notifications.userId, ownerId));
    expect(notes.some((n) => n.title.includes("onaylandı"))).toBe(true);
    const logs = await db.select().from(s.auditLogs).where(eq(s.auditLogs.entityId, bizId));
    expect(logs.some((l) => l.action === "business.approve" && l.actorUserId === ops.id)).toBe(true);
  });
});
