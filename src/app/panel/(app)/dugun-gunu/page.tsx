import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { CopyButton } from "@/components/wedding/copy-button";
import { DayTimeline } from "@/components/wedding/day-timeline";
import { formatDate } from "@/lib/dates";
import { findOverlaps } from "@/lib/day-plan";
import { env } from "@/lib/env";
import { whatsappShareUrl } from "@/lib/wedding-site";
import { applyStarterPlan, deleteDayItem, saveDayItem, setDayPlanSharing } from "@/server/actions/day-plan";
import { requireCouple } from "@/server/authz";
import { listDayPlan } from "@/server/queries/day-plan";
import { eligibleVendors } from "@/server/queries/real-weddings";

export const metadata = { title: "Düğün Günüm" };

export default async function WeddingDayPage({ searchParams }: { searchParams: Promise<{ duzenle?: string }> }) {
  const ctx = await requireCouple("wedding_day");
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const { duzenle } = await searchParams;
  const [[project], items, vendors] = await Promise.all([
    db.select({ date: s.weddingProjects.weddingDate, time: s.weddingProjects.weddingTime, key: s.weddingProjects.dayPlanKey }).from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId!)),
    listDayPlan(ctx.projectId!),
    eligibleVendors(ctx.coupleId),
  ]);
  const editing = items.find((i) => i.id === duzenle);
  const overlaps = findOverlaps(items);
  const shareUrl = project?.key ? `${env.APP_URL}/akis/${project.key}` : null;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Düğün Günüm</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Günün akışını saat saat planlayın, her adıma bir sorumlu ve rezervasyonlu firmanızı atayın. Bağlantıyı paylaştığınız firmalar ve yakınlarınız akışı telefonlarından görür; firmalar kendi görevlerini panellerinde de görür.
          {project?.date && <> Düğün tarihi: <span className="font-medium text-ink">{formatDate(project.date)}{project.time ? ` · ${project.time}` : ""}</span>.</>}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {canEdit && items.length > 0 && <a href="#madde" className={`${buttonClass("primary", "sm")} lg:hidden`}><Icon name="Plus" className="size-4" /> Madde ekle</a>}
        {items.length > 0 && <a href="/panel/dugun-gunu-yazdir" target="_blank" className={buttonClass("soft", "sm")}><Icon name="FileText" className="size-4" /> Yazdır / PDF</a>}
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <Card className="p-5">
          {items.length === 0 ? (
            <EmptyState
              icon="CalendarHeart"
              title="Akış henüz boş"
              text="Sıfırdan başlayabilir ya da tören saatinize göre hazırlanmış örnek akışı ekleyip düzenleyebilirsiniz."
              action={canEdit ? <form action={applyStarterPlan}><button className={buttonClass("primary", "sm")}>Örnek akışla başla</button></form> : undefined}
            />
          ) : (
            <DayTimeline
              items={items}
              weddingDate={project?.date ?? null}
              highlight={overlaps}
              actions={canEdit ? (i) => (
                <div className="flex items-center gap-1">
                  <Link href={`/panel/dugun-gunu?duzenle=${i.id}#madde`} className="rounded-full p-1.5 text-muted hover:bg-powder-50 hover:text-brand" aria-label={`${i.title} düzenle`}><Icon name="Pencil" className="size-4" /></Link>
                  <form action={deleteDayItem}><input type="hidden" name="id" value={i.id} /><button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${i.title} sil`}><Icon name="Trash2" className="size-4" /></button></form>
                </div>
              ) : undefined}
            />
          )}
        </Card>
        <div className="space-y-5">
          {canEdit && (
            <Card id="madde">
              <CardHeader title={editing ? "Maddeyi düzenle" : "Akışa ekle"} icon={editing ? "Pencil" : "Plus"} />
              <ActionForm action={saveDayItem} resetOnSuccess={!editing} className="grid gap-3 px-5 pb-5" key={editing?.id ?? "yeni"}>
                {editing && <input type="hidden" name="id" value={editing.id} />}
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Başlangıç" name="startTime"><Input name="startTime" type="time" required defaultValue={editing?.startTime ?? ""} /></Field>
                  <Field label="Bitiş" name="endTime"><Input name="endTime" type="time" defaultValue={editing?.endTime ?? ""} /></Field>
                </div>
                <Field label="Ne yapılacak" name="title"><Input name="title" maxLength={160} required defaultValue={editing?.title ?? ""} placeholder="ör. Gelin arabası evden alır" /></Field>
                <Field label="Yer" name="location"><Input name="location" maxLength={200} defaultValue={editing?.location ?? ""} /></Field>
                <Field label="Sorumlu kişi" name="responsible"><Input name="responsible" maxLength={120} defaultValue={editing?.responsible ?? ""} placeholder="ör. Nedime Zeynep" /></Field>
                <Field label="Firma" name="businessId" hint={vendors.length ? "Onaylı rezervasyonunuz olan firmalar" : "Onaylı rezervasyonunuz olunca firmalarınızı atayabilirsiniz."}>
                  <Select name="businessId" defaultValue={editing?.businessId ?? ""} disabled={!vendors.length}><option value="">—</option>{vendors.map((v) => <option key={v.id} value={v.id}>{v.name} ({v.category})</option>)}</Select>
                </Field>
                <Field label="Gün (birden fazla günse)" name="day" hint="Boş bırakırsanız düğün günü sayılır."><Input name="day" type="date" defaultValue={editing?.day ?? ""} /></Field>
                <Field label="Not" name="notes" hint="Telefon ve adres bilgisi yazmayın; akış paylaşılabilir."><Textarea name="notes" rows={2} maxLength={500} defaultValue={editing?.notes ?? ""} /></Field>
                <div className="flex items-center gap-3">
                  <SubmitButton size="sm">{editing ? "Kaydet" : "Ekle"}</SubmitButton>
                  {editing && <Link href="/panel/dugun-gunu" className="text-sm text-muted hover:text-brand">Vazgeç</Link>}
                  <FormAlert />
                </div>
              </ActionForm>
            </Card>
          )}
          <Card className="p-5">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Share2" className="size-4 text-brand" /> Akışı paylaş</h2>
            {shareUrl ? (
              <div className="mt-2 space-y-3 text-sm">
                <p className="text-muted">Bağlantıya sahip olan herkes akışı görebilir (düzenleyemez). Misafir listesi ve hediye bilgileri bu sayfada yer almaz.</p>
                <p className="break-all rounded-lg bg-powder-50 p-2 font-mono text-xs">{shareUrl}</p>
                <div className="flex flex-wrap gap-2">
                  <CopyButton value={shareUrl} />
                  <a href={whatsappShareUrl(`Düğün günü akışımız: ${shareUrl}`)} target="_blank" rel="noopener noreferrer" className={buttonClass("soft", "sm")}>WhatsApp ile gönder</a>
                </div>
                {canEdit && (
                  <div className="flex gap-3 border-t border-line pt-3">
                    <form action={setDayPlanSharing}><input type="hidden" name="op" value="rotate" /><button className="text-xs font-medium text-muted hover:text-brand">Bağlantıyı yenile</button></form>
                    <form action={setDayPlanSharing}><input type="hidden" name="op" value="off" /><button className="text-xs font-medium text-muted hover:text-red-700">Paylaşımı kapat</button></form>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-2 space-y-3 text-sm text-muted">
                <p>Paylaşım kapalı. Açtığınızda firmalarınıza ve yakınlarınıza gönderebileceğiniz salt okunur bir bağlantı oluşur.</p>
                {canEdit && <form action={setDayPlanSharing}><input type="hidden" name="op" value="on" /><button className={buttonClass("soft", "sm")}>Paylaşım bağlantısı oluştur</button></form>}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
