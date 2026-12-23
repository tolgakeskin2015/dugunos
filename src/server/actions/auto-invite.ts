"use server";
import { revalidatePath } from "next/cache";
import { and, inArray, isNull } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { AUTO_INVITE_KEY, AUTO_INVITE_MAX_DAILY, companyReady, isMersis, parseIysResult } from "@/lib/auto-invite";
import { decodeText, parseDelimited, parseXlsx } from "@/lib/import-sheet";
import { AuthzError, assertAdmin } from "@/server/authz";
import { applyIysResult } from "@/server/auto-invite";

const PERM = "admin.businesses.manage" as const;
const done = () => revalidatePath("/yonetim/otomatik/tanitim");
function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}

const schema = z
  .object({
    daily: z.coerce.number().int().min(1, "En az 1 olmalı.").max(AUTO_INVITE_MAX_DAILY, `Günde en fazla ${AUTO_INVITE_MAX_DAILY} davet gönderilebilir.`),
    from: z.coerce.number().int().min(8).max(19),
    to: z.coerce.number().int().min(9).max(20),
    title: z.string().trim().max(200),
    mersis: z.string().trim().transform((v) => v.replace(/\s/g, "")).refine((v) => !v || isMersis(v), "MERSİS numarası 16 rakamdır."),
  })
  .refine((d) => d.to > d.from, { path: ["to"], message: "Bitiş, başlangıçtan sonra olmalı." });

export async function saveAutoInviteSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const p = schema.safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { title, mersis, ...rest } = p.data;
    const sender = { title, mersis };
    const enabled = fd.get("enabled") === "on";
    if (enabled && !companyReady(sender)) return { error: "Otomatik gönderimi açmak için şirket unvanını ve 16 haneli MERSİS numarasını girin. Mevzuat bu bilgilerin davette yazmasını istiyor." };
    const value = { enabled, ...rest, sender, ownerId: viewer.id };
    await db.insert(s.siteContent).values({ key: AUTO_INVITE_KEY, value, updatedBy: viewer.id }).onConflictDoUpdate({ target: s.siteContent.key, set: { value, updatedBy: viewer.id, updatedAt: new Date() } });
    await audit({ actorUserId: viewer.id, action: "vendor_invite.auto_settings", entityType: "site_content", entityId: null, metadata: { enabled, ...rest } });
    done();
    return { ok: true, message: enabled ? "Kaydedildi. İYS denetiminden geçen firmalara hafta içi sırayla davet gidecek." : "Kaydedildi. Otomatik gönderim kapalı." };
  } catch (e) {
    return fail(e);
  }
}

/** İYS'den indirilen CSV ya da Excel listesini davetlere işler. */
export async function importIysResult(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const file = fd.get("file");
    if (!(file instanceof File) || !file.size) return { fieldErrors: { file: "İYS'den indirdiğiniz dosyayı seçin." } };
    if (file.size > 5_000_000) return { fieldErrors: { file: "Dosya en fazla 5 MB olabilir." } };
    const buf = new Uint8Array(await file.arrayBuffer());
    let table: string[][];
    try {
      table = buf[0] === 0x50 && buf[1] === 0x4b ? await parseXlsx(buf) : parseDelimited(decodeText(buf));
    } catch {
      return { error: "Dosya okunamadı. CSV ya da Excel (.xlsx) olarak yeniden indirin." };
    }
    const { rows, ignored } = parseIysResult(table);
    if (!rows.length) return { error: "Dosyada e-posta adresi ile ONAY ya da RET bilgisi birlikte bulunamadı. İYS'den izin listesini durum sütunuyla indirin." };
    const n = await applyIysResult(rows);
    await audit({ actorUserId: viewer.id, action: "vendor_invite.iys_import", entityType: "vendor_invite", metadata: { ...n, ignored } });
    done();
    const extra = [rows.length - n.onay - n.ret > 0 ? "Dosyadaki bazı adresler davet listesinde yok, atlandı." : "", ignored ? `${ignored} satırda geçerli tacir onayı ya da ret bilgisi yok, atlandı.` : ""].filter(Boolean).join(" ");
    return { ok: true, message: `${n.onay} davet İYS onaylı, ${n.ret} davet ret olarak işlendi. ${extra}`.trim() };
  } catch (e) {
    return fail(e);
  }
}

/** Ekranda listelenen retler İYS'ye işlendi. Sonradan gelen yeni retler işaretlenmez. */
export async function markOptoutsReported(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin(PERM);
    const ids = z.array(z.string().uuid()).min(1).max(5000).safeParse(String(fd.get("ids") ?? "").split(","));
    if (!ids.success) return { error: "Bildirilecek ret yok." };
    const o = s.marketingOptouts;
    const rows = await db.update(o).set({ iysReportedAt: new Date() }).where(and(inArray(o.id, ids.data), isNull(o.iysReportedAt))).returning({ id: o.id });
    await audit({ actorUserId: viewer.id, action: "vendor_invite.iys_reported", entityType: "vendor_invite", metadata: { count: rows.length } });
    done();
    return { ok: true, message: `${rows.length} ret bildirildi olarak işaretlendi.` };
  } catch (e) {
    return fail(e);
  }
}
