import { describe, expect, it } from "vitest";
import { collectFormFiles, signUploadTicket, verifyUploadTicket } from "@/server/storage";

describe("doğrudan yükleme biletleri", () => {
  const key = "staging/0b9c7b8e-5f0e-4f57-9d4f-3f4a0a3b2c1d";

  it("imzalı bilet doğrulanır; değiştirilmiş bilet reddedilir", () => {
    const t = signUploadTicket({ key, name: "vergi.pdf", size: 1000 });
    expect(verifyUploadTicket(t)).toEqual({ key, name: "vergi.pdf", size: 1000 });
    const [payload, sig] = t.split(".");
    const forged = Buffer.from(JSON.stringify({ key: "private/2026/12/baskasinin-belgesi.pdf", name: "x", size: 1 })).toString("base64url");
    expect(verifyUploadTicket(`${forged}.${sig}`)).toBeNull();
    expect(verifyUploadTicket(`${payload}.${sig.slice(0, -2)}xx`)).toBeNull();
    expect(verifyUploadTicket("bozuk")).toBeNull();
  });

  it("geçici alan dışındaki anahtar imzalı olsa bile kabul edilmez", () => {
    expect(verifyUploadTicket(signUploadTicket({ key: "private/2026/12/a.pdf", name: "a", size: 1 }))).toBeNull();
  });

  it("sahte bilet içeren form hata verir", async () => {
    const fd = new FormData();
    fd.append("file__staged", "sahte.bilet");
    await expect(collectFormFiles(fd, "file")).rejects.toThrow(/bilet/);
  });
});
