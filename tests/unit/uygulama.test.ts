import { describe, expect, it } from "vitest";
import { cacheKey } from "../../cloudflare/edge-cache";
import { hasAbusiveText } from "@/lib/abusive-text";
import { parseNativeApp } from "@/lib/native-app";
import { pushPath, pushText } from "@/lib/push-text";

const UA = "Mozilla/5.0 (Linux; Android 16) DugunOSApp/1.0.0 (android)";

describe("telefon uygulaması", () => {
  it("tarayıcı kimliğinden tanınır", () => {
    expect(parseNativeApp(UA)).toEqual({ version: "1.0.0", platform: "android" });
    expect(parseNativeApp("Mozilla/5.0 Chrome/140")).toBeNull();
  });
  it("uygulama sayfaları sitenin önbelleğiyle karışmaz", async () => {
    const url = "https://dugunos.com/kategoriler";
    const app = await cacheKey(new Request(url, { headers: { "user-agent": UA } }), "1");
    const web = await cacheKey(new Request(url, { headers: { "user-agent": "Chrome" } }), "1");
    const other = await cacheKey(new Request(url, { headers: { "user-agent": "Safari" } }), "1");
    expect(app.url).not.toBe(web.url);
    expect(other.url).toBe(web.url);
  });
  it("kilit ekranında tutar görünmez", () => {
    expect(pushText({ type: "bid_expiring", title: "Teklif 45.000 doluyor" }).title).toBe("Yeni bir bildiriminiz var");
    expect(pushText({ type: "new_bid", title: "Yeni teklif geldi" }).title).toBe("Yeni teklif geldi");
  });
  it("bildirim yalnızca site içi adres açar", () => {
    expect(pushPath("/panel/teklifler")).toBe("/panel/teklifler");
    for (const bad of ["//kotu.com", "https://kotu.com", "/\\kotu.com", undefined]) expect(pushPath(bad)).toBe("/uygulama");
  });
  it("hakaret süzgeci masum sözcüklere takılmaz", () => {
    expect(hasAbusiveText("Sen ŞEREFSİZ misin?")).toBe(true);
    expect(hasAbusiveText("Şerefiye Salonu, piçata tavuk, aminoasit, pikap ve sikke")).toBe(false);
  });
});
