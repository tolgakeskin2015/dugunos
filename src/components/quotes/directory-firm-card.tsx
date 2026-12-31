import { CopyButton } from "@/components/social/copy-button";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { coupleFirmMessage, directoryHref, formatDirectoryPhone } from "@/lib/directory";
import { env } from "@/lib/env";
import { whatsappLink } from "@/lib/vendor-invite";
import type { requestDirectoryFirms } from "@/server/directory-requests";

type Firm = Awaited<ReturnType<typeof requestDirectoryFirms>>[number];

/** Çiftin talebindeki üye olmayan firma: durumu ve çiftin firmaya kendisinin haber vermesi için hazır mesaj. */
export function DirectoryFirmCard({ firm: f, summary, open }: { firm: Firm; summary: string; open: boolean }) {
  if (f.deliveredAt) return null;
  if (f.status === "removed")
    return (
      <Card className="p-5 text-sm">
        <p className="font-semibold text-ink">Teklif istediğiniz firma listeden ayrıldı</p>
        <p className="mt-1 text-muted">Firma DüğünOS&apos;ta yer almak istemedi, talebiniz ona iletilmeyecek.</p>
      </Card>
    );
  const text = coupleFirmMessage(summary, `${env.APP_URL.replace(/\/$/, "")}${directoryHref(f.slug)}`);
  return (
    <Card className="space-y-3 border-l-4 border-l-brand p-5 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="min-w-0 text-lg font-semibold break-words text-ink">{f.name}</h2>
        <Badge tone="warning">{f.businessId ? "Hesap açtı, onay bekliyor" : "Henüz üye değil"}</Badge>
      </div>
      <p className="text-muted">{f.businessId ? "Firma başvurusunu yaptı. Onaylanınca talebiniz ona iletilir ve size bildirim gelir." : "Talebiniz hazır. Firma ücretsiz hesabını açıp onaylandığında ona iletilir ve size bildirim gelir. Üye olup olmayacağına firma karar verir, bu yüzden yanıt gelmeyebilir."}</p>
      {!f.businessId && open && (
        <>
          <p className="font-semibold text-plum">En hızlı yol: firmaya siz haber verin</p>
          <p className="rounded-xl bg-ivory p-3 break-words whitespace-pre-line">{text}</p>
          <div className="flex flex-wrap gap-2">
            {f.phone && <ButtonLink href={`tel:${f.phone}`} size="sm"><Icon name="Phone" className="size-4" /> {formatDirectoryPhone(f.phone)}</ButtonLink>}
            {f.email && <ButtonLink href={`mailto:${f.email}?subject=${encodeURIComponent("Fiyat teklifi talebi")}&body=${encodeURIComponent(text)}`} size="sm" variant="outline"><Icon name="Mail" className="size-4" /> E-posta yaz</ButtonLink>}
            <ButtonLink href={whatsappLink(null, text)} target="_blank" rel="noopener noreferrer" size="sm" variant="outline"><Icon name="Send" className="size-4" /> WhatsApp</ButtonLink>
            <CopyButton text={text} />
          </div>
          <p className="text-xs text-muted">Mesaj sizin hesabınızdan gider. WhatsApp&apos;ta alıcıyı siz seçersiniz; bizde firmanın cep numarası yok.</p>
        </>
      )}
    </Card>
  );
}
