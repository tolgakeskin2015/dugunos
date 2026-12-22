import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { ProofUploader } from "@/components/business/proof-uploader";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { CopyButton } from "@/components/wedding/copy-button";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";
import { getJobSheet } from "@/lib/job-sheets";
import { waLink } from "@/lib/venue";
import { controlProof, deleteProofItems, saveProof } from "@/server/actions/photo-proofs";
import { requireBusiness } from "@/server/authz";
import { PROOF_LIMITS, proofOf } from "@/server/photo-proofs";
import { professionOf } from "@/server/queries/profession";

export const metadata = { title: "Seçim ve onay" };

const ALBUM = { waiting: ["Yanıt bekleniyor", "warning"], approved: ["Onaylandı", "success"], changes: ["Değişiklik istendi", "danger"] } as const;
type Item = NonNullable<Awaited<ReturnType<typeof proofOf>>>["items"][number];

function Op({ id, op, children }: { id: string; op: string; children: React.ReactNode }) {
  return (
    <form action={controlProof}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="op" value={op} />
      <button className="rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder">{children}</button>
    </form>
  );
}

function ClearAll({ id, kind, n, text }: { id: string; kind: string; n: number; text: string }) {
  return (
    <details className="text-sm">
      <summary className="cursor-pointer text-xs font-semibold text-muted hover:text-red-700">Hepsini sil</summary>
      <ActionForm action={deleteProofItems} className="mt-2 space-y-2 rounded-xl bg-red-50 p-3">
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="kind" value={kind} />
        <p className="text-red-800">{text}</p>
        <FormAlert />
        <SubmitButton size="sm" variant="outline" pendingText="Siliniyor…">Evet, {n} dosyayı kalıcı olarak sil</SubmitButton>
      </ActionForm>
    </details>
  );
}

function Thumbs({ id, items, canDelete }: { id: string; items: Item[]; canDelete: boolean }) {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
      {items.map((x) => (
        <li key={x.id} className="relative">
          <a href={`/api/v1/media/${x.mediaId}`} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-xl bg-stone-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/v1/media/${x.thumbId}`} alt={x.name} loading="lazy" className="aspect-square w-full object-cover" />
          </a>
          {x.picked && <span className="absolute top-1.5 left-1.5 grid size-6 place-items-center rounded-full bg-brand text-white" title="Müşteri seçti"><Icon name="Heart" className="size-3.5 fill-current" /></span>}
          <span className="mt-1 block truncate text-[11px] text-muted">{x.name}</span>
          {canDelete && (
            <ActionForm action={deleteProofItems} className="absolute top-1.5 right-1.5">
              <input type="hidden" name="id" value={id} />
              <input type="hidden" name="kind" value={x.kind} />
              <input type="hidden" name="item" value={x.id} />
              <button aria-label={`${x.name} dosyasını sil`} className="grid size-7 place-items-center rounded-full bg-white/90 text-muted shadow-sm hover:text-red-700"><Icon name="Trash2" className="size-3.5" /></button>
            </ActionForm>
          )}
        </li>
      ))}
    </ul>
  );
}

export default async function ProofPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ goster?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "staff"]);
  const { id } = await params;
  const { goster } = await searchParams;
  const prof = (await professionOf(ctx.business)).key;
  // Fotoğrafçıda seçim + albüm, davetiye/pasta/organizasyonda yalnızca tasarım onayı
  const design = getJobSheet(prof)?.design;
  if (!/^[0-9a-f-]{36}$/.test(id) || (prof !== "fotograf" && !design)) notFound();
  const [r] = await db.select({ title: s.reservations.title, startsAt: s.reservations.startsAt, phone: s.customers.phone }).from(s.reservations).leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId)).where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId)));
  if (!r) notFound();
  const found = await proofOf(ctx.businessId, id);
  const p = found?.proof;
  const photos = found?.items.filter((x) => x.kind === "photo") ?? [];
  const album = found?.items.filter((x) => x.kind === "album") ?? [];
  const picked = photos.filter((x) => x.picked);
  const url = p ? `${env.APP_URL}/secim/${p.token}` : "";
  const status = p && p.albumStatus !== "none" ? ALBUM[p.albumStatus as keyof typeof ALBUM] : null;

  const settingsForm = (
    <ActionForm action={saveProof} keepValues className="space-y-4 px-5 pb-5">
      <input type="hidden" name="reservationId" value={id} />
      {!design && <Field label="Müşteri en fazla kaç fotoğraf seçebilir?" name="maxPicks"><Input name="maxPicks" type="number" min={1} max={400} defaultValue={p?.maxPicks ?? 50} required /></Field>}
      <Field label="Müşteriye mesaj" name="message" hint="isteğe bağlı"><Textarea name="message" rows={3} maxLength={500} defaultValue={p?.message ?? ""} placeholder={design ? "Renkler baskıda bir ton koyu çıkar. İsimleri ve saati kontrol etmeyi unutmayın." : "Albümünüz 20 sayfa. Aile fotoğraflarından da birkaç tane seçmeyi unutmayın."} /></Field>
      <FormAlert />
      <SubmitButton size={p ? "sm" : "md"} variant={p ? "outline" : "primary"}>{p ? "Ayarları kaydet" : design ? "Onay sayfasını aç" : "Seçim sayfasını aç"}</SubmitButton>
    </ActionForm>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <Link href={`/isletme/rezervasyonlar/${id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />{r.title}</Link>
      <div>
        <h1 className="font-display text-2xl font-semibold text-plum">{design?.title ?? "Fotoğraf seçimi ve albüm onayı"}</h1>
        <p className="text-sm text-muted">{design ? "Tasarımın görselini yükleyin, bağlantıyı müşterinize gönderin. Onayı veya değişiklik isteği buraya düşer, iş adımı kendiliğinden işaretlenir." : "Fotoğrafları yükleyin, bağlantıyı müşterinize gönderin. Seçimi ve albüm onayı buraya düşer, iş adımları kendiliğinden işaretlenir."}</p>
      </div>
      {!p ? (
        <Card className="max-w-xl"><CardHeader title="Başlangıç" icon={design ? "Heart" : "Camera"} />{settingsForm}</Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-5">
            {!design && <Card>
              <CardHeader title={`Seçilecek fotoğraflar (${photos.length})`} icon="Image" />
              <div className="space-y-4 px-5 pb-5">
                {p.submittedAt ? (
                  <div className="space-y-3 rounded-2xl bg-green-50 p-4 text-sm">
                    <p className="font-semibold text-success">Müşteri {picked.length} fotoğraf seçip gönderdi · {formatDate(p.submittedAt)}</p>
                    {p.pickNote && <p className="whitespace-pre-line text-ink">Notu: {p.pickNote}</p>}
                    <div className="flex flex-wrap items-center gap-2">
                      <CopyButton value={picked.map((x) => x.name.replace(/\.[^.]+$/, "")).join(", ")} label="Seçilen dosya adlarını kopyala" className="grid size-9 place-items-center rounded-full bg-white text-brand" />
                      <span className="text-xs text-muted">Seçilen dosya adlarını kopyalayıp Lightroom veya klasör aramasına yapıştırabilirsiniz.</span>
                    </div>
                    <Op id={p.id} op="reopen">Seçimi yeniden aç</Op>
                  </div>
                ) : (
                  <>
                    <ProofUploader proofId={p.id} kind="photo" room={PROOF_LIMITS.photo - photos.length} />
                    <p className="text-xs text-muted">En fazla {PROOF_LIMITS.photo} fotoğraf. Yalnızca küçük kopyalar yüklenir, asıl dosyalarınız sizde kalır.{picked.length ? ` Müşteri şu ana kadar ${picked.length} fotoğraf işaretledi, henüz göndermedi.` : ""}</p>
                  </>
                )}
                {photos.length > 0 && (
                  <>
                    {picked.length > 0 && (
                      <nav className="flex gap-2" aria-label="Süzgeç">
                        <Link href="?" scroll={false} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${goster !== "secilen" ? "brand-gradient text-white" : "ring-1 ring-line"}`}>Hepsi ({photos.length})</Link>
                        <Link href="?goster=secilen" scroll={false} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${goster === "secilen" ? "brand-gradient text-white" : "ring-1 ring-line"}`}>Seçilenler ({picked.length})</Link>
                      </nav>
                    )}
                    <Thumbs id={p.id} items={goster === "secilen" ? picked : photos} canDelete={!p.submittedAt} />
                    <ClearAll id={p.id} kind="photo" n={photos.length} text="Fotoğraflar ve müşterinin seçimi silinir, geri alınamaz. Seçilen dosya adlarını önce kopyalayın." />
                  </>
                )}
              </div>
            </Card>}
            <Card>
              <CardHeader title={<>{design ? "Tasarım" : "Albüm tasarımı"} {status && <Badge tone={status[1]}>{status[0]}</Badge>}</>} icon="FileText" />
              <div className="space-y-4 px-5 pb-5">
                {p.albumNote && <p className="rounded-xl bg-powder-50 p-3 text-sm whitespace-pre-line"><span className="font-semibold">Müşterinin notu:</span> {p.albumNote}</p>}
                {p.albumStatus === "changes" && <p className="text-sm text-muted">Değişen {design ? "görsellerin" : "sayfaların"} eskisini silip yenisini yükleyin; müşteriden yeniden onay istenir.</p>}
                <ProofUploader proofId={p.id} kind="album" label={design ? "Tasarım görsellerini yükle" : undefined} room={PROOF_LIMITS.album - album.length} />
                {album.length > 0 ? (
                  <>
                    <Thumbs id={p.id} items={album} canDelete />
                    <ClearAll id={p.id} kind="album" n={album.length} text={design ? "Tasarım görselleri silinir, geri alınamaz." : "Albüm sayfaları silinir, geri alınamaz."} />
                  </>
                ) : (
                  <EmptyState compact icon="Image" title={design ? "Tasarım yüklenmedi" : "Albüm sayfası yüklenmedi"} text={design ? "Tasarımın görüntüsünü JPG veya PNG olarak yükleyin. Birden çok seçenek varsa dosya adlarını 1, 2, 3 diye numaralandırın." : "Tasarım bitince sayfaları JPG olarak yükleyin. Sayfalar dosya adına göre sıralanır (01, 02, 03…)."} />
                )}
              </div>
            </Card>
          </div>
          <div className="space-y-5">
            <Card>
              <CardHeader title={<>Müşteri bağlantısı {!p.isActive && <Badge tone="neutral">Kapalı</Badge>}</>} icon="Share2" />
              <div className="space-y-3 px-5 pb-5 text-sm">
                <p className="flex items-center gap-1 rounded-xl bg-ivory py-1 pr-1 pl-3"><span className="min-w-0 flex-1 truncate">{url}</span><CopyButton value={url} /></p>
                {p.isActive && photos.length + album.length > 0 && (
                  <a href={waLink(r.phone, `Merhaba, ${ctx.business.displayName} olarak ${design ? "tasarımınızı" : album.length ? "albüm tasarımınızı" : "fotoğraflarınızı"} hazırladık. ${album.length ? "İnceleyip onaylamak" : `Albüm için en fazla ${p.maxPicks} fotoğraf seçmek`} için: ${url}`)} target="_blank" rel="noreferrer" className={buttonClass("primary", "sm", "w-full")}><Icon name="Send" className="size-4" />WhatsApp ile gönder</a>
                )}
                <a href={url} target="_blank" rel="noreferrer" className={buttonClass("outline", "sm", "w-full")}><Icon name="Eye" className="size-4" />Müşterinin gördüğü sayfa</a>
                <div className="flex flex-wrap gap-2">
                  <Op id={p.id} op={p.isActive ? "close" : "open"}>{p.isActive ? "Bağlantıyı kapat" : "Bağlantıyı aç"}</Op>
                  <Op id={p.id} op="renew">Yeni bağlantı üret</Op>
                </div>
                <p className="text-xs text-muted">{design ? "Tasarımı" : "Fotoğrafları"} yalnızca bu bağlantıya sahip olanlar görür, arama motorlarında çıkmaz. Yeni bağlantı üretince eskisi çalışmaz.</p>
              </div>
            </Card>
            <Card><CardHeader title="Ayarlar" icon="Settings" />{settingsForm}</Card>
          </div>
        </div>
      )}
    </div>
  );
}
