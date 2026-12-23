import { describe, expect, it } from "vitest";
import { withDeadline } from "../../cloudflare/edge-cache";
import { errorText, isFrameworkSignal, safeMessage, safeRoute } from "@/lib/error-report";

describe("hata kaydı temizliği", () => {
  it("kişiye özel adreslerin yalnızca ilk parçası kalır", () => {
    expect(safeRoute("/dugun/ayse-ve-mehmet?k=1")).toBe("/dugun/…");
    expect(safeRoute("/secim/Ab3dE9/foto")).toBe("/secim/…");
    expect(safeRoute("/isletme/musteriler/7f1c2b1a-1111-4222-8333-444455556666")).toBe("/isletme/musteriler/…");
    expect(safeRoute("/(site)/firma/[slug]")).toBe("/(site)/firma/[slug]");
    expect(safeRoute("/api/v1/media/[id]")).toBe("/api/v1/media/[id]");
    expect(safeRoute("/")).toBe("/");
  });

  it("e-posta, telefon, adres, kimlik ve sorgu değerleri mesajdan silinir", () => {
    const m = safeMessage('Hata ayse@ornek.com 0532 123 45 67 postgres://u:p@h/db 7f1c2b1a-1111-4222-8333-444455556666 insert params: "Ayşe",12');
    for (const x of ["ayse", "0532", "postgres", "7f1c2b1a", "Ayşe"]) expect(m).not.toContain(x);
    expect(m).toContain("insert");
  });

  it("asıl neden mesaja eklenir; Next.js sinyalleri hata sayılmaz", () => {
    expect(errorText(new Error("Failed query: select 1\nparams: 5", { cause: new Error("connection reset") }))).toBe("Failed query: select 1 ← connection reset");
    expect(isFrameworkSignal(Object.assign(new Error("x"), { digest: "NEXT_REDIRECT;/giris" }))).toBe(true);
    expect(isFrameworkSignal(Object.assign(new Error("x"), { digest: "123456" }))).toBe(false);
  });

  it("süre sınırı aşılınca bir kez haber verilir", async () => {
    let n = 0;
    const page = () => new Request("https://dugunos.com/yonetim", { headers: { accept: "text/html" } });
    await withDeadline(page(), () => new Promise<Response>(() => {}), 10, () => n++);
    await withDeadline(page(), async () => new Response("ok"), 10, () => n++);
    expect(n).toBe(1);
  });
});
