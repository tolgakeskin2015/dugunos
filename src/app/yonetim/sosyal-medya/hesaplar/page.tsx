import Link from "next/link";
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
import { PLATFORM_KEYS, SOCIAL_PLATFORMS, isPlatform, type SocialPlatform } from "@/lib/social";
import { chooseBufferChannel, chooseMetaPage, disconnectSocialAccount, removeBuffer, saveBufferKey, saveSocialApp, saveSocialSettings, testSocialAccount } from "@/server/actions/social";
import { requireAdmin } from "@/server/authz";
import { getAccounts, getSocialSettings } from "@/server/social";
import { BUFFER_PREFIX, type BufferChannel, viaBuffer } from "@/server/social/buffer";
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

function Step({ n, children }: { n: number | string; children: React.ReactNode }) {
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

export default async function SocialAccountsPage({ searchParams }: { searchParams: Promise<{ sonuc?: string; ayrinti?: string; bagla?: string }> }) {
  await requireAdmin("admin.social.manage");
  const [{ sonuc, ayrinti, bagla }, accounts, settings, apps] = await Promise.all([searchParams, getAccounts(), getSocialSettings(), db.select({ provider: socialApps.provider, clientId: socialApps.clientId, pending: socialApps.pendingEnc }).from(socialApps)]);
  const app = (p: string) => apps.find((x) => x.provider === p);
  const target = isPlatform(bagla) ? bagla : null;
  const waiting = <T,>(p: string) => (app(p)?.pending ? (JSON.parse(decrypt(app(p)!.pending!)) as T[]) : []);
  // Erişim anahtarları sayfaya gönderilmez; yalnızca ad ve kimlik gösterilir
  const pages = waiting<MetaPage>("meta").map((x) => ({ id: x.id, name: x.name, ig: x.ig?.username ?? null }));
  const channels = waiting<BufferChannel>("buffer").sort((a, b) => Number(b.platform === target) - Number(a.platform === target));
  const result = sonuc ? RESULTS[sonuc] : undefined;

  const account = (platform: SocialPlatform) => {
    const a = accounts.find((x) => x.platform === platform);
    return (
      <div key={platform} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line p-3">
        <PlatformIcon platform={platform} className="size-6 text-plum" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{SOCIAL_PLATFORMS[platform].label}</p>
          <p className="truncate text-sm text-muted">{a ? `${a.displayName}${viaBuffer(a.externalId) ? " · Buffer" : ""}` : "Bağlı değil"}</p>
          {a?.status === "error" && <p className="text-sm text-red-700">{a.lastError}</p>}
        </div>
        {a && <Badge tone={a.status === "connected" ? "success" : "danger"}>{a.status === "connected" ? "Bağlı" : "Yeniden bağlanmalı"}</Badge>}
        {a?.status !== "connected" && <Link href={`/yonetim/sosyal-medya/hesaplar?bagla=${platform}#baglan`} className={buttonClass("primary", "sm")}>{a ? "Yeniden bağla" : "Bağlan"}</Link>}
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

      <Card className="space-y-4 p-5">
        <div>
          <h2 className="font-display text-xl font-semibold text-plum">Hesaplarınız</h2>
          <p className="mt-1 text-sm text-muted">Bağladığınız hesaplarda onayladığınız gönderiler saatinde kendiliğinden paylaşılır. Bağlı olmayan platformlar için zamanı gelince size hatırlatma gelir.</p>
        </div>
        <div className="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">{PLATFORM_KEYS.map(account)}</div>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Card id="baglan" className="scroll-mt-24 space-y-4 p-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-plum">{target ? `${SOCIAL_PLATFORMS[target].label} hesabını bağlayın` : "Hesap bağlama"}</h2>
            <p className="mt-1 text-sm text-muted">Bağlantı, sosyal medya paylaşım aracı Buffer üzerinden kurulur. Facebook hesabı gerekmez. Ücretsiz planda 3 hesap bağlanabilir.</p>
          </div>

          {channels.length > 0 && (
            <div className="space-y-3 rounded-2xl border border-brand/40 p-4">
              <p className="font-semibold">Buffer&apos;daki hesaplarınız</p>
              <p className="text-sm text-muted">Yalnızca DüğünOS&apos;a ait hesapları seçin. Seçmediğiniz hesaplarda hiçbir şey paylaşılmaz.</p>
              {channels.map((c) => {
                const used = accounts.some((a) => a.externalId === `${BUFFER_PREFIX}${c.id}`);
                return (
                  <ActionForm key={c.id} action={chooseBufferChannel} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line p-3">
                    <input type="hidden" name="channelId" value={c.id} />
                    <PlatformIcon platform={c.platform} className="size-5 text-plum" />
                    <div className="min-w-0 flex-1"><p className="truncate font-semibold">{c.name}</p><p className="text-sm text-muted">{c.problem ?? SOCIAL_PLATFORMS[c.platform].label}</p></div>
                    {used ? <Badge tone="success">Kullanılıyor</Badge> : !c.problem && <SubmitButton size="sm" pendingText="Bağlanıyor…">Bunu kullan</SubmitButton>}
                    <FormAlert />
                  </ActionForm>
                );
              })}
            </div>
          )}

          <ol className="space-y-3">
            {(!target || target === "instagram") && <Step n="•">Instagram için önce hesabı işletme hesabına çevirin: Instagram uygulaması, Ayarlar, Hesap türü ve araçlar, Profesyonel hesaba geç, İşletme.</Step>}
            <Step n={1}><Out href="https://buffer.com">Buffer&apos;da</Out> ücretsiz hesap açın ya da giriş yapın.</Step>
            <Step n={2}>Buffer&apos;da &quot;Connect Channel&quot; düğmesine basın, {target ? `${SOCIAL_PLATFORMS[target].label} seçeneğine` : "platforma"} dokunun ve izin verin.{(!target || target === "instagram") && <> Instagram&apos;da &quot;Professional&quot; başlığının altındaki &quot;Connect to Instagram&quot; seçeneğini kullanın.</>}</Step>
            {app("buffer") ? (
              <Step n={3}>Hesabı bağladıktan sonra aşağıdan listeyi yenileyin ve hesabı seçin.</Step>
            ) : (
              <Step n={3}><Out href="https://publish.buffer.com/settings/api">Buffer&apos;ın API sayfasında</Out> bir anahtar (API key) oluşturun, bütün izinleri açık bırakın ve anahtarı aşağıya yapıştırın.</Step>
            )}
          </ol>

          {app("buffer") && (
            <ActionForm action={saveBufferKey} className="space-y-3"><SubmitButton pendingText="Buffer'a bakılıyor…">Hesap listesini yenile</SubmitButton><FormAlert /></ActionForm>
          )}
          <details className="group rounded-2xl bg-ivory p-4" open={!app("buffer")}>
            <summary className="flex cursor-pointer items-center justify-between font-semibold">{app("buffer") ? "Buffer anahtarını değiştir" : "Buffer anahtarı"} <Icon name="ChevronDown" className="size-4 transition-transform group-open:rotate-180" /></summary>
            <ActionForm action={saveBufferKey} className="mt-3 space-y-3">
              <Field label="Anahtar (API key)" name="secret" hint="(şifreli saklanır)"><Input name="secret" id="buffer-secret" type="password" autoComplete="new-password" required /></Field>
              <FormAlert />
              <SubmitButton size="sm" pendingText="Denetleniyor…">Kaydet ve hesapları getir</SubmitButton>
            </ActionForm>
            {app("buffer") && <form action={removeBuffer} className="mt-3 border-t border-line pt-3"><button className={buttonClass("ghost", "sm")}>Buffer bağlantısını tamamen kaldır</button></form>}
          </details>
        </Card>

        <div className="space-y-6">
        <Card className="space-y-4 p-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-plum">Buffer kullanmadan bağlama</h2>
            <p className="mt-1 text-sm text-muted">İsteğe bağlıdır. YouTube ve Facebook, geliştirici uygulaması kurularak doğrudan da bağlanabilir ve Buffer&apos;daki 3 hesaplık sınırdan yer kaplamaz.</p>
          </div>
          <details className="group rounded-2xl border border-line p-4" open={target === "youtube" || undefined}>
            <summary className="flex cursor-pointer items-center justify-between font-semibold">YouTube: Google ile <Icon name="ChevronDown" className="size-4 transition-transform group-open:rotate-180" /></summary>
            {app("google") && <div className="mt-4"><ConnectLink provider="google">Google ile bağlan</ConnectLink></div>}
            <ol className="mt-4 space-y-3">
              <Step n={1}>DüğünOS için bir YouTube kanalı açın.</Step>
              <Step n={2}><Out href="https://console.cloud.google.com/apis/library/youtube.googleapis.com">Google Cloud&apos;da</Out> bir proje oluşturun ve YouTube Data API v3&apos;ü etkinleştirin.</Step>
              <Step n={3}>OAuth izin ekranını &quot;Harici&quot; olarak kurun ve &quot;Yayında&quot; (In production) durumuna alın. &quot;Test&quot; durumunda bırakılırsa bağlantı 7 günde bir kopar.</Step>
              <Step n={4}>&quot;Web uygulaması&quot; türünde bir OAuth istemcisi oluşturun ve yönlendirme adresi olarak bunu ekleyin: <CopyLine value={redirectUri("google")} /></Step>
              <Step n={5}>İstemci kimliğini ve gizli anahtarı aşağıya kaydedin, sonra &quot;Google ile bağlan&quot; düğmesine basın. Google &quot;doğrulanmamış uygulama&quot; uyarısı gösterirse Gelişmiş → Devam et deyin; uygulama sizin.</Step>
            </ol>
            <div className="mt-4">{appForm("google", "İstemci kimliği (Client ID)", "İstemci gizli anahtarı (Client Secret)")}</div>
          </details>
          <details className="group rounded-2xl border border-line p-4" open={target === "facebook" || undefined}>
            <summary className="flex cursor-pointer items-center justify-between font-semibold">Facebook Sayfası ve Instagram: Meta ile <Icon name="ChevronDown" className="size-4 transition-transform group-open:rotate-180" /></summary>
            {app("meta") && <div className="mt-4"><ConnectLink provider="meta">Facebook ile bağlan</ConnectLink></div>}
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
        </div>
      </div>
    </div>
  );
}
