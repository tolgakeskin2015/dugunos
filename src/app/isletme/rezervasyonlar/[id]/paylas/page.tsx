import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { SharedSheet } from "@/components/business/shared-sheet";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { CopyButton } from "@/components/wedding/copy-button";
import { env } from "@/lib/env";
import { getJobSheet } from "@/lib/job-sheets";
import { waLink } from "@/lib/venue";
import { controlSheetLink } from "@/server/actions/orders";
import { requireBusiness } from "@/server/authz";
import { getSheet } from "@/server/queries/job-sheets";
import { professionOf } from "@/server/queries/profession";
import { sheetLinkOf } from "@/server/sheet-links";

export const metadata = { title: "Müşteri özeti" };

function Op({ id, op, className, children }: { id: string; op: string; className?: string; children: React.ReactNode }) {
  return (
    <form action={controlSheetLink}>
      <input type="hidden" name="reservationId" value={id} />
      <input type="hidden" name="op" value={op} />
      <button className={className ?? "rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder"}>{children}</button>
    </form>
  );
}

export default async function SharePage({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "staff"]);
  const { id } = await params;
  const sheet = getJobSheet((await professionOf(ctx.business)).key);
  if (!/^[0-9a-f-]{36}$/.test(id) || !sheet?.share) notFound();
  const [r] = await db.select({ title: s.reservations.title, phone: s.customers.phone }).from(s.reservations).leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId)).where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId)));
  if (!r) notFound();
  const [link, saved] = await Promise.all([sheetLinkOf(ctx.businessId, id), getSheet(ctx.businessId, id)]);
  const url = link ? `${env.APP_URL}/ozet/${link.token}` : "";

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <Link href={`/isletme/rezervasyonlar/${id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />{r.title}</Link>
      <div>
        <h1 className="font-display text-2xl font-semibold text-plum">{sheet.share.title}</h1>
        <p className="text-sm text-muted">Müşteriniz bu özeti bağlantıdan görür. Föyü güncelledikçe sayfa da güncellenir, yeniden göndermeniz gerekmez.</p>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="min-w-0">
          <CardHeader title="Müşterinin göreceği bilgiler" icon="Eye" action={{ label: "Föyü düzenle", href: `/isletme/rezervasyonlar/${id}/foy` }} />
          <div className="px-5 pb-5"><SharedSheet sheet={sheet} data={saved?.data ?? {}} empty="Föy henüz doldurulmadı. Doldurduğunuz bilgiler burada görünür." /></div>
        </Card>
        <Card className="self-start">
          <CardHeader title={<>Müşteri bağlantısı {link && !link.isActive && <Badge tone="neutral">Kapalı</Badge>}</>} icon="Share2" />
          {!link ? (
            <EmptyState compact icon="Share2" title="Bağlantı oluşturulmadı" text="Müşterinizin üye olması gerekmez." action={<Op id={id} op="create" className={buttonClass("primary", "sm")}>Bağlantıyı oluştur</Op>} />
          ) : (
            <div className="space-y-3 px-5 pb-5 text-sm">
              <p className="flex items-center gap-1 rounded-xl bg-ivory py-1 pr-1 pl-3"><span className="min-w-0 flex-1 truncate">{url}</span><CopyButton value={url} /></p>
              {link.isActive && <a href={waLink(r.phone, `Merhaba, ${ctx.business.displayName} olarak ${sheet.share.message}: ${url}`)} target="_blank" rel="noreferrer" className={buttonClass("primary", "sm", "w-full")}><Icon name="Send" className="size-4" />WhatsApp ile gönder</a>}
              <div className="flex flex-wrap gap-2">
                <Op id={id} op={link.isActive ? "close" : "open"}>{link.isActive ? "Bağlantıyı kapat" : "Bağlantıyı aç"}</Op>
                <Op id={id} op="renew">Yeni bağlantı üret</Op>
              </div>
              <p className="text-xs text-muted">Sayfayı yalnızca bu bağlantıya sahip olanlar görür. Yeni bağlantı üretince eskisi çalışmaz.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
