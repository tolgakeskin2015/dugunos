import { describe, expect, it } from "vitest";
import { CONSENT, LEGAL_VERSION } from "@/lib/legal";
import { acceptBusinessTerms } from "@/server/actions/business-terms";
import { hasConsent } from "@/server/queries/consent";
import { purgeExpired } from "@/server/sistem/cron";
import { and, createBusiness, createUser, db, eq, loginAs, s } from "../support/factory";

describe("işletme sözleşmesi onayı", () => {
  it("yalnızca işletme sahibi onaylar ve tek kayıt düşer", async () => {
    const owner = await createUser("business");
    const staff = await createUser("business");
    const b = await createBusiness(owner.id);
    await db.insert(s.businessMembers).values({ businessId: b.id, userId: staff.id, role: "staff" });
    await loginAs(staff.id);
    expect((await acceptBusinessTerms())?.error).toBeTruthy();
    expect(await hasConsent(staff.id, CONSENT.business)).toBe(false);
    await loginAs(owner.id);
    expect((await acceptBusinessTerms())?.ok).toBe(true);
    expect((await acceptBusinessTerms())?.ok).toBe(true);
    const rows = await db.select().from(s.consentRecords).where(and(eq(s.consentRecords.userId, owner.id), eq(s.consentRecords.consentType, CONSENT.business)));
    expect(rows.map((r) => r.version)).toEqual([LEGAL_VERSION]);
  });
});

describe("işlem kaydındaki IP adresi", () => {
  it("2 yıl sonra silinir, kaydın kendisi ve yeni kayıtlar kalır", async () => {
    const entityId = crypto.randomUUID();
    const row = { action: "test.ip", entityType: "test", entityId, ip: "1.2.3.4" };
    await db.insert(s.auditLogs).values([{ ...row, createdAt: new Date(Date.now() - 731 * 864e5) }, { ...row, createdAt: new Date(Date.now() - 700 * 864e5) }]);
    await purgeExpired();
    const left = await db.select({ ip: s.auditLogs.ip }).from(s.auditLogs).where(eq(s.auditLogs.entityId, entityId)).orderBy(s.auditLogs.createdAt);
    expect(left.map((x) => x.ip)).toEqual([null, "1.2.3.4"]);
  });
});
