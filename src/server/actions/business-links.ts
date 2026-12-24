"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { FIRM_LINKS, FIRM_LINK_KINDS, parseFirmLink, readFirmLinks, type FirmLinkKind, type FirmLinks } from "@/lib/firm-links";
import { rateLimit } from "@/lib/rate-limit";
import { AuthzError, assertBusiness } from "@/server/authz";
import { brokenLinks } from "@/server/link-check";

/** Profildeki sosyal medya, Google yorumları ve web sitesi bağlantılarını kaydeder. Boş bırakılan bağlantı kaldırılır. */
export async function saveBusinessLinks(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const links: FirmLinks = {};
    const fieldErrors: Record<string, string> = {};
    for (const kind of FIRM_LINK_KINDS) {
      const raw = String(fd.get(kind) ?? "").trim();
      if (!raw) continue;
      const r = parseFirmLink(kind, raw);
      if ("error" in r) fieldErrors[kind] = r.error;
      else links[kind] = r.url;
    }
    if (Object.keys(fieldErrors).length) return { fieldErrors };

    const before = new Map(readFirmLinks(ctx.business).map((l) => [l.kind, l.url]));
    const changed = (Object.entries(links) as [FirmLinkKind, string][]).filter(([k, url]) => before.get(k) !== url);
    const { website, ...social } = links;
    await db
      .update(s.businesses)
      .set({ website: website ?? null, settings: { ...ctx.business.settings, links: social } })
      .where(eq(s.businesses.id, ctx.businessId));
    await audit({ actorUserId: ctx.viewer.id, action: "business.links_update", entityType: "business", entityId: ctx.businessId, metadata: { kinds: Object.keys(links) } });
    revalidatePath("/isletme", "layout");
    revalidatePath(`/firma/${ctx.business.slug}`);

    const n = Object.keys(links).length;
    if (!n) return { ok: true, message: "Bağlantılar kaldırıldı." };
    const broken = changed.length && (await rateLimit(`baglanti-denetim:${ctx.businessId}`, 20, 3600)) ? await brokenLinks(changed) : [];
    if (broken.length) return { ok: true, message: `Kaydedildi, ama şu bağlantı şu anda açılmıyor: ${broken.map((k) => FIRM_LINKS[k].label).join(", ")}. Adresi doğru yazdığınızı kontrol edin.` };
    return { ok: true, message: `${n} bağlantı kaydedildi. Profilinizde birkaç dakika içinde görünür.` };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}
