"use server";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { consentRecords } from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { CONSENT, LEGAL_VERSION } from "@/lib/legal";
import { requestMeta } from "@/lib/request";
import { AuthzError, assertBusiness } from "@/server/authz";
import { hasConsent } from "@/server/queries/consent";

/** Sözleşmeyi işletme adına yalnızca sahibi onaylar. */
export async function acceptBusinessTerms(): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner"]);
    if (!(await hasConsent(ctx.viewer.id, CONSENT.business))) {
      const { ip } = await requestMeta();
      await db.insert(consentRecords).values({ userId: ctx.viewer.id, consentType: CONSENT.business, version: LEGAL_VERSION, granted: true, ip });
      await audit({ actorUserId: ctx.viewer.id, action: "business.terms_accepted", entityType: "business", entityId: ctx.businessId, metadata: { version: LEGAL_VERSION } });
    }
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Onayınız kaydedildi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}
