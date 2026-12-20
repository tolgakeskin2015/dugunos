import { describe, expect, it } from "vitest";
import { formatTRY, parseTRYToKurus } from "@/lib/money";
import { slugify } from "@/lib/slug";
import { base32Decode, base32Encode, generateTotpSecret, totpCode, verifyTotp } from "@/lib/auth/totp";
import { decrypt, encrypt, safeEqual } from "@/lib/crypto";

describe("para", () => {
  it("Türkçe biçimli tutarları kuruşa çevirir", () => {
    expect(parseTRYToKurus("1.250.000")).toBe(125_000_000);
    expect(parseTRYToKurus("1250000,50")).toBe(125_000_050);
    expect(parseTRYToKurus("₺ 1.250")).toBe(125_000);
    expect(parseTRYToKurus("abc")).toBeNull();
    expect(parseTRYToKurus("")).toBeNull();
    expect(parseTRYToKurus("-5")).toBeNull();
  });
  it("kuruşu TL olarak biçimlendirir", () => {
    expect(formatTRY(125_000_000).replace(/\s/g, "")).toBe("₺1.250.000");
    expect(formatTRY(null)).toBe("—");
  });
});

describe("slug", () => {
  it("Türkçe karakterleri dönüştürür", () => {
    expect(slugify("Düğün Salonları İstanbul")).toBe("dugun-salonlari-istanbul");
    expect(slugify("  Çeyiz & Ev Tekstili  ")).toBe("ceyiz-ev-tekstili");
    expect(slugify("Şişli/Ağaoğlu")).toBe("sisli-agaoglu");
  });
});

describe("TOTP (RFC 6238)", () => {
  it("RFC test vektörünü üretir", () => {
    const secret = base32Encode(Buffer.from("12345678901234567890"));
    // RFC 6238, T = 59 sn → 94287082 (8 hane); 6 hane = 287082
    expect(totpCode(secret, Math.floor(59 / 30))).toBe("287082");
    expect(base32Decode(secret).toString()).toBe("12345678901234567890");
  });
  it("±1 adım toleranslı doğrular, yanlış kodu reddeder", () => {
    const s = generateTotpSecret();
    const now = Date.now();
    const code = totpCode(s, Math.floor(now / 30000));
    expect(verifyTotp(s, code, now)).toBe(true);
    expect(verifyTotp(s, code, now + 30_000)).toBe(true);
    expect(verifyTotp(s, code, now + 120_000)).toBe(false);
    expect(verifyTotp(s, "12345", now)).toBe(false);
  });
});

describe("şifreleme", () => {
  it("AES-GCM ile şifreler ve çözer, kurcalanmış veriyi reddeder", () => {
    const c = encrypt("gizli-anahtar");
    expect(c).not.toContain("gizli");
    expect(decrypt(c)).toBe("gizli-anahtar");
    // Şifreli metnin ilk baytını çevir (base64 son karakterinin dolgu bitlerine bağlı kalmadan, her seferinde gerçek değişiklik)
    const [iv, tag, ct] = c.split(".");
    const bytes = Buffer.from(ct, "base64url");
    bytes[0] ^= 0xff;
    const tampered = [iv, tag, bytes.toString("base64url")].join(".");
    expect(() => decrypt(tampered)).toThrow();
  });
  it("sabit zamanlı karşılaştırma", () => {
    expect(safeEqual("abc", "abc")).toBe(true);
    expect(safeEqual("abc", "abd")).toBe(false);
  });
});
