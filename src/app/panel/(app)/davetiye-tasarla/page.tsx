import Link from "next/link";
import QRCode from "qrcode";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { CardDesigner } from "@/components/wedding/card-designer";
import { env } from "@/lib/env";
import { defaultCardDesign, parseCardDesign, type QrMatrix } from "@/lib/invitation-card";
import { requireCouple } from "@/server/authz";
import { getProject } from "@/server/queries/couple";
import { getCoupleWeddingSite } from "@/server/queries/wedding-site";

export const metadata = { title: "Davetiye Tasarla" };

export default async function CardDesignPage() {
  const base = await requireCouple("guests");
  const ctx = { ...base, projectId: base.projectId! };
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const [inv, { project, cityName, districtName }] = await Promise.all([getCoupleWeddingSite(ctx.projectId), getProject(ctx)]);
  const saved = parseCardDesign(inv?.card);
  const initial =
    saved ??
    defaultCardDesign("zarif", {
      names: ctx.coupleName.split("&"),
      weddingDate: project.weddingDate,
      weddingTime: project.weddingTime,
      venueName: inv?.venueName,
      venueAddress: inv?.venueAddress,
      place: [districtName, cityName].filter(Boolean).join(", ") || null,
    });
  let qr: QrMatrix | null = null;
  if (inv) {
    const m = QRCode.create(`${env.APP_URL}/dugun/${inv.slug}`, { errorCorrectionLevel: "M" }).modules;
    qr = { size: m.size, data: Array.from(m.data, (v) => !!v) };
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Davetiye Tasarla</h1>
          <p className="mt-1 text-sm text-muted">Çiçekli, fotoğraflı, Türk motifli ve yaldızlı şablonlardan birini seçin; yazıları ve renkleri değiştirin. Görsel veya PDF olarak indirin, misafirlerinizin kişiye özel bağlantısına ekleyin. Ücretsizdir.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {saved ? (saved.attach && inv?.isPublic ? <Badge tone="success">Misafir bağlantılarında</Badge> : <Badge tone="neutral">Kayıtlı</Badge>) : null}
          <Link href="/panel/dugun-sitesi" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="MailOpen" className="size-4" />Düğün sitesi ve gönderim</Link>
        </div>
      </div>
      {saved?.attach && inv && !inv.isPublic && (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Davetiyeniz kayıtlı, ancak düğün siteniz taslakta. Misafirleriniz bağlantıları ancak siteyi <Link href="/panel/dugun-sitesi" className="font-semibold underline">yayına aldığınızda</Link> açabilir.</p>
      )}
      <CardDesigner initial={initial} qr={qr} canSave={canEdit} hasSite={!!inv} saved={!!saved} />
    </div>
  );
}
