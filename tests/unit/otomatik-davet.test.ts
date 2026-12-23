import { describe, expect, it } from "vitest";
import { invitesDueNow, iysLine, parseAutoInviteSettings, parseIysResult, senderLine } from "@/lib/auto-invite";

const at = (v: string) => new Date(`${v}+03:00`);
const s = { daily: 20, from: 10, to: 17 };

describe("otomatik davet kuralları", () => {
  it("varsayılan kapalıdır; şirket bilgisi eksikse açık sayılmaz", () => {
    expect(parseAutoInviteSettings(undefined)).toMatchObject({ enabled: false, daily: 20 });
    expect(parseAutoInviteSettings({ enabled: true }).enabled).toBe(false);
    expect(parseAutoInviteSettings({ enabled: true, daily: 999, sender: { title: "Örnek Ltd", mersis: "0123456789012345" } })).toMatchObject({ enabled: true, daily: 20 });
    expect(senderLine({ title: "", mersis: "" })).toBe("");
  });

  it("hafta içi, saat aralığında ve güne yayarak gönderir", () => {
    expect(invitesDueNow(s, 0, at("2026-12-23T09:59:00"))).toBe(0);
    expect(invitesDueNow(s, 0, at("2026-12-23T10:00:00"))).toBe(1);
    expect(invitesDueNow(s, 1, at("2026-12-23T10:05:00"))).toBe(0);
    expect(invitesDueNow(s, 0, at("2026-12-23T16:55:00"))).toBe(3);
    expect(invitesDueNow(s, 20, at("2026-12-23T16:59:00"))).toBe(0);
    expect(invitesDueNow(s, 0, at("2026-12-23T17:00:00"))).toBe(0);
    expect(invitesDueNow(s, 0, at("2026-12-26T12:00:00"))).toBe(0);
  });

  it("gün boyunca tam günlük sayıya ulaşır", () => {
    let sent = 0;
    for (let m = 0; m < 24 * 60; m += 5) sent += invitesDueNow(s, sent, new Date(at("2026-12-23T00:00:00").getTime() + m * 60_000));
    expect(sent).toBe(20);
  });

  it("İYS listesini okur: ret kazanır, bireysel onay ve panelin kendi dosyası sayılmaz", () => {
    const r = parseIysResult([
      ["izin türü", "kaynak", "alıcı", "durum", "tarih", "tip"],
      ["EPOSTA", "HS_WEB", "A@firma.com", "ONAY", "2026-12-23 10:00:00", "TACIR"],
      ["EPOSTA", "HS_WEB", "b@firma.com", "RET", "2026-12-23 10:00:00", "TACIR"],
      ["EPOSTA", "HS_WEB", "b@firma.com", "ONAY", "2026-12-23 10:00:00", "TACIR"],
      ["EPOSTA", "HS_WEB", "c@firma.com", "ONAY", "2026-12-23 10:00:00", "BIREYSEL"],
      iysLine("d@firma.com", "ONAY", null).split(","),
    ]);
    expect(r).toEqual({ rows: [{ email: "a@firma.com", status: "onay" }, { email: "b@firma.com", status: "ret" }], ignored: 2 });
  });
});
