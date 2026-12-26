import Link from "next/link";
import { Card } from "@/components/ui/card";
import { buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { ClearSeatingButton, SeatingBoard } from "@/components/wedding/seating-board";
import { TABLE_SHAPES, summarizeSeating } from "@/lib/seating";
import { addTables, autoArrangeSeating, clearSeating, deleteTable, updateTable } from "@/server/actions/seating";
import { requireCouple } from "@/server/authz";
import { loadSeatingData } from "@/server/queries/seating";

export const metadata = { title: "Masa Planı" };

export default async function SeatingPage() {
  const base = await requireCouple("guests");
  const projectId = base.projectId!;
  const canEdit = base.role === "partner" || base.canEdit;
  const { tables, guests } = await loadSeatingData(projectId);
  const sum = summarizeSeating(tables, guests);

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Masa Planı</h1>
          <p className="mt-1 text-sm text-muted">Misafir listenizden masaları oluşturun; kapasite ve LCV yanıtları anında hesaplanır.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tables.length > 0 && <a href="/panel/salon-tasarimi/masa-listesi.csv" className={buttonClass("outline", "sm")}><Icon name="FileUp" className="size-4" />Mekân için masa listesi (CSV)</a>}
          <Link href="/panel/misafirler" className={buttonClass("soft", "sm")}><Icon name="Users" className="size-4" />Misafir listesi</Link>
        </div>
      </div>

      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        {[
          ["Masa", tables.length, "LayoutGrid"],
          ["Toplam kapasite", sum.capacity, "Armchair"],
          ["Yerleşen kişi", sum.seatedPeople, "CheckCircle2"],
          ["Yer bekleyen kişi", sum.unseatedPeople, "Hourglass"],
        ].map(([l, v, i]) => (
          <Card key={l as string} className="flex items-center gap-4 p-5">
            <Icon name={i as string} className="size-8 text-brand" />
            <div>
              <p className="text-sm text-muted">{l}</p>
              <p className="text-2xl font-bold text-ink">{v}</p>
            </div>
          </Card>
        ))}
      </div>

      {sum.overTables > 0 && (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm text-red-800" role="alert">
          <Icon name="TriangleAlert" className="mr-1.5 inline size-4" />
          {sum.overTables} masada kapasite aşıldı. Misafirleri başka masaya taşıyın veya masa kapasitesini artırın.
        </p>
      )}
      {sum.capacity > 0 && sum.capacity < sum.seatedPeople + sum.unseatedPeople && (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900">
          Toplam kapasite ({sum.capacity}) gelecek misafir sayısından ({sum.seatedPeople + sum.unseatedPeople}) az. Yanıt vermeyen misafirler davet edilen kişi sayısıyla hesaplanır.
        </p>
      )}

      {canEdit && (
        <Card className="p-5">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end">
            <ActionForm action={addTables} className="grid gap-3 sm:grid-cols-5 sm:items-end">
              <Field label="Masa türü" name="shape">
                <Select name="shape" defaultValue="round">
                  {Object.entries(TABLE_SHAPES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </Select>
              </Field>
              <Field label="Kişi / masa" name="capacity"><Input name="capacity" type="number" min={1} max={60} defaultValue={10} /></Field>
              <Field label="Adet" name="count"><Input name="count" type="number" min={1} max={50} defaultValue={1} /></Field>
              <Field label="Ad (tek masa için)" name="name"><Input name="name" placeholder="Otomatik: Masa 1…" maxLength={40} /></Field>
              <SubmitButton pendingText="Ekleniyor…"><Icon name="Plus" className="size-4" />Masa ekle</SubmitButton>
              <div className="sm:col-span-5"><FormAlert /></div>
            </ActionForm>
            {tables.length > 0 && (
              <div className="flex flex-col items-start gap-2">
                <ActionForm action={autoArrangeSeating} className="space-y-2">
                  <SubmitButton variant="soft" pendingText="Yerleştiriliyor…"><Icon name="Sparkles" className="size-4" />Otomatik yerleştir</SubmitButton>
                  <FormAlert />
                </ActionForm>
                <form action={clearSeating}><ClearSeatingButton /></form>
              </div>
            )}
          </div>
          <p className="mt-3 text-xs text-muted">Otomatik yerleştirme yalnızca yerleşmemiş misafirleri, aynı taraf ve gruptakiler bir arada kalacak şekilde boş masalara dağıtır; bir haneyi bölmez ve gelin-damat masasına kimseyi oturtmaz.</p>
        </Card>
      )}

      {tables.length === 0 ? (
        <Card><EmptyState icon="LayoutGrid" title="Henüz masa yok" text={guests.length ? "Yukarıdan masa türünü ve sayısını seçerek başlayın." : "Önce misafir listenizi oluşturun, sonra masaları ekleyin."} /></Card>
      ) : (
        <SeatingBoard tables={sum.tables} unseated={sum.unseated} canEdit={canEdit} />
      )}

      {canEdit && tables.length > 0 && (
        <details className="rounded-2xl border border-line bg-white p-5">
          <summary className="cursor-pointer font-semibold text-ink">Masaları düzenle</summary>
          <ul className="mt-4 divide-y divide-line">
            {sum.tables.map((t) => (
              <li key={t.id} className="flex flex-wrap items-end gap-3 py-3">
                <ActionForm action={updateTable} className="flex flex-wrap items-end gap-3">
                  <input type="hidden" name="id" value={t.id} />
                  <Field label="Ad" name="name"><Input name="name" defaultValue={t.name} maxLength={40} required /></Field>
                  <Field label="Kapasite" name="capacity"><Input name="capacity" type="number" min={1} max={60} defaultValue={t.capacity} className="w-24" /></Field>
                  <SubmitButton variant="outline" size="sm">Kaydet</SubmitButton>
                  <FormAlert />
                </ActionForm>
                <form action={deleteTable}>
                  <input type="hidden" name="id" value={t.id} />
                  <button className="inline-flex h-8 items-center gap-1 rounded-full px-3 text-sm text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${t.name} masasını sil`}>
                    <Icon name="Trash2" className="size-4" />Sil
                  </button>
                </form>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
