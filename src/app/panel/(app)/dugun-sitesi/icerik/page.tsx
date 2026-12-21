import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { SiteContentEditor } from "@/components/wedding/site-content-editor";
import { requireCouple } from "@/server/authz";
import { getSiteContent } from "@/server/queries/site-content";
import { getCoupleWeddingSite } from "@/server/queries/wedding-site";

export const metadata = { title: "Fotoğraflar ve Anılar" };

export default async function SiteContentPage() {
  const ctx = await requireCouple("guests");
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const [inv, { content, rev }] = await Promise.all([getCoupleWeddingSite(ctx.projectId!), getSiteContent(ctx.projectId!)]);
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Link href="/panel/dugun-sitesi" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="ChevronLeft" className="size-4" />Düğün sitesi</Link>
          <h1 className="mt-1 font-display text-3xl font-semibold text-plum">Fotoğraflar ve Anılar</h1>
          <p className="mt-1 text-sm text-muted">Sitenizi sizin hikâyenizle doldurun. Boş bıraktığınız bölümler misafirlere hiç görünmez.</p>
        </div>
        {inv && <Link href={`/dugun/${inv.slug}/onizleme`} target="_blank" className={buttonClass("outline", "md")}><Icon name="Eye" className="size-4" />Önizle</Link>}
      </div>
      {!inv ? (
        <Card><EmptyState icon="Globe" title="Önce düğün sitenizi oluşturun" text="Adres ve başlığı kaydettikten sonra fotoğraf ve anılarınızı ekleyebilirsiniz." action={<Link href="/panel/dugun-sitesi" className={buttonClass("primary", "sm")}>Düğün sitesine git</Link>} /></Card>
      ) : canEdit ? (
        <SiteContentEditor initial={content} rev={rev} />
      ) : (
        <Card className="p-5 text-sm text-muted">Bu bölümü yalnızca görüntüleme yetkiniz var. Sitenin son hâlini önizlemeden görebilirsiniz.</Card>
      )}
    </div>
  );
}
