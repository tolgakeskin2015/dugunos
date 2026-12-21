"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, inArray, isNull } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { COUPLE_DOC_TYPES } from "@/lib/contracts";
import { parseTRYToKurus } from "@/lib/money";
import { requestMeta } from "@/lib/request";
import { AuthzError, assertBusiness, assertCouple } from "@/server/authz";
import { notify } from "@/server/notify";
import { UploadError, collectFormFiles, storeUpload } from "@/server/storage";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}
async function notifyCouplePartners(coupleId: string, n: { type: string; title: string; link: string }) {
  const ms = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, coupleId), eq(s.coupleMembers.role, "partner")));
  for (const m of ms) await notify(m.userId, n).catch(() => undefined);
}
async function notifyBusinessManagers(businessId: string, n: { type: string; title: string; link: string }) {
  const ms = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
  for (const m of ms) await notify(m.userId, n).catch(() => undefined);
}

// ───────────── İşletme: müşteri sözleşmesi ─────────────

const contractSchema = z.object({
  reservationId: z.string().uuid("Rezervasyon seçin."),
  title: z.string().trim().min(3, "Sözleşme başlığı yazın.").max(200),
  totalAmount: z.string().trim().min(1, "Sözleşme tutarını yazın."),
  send: z.string().optional(),
});

/**
 * Rezervasyona bağlı sözleşme dosyası yükler. "Çifte gönder" seçilirse çift panelinde okuyup onaylayabilir.
 * Bu onay e-imza değildir; çiftin hesabından verilen onay kaydıdır (tarih, saat, IP denetim kaydına yazılır).
 */
export async function createContract(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = contractSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const total = parseTRYToKurus(d.totalAmount);
    if (!total || total <= 0) return { fieldErrors: { totalAmount: "Geçerli bir tutar girin." } };
    const [res] = await db.select().from(s.reservations).where(and(eq(s.reservations.id, d.reservationId), eq(s.reservations.businessId, ctx.businessId)));
    if (!res) return { fieldErrors: { reservationId: "Rezervasyon bulunamadı." } };
    const send = d.send === "1";
    if (send && !res.coupleId) return { error: "Bu rezervasyon bir DüğünOS çift hesabına bağlı değil. Önce rezervasyon ekranından çifti davet edin ya da taslak olarak kaydedin." };
    const { files: [file], cleanup } = await collectFormFiles(fd, "file");
    if (!file) return { fieldErrors: { file: "Sözleşme dosyasını (PDF veya fotoğraf) seçin." } };
    const asset = await storeUpload(file, { purpose: "document", ownerUserId: ctx.viewer.id, businessId: ctx.businessId, coupleId: res.coupleId ?? undefined, accessLevel: "private", allow: ["pdf", "image"] });
    await cleanup();
    const [c] = await db
      .insert(s.contracts)
      .values({ businessId: ctx.businessId, coupleId: res.coupleId, customerId: res.customerId, reservationId: res.id, title: d.title, totalAmount: total, documentId: asset.id, status: send ? "sent" : "draft" })
      .returning({ id: s.contracts.id });
    if (send && res.coupleId) await notifyCouplePartners(res.coupleId, { type: "contract_pending", title: `${ctx.business.displayName} onayınız için sözleşme gönderdi`, link: "/panel/belgeler" });
    await audit({ actorUserId: ctx.viewer.id, action: send ? "contract.send" : "contract.create", entityType: "contract", entityId: c.id });
    revalidatePath("/isletme/belgeler");
    return { ok: true, message: send ? "Sözleşme çiftin onayına gönderildi." : "Sözleşme taslak olarak kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setContractStatus(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["send", "cancel"]).parse(fd.get("op"));
  const [c] = await db.select().from(s.contracts).where(and(eq(s.contracts.id, id), eq(s.contracts.businessId, ctx.businessId)));
  if (!c) throw new AuthzError("Sözleşme bulunamadı.");
  if (op === "send") {
    if (c.status !== "draft") throw new AuthzError("Yalnızca taslak sözleşme gönderilebilir.");
    if (!c.coupleId) throw new AuthzError("Rezervasyon bir çift hesabına bağlı değil.");
    await db.update(s.contracts).set({ status: "sent", updatedAt: new Date() }).where(eq(s.contracts.id, id));
    await notifyCouplePartners(c.coupleId, { type: "contract_pending", title: `${ctx.business.displayName} onayınız için sözleşme gönderdi`, link: "/panel/belgeler" });
  } else {
    if (c.status === "approved_by_customer") throw new AuthzError("Çiftin onayladığı sözleşme iptal edilemez; yeni sürüm yükleyin.");
    await db.update(s.contracts).set({ status: "cancelled", updatedAt: new Date() }).where(eq(s.contracts.id, id));
  }
  await audit({ actorUserId: ctx.viewer.id, action: `contract.${op}`, entityType: "contract", entityId: id });
  revalidatePath("/isletme/belgeler");
  revalidatePath("/panel/belgeler");
}

// ───────────── Çift: sözleşme onayı ve kendi belgeleri ─────────────

/** Sözleşmeyi yalnızca çiftin kendisi (eş) onaylayabilir. */
export async function approveContract(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("documents", { edit: true });
    if (ctx.role !== "partner") return { error: "Sözleşmeyi yalnızca çiftin kendisi onaylayabilir." };
    const id = z.string().uuid().parse(fd.get("id"));
    if (fd.get("confirm") !== "on") return { error: "Onaylamadan önce sözleşmeyi okuduğunuzu işaretleyin." };
    const res = await db
      .update(s.contracts)
      .set({ status: "approved_by_customer", customerApprovedAt: new Date(), updatedAt: new Date() })
      .where(and(eq(s.contracts.id, id), eq(s.contracts.coupleId, ctx.coupleId), eq(s.contracts.status, "sent")))
      .returning({ businessId: s.contracts.businessId, title: s.contracts.title });
    if (!res.length) return { error: "Sözleşme bulunamadı veya artık onaya açık değil." };
    const { ip, userAgent } = await requestMeta();
    await audit({ actorUserId: ctx.viewer.id, action: "contract.approve", entityType: "contract", entityId: id, metadata: { ip, userAgent: userAgent.slice(0, 200) } });
    await notifyBusinessManagers(res[0].businessId, { type: "contract_pending", title: `Çift sözleşmeyi onayladı: ${res[0].title}`, link: "/isletme/belgeler" });
    revalidatePath("/panel/belgeler");
    revalidatePath("/isletme/belgeler");
    return { ok: true, message: "Onayınız kaydedildi. İşletmeye bildirildi." };
  } catch (e) {
    return fail(e);
  }
}

const docSchema = z.object({
  docType: z.enum(Object.keys(COUPLE_DOC_TYPES) as [keyof typeof COUPLE_DOC_TYPES, ...(keyof typeof COUPLE_DOC_TYPES)[]]),
  title: z.string().trim().max(200).optional(),
});

/** Çiftin kendi belgeleri: dışarıda imzaladığı sözleşmeler, faturalar, garanti belgeleri. Yalnızca eşler görür. */
export async function uploadCoupleDocument(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("documents", { edit: true });
    const parsed = docSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const { files: [file], cleanup } = await collectFormFiles(fd, "file");
    if (!file) return { fieldErrors: { file: "Dosya seçin." } };
    const [{ n }] = await db.select({ n: count() }).from(s.documents).where(and(eq(s.documents.coupleId, ctx.coupleId), isNull(s.documents.businessId)));
    if (n >= 100) return { error: "En fazla 100 belge yükleyebilirsiniz." };
    const asset = await storeUpload(file, { purpose: "document", ownerUserId: ctx.viewer.id, coupleId: ctx.coupleId, accessLevel: "private", allow: ["pdf", "image"] });
    await cleanup();
    await db.insert(s.documents).values({ coupleId: ctx.coupleId, assetId: asset.id, docType: parsed.data.docType, title: (parsed.data.title || file.name).slice(0, 200), reviewStatus: "accepted" });
    revalidatePath("/panel/belgeler");
    return { ok: true, message: "Belge yüklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteCoupleDocument(fd: FormData) {
  const ctx = await assertCouple("documents", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  const [doc] = await db.delete(s.documents).where(and(eq(s.documents.id, id), eq(s.documents.coupleId, ctx.coupleId), isNull(s.documents.businessId))).returning({ assetId: s.documents.assetId });
  if (doc) await db.update(s.mediaAssets).set({ deletedAt: new Date() }).where(eq(s.mediaAssets.id, doc.assetId));
  revalidatePath("/panel/belgeler");
}
