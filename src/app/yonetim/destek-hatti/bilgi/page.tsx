import { desc } from "drizzle-orm";
import { DESK, DeskHeader } from "@/components/support/desk-header";
import { Badge } from "@/components/ui/badge";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { SUPPORT_ENTRIES, SUPPORT_TOPICS } from "@/content/destek";
import { db } from "@/db";
import { supportEntries } from "@/db/schema";
import { deleteSupportEntry, saveSupportEntry } from "@/server/actions/support-desk";
import { requireAdmin } from "@/server/authz";
import { waitingChatCount } from "@/server/support/chat";

export const metadata = { title: "Bilgi bankası | Destek Hattı" };
export const dynamic = "force-dynamic";
const GROUPS = [{ key: "genel", label: "Genel" }, ...SUPPORT_TOPICS];

export default async function KnowledgePage() {
  await requireAdmin("admin.support.manage");
  const rows = await db.select().from(supportEntries).orderBy(desc(supportEntries.createdAt));
  return (
    <div className="mx-auto max-w-[1000px] space-y-5">
      <DeskHeader active={`${DESK}/bilgi`} waiting={await waitingChatCount()} />
      <Card>
        <CardHeader title="Asistana öğrettikleriniz" icon="GraduationCap" />
        <div className="space-y-4 px-5 pb-5">
          <p className="text-sm text-muted">Buraya eklediğiniz soru ve yanıtları asistan hemen kullanmaya başlar. E-posta taslaklarında da bunlara bakar.</p>
          <ActionForm action={saveSupportEntry} resetOnSuccess keepValues={false} className="space-y-3 rounded-2xl bg-ivory p-4">
            <Field label="Soru" name="soru"><Input name="soru" maxLength={300} placeholder="Müşterinin soracağı şekilde yazın" /></Field>
            <Field label="Yanıt" name="cevap"><Textarea name="cevap" rows={3} maxLength={1500} /></Field>
            <FormAlert />
            <SubmitButton size="sm">Ekle</SubmitButton>
          </ActionForm>
          {rows.map((r) => (
            <details key={r.id} className="rounded-2xl border border-line">
              <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">{r.question} {!r.isActive && <Badge tone="neutral">Kapalı</Badge>}</summary>
              <div className="space-y-3 border-t border-line p-4">
                <ActionForm action={saveSupportEntry} keepValues className="space-y-3">
                  <input type="hidden" name="id" value={r.id} />
                  <Field label="Soru" name="soru"><Input id={`s-${r.id}`} name="soru" defaultValue={r.question} maxLength={300} /></Field>
                  <Field label="Yanıt" name="cevap"><Textarea id={`c-${r.id}`} name="cevap" rows={4} defaultValue={r.answer} maxLength={1500} /></Field>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="acik" defaultChecked={r.isActive} className="size-4 accent-brand" /> Asistan kullansın</label>
                  <FormAlert />
                  <SubmitButton size="sm">Kaydet</SubmitButton>
                </ActionForm>
                <form action={deleteSupportEntry}><input type="hidden" name="id" value={r.id} /><ConfirmButton question="Yanıt silinsin mi?" className="flex items-center gap-1.5 text-[13px] font-semibold text-red-700 hover:underline"><Icon name="Trash2" className="size-4" /> Sil</ConfirmButton></form>
              </div>
            </details>
          ))}
        </div>
      </Card>
      <Card>
        <CardHeader title={`Hazır bilgiler (${SUPPORT_ENTRIES.length})`} icon="Lightbulb" />
        <div className="space-y-5 px-5 pb-5">
          <p className="text-sm text-muted">Sitenin özelliklerine göre yazılmış yanıtlar. Asistan bunların yanında rehber yazılarına ve firma aramasına da bakar.</p>
          {GROUPS.map((g) => (
            <section key={g.key} className="space-y-2">
              <h3 className="text-sm font-semibold text-plum">{g.label}</h3>
              {SUPPORT_ENTRIES.filter((e) => e.konu === g.key).map((e) => (
                <details key={e.id} className="rounded-xl border border-line px-4 py-2.5 text-sm">
                  <summary className="cursor-pointer font-medium">{e.soru} {e.hazir && <Badge>Hazır soru düğmesi</Badge>}</summary>
                  <p className="mt-2 leading-relaxed text-ink/85">{e.cevap}</p>
                </details>
              ))}
            </section>
          ))}
        </div>
      </Card>
    </div>
  );
}
