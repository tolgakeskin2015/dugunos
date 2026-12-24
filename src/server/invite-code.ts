import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { newInviteCode } from "@/lib/vendor-invite";

/** Firma ve müşteri davetlerinde ortak, kullanılmamış kod ("abonelikten çık" bağlantısı ikisini de bu kodla tanır). */
export async function freshInviteCode() {
  for (let i = 0; i < 5; i++) {
    const code = newInviteCode();
    const [[a], [b]] = await Promise.all([
      db.select({ id: s.vendorInvites.id }).from(s.vendorInvites).where(eq(s.vendorInvites.code, code)).limit(1),
      db.select({ id: s.customerInvites.id }).from(s.customerInvites).where(eq(s.customerInvites.code, code)).limit(1),
    ]);
    if (!a && !b) return code;
  }
  throw new Error("Davet kodu üretilemedi.");
}
