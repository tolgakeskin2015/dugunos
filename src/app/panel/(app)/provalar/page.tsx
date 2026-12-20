import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { AppointmentsBoard } from "@/components/couple-tools/appointments";
import { Icon } from "@/components/ui/icon";
import { PROVA_KINDS } from "@/lib/couple-tools";
import { formatDate, todayISO } from "@/lib/dates";
import { requireCouple } from "@/server/authz";
import { getProject } from "@/server/queries/couple";

export const metadata = { title: "Prova Takvimi" };

export default async function ProvaPage() {
  const base = await requireCouple("tasks");
  const ctx = { ...base, projectId: base.projectId! };
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const today = todayISO();
  const [{ project }, rows] = await Promise.all([
    getProject(ctx),
    db.select().from(s.coupleAppointments).where(and(eq(s.coupleAppointments.projectId, ctx.projectId), eq(s.coupleAppointments.area, "prova"))).orderBy(asc(s.coupleAppointments.date), asc(s.coupleAppointments.time)),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Prova Takvimi</h1>
        <p className="mt-1 text-sm text-muted">Gelinlik ve damatlık provaları, deneme makyajı ve saç provası gibi randevuları tek yerde toplayın. Hangisinin kimde olduğunu, nerede ve saat kaçta olduğunu görün; telefonunuza hatırlatmalı olarak ekleyin. Ücretsizdir.</p>
        {!project.weddingDate && (
          <p className="mt-3 flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900"><Icon name="Info" className="size-4" />Düğün tarihinizi girdiğinizde önerilen prova tarihleri ona göre hesaplanır.</p>
        )}
        {project.weddingDate && <p className="mt-2 text-sm text-ink/80">Düğün tarihi: <span className="font-semibold">{formatDate(project.weddingDate)}</span></p>}
      </div>
      <AppointmentsBoard
        area="prova"
        rows={rows}
        kinds={PROVA_KINDS}
        weddingDate={project.weddingDate}
        today={today}
        canEdit={canEdit}
        icsHref="/panel/randevu-takvimi/prova"
        suggestionNote="Önerilen zamanlar yaygın tavsiyelerdir; mağazanızın ve kuaförünüzün verdiği tarihlere göre düzenleyin."
      />
    </div>
  );
}
