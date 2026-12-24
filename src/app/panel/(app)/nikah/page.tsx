import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { AppointmentsBoard } from "@/components/couple-tools/appointments";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { NIKAH_DOCS, NIKAH_KINDS, NIKAH_STEPS, nikahWarnings } from "@/lib/couple-tools";
import { todayISO } from "@/lib/dates";
import { setNikahDoc } from "@/server/actions/couple-tools";
import { requireCouple } from "@/server/authz";
import { getProject } from "@/server/queries/couple";

export const metadata = { title: "Nikâh İşlemleri" };

export default async function NikahPage() {
  const base = await requireCouple("documents");
  const ctx = { ...base, projectId: base.projectId! };
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const today = todayISO();
  const [{ project }, rows, [docRow]] = await Promise.all([
    getProject(ctx),
    db.select().from(s.coupleAppointments).where(and(eq(s.coupleAppointments.projectId, ctx.projectId), eq(s.coupleAppointments.area, "nikah"))).orderBy(asc(s.coupleAppointments.date), asc(s.coupleAppointments.time)),
    db.select().from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, ctx.projectId), eq(s.coupleToolData.key, "nikah_docs"))),
  ]);
  const docs = (docRow?.data ?? {}) as Record<string, string>;
  const doneCount = NIKAH_DOCS.filter((d) => docs[d.key] === "done" || docs[d.key] === "na").length;
  const warnings = nikahWarnings(rows, today);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Nikâh İşlemleri</h1>
        <p className="mt-1 text-sm text-muted">Evlenme başvurusu için gereken belgeleri işaretleyin, sağlık raporu, başvuru ve nikâh randevularınızı ekleyin; telefon takviminize hatırlatmalı olarak aktarın. Ücretsizdir.</p>
      </div>

      {warnings.length > 0 && (
        <div className="space-y-2">
          {warnings.map((w) => (
            <p key={w} className="flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900"><Icon name="TriangleAlert" className="mt-0.5 size-4 shrink-0" />{w}</p>
          ))}
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <Card className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Files" className="size-5 text-brand" />Başvuru belgeleri</h2>
            <span className="text-sm font-semibold text-brand">{doneCount}/{NIKAH_DOCS.length} hazır</span>
          </div>
          <ul className="mt-4 divide-y divide-line">
            {NIKAH_DOCS.map((d) => {
              const v = docs[d.key] ?? "todo";
              return (
                <li key={d.key} className="flex flex-wrap items-start gap-x-3 gap-y-2 py-3 sm:flex-nowrap">
                  <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2 ${v === "done" ? "border-success bg-success text-white" : v === "na" ? "border-stone-300 bg-stone-100 text-stone-500" : "border-line"}`}>
                    {v === "done" && <Icon name="Check" className="size-3.5" strokeWidth={3} />}
                    {v === "na" && <Icon name="X" className="size-3.5" strokeWidth={3} />}
                  </span>
                  <div className="min-w-0 basis-[calc(100%-2.5rem)] sm:flex-1 sm:basis-auto">
                    <p className={`font-medium ${v === "na" ? "text-muted" : "text-ink"}`}>{d.label}</p>
                    <p className="text-xs text-muted">{d.detail}</p>
                  </div>
                  {canEdit && (
                    <div className="flex shrink-0 gap-1 pl-9 sm:pl-0">
                      {(v === "done" ? [["todo", "Geri al"]] : v === "na" ? [["todo", "Geri al"]] : [["done", "Hazır"], ["na", "Bana gerekmiyor"]]).map(([val, label]) => (
                        <form key={val} action={setNikahDoc}>
                          <input type="hidden" name="key" value={d.key} />
                          <input type="hidden" name="value" value={val} />
                          <button className={`rounded-full px-3 py-1 text-xs font-semibold ${val === "done" ? "bg-powder-50 text-brand hover:bg-powder" : "text-muted hover:bg-stone-100"}`}>{label}</button>
                        </form>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-3 rounded-xl bg-ivory px-3 py-2 text-xs text-ink/75">
            Liste Evlendirme Yönetmeliği ve belediye evlendirme dairelerinin duyurularına göre hazırlandı. Fotoğraf adedi ve bazı ayrıntılar belediyeden belediyeye değişebilir; başvurmadan önce evlendirme dairenizi arayarak teyit edin.
          </p>
        </Card>
        <Card className="p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Route" className="size-5 text-brand" />Adım adım</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-ink/85">
            {NIKAH_STEPS.map((st) => <li key={st}>{st}</li>)}
          </ol>
          <p className="mt-3 text-xs text-muted">Başvuru dosyası 6 ay geçerlidir; bu sürede nikâh kıyılmazsa dosya iptal edilir.</p>
        </Card>
      </div>

      <AppointmentsBoard
        area="nikah"
        rows={rows}
        kinds={NIKAH_KINDS}
        weddingDate={project.weddingDate}
        today={today}
        canEdit={canEdit}
        icsHref="/panel/randevu-takvimi/nikah"
        suggestionNote="Tarihler düğün tarihinize göre önerilir; evlendirme dairesinin size verdiği randevuya göre düzenleyin."
      />
    </div>
  );
}
