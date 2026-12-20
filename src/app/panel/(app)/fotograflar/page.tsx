import Link from "next/link";
import QRCode from "qrcode";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { CopyButton } from "@/components/wedding/copy-button";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";
import { moderateGuestPhoto, setPhotoSharing } from "@/server/actions/guest-photos";
import { requireCouple } from "@/server/authz";
import { getCoupleWeddingSite } from "@/server/queries/wedding-site";

export const metadata = { title: "Misafir Fotoğrafları" };
const TABS = [
  { key: "pending", label: "Onay bekleyen" },
  { key: "approved", label: "Galeride" },
  { key: "hidden", label: "Gizlenen" },
] as const;

export default async function GuestPhotosPanel({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  const base = await requireCouple("guests");
  const canEdit = base.role === "partner" || base.canEdit;
  const inv = await getCoupleWeddingSite(base.projectId!);
  const { durum } = await searchParams;
  const tab = TABS.find((t) => t.key === durum)?.key ?? "pending";
  const photos = inv ? await db.select().from(s.guestPhotos).where(and(eq(s.guestPhotos.invitationId, inv.id), eq(s.guestPhotos.status, tab))).orderBy(desc(s.guestPhotos.createdAt)).limit(200) : [];
  const link = inv?.photoUploadKey ? `${env.APP_URL}/dugun/${inv.slug}/fotograf?k=${inv.photoUploadKey}` : null;
  const qr = link && inv?.photoUploadEnabled ? await QRCode.toDataURL(link, { margin: 1, width: 320, color: { dark: "#241B2B" } }) : null;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Misafir Fotoğrafları</h1>
        <p className="mt-1 text-sm text-muted">Misafirleriniz düğünde çektikleri fotoğrafları QR kodla veya kişisel davetiyelerinden size gönderir. Onayladığınız fotoğraflar misafir galerisinde görünür.</p>
      </div>

      {!inv ? (
        <Card><EmptyState icon="Image" title="Önce düğün sitenizi oluşturun" action={<Link href="/panel/dugun-sitesi" className="text-sm font-semibold text-brand hover:underline">Düğün sitesine git</Link>} /></Card>
      ) : (
        <Card className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:items-center">
          <div className="space-y-3">
            <p className="flex items-center gap-2 font-semibold text-ink">Fotoğraf paylaşımı {inv.photoUploadEnabled ? <Badge tone="success">Açık</Badge> : <Badge tone="neutral">Kapalı</Badge>}</p>
            {!inv.isPublic && <p className="text-sm text-amber-800">Misafirlerin yükleme yapabilmesi için düğün sitenizin yayında olması gerekir.</p>}
            {link && inv.photoUploadEnabled && (
              <p className="flex items-center gap-1 break-all text-sm text-muted">{link} <CopyButton value={link} /></p>
            )}
            <p className="text-sm text-muted">QR kodu masa kartlarına veya karşılama panosuna basın. Bağlantı yanlış yerde paylaşıldıysa yenileyin; eski QR kod çalışmaz.</p>
            {canEdit && (
              <div className="flex flex-wrap gap-2">
                <form action={setPhotoSharing}><input type="hidden" name="op" value={inv.photoUploadEnabled ? "off" : "on"} /><button className={buttonClass(inv.photoUploadEnabled ? "soft" : "primary", "sm")}>{inv.photoUploadEnabled ? "Paylaşımı kapat" : "Paylaşımı aç"}</button></form>
                {inv.photoUploadEnabled && <form action={setPhotoSharing}><input type="hidden" name="op" value="rotate" /><button className={buttonClass("outline", "sm")}><Icon name="RefreshCw" className="size-4" />QR kodu yenile</button></form>}
              </div>
            )}
          </div>
          {qr && (
            <div className="text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qr} alt="Fotoğraf paylaşım QR kodu" className="mx-auto size-44 rounded-xl border border-line bg-white p-2" />
              <a href={qr} download="dugun-fotograf-qr.png" className="mt-2 inline-block text-sm font-semibold text-brand hover:underline">QR kodu indir</a>
            </div>
          )}
        </Card>
      )}

      {inv && (
        <>
          <nav className="flex flex-wrap gap-2">
            {TABS.map((t) => <Link key={t.key} href={`/panel/fotograflar?durum=${t.key}`} className={`rounded-full px-4 py-1.5 text-sm font-medium ${tab === t.key ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>{t.label}</Link>)}
          </nav>
          {photos.length === 0 ? (
            <Card><EmptyState icon="Image" title="Bu listede fotoğraf yok" compact /></Card>
          ) : (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {photos.map((p) => (
                <li key={p.id} className="overflow-hidden rounded-2xl border border-line bg-white">
                  <a href={`/api/v1/media/${p.mediaId}`} target="_blank" rel="noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/api/v1/media/${p.mediaId}`} alt="" loading="lazy" className="aspect-square w-full object-cover" />
                  </a>
                  <div className="space-y-2 p-2.5 text-xs">
                    <p className="truncate text-muted">{p.uploaderName ?? "İsimsiz misafir"} · {formatDate(p.createdAt, { day: "numeric", month: "short" })}</p>
                    {canEdit && (
                      <div className="flex flex-wrap gap-1">
                        {p.status !== "approved" && <PhotoOp id={p.id} op="approved" label="Galeriye ekle" primary />}
                        {p.status !== "hidden" && <PhotoOp id={p.id} op="hidden" label="Gizle" />}
                        <PhotoOp id={p.id} op="delete" label="Sil" />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

function PhotoOp({ id, op, label, primary }: { id: string; op: string; label: string; primary?: boolean }) {
  return (
    <form action={moderateGuestPhoto}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="op" value={op} />
      <button className={primary ? "rounded-full bg-brand-50 px-2.5 py-1 font-semibold text-brand hover:bg-powder" : "rounded-full px-2.5 py-1 text-muted hover:bg-stone-100"}>{label}</button>
    </form>
  );
}
