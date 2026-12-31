import Link from "next/link";
import { CopyButton } from "@/components/social/copy-button";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input, SubmitButton } from "@/components/ui/form";
import { companyReady } from "@/lib/auto-invite";
import { formatDate } from "@/lib/dates";
import { adminFirmMessage, directoryHref, formatDirectoryPhone } from "@/lib/directory";
import { env } from "@/lib/env";
import { normalizePhone, whatsappLink } from "@/lib/vendor-invite";
import { markDirectoryContacted } from "@/server/actions/directory";
import { requireAdmin } from "@/server/authz";
import { getAutoInviteSettings } from "@/server/auto-invite-settings";
import { listWaitingFirms, type WaitingFirm } from "@/server/directory-requests";

export const metadata = { title: "Teklif Bekleyen Firmalar" };
export const dynamic = "force-dynamic";

function mailState(f: WaitingFirm, on: boolean): { label: string; tone: "success" | "neutral" | "warning" | "danger" } {
  if (!f.email) return { label: "E-posta adresi yok", tone: "neutral" };
  if (f.optedOut || f.iys === "ret") return { label: "İleti istemiyor", tone: "danger" };
  if (f.mailedAt) return { label: `E-posta gitti: ${formatDate(f.mailedAt)}`, tone: "success" };
  return { label: on && f.iys === "onay" ? "E-posta sırada" : "E-posta İYS'yi bekliyor", tone: "warning" };
}

export default async function WaitingFirmsPage() {
  await requireAdmin("admin.businesses.manage");
  const [firms, settings] = await Promise.all([listWaitingFirms(), getAutoInviteSettings()]);
  const mailOn = settings.enabled && companyReady(settings.sender);
  const base = env.APP_URL.replace(/\/$/, "");
  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <div>
        <Link href="/yonetim/firma-rehberi" className="text-sm text-muted hover:text-brand">← Firma Rehberi</Link>
        <h1 className="mt-1 font-display text-3xl font-semibold text-plum">Teklif Bekleyen Firmalar</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted">Çiftlerin teklif istediği, henüz üye olmayan firmalar. Firma hesabını açıp siz onaylayınca talep kendiliğinden paneline düşer ve çifte haber gider.</p>
      </div>
      {!mailOn && (
        <Card className="border-l-4 border-l-[#E9A23B] p-5 text-sm">
          <p className="font-semibold text-ink">Otomatik e-posta kapalı</p>
          <p className="mt-1 max-w-3xl text-muted">Firmaları üyeliğe çağıran arama, mesaj ve e-postalar ticari ileti sayılır. Şirketin İYS kaydı yapılmadan ve adres İYS&apos;de denetlenmeden sistem e-posta göndermez. Aşağıdaki metni elle göndermeden önce de İYS kaydını tamamlayın. Bu arada çiftler hazır mesajla firmaya kendileri haber verebiliyor.</p>
          <ButtonLink href="/yonetim/otomatik/tanitim" size="sm" variant="soft" className="mt-3">Tanıtım ve Davet ayarları</ButtonLink>
        </Card>
      )}
      {firms.length === 0 ? (
        <Card><EmptyState icon="Send" title="Bekleyen talep yok" text="Bir çift, üye olmayan bir firmadan teklif isteyince burada görünür ve size bildirim gelir." /></Card>
      ) : (
        firms.map((f) => {
          const text = adminFirmMessage(f.name, f.requests.length, `${base}${directoryHref(f.slug)}`);
          const mail = mailState(f, mailOn);
          const closed = f.optedOut || f.iys === "ret";
          return (
            <Card key={f.id} className="space-y-4 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold break-words text-ink"><Link href={directoryHref(f.slug)} className="hover:text-brand">{f.name}</Link></h2>
                  <p className="text-sm text-muted">{f.category} · {f.district}/{f.city} · İlk talep {formatDate(f.since)}</p>
                  <p className="mt-1 text-sm">{f.phone ? <a href={`tel:${f.phone}`} className="font-semibold text-brand">{formatDirectoryPhone(f.phone)}</a> : <span className="text-muted">Telefon yok</span>}{f.email && <span className="ml-3 break-all text-muted">{f.email}</span>}</p>
                </div>
                <div className="flex flex-wrap gap-1">
                  <Badge tone="brand">{f.requests.length} talep</Badge>
                  {f.claimed && <Badge tone="success">Hesap açtı, onayınızı bekliyor</Badge>}
                  <Badge tone={mail.tone}>{mail.label}</Badge>
                  {f.contactedAt && <Badge tone="neutral">Arandı: {formatDate(f.contactedAt)}</Badge>}
                </div>
              </div>
              <ul className="list-disc space-y-0.5 pl-5 text-sm">{f.requests.map((r, i) => <li key={i}>{r}</li>)}</ul>
              {f.claimed ? (
                <ButtonLink href="/yonetim/isletme-onaylari" size="sm">Başvuruyu incele</ButtonLink>
              ) : closed ? (
                <p className="text-sm text-muted">Firma ileti almak istemediğini bildirdi. Yeniden ulaşmayın.</p>
              ) : (
                <>
                  <p className="rounded-xl bg-ivory p-3 text-sm whitespace-pre-line">{text}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <CopyButton text={text} />
                    {normalizePhone(f.phone) && <ButtonLink href={whatsappLink(f.phone, text)} target="_blank" rel="noopener noreferrer" size="sm" variant="outline">WhatsApp&apos;ta aç</ButtonLink>}
                    <form action={markDirectoryContacted} className="flex min-w-0 flex-1 flex-wrap items-center gap-2 sm:justify-end">
                      <input type="hidden" name="id" value={f.id} />
                      <Input name="note" maxLength={300} defaultValue={f.contactNote ?? ""} placeholder="Görüşme notu" aria-label={`${f.name} görüşme notu`} className="min-w-0 sm:max-w-72" />
                      <SubmitButton size="sm" variant="soft">Arandı olarak kaydet</SubmitButton>
                    </form>
                  </div>
                </>
              )}
            </Card>
          );
        })
      )}
      {firms.some((f) => normalizePhone(f.phone)) && <p className="text-xs text-muted">Rehberde cep telefonu yoktur. WhatsApp yalnızca firma sabit hattında WhatsApp kullanıyorsa açılır.</p>}
    </div>
  );
}
