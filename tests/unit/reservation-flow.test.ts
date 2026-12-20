import { describe, expect, it } from "vitest";
import { allowedTransitions, canReschedule, checkTransition, displayStage, parallelLimit } from "@/lib/reservation-flow";

const future = new Date(Date.now() + 30 * 86400_000);
const past = new Date(Date.now() - 2 * 86400_000);

describe("rezervasyon iş akışı", () => {
  it("firma: onay bekleyen kaydı kapora aşamasına veya kesinleşmeye alabilir", () => {
    expect(allowedTransitions("business", "pending")).toEqual(["awaiting_deposit", "confirmed", "cancelled"]);
    expect(checkTransition("business", "pending", "awaiting_deposit", { startsAt: future }).ok).toBe(true);
    expect(checkTransition("business", "awaiting_deposit", "confirmed", { startsAt: future }).ok).toBe(true);
  });
  it("iptal edilen veya tamamlanan kayıt tekrar onaylanamaz", () => {
    expect(checkTransition("business", "cancelled", "confirmed", { startsAt: future }).ok).toBe(false);
    expect(checkTransition("business", "completed", "cancelled", { startsAt: past }).ok).toBe(false);
    expect(checkTransition("admin", "cancelled", "confirmed", { startsAt: future }).ok).toBe(false);
  });
  it("hizmet tarihi gelmeden tamamlandı işaretlenemez", () => {
    const r = checkTransition("business", "confirmed", "completed", { startsAt: future });
    expect(r.ok).toBe(false);
    expect(checkTransition("business", "confirmed", "completed", { startsAt: past }).ok).toBe(true);
  });
  it("çift onay veremez, yalnızca iptal veya anlaşmazlık bildirir; gerekçe ister", () => {
    expect(checkTransition("couple", "pending", "confirmed", { startsAt: future }).ok).toBe(false);
    expect(checkTransition("couple", "confirmed", "cancelled", { startsAt: future }).ok).toBe(false);
    expect(checkTransition("couple", "confirmed", "cancelled", { startsAt: future, note: "Tarih değişti" }).ok).toBe(true);
    expect(checkTransition("couple", "confirmed", "disputed", { startsAt: future, note: "kısa" }).ok).toBe(false);
    expect(checkTransition("couple", "confirmed", "disputed", { startsAt: future, note: "Kapora ödendi ama firma ulaşılamıyor" }).ok).toBe(true);
  });
  it("anlaşmazlığı yalnızca yönetici notla sonuçlandırır", () => {
    expect(allowedTransitions("business", "disputed")).toEqual([]);
    expect(checkTransition("admin", "disputed", "confirmed", { startsAt: future }).ok).toBe(false);
    expect(checkTransition("admin", "disputed", "confirmed", { startsAt: future, note: "Kapora belgesi görüldü" }).ok).toBe(true);
  });
  it("tarih değişikliği yalnızca etkin kayıtlarda", () => {
    expect(canReschedule("confirmed")).toBe(true);
    expect(canReschedule("cancelled")).toBe(false);
    expect(canReschedule("disputed")).toBe(false);
  });
  it("eşzamanlı hizmet sınırı varsayılan 1, geçersiz değerler yok sayılır", () => {
    expect(parallelLimit({})).toBe(1);
    expect(parallelLimit({ parallelBookings: 3 })).toBe(3);
    expect(parallelLimit({ parallelBookings: "x" })).toBe(1);
    expect(parallelLimit({ parallelBookings: 500 })).toBe(1);
  });
  it("tamamlanmış ve yorumlanmamış hizmet 'yorum bekleniyor' görünür", () => {
    expect(displayStage("completed", false)).toBe("Yorum bekleniyor");
    expect(displayStage("completed", true)).toBe("Hizmet tamamlandı");
  });
});
