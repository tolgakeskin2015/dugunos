import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/v1/hesap/verilerim/route";
import { createCouple, createUser, db, form, loginAs, logout, s } from "../support/factory";

describe("KVKK kişisel veri dışa aktarma", () => {
  it("oturum gerektirir", async () => {
    logout();
    expect((await GET()).status).toBe(401);
  });
  it("kullanıcının kendi verisini ve ortak düğün planını verir; güvenlik verilerini içermez", async () => {
    const u = await createUser("couple");
    const { project } = await createCouple(u.id);
    await db.insert(s.guests).values({ projectId: project.id, fullName: "Ayşe Misafir", side: "gelin", partySize: 2 });
    const other = await createUser("couple");
    const { project: p2 } = await createCouple(other.id);
    await db.insert(s.guests).values({ projectId: p2.id, fullName: "Başka Çiftin Misafiri", side: "gelin", partySize: 1 });
    await loginAs(u.id);
    const res = await GET();
    expect(res.status).toBe(200);
    expect(res.headers.get("content-disposition")).toMatch(/attachment/);
    const text = await res.text();
    expect(text).toContain("Ayşe Misafir");
    expect(text).not.toContain("Başka Çiftin Misafiri");
    expect(text).not.toMatch(/passwordHash|password_hash|totpSecret/);
    expect(form).toBeTruthy();
  });
});
