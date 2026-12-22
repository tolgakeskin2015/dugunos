"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { randomToken } from "@/lib/crypto";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { AuthzError, assertBusiness } from "@/server/authz";
import { notify } from "@/server/notify";
import { professionOf } from "@/server/queries/profession";
import { proofByToken, proofItems, removeProofItems, markStep } from "@/server/photo-proofs";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const EDIT = ["owner", "manager", "staff"] as const;
const uuid = z.string().uuid();
const settings = z.object({
  maxPicks: z.coerce.number({ message: "Sayı girin." }).int().min(1, "En az 1 yazın.").max(400, "En fazla 400 yazabilirsiniz."),
  message: z.string().trim().max(500).transform((v) => v || null),
});

async function own(id: unknown) {
  const ctx = await assertBusiness([...EDIT]);
  const p = uuid.safeParse(id);
  const [proof] = p.success ? await db.select().from(s.photoProofs).where(and(eq(s.photoProofs.id, p.data), eq(s.photoProofs.businessId, ctx.businessId))) : [];
  return { ctx, proof };
}
const refresh = (reservationId: string) => {
  revalidatePath(`/isletme/rezervasyonlar/${reservationId}`, "layout");
  revalidatePath("/isletme/isler");
};

/** Seçim sayfasını açar ya da ayarlarını (seçim sayısı, mesaj) günceller. */
export async function saveProof(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness([...EDIT]);
    const id = uuid.safeParse(fd.get("reservationId"));
    const p = settings.safeParse({ maxPicks: fd.get("maxPicks") ?? 50, message: fd.get("message") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const [r] = id.success ? await db.select({ id: s.reservations.id }).from(s.reservations).where(and(eq(s.reservations.id, id.data), eq(s.reservations.businessId, ctx.businessId))) : [];
    if (!r) return { error: "İş bulunamadı." };
    await db
      .insert(s.photoProofs)
      .values({ businessId: ctx.businessId, reservationId: r.id, token: randomToken(24), createdBy: ctx.viewer.id, ...p.data })
      .onConflictDoUpdate({ target: s.photoProofs.reservationId, set: { ...p.data, updatedAt: new Date() } });
    refresh(r.id);
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

/** close | open: bağlantıyı kapatır/açar. renew: eski bağlantıyı geçersiz kılar. reopen: gönderilen seçimi yeniden açar. */
export async function controlProof(fd: FormData) {
  const { proof } = await own(fd.get("id"));
  const op = z.enum(["close", "open", "renew", "reopen"]).safeParse(fd.get("op"));
  if (!proof || !op.success) return;
  await db.transaction(async (tx) => {
    await tx
      .update(s.photoProofs)
      .set(op.data === "renew" ? { token: randomToken(24), isActive: true } : op.data === "reopen" ? { submittedAt: null } : { isActive: op.data === "open" })
      .where(eq(s.photoProofs.id, proof.id));
    if (op.data === "reopen") await markStep(tx, proof, "secim", false);
  });
  refresh(proof.reservationId);
}

/** Tek kareyi ya da bir türdeki bütün kareleri depolamadan da siler. */
export async function deleteProofItems(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { ctx, proof } = await own(fd.get("id"));
    const kind = z.enum(["photo", "album"]).safeParse(fd.get("kind"));
    if (!proof || !kind.success) return { error: "Kayıt bulunamadı." };
    const one = uuid.safeParse(fd.get("item"));
    const items = (await proofItems(proof.id)).filter((x) => x.kind === kind.data && (!one.success || x.id === one.data));
    if (!items.length) return { error: "Silinecek fotoğraf yok." };
    await removeProofItems(items);
    if (kind.data === "album") {
      const [{ n }] = await db.select({ n: count() }).from(s.photoProofItems).where(and(eq(s.photoProofItems.proofId, proof.id), eq(s.photoProofItems.kind, "album")));
      // Onaylanmış albüm silinse de onay bilgisi kalır
      if (!n && proof.albumStatus !== "approved") await db.update(s.photoProofs).set({ albumStatus: "none", albumNote: null }).where(eq(s.photoProofs.id, proof.id));
    }
    if (!one.success) await audit({ actorUserId: ctx.viewer.id, action: "photo_proof.clear", entityType: "reservation", entityId: proof.reservationId, metadata: { kind: kind.data, count: items.length } });
    refresh(proof.reservationId);
    return { ok: true, message: one.success ? "Silindi." : `${items.length} dosya silindi.` };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Çiftin bağlantısı (oturum gerekmez) ─────────────

async function visitor(token: unknown) {
  const { ip } = await requestMeta();
  if (!(await rateLimit(`proof-v:${ip}`, 1500, 3600))) return { error: "Çok fazla işlem yapıldı. Biraz sonra yeniden deneyin." } as const;
  const found = await proofByToken(String(token ?? ""));
  return found ?? ({ error: "Bu bağlantı artık açık değil. Firmanızdan yeni bağlantı isteyin." } as const);
}

export async function pickPhoto(token: string, itemId: string, on: boolean): Promise<{ picked: number } | { error: string }> {
  const v = await visitor(token);
  if ("error" in v) return { error: v.error! };
  if (!uuid.safeParse(itemId).success) return { error: "Fotoğraf bulunamadı." };
  return db.transaction(async (tx) => {
    // İki telefondan aynı anda seçim yapılırsa sınır aşılmasın
    const [p] = await tx.select().from(s.photoProofs).where(eq(s.photoProofs.id, v.proof.id)).for("update");
    if (!p || p.submittedAt) return { error: "Seçiminiz gönderildi, artık değiştirilemez. Değişiklik için fotoğrafçınıza yazın." };
    const picked = and(eq(s.photoProofItems.proofId, p.id), eq(s.photoProofItems.kind, "photo"), eq(s.photoProofItems.picked, true));
    if (on) {
      const n = await tx.$count(s.photoProofItems, and(picked, sql`${s.photoProofItems.id} <> ${itemId}`));
      if (n >= p.maxPicks) return { error: `En fazla ${p.maxPicks} fotoğraf seçebilirsiniz. Yeni seçim için birini çıkarın.` };
    }
    const [row] = await tx.update(s.photoProofItems).set({ picked: on === true }).where(and(eq(s.photoProofItems.id, itemId), eq(s.photoProofItems.proofId, p.id), eq(s.photoProofItems.kind, "photo"))).returning({ id: s.photoProofItems.id });
    if (!row) return { error: "Fotoğraf bulunamadı." };
    return { picked: await tx.$count(s.photoProofItems, picked) };
  });
}

async function tellFirm(businessId: string, reservationId: string, title: string, body: string) {
  const ms = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
  for (const m of ms) await notify(m.userId, { type: "photo_proof", title, body, link: `/isletme/rezervasyonlar/${reservationId}/secim` }).catch(() => undefined);
}

export async function submitPicks(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await visitor(fd.get("token"));
  if ("error" in v) return { error: v.error };
  const note = z.string().trim().max(1000, "Not en fazla 1000 karakter olabilir.").safeParse(fd.get("note") ?? "");
  if (!note.success) return { error: note.error.issues[0].message };
  const r = await db.transaction(async (tx) => {
    const [p] = await tx.select().from(s.photoProofs).where(eq(s.photoProofs.id, v.proof.id)).for("update");
    if (!p || p.submittedAt) return { error: "Seçiminiz zaten gönderildi." };
    const n = await tx.$count(s.photoProofItems, and(eq(s.photoProofItems.proofId, p.id), eq(s.photoProofItems.kind, "photo"), eq(s.photoProofItems.picked, true)));
    if (!n) return { error: "Önce en az bir fotoğraf seçin." };
    await tx.update(s.photoProofs).set({ submittedAt: new Date(), pickNote: note.data || null }).where(eq(s.photoProofs.id, p.id));
    await markStep(tx, p, "secim", true);
    return { n };
  });
  if ("error" in r) return { error: r.error };
  await tellFirm(v.proof.businessId, v.proof.reservationId, `Albüm fotoğrafları seçildi: ${v.title}`, `Müşteriniz ${r.n} fotoğraf seçti.${note.data ? ` Notu: ${note.data}` : ""}`);
  revalidatePath(`/secim/${v.proof.token}`);
  return { ok: true, message: "Seçiminiz fotoğrafçınıza iletildi." };
}

export async function decideAlbum(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await visitor(fd.get("token"));
  if ("error" in v) return { error: v.error };
  const p = z.object({ decision: z.enum(["approved", "changes"]), note: z.string().trim().max(1000) }).safeParse({ decision: fd.get("decision"), note: fd.get("note") ?? "" });
  if (!p.success) return { error: "İşlem yapılamadı, sayfayı yenileyip yeniden deneyin." };
  const { decision, note } = p.data;
  if (decision === "changes" && note.length < 3) return { fieldErrors: { note: "Değişmesini istediğiniz yeri yazın." } };
  const ok = await db.transaction(async (tx) => {
    const [row] = await tx
      .update(s.photoProofs)
      .set({ albumStatus: decision, albumNote: note || null, albumDecidedAt: new Date() })
      .where(and(eq(s.photoProofs.id, v.proof.id), eq(s.photoProofs.albumStatus, "waiting")))
      .returning({ id: s.photoProofs.id });
    if (row && decision === "approved") await markStep(tx, v.proof, "onay", true);
    return !!row;
  });
  if (!ok) return { error: "Yanıtınız zaten alındı. Sayfayı yenileyin." };
  const what = (await professionOf(v)).key === "fotograf" ? "Albüm" : "Tasarım";
  await tellFirm(v.proof.businessId, v.proof.reservationId, decision === "approved" ? `${what} onaylandı: ${v.title}` : `${what} için değişiklik istendi: ${v.title}`, note || (decision === "approved" ? "Müşteriniz tasarımı onayladı." : ""));
  revalidatePath(`/secim/${v.proof.token}`);
  return { ok: true, message: decision === "approved" ? "Onayınız iletildi." : "Değişiklik isteğiniz iletildi." };
}
