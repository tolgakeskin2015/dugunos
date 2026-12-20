import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { STYLE_TAGS } from "@/lib/styles";
import { saveRealWedding, updateRealWeddingPhoto, uploadRealWeddingPhoto, withdrawRealWedding } from "@/server/actions/real-weddings";
import { requireCouple } from "@/server/authz";
import { getProject } from "@/server/queries/couple";
import { getCities } from "@/server/queries/public";
import { eligibleVendors, getCoupleRealWedding } from "@/server/queries/real-weddings";

export const metadata = { title: "Gerçek Düğünümüz" };

const STATUS: Record<string, [string, "neutral" | "warning" | "success" | "danger"]> = {
  draft: ["Taslak", "neutral"],
  submitted: ["İncelemede", "warning"],
  published: ["Yayında", "success"],
  rejected: ["Düzenleme gerekiyor", "danger"],
};

export default async function RealWeddingEditor() {
  const base = await requireCouple();
  const isPartner = base.role === "partner";
  const ctx = { ...base, projectId: base.projectId! };
  const [data, vendors, cities, { project }] = await Promise.all([getCoupleRealWedding(ctx.coupleId), eligibleVendors(ctx.coupleId), getCities(), getProject(ctx)]);
  const rw = data?.rw;
  const st = STATUS[rw?.status ?? "draft"];

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Gerçek Düğünümüz</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">Düğününüzün hikâyesini ve fotoğraflarını paylaşın; çalıştığınız firmalar etiketlensin, sizden sonraki çiftler ilham alsın. Hikâyeler DüğünOS ekibi onayladıktan sonra yayınlanır.</p>
        </div>
        {rw && (
          <div className="flex items-center gap-2">
            <Badge tone={st[1]}>{st[0]}</Badge>
            {rw.status === "published" && <Link href={`/gercek-dugunler/${rw.slug}`} target="_blank" className="text-sm font-semibold text-brand hover:underline">Sayfayı gör</Link>}
            {isPartner && (rw.status === "published" || rw.status === "submitted") && (
              <form action={withdrawRealWedding}><button className="text-sm font-medium text-muted hover:text-red-700">{rw.status === "published" ? "Yayından kaldır" : "İncelemeden geri çek"}</button></form>
            )}
          </div>
        )}
      </div>
      {rw?.reviewNote && (rw.status === "rejected" || rw.status === "draft") && <p className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900"><strong>Editör notu:</strong> {rw.reviewNote}</p>}
      {!isPartner && <p className="rounded-2xl bg-powder-50 px-5 py-3 text-sm text-muted">Hikâyeyi yalnızca eşler düzenleyebilir.</p>}

      <Card>
        <CardHeader title="Hikâyeniz" icon="PenLine" />
        <ActionForm action={saveRealWedding} className="grid gap-4 px-5 pb-5 sm:grid-cols-3">
          <Field label="Başlık" name="title" className="sm:col-span-3"><Input name="title" required maxLength={140} defaultValue={rw?.title ?? ""} placeholder="ör. Kapadokya'da bahar düğünümüz" disabled={!isPartner} /></Field>
          <Field label="Şehir" name="cityId">
            <Select name="cityId" defaultValue={String(rw?.cityId ?? project.cityId ?? "")} disabled={!isPartner}>
              <option value="">Seçin</option>
              {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </Field>
          <Field label="Düğün tarihi" name="weddingDate"><Input name="weddingDate" type="date" defaultValue={rw?.weddingDate ?? project.weddingDate ?? ""} disabled={!isPartner} /></Field>
          <Field label="Misafir sayısı" name="guestCount"><Input name="guestCount" type="number" min={1} max={5000} defaultValue={rw?.guestCount ?? project.guestCount ?? ""} disabled={!isPartner} /></Field>
          <fieldset className="sm:col-span-3">
            <legend className="mb-2 text-sm font-medium">Düğününüzün tarzı (en fazla 5)</legend>
            <div className="flex flex-wrap gap-2">
              {Object.entries(STYLE_TAGS).map(([k, v]) => (
                <label key={k} className="cursor-pointer rounded-full border border-line px-3 py-1.5 text-sm has-checked:border-brand has-checked:bg-brand-50 has-checked:text-brand">
                  <input type="checkbox" name="styleTags" value={k} defaultChecked={rw?.styleTags.includes(k)} className="sr-only" disabled={!isPartner} />{v}
                </label>
              ))}
            </div>
          </fieldset>
          <Field label="Hikâye" name="story" hint="En az 300 karakter. Nasıl hazırlandınız, en sevdiğiniz an, sonraki çiftlere tavsiyeniz…" className="sm:col-span-3">
            <Textarea name="story" rows={9} maxLength={8000} defaultValue={rw?.story ?? ""} disabled={!isPartner} />
          </Field>
          <fieldset className="sm:col-span-3">
            <legend className="mb-1 text-sm font-medium">Çalıştığınız firmalar</legend>
            {vendors.length ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {vendors.map((v) => (
                  <label key={v.id} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm">
                    <input type="checkbox" name="vendorIds" value={v.id} defaultChecked={data ? data.vendorIds.includes(v.id) : true} className="accent-brand" disabled={!isPartner} />
                    <span>{v.name} <span className="text-muted">· {v.category}</span></span>
                  </label>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted">Kesinleşmiş rezervasyonunuz olan firmalar burada listelenir. Etiketleme yalnızca gerçekten çalıştığınız firmalar için yapılabilir.</p>
            )}
          </fieldset>
          <label className="flex items-start gap-2 text-sm sm:col-span-3">
            <input type="checkbox" name="consent" className="mt-1 accent-brand" disabled={!isPartner} />
            <span>Fotoğrafların bize ait olduğunu veya kullanma iznimiz bulunduğunu, fotoğraflarda yer alan kişilerin paylaşıma onay verdiğini ve hikâyenin DüğünOS&apos;ta herkese açık yayınlanmasını kabul ediyoruz. <span className="text-muted">Dilediğiniz zaman yayından kaldırılmasını isteyebilirsiniz.</span></span>
          </label>
          {isPartner && (
            <div className="flex flex-wrap items-center gap-3 sm:col-span-3">
              <SubmitButton variant="outline">Taslağı kaydet</SubmitButton>
              <button name="op" value="submit" className="inline-flex h-10 items-center rounded-full brand-gradient px-5 text-sm font-semibold text-white">İncelemeye gönder</button>
              <FormAlert />
            </div>
          )}
        </ActionForm>
      </Card>

      <Card>
        <CardHeader title={`Fotoğraflar (${data?.photos.length ?? 0}/20)`} icon="Camera" />
        <div className="space-y-4 px-5 pb-5">
          {!rw && <p className="text-sm text-muted">Fotoğraf eklemek için önce hikâyenizi taslak olarak kaydedin.</p>}
          {data && data.photos.length > 0 && (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {data.photos.map((p) => (
                <li key={p.id} className="overflow-hidden rounded-xl border border-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/api/v1/media/${p.mediaId}`} alt={p.caption ?? ""} className="aspect-[4/3] w-full object-cover" />
                  <div className="flex items-center justify-between gap-1 p-2 text-xs">
                    {rw?.coverMediaId === p.mediaId ? <Badge tone="brand">Kapak</Badge> : isPartner ? (
                      <form action={updateRealWeddingPhoto}><input type="hidden" name="id" value={p.id} /><button name="op" value="cover" className="text-brand hover:underline">Kapak yap</button></form>
                    ) : <span />}
                    {isPartner && <form action={updateRealWeddingPhoto}><input type="hidden" name="id" value={p.id} /><button name="op" value="delete" className="text-muted hover:text-red-700" aria-label="Fotoğrafı sil"><Icon name="Trash2" className="size-4" /></button></form>}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {rw && isPartner && (
            <ActionForm action={uploadRealWeddingPhoto} resetOnSuccess className="flex flex-wrap items-end gap-3">
              <Field label="Fotoğraf" name="file" hint="JPG, PNG veya WEBP · en fazla 10 MB"><Input name="file" type="file" accept="image/jpeg,image/png,image/webp" required /></Field>
              <Field label="Açıklama (isteğe bağlı)" name="caption"><Input name="caption" maxLength={200} /></Field>
              <SubmitButton variant="soft" pendingText="Yükleniyor…"><Icon name="Upload" className="size-4" />Yükle</SubmitButton>
              <FormAlert />
            </ActionForm>
          )}
          <p className="text-xs text-muted">Fotoğraflar hikâye onaylanana kadar yalnızca size ve DüğünOS içerik ekibine görünür.</p>
        </div>
      </Card>
    </div>
  );
}
