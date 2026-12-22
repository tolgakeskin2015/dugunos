import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate, todayISO } from "@/lib/dates";
import { getJobSheet } from "@/lib/job-sheets";
import { freeOn } from "@/lib/materials";
import { loadMaterials, planMaterial, removeMaterial, returnMaterials } from "@/server/actions/materials";
import { requireBusiness } from "@/server/authz";
import { isoDay } from "@/server/queries/job-sheets";
import { activeStock, materialsOf, openHolds } from "@/server/queries/materials";
import { professionOf } from "@/server/queries/profession";

export const metadata = { title: "Malzeme listesi" };

export default async function MaterialsPage({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "staff"]);
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id) || !getJobSheet((await professionOf(ctx.business)).key)?.materials) notFound();
  const [r] = await db.select({ title: s.reservations.title, status: s.reservations.status, startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt }).from(s.reservations).where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId)));
  if (!r) notFound();
  const [rows, stock, holds] = await Promise.all([materialsOf(ctx.businessId, id), activeStock(ctx.businessId), openHolds(ctx.businessId)]);
  const today = todayISO();
  const from = isoDay(r.startsAt);
  const to = isoDay(r.endsAt);
  const free = new Map(stock.map((x) => [x.id, freeOn(x, holds, from, to, today, id)]));
  const waiting = rows.filter((x) => !x.m.loaded);
  const out = rows.filter((x) => x.m.loaded && !x.m.closedAt);
  const closed = rows.filter((x) => x.m.closedAt);
  const missing = waiting.filter((x) => (free.get(x.m.itemId)?.free ?? 0) < x.m.planned);
  const open = r.status !== "cancelled";

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link href={`/isletme/rezervasyonlar/${id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />{r.title}</Link>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold text-plum">Malzeme listesi</h1>
          <p className="text-sm text-muted">{formatDate(r.startsAt)} · Götürülecek malzemeyi ayırın, çıkışta yükleyin, dönüşte sayın.</p>
        </div>
        {rows.length > 0 && <Link href={`/isletme/rezervasyonlar/${id}/foy/yazdir`} className={buttonClass("outline", "sm")}><Icon name="FileText" className="size-4" />Çıktı al</Link>}
      </div>
      {stock.length === 0 ? (
        <Card><EmptyState icon="Boxes" title="Önce malzemenizi ekleyin" text="Sandalye, şamdan, fon, hoparlör gibi malzemenizi ve kaç adet olduğunu bir kez yazın. Sonra her iş için buradan ayırırsınız." action={<Link href="/isletme/stok#yeni" className={buttonClass("primary", "sm")}>Malzeme ekle</Link>} /></Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 space-y-5">
            <Card>
              <CardHeader title={`Götürülecekler (${waiting.length})`} icon="ClipboardList" />
              {waiting.length === 0 ? (
                <EmptyState compact icon="Boxes" title={rows.length ? "Bekleyen malzeme yok" : "Liste boş"} text={rows.length ? "Listedeki her şey yüklendi." : "Formdan malzeme seçip miktarını yazın. Aynı gün başka işte olanlar hesaba katılır."} />
              ) : (
                <div className="space-y-4 px-5 pb-5">
                  {missing.length > 0 && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{missing.length} kalem bu tarihte yetmiyor. Miktarı azaltın ya da dışarıdan kiralayın.</p>}
                  <ul className="divide-y divide-line">
                    {waiting.map((x) => {
                      const f = free.get(x.m.itemId);
                      const lack = x.m.planned - (f?.free ?? 0);
                      return (
                        <li key={x.m.id} className="flex items-center gap-3 py-3 text-sm">
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold text-ink">{x.item}</span>
                            <span className="block text-xs text-muted">Bu tarihte boş: {Math.max(0, f?.free ?? 0)} {x.unit}{f?.busy.length ? ` · ${f.busy.map((b) => `${Math.max(b.planned, b.loaded)} ${x.unit} başka işte`).slice(0, 3).join(", ")}` : ""}</span>
                          </span>
                          {lack > 0 ? <Badge tone="danger">{lack} eksik</Badge> : <Badge tone="success">Yeterli</Badge>}
                          <span className="shrink-0 font-semibold">{x.m.planned} {x.unit}</span>
                          <form action={removeMaterial}><input type="hidden" name="id" value={x.m.id} /><button aria-label={`${x.item} kalemini listeden çıkar`} className="grid size-8 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700"><Icon name="Trash2" className="size-4" /></button></form>
                        </li>
                      );
                    })}
                  </ul>
                  {open && (
                    <ActionForm action={loadMaterials} className="space-y-3">
                      <input type="hidden" name="reservationId" value={id} />
                      <FormAlert />
                      <SubmitButton pendingText="Kaydediliyor…">Hepsi yüklendi, stoktan düş</SubmitButton>
                    </ActionForm>
                  )}
                </div>
              )}
            </Card>
            {out.length > 0 && (
              <Card id="donus">
                <CardHeader title={`Dönüşte sayılacaklar (${out.length})`} icon="Repeat" />
                <ActionForm action={returnMaterials} keepValues className="space-y-4 px-5 pb-5">
                  <input type="hidden" name="reservationId" value={id} />
                  <p className="text-sm text-muted">Sağlam dönen miktarı yazın. Eksik kalanlar kırık veya kayıp olarak kaydedilir, stoğa geri girmez.</p>
                  <ul className="divide-y divide-line rounded-2xl ring-1 ring-line">
                    {out.map((x) => (
                      <li key={x.m.id} className="grid grid-cols-[minmax(0,1fr)_7rem] items-end gap-3 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_7rem_minmax(0,1fr)]">
                        <span className="self-center text-sm"><span className="block font-semibold text-ink">{x.item}</span><span className="text-xs text-muted">{x.m.loaded} {x.unit} gitti</span></span>
                        <Field label="Sağlam dönen" name={`ret_${x.m.id}`}><Input name={`ret_${x.m.id}`} inputMode="numeric" defaultValue={x.m.loaded} required /></Field>
                        <Field label="Not" name={`note_${x.m.id}`} className="max-sm:col-span-2"><Input name={`note_${x.m.id}`} maxLength={200} placeholder="2 şamdan kırıldı" /></Field>
                      </li>
                    ))}
                  </ul>
                  <FormAlert />
                  <SubmitButton pendingText="Kaydediliyor…">Dönüşü kaydet</SubmitButton>
                </ActionForm>
              </Card>
            )}
            {closed.length > 0 && (
              <Card>
                <CardHeader title="Tamamlananlar" icon="CheckCircle2" />
                <ul className="divide-y divide-line px-5 pb-3 text-sm">
                  {closed.map((x) => {
                    const lost = x.m.returned === null ? 0 : x.m.loaded - x.m.returned;
                    return (
                      <li key={x.m.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
                        <span className="min-w-0 flex-1"><span className="block font-medium text-ink">{x.item}</span>{x.m.note && <span className="block text-xs text-muted">{x.m.note}</span>}</span>
                        <span className="text-xs text-muted">{x.m.returned === null ? `${x.m.loaded} ${x.unit} kullanıldı` : `${x.m.loaded} gitti, ${x.m.returned} döndü`}</span>
                        {lost > 0 && <Badge tone="danger">{lost} kırık/eksik</Badge>}
                      </li>
                    );
                  })}
                </ul>
              </Card>
            )}
          </div>
          {open && (
            <Card className="self-start">
              <CardHeader title="Malzeme ayır" icon="PlusCircle" />
              <ActionForm action={planMaterial} resetOnSuccess className="space-y-3 px-5 pb-5">
                <input type="hidden" name="reservationId" value={id} />
                <Field label="Malzeme" name="itemId"><Select name="itemId" defaultValue="" required><option value="">Seçin</option>{stock.map((x) => <option key={x.id} value={x.id}>{x.name} ({Math.max(0, free.get(x.id)!.free)} {x.unit} boş)</option>)}</Select></Field>
                <Field label="Miktar" name="planned"><Input name="planned" type="number" min={1} required /></Field>
                <FormAlert />
                <SubmitButton className="w-full">Listeye ekle</SubmitButton>
                <p className="text-xs text-muted">Listede olan bir malzemeyi yeniden eklerseniz miktarı değişir. Ekipman dönüşte sayılır, sarf malzemesi yüklenince kullanılmış sayılır.</p>
              </ActionForm>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
