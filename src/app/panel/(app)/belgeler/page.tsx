import Link from "next/link";
import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { FileInput } from "@/components/ui/file-input";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { COUPLE_DOC_TYPES, CONTRACT_STATUS } from "@/lib/contracts";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { approveContract, deleteCoupleDocument, uploadCoupleDocument } from "@/server/actions/contracts";
import { requireCouple } from "@/server/authz";
import { directUploadsEnabled } from "@/server/storage";

export const metadata = { title: "Belgeler & Sözleşmeler" };

export default async function CoupleDocumentsPage() {
  const ctx = await requireCouple("documents");
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const isPartner = ctx.role === "partner";
  const [contracts, docs] = await Promise.all([
    db
      .select({ c: s.contracts, business: s.businesses.displayName, slug: s.businesses.slug, resCode: s.reservations.code, startsAt: s.reservations.startsAt })
      .from(s.contracts)
      .innerJoin(s.businesses, eq(s.businesses.id, s.contracts.businessId))
      .leftJoin(s.reservations, eq(s.reservations.id, s.contracts.reservationId))
      .where(and(eq(s.contracts.coupleId, ctx.coupleId), inArray(s.contracts.status, ["sent", "approved_by_customer", "signed"])))
      .orderBy(desc(s.contracts.createdAt)),
    db.select().from(s.documents).where(and(eq(s.documents.coupleId, ctx.coupleId), isNull(s.documents.businessId))).orderBy(desc(s.documents.createdAt)),
  ]);
  const waiting = contracts.filter((x) => x.c.status === "sent");

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Belgeler & Sözleşmeler</h1>
        <p className="mt-1 text-sm text-muted">İşletmelerin size gönderdiği sözleşmeleri okuyup onaylayın; dışarıda imzaladığınız sözleşme, fatura ve garanti belgelerinizi tek yerde saklayın. Belgeleri yalnızca siz ve eşiniz görürsünüz.</p>
      </div>

      {waiting.length > 0 && (
        <p className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900"><Icon name="TriangleAlert" className="size-4 shrink-0" />{waiting.length} sözleşme onayınızı bekliyor.</p>
      )}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <Card>
            <CardHeader title={`İşletme sözleşmeleri (${contracts.length})`} icon="ScrollText" />
            {contracts.length === 0 ? (
              <EmptyState compact icon="ScrollText" title="Henüz gönderilen sözleşme yok" text="DüğünOS üzerinden rezervasyon yaptığınız işletme sözleşmesini yüklediğinde burada görünür ve size bildirim gelir." action={<Link href="/panel/rezervasyonlar" className="text-sm font-medium text-brand hover:underline">Rezervasyonlarım</Link>} />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {contracts.map(({ c, business, slug, resCode, startsAt }) => {
                  const st = CONTRACT_STATUS[c.status] ?? CONTRACT_STATUS.draft;
                  return (
                    <li key={c.id} className="space-y-3 py-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">{c.title} <Badge tone={st.tone}>{st.label}</Badge></p>
                          <p className="text-sm text-muted">
                            <Link href={`/firma/${slug}`} className="hover:text-brand">{business}</Link>
                            {resCode ? ` · ${resCode}` : ""}{startsAt ? ` · ${formatDate(startsAt)}` : ""} · {formatTRY(c.totalAmount)}
                          </p>
                          {c.customerApprovedAt && <p className="text-xs text-success">{formatDate(c.customerApprovedAt, { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })} tarihinde onayladınız.</p>}
                        </div>
                        {c.documentId && (
                          <a href={`/api/v1/media/${c.documentId}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-brand ring-1 ring-brand/30 hover:bg-brand-50"><Icon name="FileText" className="size-4" />Sözleşmeyi aç</a>
                        )}
                      </div>
                      {c.status === "sent" && isPartner && (
                        <ActionForm action={approveContract} className="space-y-2 rounded-xl bg-powder-50 p-3">
                          <input type="hidden" name="id" value={c.id} />
                          <label className="flex items-start gap-2 text-sm text-ink">
                            <input type="checkbox" name="confirm" className="mt-0.5 size-4 accent-[var(--color-brand)]" />
                            Sözleşmeyi okudum; kapsam, tutar ve iptal koşullarını kabul ediyorum.
                          </label>
                          <div className="flex flex-wrap items-center gap-3"><SubmitButton size="sm">Onaylıyorum</SubmitButton><FormAlert /></div>
                          <p className="text-xs text-muted">Bu onay e-imza yerine geçmez; hesabınızdan verilen onayın tarih ve saati kayda alınır. Anlaşamadığınız bir madde varsa onaylamadan önce işletmeye mesaj yazın.</p>
                        </ActionForm>
                      )}
                      {c.status === "sent" && !isPartner && <p className="text-xs text-muted">Sözleşmeyi yalnızca çiftin kendisi onaylayabilir.</p>}
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>

          <Card>
            <CardHeader title={`Belgelerim (${docs.length})`} icon="Files" />
            {docs.length === 0 ? (
              <EmptyState compact icon="FileUp" title="Henüz belge yüklemediniz" text="Kapora makbuzları, faturalar, garanti belgeleri ve dışarıda imzaladığınız sözleşmeler kaybolmasın; fotoğrafını ya da PDF'ini yükleyin." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {docs.map((d) => (
                  <li key={d.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                    <Icon name="FileText" className="size-5 text-brand" />
                    <a href={`/api/v1/media/${d.assetId}`} target="_blank" rel="noopener" className="min-w-0 flex-1 truncate font-medium text-ink hover:text-brand">{d.title}</a>
                    <Badge tone="neutral">{COUPLE_DOC_TYPES[d.docType as keyof typeof COUPLE_DOC_TYPES] ?? "Belge"}</Badge>
                    <span className="text-xs text-muted">{formatDate(d.createdAt, { day: "numeric", month: "short", year: "numeric" })}</span>
                    {canEdit && (
                      <form action={deleteCoupleDocument}>
                        <input type="hidden" name="id" value={d.id} />
                        <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${d.title} belgesini sil`}><Icon name="Trash2" className="size-4" /></button>
                      </form>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          {canEdit && (
            <Card>
              <CardHeader title="Belge yükle" icon="Upload" />
              <ActionForm action={uploadCoupleDocument} resetOnSuccess className="grid gap-3 px-5 pb-5">
                <FormAlert />
                <Field label="Belge türü" name="docType"><Select name="docType">{Object.entries(COUPLE_DOC_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                <Field label="Ad" name="title" hint="isteğe bağlı"><Input name="title" maxLength={200} placeholder="ör. Salon kapora makbuzu" /></Field>
                <Field label="Dosya" name="file" hint="PDF, JPG, PNG veya WEBP · en fazla 10 MB"><FileInput direct={directUploadsEnabled()} name="file" accept=".pdf,image/jpeg,image/png,image/webp" required /></Field>
                <SubmitButton pendingText="Yükleniyor…">Yükle</SubmitButton>
              </ActionForm>
            </Card>
          )}
          <Card className="p-5 text-sm">
            <p className="flex items-center gap-2 font-semibold text-ink"><Icon name="ShieldCheck" className="size-5 text-brand" />Sözleşme öncesi kontrol</p>
            <ul className="mt-2 space-y-1.5 text-muted">
              {["Tarih, saat ve mekân açıkça yazılı mı?", "Toplam tutar, kapora ve kalan ödeme tarihleri net mi?", "Fiyata dahil olan ve olmayan hizmetler tek tek sayılmış mı?", "İptal ve tarih değişikliğinde kaporanın ne olacağı yazıyor mu?", "Mücbir sebep (afet, salgın vb.) durumu düzenlenmiş mi?"].map((x) => (
                <li key={x} className="flex gap-2"><Icon name="Check" className="mt-0.5 size-4 shrink-0 text-brand" />{x}</li>
              ))}
            </ul>
            <Link href="/rehber/dugun-sozlesmesi-nelere-dikkat" className="mt-3 inline-flex items-center gap-1 font-medium text-brand hover:underline">Sözleşme rehberini okuyun <Icon name="ArrowRight" className="size-3.5" /></Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
