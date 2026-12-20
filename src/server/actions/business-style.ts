"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { GELINLIK_ATTRIBUTES, cleanAttributes, cleanStyleTags } from "@/lib/styles";
import { AuthzError, assertBusiness } from "@/server/authz";
import { isBridalBusiness } from "@/server/queries/business-style";

/** Tarz etiketleri (en fazla 5) ve gelinlik firmaları için model nitelikleri. Aramada ve stil testinde kullanılır. */
export async function saveBusinessStyle(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const raw = fd.getAll("styleTags");
    if (raw.length > 5) return { error: "En fazla 5 tarz seçebilirsiniz; sizi en iyi anlatanları seçin." };
    const styleTags = cleanStyleTags(raw);
    const bridal = await isBridalBusiness(ctx.businessId);
    const attributes = bridal ? cleanAttributes(Object.fromEntries(Object.keys(GELINLIK_ATTRIBUTES).map((g) => [g, fd.getAll(`attr_${g}`)]))) : {};
    await db.update(s.businesses).set({ styleTags, ...(bridal ? { attributes } : {}), updatedAt: new Date() }).where(eq(s.businesses.id, ctx.businessId));
    await audit({ actorUserId: ctx.viewer.id, action: "business.style_update", entityType: "business", entityId: ctx.businessId, metadata: { styleTags } });
    revalidatePath("/isletme/ayarlar");
    revalidatePath(`/firma/${ctx.business.slug}`);
    return { ok: true, message: "Tarz bilgileri kaydedildi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}
