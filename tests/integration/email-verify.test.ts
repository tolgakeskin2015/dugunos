import { describe, expect, it, vi } from "vitest";

const sent: { to: string; text: string }[] = [];
vi.mock("@/server/mail", () => ({
  sendMail: vi.fn(async (m: { to: string; text: string }) => {
    sent.push(m);
    return { delivered: true };
  }),
}));

import { resendVerificationEmail } from "@/server/actions/auth";
import { consumeVerificationToken, sendVerificationEmail } from "@/server/email-verification";
import { createUser, db, eq, form, loginAs, s } from "../support/factory";

const tokenOf = (text: string) => /\/e-posta-dogrula\/([A-Za-z0-9_-]+)/.exec(text)?.[1] ?? "";

describe("e-posta doğrulama", () => {
  it("bağlantı e-postayı doğrular ve tek kullanımlıktır", async () => {
    const u = await createUser("couple");
    await db.update(s.users).set({ emailVerifiedAt: null }).where(eq(s.users.id, u.id));
    expect(await sendVerificationEmail({ id: u.id, email: u.email, firstName: "Ayşe" })).toBe(true);
    const mail = sent.at(-1)!;
    expect(mail.to).toBe(u.email);
    const token = tokenOf(mail.text);
    expect(await consumeVerificationToken(token)).toBe("ok");
    expect((await db.select().from(s.users).where(eq(s.users.id, u.id)))[0].emailVerifiedAt).not.toBeNull();
    expect(await consumeVerificationToken(token)).toBe("invalid");
  });

  it("yeni bağlantı gönderilince eskisi geçersiz olur", async () => {
    const u = await createUser("business");
    await db.update(s.users).set({ emailVerifiedAt: null }).where(eq(s.users.id, u.id));
    await sendVerificationEmail({ id: u.id, email: u.email });
    const first = tokenOf(sent.at(-1)!.text);
    await loginAs(u.id);
    const r = await resendVerificationEmail(undefined, form({}));
    expect(r?.ok).toBe(true);
    const second = tokenOf(sent.at(-1)!.text);
    expect(second).not.toBe(first);
    expect(await consumeVerificationToken(first)).toBe("invalid");
    expect(await consumeVerificationToken(second)).toBe("ok");
  });

  it("bozuk belirteç reddedilir", async () => {
    expect(await consumeVerificationToken("../../etc")).toBe("invalid");
    expect(await consumeVerificationToken("a".repeat(43))).toBe("invalid");
  });
});
