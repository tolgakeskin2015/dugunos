import "server-only";
import { after } from "next/server";

/** Kullanıcıyı bekletmeden, yanıt gittikten sonra çalıştırır. İstek dışında (betik) çağrılırsa hemen çalıştırıp bekler. */
export async function afterResponse(task: () => Promise<unknown>) {
  const safe = () => task().catch((e) => console.error("[sonra]", e instanceof Error ? e.message : String(e)));
  try {
    after(safe);
  } catch {
    await safe();
  }
}
