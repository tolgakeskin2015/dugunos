import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { pushDevices, userProfiles } from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { NOTIFICATION_TYPES } from "@/lib/notification-types";
import { marketingConsent } from "@/server/queries/consent";
import { changePassword, requestAccountDeletion, saveNotificationPrefs, testPush } from "@/server/actions/account";
import type { Viewer } from "@/lib/auth/session";
import { TwoFactorSettings } from "./security-settings";

export async function AccountSections({ viewer }: { viewer: Viewer }) {
  const [profile] = await db.select().from(userProfiles).where(eq(userProfiles.userId, viewer.id));
  const isAdmin = viewer.accountType === "admin";
  const marketing = isAdmin ? false : await marketingConsent(viewer.id);
  const types = NOTIFICATION_TYPES.filter((t) => t.audience.includes(viewer.accountType));
  const prefs = profile?.notificationPrefs?.email ?? {};
  const pushPrefs = profile?.notificationPrefs?.push ?? {};
  // Telefon tercihi yalnızca uygulamadan bildirim izni vermiş kişiye görünür
  const hasPhone = (await db.$count(pushDevices, eq(pushDevices.userId, viewer.id))) > 0;
  return (
    <>
      <Card>
        <CardHeader title="Güvenlik" icon="ShieldCheck" />
        <div className="px-5 pb-5">
          <TwoFactorSettings enabled={viewer.totpEnabled} />
        </div>
        <ActionForm action={changePassword} resetOnSuccess className="grid gap-3 border-t border-line px-5 py-5 sm:grid-cols-3">
          <div className="sm:col-span-3">
            <p className="font-semibold text-ink">Şifre değiştir</p>
            <p className="text-sm text-muted">Değiştirdiğinizde diğer cihazlardaki oturumlar kapanır, bu cihaz açık kalır.</p>
          </div>
          <Field label="Mevcut şifre" name="currentPassword"><Input name="currentPassword" type="password" autoComplete="current-password" /></Field>
          <Field label="Yeni şifre" name="newPassword"><Input name="newPassword" type="password" autoComplete="new-password" /></Field>
          <Field label="Yeni şifre (tekrar)" name="newPassword2"><Input name="newPassword2" type="password" autoComplete="new-password" /></Field>
          <div className="sm:col-span-3"><FormAlert /></div>
          <SubmitButton className="sm:justify-self-start">Şifreyi değiştir</SubmitButton>
        </ActionForm>
      </Card>
      <Card>
        <CardHeader title="Bildirim tercihleri" icon="Bell" />
        <ActionForm action={saveNotificationPrefs} keepValues className="px-5 pb-5">
          <FormAlert />
          <p className="mb-3 text-sm text-muted">Sistem içi bildirimler her zaman panelinizde görünür. Aşağıdan hangi bildirimlerin e-posta {hasPhone ? "veya telefon bildirimi olarak" : "ile"} de gönderileceğini seçin.</p>
          {hasPhone && <input type="hidden" name="pushShown" value="1" />}
          <div className={hasPhone ? "divide-y divide-line/60" : "grid gap-2 sm:grid-cols-2"}>
            {types.map((t) =>
              hasPhone ? (
                <fieldset key={t.key} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-sm">
                  <legend className="float-left contents">{t.label}</legend>
                  <input type="hidden" name="types" value={t.key} />
                  <span className="ml-auto flex gap-4">
                    <label className="flex items-center gap-1.5"><input type="checkbox" name={`push_${t.key}`} defaultChecked={pushPrefs[t.key] ?? true} className="size-4 accent-brand" /> Telefon</label>
                    <label className="flex items-center gap-1.5"><input type="checkbox" name={`email_${t.key}`} defaultChecked={prefs[t.key] ?? true} className="size-4 accent-brand" /> E-posta</label>
                  </span>
                </fieldset>
              ) : (
                <label key={t.key} className="flex items-center gap-2 text-sm">
                  <input type="hidden" name="types" value={t.key} />
                  <input type="checkbox" name={`email_${t.key}`} defaultChecked={prefs[t.key] ?? true} className="size-4 accent-brand" /> {t.label}
                </label>
              ),
            )}
          </div>
          {!isAdmin && <label className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-sm">
            <input type="hidden" name="marketingShown" value="1" />
            <input type="checkbox" name="marketing" defaultChecked={marketing} className="mt-0.5 size-4 accent-brand" />
            <span>Kampanya ve duyurular için e-postayla ticari elektronik ileti almak istiyorum (<Link href="/yasal/ticari-ileti-onay-metni" target="_blank" className="underline">onay metni</Link>) <span className="text-muted">(ayrı izin; istediğiniz zaman geri alabilirsiniz)</span></span>
          </label>}
          <SubmitButton className="mt-4">Kaydet</SubmitButton>
        </ActionForm>
        {(hasPhone || isAdmin) && (
          <ActionForm action={testPush} className="space-y-3 border-t border-line px-5 py-5">
            <p className="text-sm text-muted">{hasPhone ? "Telefonunuza bildirim gelip gelmediğini deneyebilirsiniz." : "Telefon bildirimi bağlantısının çalıştığını denetler."}</p>
            <FormAlert />
            <SubmitButton variant="outline" pendingText="Deneniyor…">{hasPhone ? "Deneme bildirimi gönder" : "Bağlantıyı denetle"}</SubmitButton>
          </ActionForm>
        )}
      </Card>
      <Card>
        <CardHeader title="Verilerimi indir" icon="FileText" />
        <div className="space-y-3 px-5 pb-5 text-sm">
          <p className="text-muted">KVKK kapsamında hesabınıza ait kişisel verilerin bir kopyasını JSON dosyası olarak indirebilirsiniz. Şifre ve güvenlik anahtarları dosyaya eklenmez.</p>
          <a href="/api/v1/hesap/verilerim" download className="inline-flex rounded-full bg-white px-4 py-2 font-semibold text-ink ring-1 ring-line hover:bg-powder-50">Verilerimi indir</a>
        </div>
      </Card>
      {!isAdmin && <Card>
        <CardHeader title="Hesabı kapat ve verilerimi sil" icon="Trash2" />
        <ActionForm action={requestAccountDeletion} className="space-y-3 px-5 pb-5">
          <p className="text-sm text-muted">
            KVKK kapsamında hesabınızın ve kişisel verilerinizin silinmesini talep edebilirsiniz. Hesabınız hemen kapatılır; yasal saklama yükümlülüğü bulunan kayıtlar (ör. fatura) süresi dolunca silinir.
          </p>
          <FormAlert />
          <Field label="Onaylamak için şifreniz" name="password"><Input name="password" type="password" autoComplete="current-password" className="max-w-sm" /></Field>
          <SubmitButton variant="danger">Hesabımı Kapat</SubmitButton>
        </ActionForm>
      </Card>}
    </>
  );
}
