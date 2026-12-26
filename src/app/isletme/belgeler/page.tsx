import Link from "next/link";
import { and, asc, desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import { FileInput } from "@/components/ui/file-input";
import { directUploadsEnabled } from "@/server/storage";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { CONTRACT_STATUS } from "@/lib/contracts";
import { formatTRY } from "@/lib/money";
import { createContract, setContractStatus } from "@/server/actions/contracts";
import { formatDate } from "@/lib/dates";
import { uploadBusinessDocument } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";
import { professionOf } from "@/server/queries/profession";
import { contractFor } from "@/lib/profession";
import { CONTRACT_PLACEHOLDERS, contractTemplateFromSettings } from "@/lib/venue";
import { saveContractTemplate } from "@/server/actions/venue";

export const metadata = { title: "Sözleşmeler & Belgeler" };
const TYPES = { faaliyet_belgesi: "İşletme / faaliyet belgesi", vergi_levhasi: "Vergi levhası", turizm_belgesi: "Turizm (TÜRSAB) belgesi", diger: "Diğer" } as const;
const REVIEW = { pending: { l: "İnceleniyor", t: "warning" }, accepted: { l: "Onaylandı", t: "success" }, rejected: { l: "Reddedildi", t: "neutral" } } as const;

export default async function DocumentsPage({ searchParams }: { searchParams: Promise<{ hata?: string }> }) {
  const ctx = await requireBusiness();
  const { hata } = await searchParams;
  const [docs, contracts, reservations] = await Promise.all([
    db.select().from(s.documents).where(eq(s.documents.businessId, ctx.businessId)).orderBy(desc(s.documents.createdAt)),
    db
      .select({ c: s.contracts, resTitle: s.reservations.title, resCode: s.reservations.code })
      .from(s.contracts)
      .leftJoin(s.reservations, eq(s.reservations.id, s.contracts.reservationId))
      .where(eq(s.contracts.businessId, ctx.businessId))
      .orderBy(desc(s.contracts.createdAt))
      .limit(100),
    db
      .select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt, coupleId: s.reservations.coupleId, totalAmount: s.reservations.totalAmount })
      .from(s.reservations)
      .where(and(eq(s.reservations.businessId, ctx.businessId), ne(s.reservations.status, "cancelled")))
      .orderBy(asc(s.reservations.startsAt))
      .limit(200),
  ]);
  const canUpload = ctx.role === "owner" || ctx.role === "manager";
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Sözleşmeler & Belgeler</h1>
      {hata && <p role="alert" className="rounded-xl bg-warning/10 px-4 py-3 text-sm text-ink">Kayıt sırasında bazı dosyalar yüklenemedi. Lütfen belgelerinizi aşağıdan tekrar yükleyin.</p>}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <Card>
            <CardHeader title={`Firma belgeleri (${docs.length})`} icon="Files" />
            {docs.length === 0 ? (
              <EmptyState icon="FileUp" title="Belge yüklenmemiş" text="Firma doğrulaması için işletme belgenizi ve vergi levhanızı yükleyin. Belgeler yalnızca sizin ve DüğünOS doğrulama ekibinin görebileceği şekilde saklanır." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {docs.map((d) => (
                  <li key={d.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                    <a href={`/api/v1/media/${d.assetId}`} target="_blank" rel="noopener" className="font-medium text-brand hover:underline">{d.title}</a>
                    <span className="text-muted">{TYPES[d.docType as keyof typeof TYPES] ?? d.docType}</span>
                    <span className="text-xs text-muted">{formatDate(d.createdAt)}</span>
                    <Badge className="ml-auto" tone={REVIEW[d.reviewStatus as keyof typeof REVIEW]?.t ?? "neutral"}>{REVIEW[d.reviewStatus as keyof typeof REVIEW]?.l ?? d.reviewStatus}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card id="sozlesmeler">
            <CardHeader title={`Müşteri sözleşmeleri (${contracts.length})`} icon="ScrollText" />
            {contracts.length === 0 ? (
              <EmptyState compact icon="ScrollText" title="Henüz sözleşme yok" text="Rezervasyona bağlı sözleşmenizi PDF veya fotoğraf olarak yükleyin; çift panelinden okuyup onaylar, onay tarihi kayda alınır." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {contracts.map(({ c, resTitle, resCode }) => {
                  const st = CONTRACT_STATUS[c.status] ?? CONTRACT_STATUS.draft;
                  return (
                    <li key={c.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                      <div className="min-w-0 flex-1 max-sm:basis-full">
                        <p className="flex flex-wrap items-center gap-2 font-medium text-ink">{c.title} <Badge tone={st.tone}>{st.label}</Badge></p>
                        <p className="text-xs text-muted">{resTitle ?? "—"}{resCode ? ` · ${resCode}` : ""} · {formatTRY(c.totalAmount)} · {formatDate(c.createdAt, { day: "numeric", month: "short", year: "numeric" })}{c.customerApprovedAt ? ` · onay ${formatDate(c.customerApprovedAt, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}` : ""}</p>
                      </div>
                      {c.documentId && <a href={`/api/v1/media/${c.documentId}`} target="_blank" rel="noopener" className="text-sm font-medium text-brand hover:underline">Dosya</a>}
                      {canUpload && c.status === "draft" && c.coupleId && (
                        <form action={setContractStatus}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="op" value="send" /><button className="rounded-full px-3 py-1 text-xs font-semibold text-brand ring-1 ring-brand/30 hover:bg-brand-50">Çifte gönder</button></form>
                      )}
                      {canUpload && (c.status === "draft" || c.status === "sent") && (
                        <form action={setContractStatus}><input type="hidden" name="id" value={c.id} /><input type="hidden" name="op" value="cancel" /><button className="rounded-full px-3 py-1 text-xs font-semibold text-muted hover:bg-stone-100">İptal et</button></form>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
            <p className="border-t border-line px-5 py-3 text-xs text-muted"><Icon name="Info" className="mr-1 inline size-3.5" />Çiftin panelden verdiği onay, hesabından yapılan bir kabul kaydıdır (tarih, saat ve IP kayda alınır); elektronik imza yerine geçmez. Islak imzalı nüshayı yine çiftle karşılıklı imzalayabilirsiniz.</p>
          </Card>
        </div>
        {canUpload && (
          <div className="space-y-5">
          <Card>
            <CardHeader title="Sözleşme yükle" icon="ScrollText" />
            {reservations.length === 0 ? (
              <p className="px-5 pb-5 text-sm text-muted">Sözleşme bir rezervasyona bağlanır. Önce <Link href="/isletme/takvim#yeni" className="text-brand hover:underline">rezervasyon oluşturun</Link>.</p>
            ) : (
              <ActionForm action={createContract} resetOnSuccess className="grid gap-3 px-5 pb-5">
                <FormAlert />
                <Field label="Rezervasyon" name="reservationId">
                  <Select name="reservationId">{reservations.map((r) => <option key={r.id} value={r.id}>{formatDate(r.startsAt, { day: "numeric", month: "short", year: "numeric" })} · {r.title}{r.coupleId ? "" : " (çift hesabı yok)"}</option>)}</Select>
                </Field>
                <Field label="Başlık" name="title"><Input name="title" maxLength={200} placeholder="ör. Düğün organizasyon sözleşmesi" required /></Field>
                <Field label="Sözleşme tutarı (₺)" name="totalAmount"><Input name="totalAmount" inputMode="decimal" placeholder="150.000" required /></Field>
                <Field label="Dosya" name="file" hint="PDF veya fotoğraf · en fazla 10 MB"><FileInput direct={directUploadsEnabled()} name="file" accept=".pdf,image/jpeg,image/png,image/webp" required /></Field>
                <label className="flex items-center gap-2 text-sm text-ink"><input type="checkbox" name="send" value="1" defaultChecked className="size-4 accent-[var(--color-brand)]" />Çiftin onayına hemen gönder</label>
                <SubmitButton pendingText="Yükleniyor…">Sözleşmeyi kaydet</SubmitButton>
              </ActionForm>
            )}
          </Card>
          <Card>
            <CardHeader title="Firma belgesi yükle" icon="Upload" />
            <ActionForm action={uploadBusinessDocument} resetOnSuccess className="grid gap-3 px-5 pb-5">
              <FormAlert />
              <Field label="Belge türü" name="docType"><Select name="docType">{Object.entries(TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Dosya" name="file" hint="PDF, JPG, PNG veya WEBP · en fazla 10 MB"><FileInput direct={directUploadsEnabled()} name="file" accept=".pdf,image/jpeg,image/png,image/webp" required /></Field>
              <SubmitButton pendingText="Yükleniyor…">Yükle</SubmitButton>
            </ActionForm>
          </Card>
          </div>
        )}
      </div>
      {(ctx.role === "owner" || ctx.role === "manager") && (
        <Card id="sablon">
          <CardHeader title="Sözleşme şablonu (belge tasarımı)" icon="PenLine" />
          <div className="grid gap-5 px-5 pb-5 lg:grid-cols-[minmax(0,1fr)_280px]">
            <ActionForm action={saveContractTemplate} className="space-y-3">
              <FormAlert />
              <Field label="Şablon metni" name="contractTemplate" hint="Süslü parantezli alanlar rezervasyon bilgileriyle otomatik doldurulur. Boş bırakıp kaydederseniz varsayılan şablona dönülür.">
                <Textarea name="contractTemplate" rows={18} defaultValue={contractTemplateFromSettings(ctx.business.settings, contractFor(await professionOf(ctx.business)))} className="font-mono text-sm" />
              </Field>
              <SubmitButton>Şablonu kaydet</SubmitButton>
            </ActionForm>
            <div className="space-y-2 text-sm">
              <p className="font-semibold">Kullanabileceğiniz alanlar</p>
              <ul className="space-y-1 rounded-xl bg-powder-50 p-3 text-xs">
                {Object.entries(CONTRACT_PLACEHOLDERS).map(([k, v]) => (
                  <li key={k} className="flex justify-between gap-2"><code className="font-semibold text-plum">{`{${k}}`}</code><span className="text-right text-muted">{v}</span></li>
                ))}
              </ul>
              <p className="text-xs text-muted">Çıktıyı almak için rezervasyon detayında &quot;Sözleşme çıktısı&quot;na tıklayın. Varsayılan şablon örnek metindir; kullanmadan önce kendi hukuk danışmanınıza kontrol ettirin.</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}
