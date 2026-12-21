import "server-only";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";

/**
 * DüğünOS üzerinden gelen çiftleri işletmenin CRM'ine otomatik ekler ve aşamasını ilerletir.
 * İletişim bilgisi eklenmez: çiftin iletişim bilgisi yalnızca teklif kabul edildiğinde, mesaj ekranında açılır.
 * Aşama yalnızca ileri gider; işletmenin elle "Tamamlandı" yaptığı kayıt değiştirilmez.
 */
const RANK: Record<string, number> = { lead: 0, offer: 1, lost: 2, won: 3, completed: 4 };

type Exec = Pick<typeof db, "select" | "insert" | "update">;

export async function syncCrm(
  exec: Exec,
  input: { businessIds: string[]; coupleId: string; stage: "lead" | "offer" | "won" | "lost"; eventDate?: string | null; note?: string },
) {
  if (!input.businessIds.length) return;
  const [couple] = await exec.select({ name: s.couples.displayName, isDemo: s.couples.isDemo }).from(s.couples).where(eq(s.couples.id, input.coupleId));
  if (!couple) return;
  const existing = await exec
    .select({ id: s.customers.id, businessId: s.customers.businessId, stage: s.customers.stage })
    .from(s.customers)
    .where(and(inArray(s.customers.businessId, input.businessIds), eq(s.customers.coupleId, input.coupleId)));
  const byBiz = new Map(existing.map((e) => [e.businessId, e]));
  const eventDate = input.eventDate ? new Date(`${input.eventDate}T12:00:00+03:00`) : null;
  const fresh = input.businessIds.filter((b) => !byBiz.has(b));
  if (fresh.length)
    await exec.insert(s.customers).values(
      fresh.map((businessId) => ({ businessId, coupleId: input.coupleId, fullName: couple.name, source: "dugunos", stage: input.stage, eventDate, notes: input.note ?? null })),
    );
  for (const e of existing) {
    // "Kaybedildi" ancak teklif aşamasındaki kaydı kapatır; kazanılmış kayıt geri gitmez
    if ((RANK[input.stage] ?? 0) > (RANK[e.stage] ?? 0) && e.stage !== "completed")
      await exec.update(s.customers).set({ stage: input.stage, updatedAt: new Date(), ...(eventDate ? { eventDate } : {}) }).where(eq(s.customers.id, e.id));
  }
}
