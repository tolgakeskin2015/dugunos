import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { FileInput } from "@/components/ui/file-input";
import { directUploadsEnabled } from "@/server/storage";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Select, SubmitButton } from "@/components/ui/form";
import { formatDate } from "@/lib/dates";
import { uploadBusinessDocument } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Sözleşmeler & Belgeler" };
const TYPES = { faaliyet_belgesi: "İşletme / faaliyet belgesi", vergi_levhasi: "Vergi levhası", turizm_belgesi: "Turizm (TÜRSAB) belgesi", diger: "Diğer" } as const;
const REVIEW = { pending: { l: "İnceleniyor", t: "warning" }, accepted: { l: "Onaylandı", t: "success" }, rejected: { l: "Reddedildi", t: "neutral" } } as const;

export default async function DocumentsPage({ searchParams }: { searchParams: Promise<{ hata?: string }> }) {
  const ctx = await requireBusiness();
  const { hata } = await searchParams;
  const docs = await db.select().from(s.documents).where(eq(s.documents.businessId, ctx.businessId)).orderBy(desc(s.documents.createdAt));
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
          <Card className="p-5 text-sm text-muted">
            <p className="font-semibold text-ink">Müşteri sözleşmeleri</p>
            <p className="mt-1">Teklif onayından otomatik sözleşme oluşturma, sürüm takibi ve e-imza Faz 2 kapsamındadır. E-imza için anlaşmalı bir e-imza sağlayıcısı gerekir.</p>
          </Card>
        </div>
        {canUpload && (
          <Card>
            <CardHeader title="Belge yükle" icon="Upload" />
            <ActionForm action={uploadBusinessDocument} resetOnSuccess className="grid gap-3 px-5 pb-5">
              <FormAlert />
              <Field label="Belge türü" name="docType"><Select name="docType">{Object.entries(TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
              <Field label="Dosya" name="file" hint="PDF, JPG, PNG veya WEBP · en fazla 10 MB"><FileInput direct={directUploadsEnabled()} name="file" accept=".pdf,image/jpeg,image/png,image/webp" required /></Field>
              <SubmitButton pendingText="Yükleniyor…">Yükle</SubmitButton>
            </ActionForm>
          </Card>
        )}
      </div>
    </div>
  );
}
