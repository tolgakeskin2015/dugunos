import { eq } from "drizzle-orm";
import { db } from "@/db";
import { socialApps } from "@/db/schema";
import { CopyButton } from "@/components/social/copy-button";
import { PlatformIcon } from "@/components/social/platform";
import { SlotsEditor } from "@/components/social/slots-editor";
import { SocialHeader } from "@/components/social/tabs";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { decrypt } from "@/lib/crypto";
import { SOCIAL_PLATFORMS, type SocialPlatform } from "@/lib/social";
import { chooseMetaPage, disconnectSocialAccount, saveSocialApp, saveSocialSettings, testSocialAccount } from "@/server/actions/social";
import { requireAdmin } from "@/server/authz";
import { getAccounts, getSocialSettings } from "@/server/social";
import { META_SCOPES, type MetaPage } from "@/server/social/meta";
import { redirectUri } from "../baglan/oauth";

export const metadata = { title: "Hesaplar ve Ayarlar | Sosyal Medya Merkezi" };
export const dynamic = "force-dynamic";

const RESULTS: Record<string, { ok: boolean; text: string }> = {
  "sayfa-sec": { ok: true, text: "Facebook bağlantısı kuruldu. Aşağıdan DüğünOS'un Sayfasını seçin." },
  "youtube-tamam": { ok: true, text: "YouTube kanalı bağlandı." },
  vazgecildi: { ok: false, text: "İzin verilmediği için hesap bağlanmadı." },
  gecersiz: { ok: false, text: "Bağlantının süresi doldu. Yeniden deneyin." },
  "uygulama-yok": { ok: false, text: "Önce uygulama kimliği ve anahtarını kaydedin." },
  "sayfa-yok": { ok: false, text: "Yönettiğiniz bir Facebook Sayfası bulunamadı. Önce Sayfa oluşturun ve izin ekranında onu seçin." },
  hata: { ok: false, text: "Platform bağlantıyı kabul etmedi." },
};

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-sm leading-relaxed">
      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-powder text-xs font-bold text-plum">{n}</span>
      <div className="min-w-0 flex-1">{children}</div>
    </li>
  );
}
const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">{children}</a>;
/** Bilinçli olarak düz bağlantı: hedef bir sayfa değil, platforma yönlendiren uçtur (önceden yüklenmemeli). */
function ConnectLink({ provider, children }: { provider: "meta" | "google"; children: React.ReactNode }) {
  const href = `/yonetim/sosyal-medya/baglan/${provider}`;
  return <a href={href} className={buttonClass()}>{children}</a>;
}
function CopyLine({ value }: { value: string }) {
  return <div className="mt-1.5 flex flex-wrap items-center gap-2"><code className="min-w-0 rounded-lg bg-ivory px-2 py-1 text-xs break-all">{value}</code><CopyButton text={value} label="Kopyala" /></div>;
}

export default async function SocialAccountsPage({ searchParams }: { searchParams: Promise<{ sonuc?: string; ayrinti?: string }> }) {
  await requireAdmin("admin.social.manage");
  const [{ sonuc, ayrinti }, accounts, settings, apps] = await Promise.all([searchParams, getAccounts(), getSocialSettings(), db.select({ provider: socialApps.provider, clientId: socialApps.clientId }).from(socialApps)]);
  const [pendingRow] = await db.select({ p: socialApps.pendingEnc }).from(socialApps).where(eq(socialApps.provider, "meta")).limit(1);
  // Erişim anahtarları sayfaya gönderilmez; yalnızca ad ve kimlik gösterilir
  const pages = pendingRow?.p ? (JSON.parse(decrypt(pendingRow.p)) as MetaPage[]).map((x) => ({ id: x.id, name: x.name, ig: x.ig?.username ?? null })) : [];
  const app = (p: string) => apps.find((x) => x.provider === p);
  const result = sonuc ? RESULTS[sonuc] : undefined;

  const account = (platform: SocialPlatform) => {
    const a = accounts.find((x) => x.platform === platform);
    return (
      <div key={platform} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line p-3">
        <PlatformIcon platform={platform} className="size-6 text-plum" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{SOCIAL_PLATFORMS[platform].label}</p>
          <p className="truncate text-sm text-muted">{a ? a.displayName : "Bağlı değil"}</p>
          {a?.status === "error" && <p className="text-sm text-red-700">{a.lastError}</p>}
        </div>
        {a && <Badge tone={a.status === "connected" ? "success" : "danger"}>{a.status === "connected" ? "Bağlı" : "Yeniden bağlanmalı"}</Badge>}
        {a && (
          <div className="flex w-full flex-wrap items-center gap-2">
            <ActionForm action={testSocialAccount} className="flex flex-wrap items-center gap-2"><input type="hidden" name="platform" value={platform} /><SubmitButton size="sm" variant="soft" pendingText="Sınanıyor…">Bağlantıyı sına</SubmitButton><FormAlert /></ActionForm>
            <form action={disconnectSocialAccount}><input type="hidden" name="platform" value={platform} /><button className={buttonClass("ghost", "sm")}>Bağlantıyı kaldır</button></form>
          </div>
        )}
      </div>
    );
  };

  const appForm = (provider: "meta" | "google", idLabel: string, secretLabel: string) => (
    <ActionForm action={saveSocialApp} className="space-y-3 rounded-2xl bg-ivory p-4">
      <input type="hidden" name="provider" value={provider} />
      <Field label={idLabel} name="clientId"><Input name="clientId" id={`${provider}-id`} defaultValue={app(provider)?.clientId} autoComplete="off" required /></Field>
      <Field label={secretLabel} name="secret" hint={app(provider) ? "(kayıtlı; değiştirmek için yeniden girin)" : undefined}><Input name="secret" id={`${provider}-secret`} type="password" autoComplete="new-password" required /></Field>
      <FormAlert />
      <SubmitButton size="sm" variant="outline">Kaydet</SubmitButton>
    </ActionForm>
  );

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <SocialHeader active="/hesaplar" />
      {result && (
        <div role={result.ok ? "status" : "alert"} className={`rounded-xl border px-4 py-3 text-sm ${result.ok ? "border-green-200 bg-green-50 text-success" : "border-red-200 bg-red-50 text-red-800"}`}>
          {result.text}{sonuc === "hata" && ayrinti ? ` Platformun yanıtı: ${ayrinti}` : ""}
        </div>
      )}

      {pages.length > 0 && (
        <Card className="border-brand/40 p-5">
          <h2 className="font-display text-xl font-semibold text-plum">DüğünOS&apos;un Sayfasını seçin</h2>
          <p className="mt-1 text-sm text-muted">Paylaşımlar yalnızca seçtiğiniz Sayfada ve ona bağlı Instagram hesabında yapılır.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {pages.map((p) => (
              <ActionForm key={p.id} action={chooseMetaPage} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line p-3">
                <input type="hidden" name="pageId" value={p.id} />
                <div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.name}</p><p className="truncate text-sm text-muted">{p.ig ? `Instagram: @${p.ig}` : "Bağlı Instagram hesabı yok"}</p></div>
                <SubmitButton size="sm">Bunu kullan</SubmitButton>
                <FormAlert />
              </ActionForm>
            ))}
          </div>
        </Card>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Card className="space-y-4 p-5">
          <h2 className="font-display text-xl font-semibold text-plum">Instagram ve Facebook</h2>
          {account("instagram")}
          {account("facebook")}
          {app("meta") && <ConnectLink provider="meta">{accounts.some((a) => a.platform === "facebook") ? "Yeniden bağla ya da Sayfa değiştir" : "Facebook ile bağlan"}</ConnectLink>}
          <details className="group rounded-2xl border border-line p-4" open={!app("meta")}>
            <summary className="flex cursor-pointer items-center justify-between font-semibold">Kurulum adımları <Icon name="ChevronDown" className="size-4 transition-transform group-open:rotate-180" /></summary>
            <ol className="mt-4 space-y-3">
              <Step n={1}>DüğünOS için bir Facebook Sayfası açın. Instagram hesabını &quot;profesyonel&quot; yapın ve bu Sayfaya bağlayın.</Step>
              <Step n={2}><Out href="https://developers.facebook.com/apps/">Meta geliştirici sayfasında</Out> bir uygulama oluşturun. Facebook Sayfası yönetimi ve Instagram içerik paylaşımı kullanım alanlarını ekleyin, şu izinleri açın: <CopyLine value={META_SCOPES.join(", ")} /></Step>
              <Step n={3}>Facebook ile Giriş ayarlarında &quot;Geçerli OAuth Yönlendirme URI&apos;leri&quot; alanına bu adresi yapıştırın: <CopyLine value={redirectUri("meta")} /></Step>
              <Step n={4}>Uygulamayı &quot;Canlı&quot; (Live) duruma alın. Geliştirme durumundaki uygulamanın Facebook paylaşımlarını yalnızca siz görürsünüz.</Step>
              <Step n={5}>Ayarlar → Temel sayfasındaki uygulama kimliğini ve gizli anahtarı aşağıya kaydedin, sonra &quot;Facebook ile bağlan&quot; düğmesine basın.</Step>
            </ol>
            <div className="mt-4">{appForm("meta", "Uygulama kimliği (App ID)", "Uygulama gizli anahtarı (App Secret)")}</div>
          </details>
        </Card>

        <Card className="space-y-4 p-5">
          <h2 className="font-display text-xl font-semibold text-plum">YouTube (Google)</h2>
          {account("youtube")}
          {app("google") && <ConnectLink provider="google">{accounts.some((a) => a.platform === "youtube") ? "Kanalı yeniden bağla" : "Google ile bağlan"}</ConnectLink>}
          <details className="group rounded-2xl border border-line p-4" open={!app("google")}>
            <summary className="flex cursor-pointer items-center justify-between font-semibold">Kurulum adımları <Icon name="ChevronDown" className="size-4 transition-transform group-open:rotate-180" /></summary>
            <ol className="mt-4 space-y-3">
              <Step n={1}>DüğünOS için bir YouTube kanalı açın.</Step>
              <Step n={2}><Out href="https://console.cloud.google.com/apis/library/youtube.googleapis.com">Google Cloud&apos;da</Out> bir proje oluşturun ve YouTube Data API v3&apos;ü etkinleştirin.</Step>
              <Step n={3}>OAuth izin ekranını &quot;Harici&quot; olarak kurun ve &quot;Yayında&quot; (In production) durumuna alın. &quot;Test&quot; durumunda bırakılırsa bağlantı 7 günde bir kopar.</Step>
              <Step n={4}>&quot;Web uygulaması&quot; türünde bir OAuth istemcisi oluşturun ve yönlendirme adresi olarak bunu ekleyin: <CopyLine value={redirectUri("google")} /></Step>
              <Step n={5}>İstemci kimliğini ve gizli anahtarı aşağıya kaydedin, sonra &quot;Google ile bağlan&quot; düğmesine basın. Google &quot;doğrulanmamış uygulama&quot; uyarısı gösterirse Gelişmiş → Devam et deyin; uygulama sizin.</Step>
            </ol>
            <div className="mt-4">{appForm("google", "İstemci kimliği (Client ID)", "İstemci gizli anahtarı (Client Secret)")}</div>
          </details>
        </Card>

        <Card className="space-y-4 p-5">
          <h2 className="font-display text-xl font-semibold text-plum">Paylaşım düzeni</h2>
          <ActionForm action={saveSocialSettings} className="space-y-5">
            <fieldset className="space-y-2">
              <legend className="mb-1.5 text-sm font-medium">Çalışma şekli</legend>
              {([
                ["onay", "Onaylı", "Siz onaylamadan hiçbir gönderi paylaşılmaz."],
                ["otomatik", "Tam otomatik", "Hazır gelen içerikler sırayla haftalık saatlere yerleşir ve onay beklemeden paylaşılır. En az bir hesap bağlı olmalıdır."],
              ] as const).map(([v, l, t]) => (
                <label key={v} className="flex cursor-pointer gap-3 rounded-2xl border border-line p-3 has-[:checked]:border-brand has-[:checked]:bg-powder-50">
                  <input type="radio" name="mode" value={v} defaultChecked={settings.mode === v} className="mt-1 size-4 accent-brand" />
                  <span><span className="block text-sm font-semibold">{l}</span><span className="block text-sm text-muted">{t}</span></span>
                </label>
              ))}
            </fieldset>
            <div>
              <p className="mb-1.5 text-sm font-medium">Haftalık paylaşım saatleri <span className="font-normal text-muted">(Türkiye saati)</span></p>
              <SlotsEditor initial={settings.slots} />
            </div>
            <FormAlert />
            <SubmitButton>Ayarları kaydet</SubmitButton>
          </ActionForm>
        </Card>

        <Card className="space-y-3 p-5">
          <h2 className="font-display text-xl font-semibold text-plum">TikTok ve X</h2>
          <p className="text-sm leading-relaxed text-muted">Bu iki platformda paylaşımı siz yaparsınız. Zamanı gelince bildirim gelir; gönderi sayfasından dosyayı indirip metni tek dokunuşla kopyalarsınız.</p>
          <ul className="space-y-2 text-sm leading-relaxed">
            <li><strong>TikTok:</strong> yalnızca kendi hesabına paylaşım yapan uygulamalara izin vermiyor.</li>
            <li><strong>X:</strong> otomatik paylaşım için gönderi başına ücret alıyor.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
