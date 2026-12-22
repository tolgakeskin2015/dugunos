import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { CopyButton } from "@/components/wedding/copy-button";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";
import { songText } from "@/lib/songs";
import { waLink } from "@/lib/venue";
import { controlSongs } from "@/server/actions/songs";
import { requireBusiness } from "@/server/authz";
import { professionOf } from "@/server/queries/profession";
import { songListOf } from "@/server/songs";

export const metadata = { title: "Şarkı listesi" };

function Op({ id, op, className, children }: { id: string; op: string; className?: string; children: React.ReactNode }) {
  return (
    <form action={controlSongs}>
      <input type="hidden" name="reservationId" value={id} />
      <input type="hidden" name="op" value={op} />
      <button className={className ?? "rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder"}>{children}</button>
    </form>
  );
}

export default async function SongsPage({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "staff"]);
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id) || (await professionOf(ctx.business)).key !== "muzik") notFound();
  const [r] = await db.select({ title: s.reservations.title, phone: s.customers.phone }).from(s.reservations).leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId)).where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId)));
  if (!r) notFound();
  const list = await songListOf(ctx.businessId, id);
  const url = list ? `${env.APP_URL}/sarki/${list.token}` : "";
  const songs = songText(list?.data ?? {});

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link href={`/isletme/rezervasyonlar/${id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />{r.title}</Link>
      <div>
        <h1 className="font-display text-2xl font-semibold text-plum">Şarkı listesi</h1>
        <p className="text-sm text-muted">Çift, giriş ve ilk dans şarkılarını, mutlaka çalınacakları ve istemediklerini bağlantıdan yazar. Liste sahne föyünün çıktısına da eklenir.</p>
      </div>
      {!list ? (
        <Card><EmptyState icon="Music" title="Bağlantı henüz oluşturulmadı" text="Bağlantıyı oluşturup çifte gönderin. Üye olmaları gerekmez." action={<Op id={id} op="open" className={buttonClass("primary", "md")}>Bağlantıyı oluştur</Op>} /></Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Card>
            <CardHeader title={<>Çiftin istekleri {list.isLocked && <Badge tone="success">Kesinleşti</Badge>}</>} icon="Music" />
            {songs.length === 0 ? (
              <EmptyState compact icon="Hourglass" title="Çift henüz doldurmadı" text="Liste gelince size bildirim gönderilir." />
            ) : (
              <div className="space-y-4 px-5 pb-5">
                <p className="text-xs text-muted">Son güncelleme: {formatDate(list.submittedAt)}</p>
                <dl className="divide-y divide-line">{songs.map((x) => <div key={x.label} className="grid gap-1 py-3 text-sm sm:grid-cols-[11rem_minmax(0,1fr)]"><dt className="text-muted">{x.label}</dt><dd className="font-medium break-words whitespace-pre-line text-ink">{x.text}</dd></div>)}</dl>
              </div>
            )}
          </Card>
          <Card className="self-start">
            <CardHeader title="Çiftin bağlantısı" icon="Share2" />
            <div className="space-y-3 px-5 pb-5 text-sm">
              <p className="flex items-center gap-1 rounded-xl bg-ivory py-1 pr-1 pl-3"><span className="min-w-0 flex-1 truncate">{url}</span><CopyButton value={url} /></p>
              <a href={waLink(r.phone, `Merhaba, ${ctx.business.displayName} olarak düğününüzün müziklerini hazırlıyoruz. Giriş, ilk dans ve istediğiniz şarkıları buradan yazabilirsiniz: ${url}`)} target="_blank" rel="noreferrer" className={buttonClass("primary", "sm", "w-full")}><Icon name="Send" className="size-4" />WhatsApp ile gönder</a>
              <a href={url} target="_blank" rel="noreferrer" className={buttonClass("outline", "sm", "w-full")}><Icon name="Eye" className="size-4" />Çiftin gördüğü sayfa</a>
              <div className="flex flex-wrap gap-2">
                <Op id={id} op={list.isLocked ? "unlock" : "lock"}>{list.isLocked ? "Değişikliğe yeniden aç" : "Listeyi kesinleştir"}</Op>
                <Op id={id} op="renew">Yeni bağlantı üret</Op>
              </div>
              <p className="text-xs text-muted">Kesinleştirince çift listeyi görür ama değiştiremez. İstekleri telefonda alıyorsanız sayfayı siz de doldurabilirsiniz.</p>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
