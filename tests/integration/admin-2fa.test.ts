import { describe, expect, it, vi } from "vitest";

// Canlı ortam davranışı: yönetici 2FA zorunluluğu sunucu tarafında uygulanır
vi.mock("@/lib/env", async (importOriginal) => ({ ...(await importOriginal<typeof import("@/lib/env")>()), isProd: true }));

import { setBusinessStatus } from "@/server/actions/admin";
import { createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function admin(totp: boolean) {
  const u = await createUser("admin");
  if (totp) await db.update(s.users).set({ totpEnabled: true }).where(eq(s.users.id, u.id));
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, "super_admin"));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u;
}

describe("yönetici iki aşamalı doğrulama (canlı ortam)", () => {
  it("2FA kapalı yönetici, sayfayı atlayıp işlemi doğrudan çağırsa da yetkisizdir", async () => {
    const owner = await createUser("business");
    const b = await createBusiness(owner.id);
    await loginAs((await admin(false)).id);
    expect((await setBusinessStatus(undefined, form({ id: b.id, status: "suspended", reason: "Deneme gerekçesi yazıldı" })))?.error).toMatch(/iki aşamalı/);
    expect((await db.select().from(s.businesses).where(eq(s.businesses.id, b.id)))[0].status).toBe("approved");
  });
  it("2FA açık yönetici işlemi yapabilir", async () => {
    const owner = await createUser("business");
    const b = await createBusiness(owner.id);
    await loginAs((await admin(true)).id);
    await setBusinessStatus(undefined, form({ id: b.id, status: "suspended", reason: "Deneme gerekçesi yazıldı" }));
    expect((await db.select().from(s.businesses).where(eq(s.businesses.id, b.id)))[0].status).toBe("suspended");
  });
});
