import "server-only";
import { and, eq } from "drizzle-orm";
import type { Tx } from "@/db";
import * as s from "@/db/schema";

/** Ana kategori → çift bütçe kalemi anahtarı (DEFAULT_BUDGET_SPLIT). Eşleşmeyen hizmetler "Diğer giderler"e yazılır. */
export const CATEGORY_BUDGET_KEY: Record<string, string> = {
  "dugun-mekanlari": "salon",
  "organizasyon-hizmetleri": "organizasyon",
  "gelinlik-ve-damatlik": "gelinlik_damatlik",
  "ceyiz-ve-ev-tekstili": "ceyiz",
  "mobilya-ve-dekorasyon": "mobilya",
  "beyaz-esya-ve-elektronik": "beyaz_esya",
  "kuyumcu-ve-taki": "kuyumcu",
  "fotograf-ve-video": "foto_video",
  "balayi-ve-seyahat": "balayi",
};

export function budgetKeyForCategory(parentSlug: string | null | undefined): string {
  return (parentSlug && CATEGORY_BUDGET_KEY[parentSlug]) || "diger";
}

/**
 * Kabul edilen teklif çiftin bütçesine "planlanan" harcama olarak yazılır (kaynak: rezervasyon).
 * Aynı rezervasyon için ikinci kez yazılmaz (expenses_source_uq). Bütçe ya da plan yoksa sessizce atlanır.
 */
export async function addReservationExpense(
  tx: Tx,
  input: { reservationId: string; projectId: string | null; businessId: string; categoryId: string | null; amount: number; ownerUserId: string; dueDate: string | null },
) {
  if (!input.projectId || input.amount <= 0) return;
  const [biz] = await tx.select({ name: s.businesses.displayName }).from(s.businesses).where(eq(s.businesses.id, input.businessId));
  let parentSlug: string | null = null;
  let categoryName: string | null = null;
  if (input.categoryId) {
    const [c] = await tx.select({ slug: s.categories.slug, name: s.categories.name, parentId: s.categories.parentId }).from(s.categories).where(eq(s.categories.id, input.categoryId));
    categoryName = c?.name ?? null;
    if (c?.parentId) {
      const [p] = await tx.select({ slug: s.categories.slug }).from(s.categories).where(eq(s.categories.id, c.parentId));
      parentSlug = p?.slug ?? null;
    } else parentSlug = c?.slug ?? null;
  }
  const key = budgetKeyForCategory(parentSlug);
  const items = await tx
    .select({ id: s.budgetItems.id, key: s.budgetItems.key })
    .from(s.budgetItems)
    .innerJoin(s.weddingBudgets, eq(s.weddingBudgets.id, s.budgetItems.budgetId))
    .where(eq(s.weddingBudgets.projectId, input.projectId));
  const item = items.find((i) => i.key === key) ?? items.find((i) => i.key === "diger") ?? null;
  await tx
    .insert(s.expenses)
    .values({
      projectId: input.projectId,
      budgetItemId: item?.id ?? null,
      title: `${biz?.name ?? "İşletme"}${categoryName ? ` — ${categoryName}` : ""}`.slice(0, 200),
      vendorName: biz?.name ?? null,
      businessId: input.businessId,
      status: "planned",
      plannedAmount: input.amount,
      dueDate: input.dueDate,
      visibility: "shared",
      ownerUserId: input.ownerUserId,
      sourceType: "reservation",
      sourceId: input.reservationId,
      note: "Kabul ettiğiniz DüğünOS teklifinden otomatik eklendi.",
    })
    .onConflictDoNothing();
}

/** Rezervasyon durumu bütçeye yansır: firma onaylayınca sözleşmeli, iptal edilince iptal. Elle eklenen harcamalara dokunulmaz. */
export async function syncReservationExpense(tx: Tx, reservationId: string, to: string, totalAmount: number | null) {
  const where = and(eq(s.expenses.sourceType, "reservation"), eq(s.expenses.sourceId, reservationId));
  if (to === "awaiting_deposit" || to === "confirmed") {
    await tx.update(s.expenses).set({ status: "contracted", ...(totalAmount ? { contractAmount: totalAmount } : {}) }).where(where);
  } else if (to === "cancelled") {
    await tx.update(s.expenses).set({ status: "cancelled" }).where(where);
  }
}
