import { MailHeader } from "@/components/mail/header";
import { Card, CardHeader } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { deleteMailTemplate, saveMailSettings, saveMailTemplate } from "@/server/actions/mailbox";
import { requireAdmin } from "@/server/authz";
import { getMailSettings } from "@/server/mailbox/settings";
import { listTemplates } from "@/server/queries/mailbox";

export const metadata = { title: "Ayarlar | E-posta Merkezi" };
export const dynamic = "force-dynamic";

export default async function MailSettingsPage() {
  await requireAdmin("admin.mail.manage");
  const settings = await getMailSettings();
  const templates = await listTemplates();
  return (
    <div className="mx-auto max-w-[900px] space-y-5">
      <MailHeader back />
      <Card>
        <CardHeader title="Gönderen ve imza" icon="PenLine" />
        <ActionForm action={saveMailSettings} className="space-y-4 px-5 pb-5">
          <Field label="Gönderen adı" name="senderName" hint="(alıcının göreceği ad)"><Input name="senderName" defaultValue={settings.senderName} maxLength={80} /></Field>
          <Field label="İmza" name="signature" hint="(her e-postanın altına logoyla birlikte eklenir)"><Textarea name="signature" rows={4} defaultValue={settings.signature} maxLength={1000} /></Field>
          <Field label="Yedek kopya adresi" name="backupTo" hint="(isteğe bağlı)"><Input name="backupTo" type="email" defaultValue={settings.backupTo} placeholder="Boş bırakırsanız e-postalar yalnızca panele gelir" /></Field>
          <p className="text-[13px] text-muted">Yedek kopya için adresin Cloudflare&apos;de doğrulanmış olması gerekir.</p>
          <FormAlert />
          <SubmitButton>Ayarları kaydet</SubmitButton>
        </ActionForm>
      </Card>
      <Card>
        <CardHeader title="Hazır yanıtlar" icon="MessageSquare" />
        <div className="space-y-4 px-5 pb-5">
          <p className="text-sm text-muted">Sık yazdığınız metinleri kaydedin, e-posta yazarken tek seçimle ekleyin.</p>
          {templates.map((t) => (
            <details key={t.id} className="rounded-2xl border border-line">
              <summary className="cursor-pointer px-4 py-3 text-sm font-semibold">{t.title}</summary>
              <div className="border-t border-line p-4">
                <ActionForm action={saveMailTemplate} className="space-y-3">
                  <input type="hidden" name="id" value={t.id} />
                  <Field label="Başlık" name="title"><Input id={`t-${t.id}`} name="title" defaultValue={t.title} maxLength={100} /></Field>
                  <Field label="Metin" name="body"><Textarea id={`b-${t.id}`} name="body" rows={5} defaultValue={t.body} /></Field>
                  <FormAlert />
                  <SubmitButton size="sm">Kaydet</SubmitButton>
                </ActionForm>
                <form action={deleteMailTemplate} className="mt-3"><input type="hidden" name="id" value={t.id} /><ConfirmButton question="Hazır yanıt silinsin mi?" className="flex items-center gap-1.5 text-[13px] font-semibold text-red-700 hover:underline"><Icon name="Trash2" className="size-4" /> Bu hazır yanıtı sil</ConfirmButton></form>
              </div>
            </details>
          ))}
          <ActionForm action={saveMailTemplate} resetOnSuccess className="space-y-3 rounded-2xl bg-ivory p-4">
            <h3 className="text-sm font-semibold">Yeni hazır yanıt</h3>
            <Field label="Başlık" name="title"><Input name="title" maxLength={100} placeholder="Örneğin: Başvuru alındı" /></Field>
            <Field label="Metin" name="body"><Textarea name="body" rows={5} /></Field>
            <FormAlert />
            <SubmitButton size="sm" variant="outline">Ekle</SubmitButton>
          </ActionForm>
        </div>
      </Card>
    </div>
  );
}
