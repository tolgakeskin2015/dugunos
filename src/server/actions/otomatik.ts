"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { randomToken } from "@/lib/crypto";
import { parseTRYToKurus } from "@/lib/money";
import { slugify } from "@/lib/slug";
import { LINK_CHANNELS, cleanTarget, isLinkCode } from "@/lib/traffic";
import { AuthzError, assertAdmin } from "@/server/authz";

const PERM = "admin.auto.view" as const;
const refresh = () => revalidatePath("/yonetim/otomatik", "layout");

const linkSchema = z.object({
  ad: z.string().trim().min(3, "Bağlantıya bir ad verin.").max(100),
  kanal: z.enum(LINK_CHANNELS, { message: "Kanal seçin." }),
  tur: z.enum(["reklam", "sosyal"], { message: "Türünü seçin." }),
  hedef: z.string().max(300),
});

export async function createTrackingLink(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = linkSchema.safeParse({ ad: fd.get("ad") ?? "", kanal: fd.get("kanal"), tur: fd.get("tur"), hedef: fd.get("hedef") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const target = cleanTarget(p.data.hedef);
    if (!target) return { fieldErrors: { hedef: "DüğünOS'taki bir sayfanın adresini yazın. Örnek: /isletmeler-icin" } };
    const base = slugify(p.data.ad).slice(0, 24).replace(/^-+|-+$/g, "");
    const medium = p.data.tur === "reklam" ? "reklam" : p.data.kanal === "eposta" ? "eposta" : ["google", "diger"].includes(p.data.kanal) ? "baglanti" : "sosyal";
    for (const code of [base, `${base}-${randomToken(8).toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 5)}`]) {
      if (!isLinkCode(code)) continue;
      const [row] = await db.insert(s.trackingLinks).values({ code, name: p.data.ad, channel: p.data.kanal, medium, target, createdBy: viewer.id }).onConflictDoNothing().returning({ id: s.trackingLinks.id });
      if (!row) continue;
      await audit({ actorUserId: viewer.id, action: "tracking_link.create", entityType: "tracking_link", entityId: row.id });
      refresh();
      return { ok: true, message: "Bağlantı hazır. Listeden kopyalayıp paylaşımda ya da reklamda kullanın." };
    }
    return { fieldErrors: { ad: "Bu ad kullanılamıyor, başka bir ad yazın." } };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}

/** Harcama yalnızca kayıttır: reklam hesabındaki bütçeye hiçbir etkisi yoktur. */
export async function saveLinkSpend(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const id = z.string().uuid().safeParse(fd.get("id"));
    const spent = parseTRYToKurus(String(fd.get("harcama") ?? ""));
    if (!id.success) return { error: "Bağlantı bulunamadı." };
    if (spent === null || spent > 1_000_000_000_00) return { error: "Tutarı 1.250 ya da 1.250,50 biçiminde yazın." };
    const [row] = await db.update(s.trackingLinks).set({ spent, spentAt: new Date() }).where(eq(s.trackingLinks.id, id.data)).returning({ id: s.trackingLinks.id });
    if (!row) return { error: "Bağlantı bulunamadı." };
    await audit({ actorUserId: viewer.id, action: "tracking_link.spend", entityType: "tracking_link", entityId: row.id, metadata: { spent } });
    refresh();
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}

/** Arşivlenen bağlantı çalışmaya ve sayılmaya devam eder; yalnızca listeden kalkar. */
export async function toggleLinkArchive(fd: FormData) {
  const { viewer } = await assertAdmin(PERM);
  const id = z.string().uuid().parse(fd.get("id"));
  const archive = fd.get("op") === "arsivle";
  await db.update(s.trackingLinks).set({ archivedAt: archive ? new Date() : null }).where(eq(s.trackingLinks.id, id));
  await audit({ actorUserId: viewer.id, action: archive ? "tracking_link.archive" : "tracking_link.restore", entityType: "tracking_link", entityId: id });
  refresh();
}
