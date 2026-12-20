import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { buildAppointmentsIcs } from "@/lib/couple-tools";
import { AuthzError, assertCouple } from "@/server/authz";

const AREAS = { nikah: { scope: "documents", name: "Nikâh işlemleri", file: "nikah-randevulari.ics" }, prova: { scope: "tasks", name: "Prova takvimi", file: "prova-takvimi.ics" } } as const;

/** Çiftin nikâh veya prova randevularını hatırlatmalı takvim dosyası olarak indirir (yalnızca giriş yapmış ve yetkili üye). */
export async function GET(_: Request, { params }: { params: Promise<{ alan: string }> }) {
  const { alan } = await params;
  const cfg = AREAS[alan as keyof typeof AREAS];
  if (!cfg) return new Response("Bulunamadı", { status: 404 });
  try {
    const ctx = await assertCouple(cfg.scope);
    const rows = await db
      .select()
      .from(s.coupleAppointments)
      .where(and(eq(s.coupleAppointments.projectId, ctx.projectId), eq(s.coupleAppointments.area, alan), eq(s.coupleAppointments.done, false)))
      .orderBy(asc(s.coupleAppointments.date));
    const ics = buildAppointmentsIcs(rows, { calName: `${cfg.name} · DüğünOS` });
    return new Response(ics, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": `attachment; filename="${cfg.file}"`, "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
  } catch (e) {
    if (e instanceof AuthzError) return new Response("Yetkiniz yok", { status: 403 });
    throw e;
  }
}
