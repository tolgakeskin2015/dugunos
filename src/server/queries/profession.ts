import "server-only";
import { cache } from "react";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { kindForCategory } from "@/lib/package-kinds";
import { quoteFormForBusiness } from "@/lib/quote-forms";
import { chosenProfession, getProfession, type Profession } from "@/lib/profession";

const byCategory = cache(async (categoryId: string) => {
  const [c] = await db.select({ slug: s.categories.slug, moduleKey: s.categories.moduleKey }).from(s.categories).where(eq(s.categories.id, categoryId));
  return c ?? null;
});

/** Firmanın meslek görünümü: ayardan seçilmişse o, yoksa ana kategorisine göre. */
export async function professionOf(b: { primaryCategoryId: string; settings: Record<string, unknown> }): Promise<Profession> {
  const chosen = chosenProfession(b.settings);
  if (chosen) return getProfession(chosen);
  const c = await byCategory(b.primaryCategoryId);
  return getProfession(c ? kindForCategory(c) : "genel");
}

/** Firmanın kendi müşterilerine hazırladığı tekliflerin formu. */
export async function quoteFormOf(b: { primaryCategoryId: string; settings: Record<string, unknown> }) {
  return quoteFormForBusiness((await professionOf(b)).key, await byCategory(b.primaryCategoryId));
}
