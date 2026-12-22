import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { DealSummary } from "@/components/business/deal-summary";
import { RowsEditor } from "@/components/business/rows-editor";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { formatDate, formatTime } from "@/lib/dates";
import { editorColumns } from "@/lib/editor-columns";
import { MAX_ROWS, getJobSheet, perGuestFromSettings, sheetRows, sheetText } from "@/lib/job-sheets";
import { saveJobSheet, savePerGuest } from "@/server/actions/job-sheets";
import { requireBusiness } from "@/server/authz";
import { getSheet, isoDay, staffNames } from "@/server/queries/job-sheets";
import { professionOf } from "@/server/queries/profession";

export const metadata = { title: "İş föyü" };

export default async function SheetPage({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "staff"]);
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const profession = (await professionOf(ctx.business)).key;
  const sheet = getJobSheet(profession);
  if (!sheet) notFound();
  const [staff, [r], row] = await Promise.all([
    staffNames(ctx.businessId),
    db.select({ title: s.reservations.title, startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt, guestCount: s.reservations.guestCount }).from(s.reservations).where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId))),
    getSheet(ctx.businessId, id),
  ]);
  if (!r) notFound();
  const data = row?.data ?? {};
  const perGuest = perGuestFromSettings(ctx.business.settings);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href={`/isletme/rezervasyonlar/${id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />{r.title}</Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-plum">{sheet.title}</h1>
          <p className="text-sm text-muted">{formatDate(r.startsAt)} · {formatTime(r.startsAt)}–{formatTime(r.endsAt)}{r.guestCount ? ` · ${r.guestCount} kişi` : ""}</p>
        </div>
        <Link href={`/isletme/rezervasyonlar/${id}/foy/yazdir`} className={buttonClass("outline", "sm")}><Icon name="FileText" className="size-4" />Çıktı al</Link>
      </div>
      <p className="text-sm text-muted">{sheet.text}</p>
      <ActionForm action={saveJobSheet} keepValues className="space-y-5">
        <input type="hidden" name="id" value={id} />
        {sheet.sections.map((x) => (
          <Card key={x.title}>
            <CardHeader title={x.title} icon={x.icon} />
            <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2">
              {x.fields.map((f) => (
                <Field key={f.key} label={f.label} name={f.key} hint={f.hint ?? (f.internal ? "çıktıda görünmez" : undefined)} className={f.type === "rows" || f.type === "textarea" ? "sm:col-span-2" : undefined}>
                  {f.type === "rows" ? (
                    <RowsEditor name={f.key} columns={editorColumns(f.columns!, staff, sheetRows(data, f.key))} initial={sheetRows(data, f.key)} max={MAX_ROWS} />
                  ) : f.type === "textarea" ? (
                    <Textarea name={f.key} rows={2} maxLength={2000} defaultValue={sheetText(data, f.key)} placeholder={f.placeholder} />
                  ) : f.type === "select" ? (
                    <Select name={f.key} defaultValue={sheetText(data, f.key)}><option value="">Seçilmedi</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</Select>
                  ) : (
                    <Input name={f.key} type={f.type === "date" ? "date" : "text"} inputMode={f.type === "number" ? "numeric" : f.type === "money" || f.type === "decimal" ? "decimal" : undefined} maxLength={300} defaultValue={sheetText(data, f.key)} placeholder={f.placeholder} />
                  )}
                </Field>
              ))}
            </div>
          </Card>
        ))}
        <DealSummary profession={profession} data={data} settings={ctx.business.settings} endDay={isoDay(r.endsAt)} />
        <div className="space-y-3"><FormAlert /><SubmitButton>{sheet.title}nü kaydet</SubmitButton></div>
      </ActionForm>
      {sheet.perGuest && (ctx.role === "owner" || ctx.role === "manager") && (
        <Card id="malzeme">
          <CardHeader title="Kişi başı malzeme listesi" icon="Boxes" />
          <ActionForm action={savePerGuest} keepValues className="space-y-3 px-5 pb-5">
            <p className="text-sm text-muted">Bir kişi için ne kadar gerektiğini bir kez yazın; her etkinliğin föyünde kişi sayısına göre toplam ihtiyaç hesaplanır. Liste bütün etkinliklerinizde ortaktır.</p>
            <RowsEditor name="perGuest" addLabel="Malzeme ekle" columns={[{ key: "name", label: "Malzeme", placeholder: "Ekmek", wide: true }, { key: "qty", label: "Kişi başı", placeholder: "1,5" }, { key: "unit", label: "Birim", type: "select", options: ["adet", "gram", "ml", "kg", "litre"] }]} initial={perGuest.map((p) => ({ name: p.name, qty: String(p.qty).replace(".", ","), unit: p.unit }))} />
            <FormAlert />
            <SubmitButton variant="outline" size="sm">Listeyi kaydet</SubmitButton>
          </ActionForm>
        </Card>
      )}
    </div>
  );
}
