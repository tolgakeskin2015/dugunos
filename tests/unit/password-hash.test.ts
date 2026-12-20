import { describe, expect, it } from "vitest";
import { DUMMY_HASH, hashPasswordRaw, verifyPasswordRaw } from "@/lib/auth/password-hash";

describe("şifre özeti (scrypt)", () => {
  it("doğru şifreyi kabul eder, yanlışı reddeder", async () => {
    const h = await hashPasswordRaw("Deneme12345x");
    expect(h.startsWith("scrypt$14$8$5$")).toBe(true);
    expect(await verifyPasswordRaw(h, "Deneme12345x")).toBe(true);
    expect(await verifyPasswordRaw(h, "Deneme12345y")).toBe(false);
  });
  it("aynı şifre için her seferinde farklı tuz kullanır", async () => {
    expect(await hashPasswordRaw("Deneme12345x")).not.toBe(await hashPasswordRaw("Deneme12345x"));
  });
  it("bozuk ya da eski biçimli özetleri reddeder", async () => {
    expect(await verifyPasswordRaw("$argon2id$v=19$m=19456,t=2,p=1$abc$def", "x")).toBe(false);
    expect(await verifyPasswordRaw("scrypt$30$8$5$c2FsdHNhbHQ=$aGFzaGhhc2hoYXNoaGFzaA==", "x")).toBe(false);
    expect(await verifyPasswordRaw(DUMMY_HASH, "herhangi")).toBe(false);
  });
});
