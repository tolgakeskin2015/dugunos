import { describe, expect, it } from "vitest";
import { parseGuestLines } from "@/lib/guest-lines";

describe("toplu misafir ekleme", () => {
  it("virgül, sekme ve numaralı satırları okur", () => {
    const { guests, errors } = parseGuestLines("Ayşe Yılmaz, 4, 0532 111 22 33\n\n2. Mehmet Kaya\t2 kişi\r\n- Zehra Demir");
    expect(errors).toEqual([]);
    expect(guests).toEqual([
      { fullName: "Ayşe Yılmaz", partySize: 4, phone: "0532 111 22 33" },
      { fullName: "Mehmet Kaya", partySize: 2, phone: null },
      { fullName: "Zehra Demir", partySize: 1, phone: null },
    ]);
  });
  it("anlaşılmayan satırı numarasıyla bildirir", () => {
    expect(parseGuestLines("Ali Can, 45").errors[0]).toContain("1. satır");
    expect(parseGuestLines(", 2").errors).toHaveLength(1);
  });
});
