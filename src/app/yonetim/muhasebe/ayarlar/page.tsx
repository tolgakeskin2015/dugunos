import { AccountingHeader } from "@/components/accounting/header";
import { CopyButton } from "@/components/social/copy-button";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { disconnectParasut, saveAccountingSettings, saveParasutApp, saveParasutCompany } from "@/server/actions/accounting";
import { getConnection, listCompanies, parasutRedirectUri } from "@/server/accounting/parasut";
import { requireAdmin } from "@/server/authz";
import { getAccountingSettings } from "@/server/queries/accounting";

export const metadata = { title: "Bağlantı ve ayarlar | Muhasebe" };
export const dynamic = "force-dynamic";
const ROOT = "/yonetim/muhasebe/ayarlar";
const CONNECT = "/yonetim/muhasebe/baglan";
const RESULTS: Record<string, { ok: boolean; text: string }> = {
  tamam: { ok: true, text: "Paraşüt bağlandı. Artık faturalar buradan kesilebilir." },
  "firma-sec": { ok: true, text: "Paraşüt izni alındı. Şimdi firmayı seçin." },
  vazgecildi: { ok: false, text: "İzin verilmediği için bağlantı kurulmadı." },
  gecersiz: { ok: false, text: "Bağlantının süresi doldu. Yeniden deneyin." },
  "uygulama-yok": { ok: false, text: "Önce Client ID ve Client Secret bilgilerini kaydedin." },
  hata: { ok: false, text: "Paraşüt bağlantıyı kabul etmedi." },
};
const Out = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand hover:underline">{children}</a>;

export default async function AccountingSettingsPage({ searchParams }: { searchParams: Promise<{ sonuc?: string; ayrinti?: string }> }) {
  await requireAdmin("admin.accounting.manage");
  const { sonuc, ayrinti } = await searchParams;
  const [settings, c] = await Promise.all([getAccountingSettings(), getConnection()]);
  const choosing = c?.status === "waiting" && !!c.tokenEnc;
  const companies = choosing ? await listCompanies().catch(() => []) : [];
  const result = sonuc ? RESULTS[sonuc] : undefined;
  const connected = c?.status === "connected";

  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <AccountingHeader active={ROOT} />
      {result && <p role="status" className={`rounded-xl px-4 py-3 text-sm ${result.ok ? "bg-green-50 text-success" : "bg-red-50 text-red-800"}`}>{result.text}{!result.ok && ayrinti ? ` ${ayrinti}` : ""}</p>}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Card>
          <div className="flex flex-wrap items-center justify-between gap-2 pr-5"><CardHeader title="Paraşüt bağlantısı" icon="Zap" /><Badge tone={connected ? "success" : c?.status === "error" ? "danger" : "neutral"}>{connected ? "Bağlı" : c?.status === "error" ? "Yeniden bağlanmalı" : "Bağlı değil"}</Badge></div>
          <div className="space-y-5 px-5 pb-5 text-sm">
            {connected ? (
              <p>Bağlı firma: <strong>{c.companyName ?? c.companyId}</strong>. Fatura ekranındaki onayınızla resmî fatura Paraşüt üzerinden kesilir, dosyası burada saklanır.</p>
            ) : (
              <p>Bağlantı kurulunca e-Fatura ve e-Arşiv faturaları bu panelden onayınızla kesilir. Bağlantı olmadan da gelir gider defteri çalışır; başka yerde kestiğiniz faturaları numarasıyla kaydedebilirsiniz.</p>
            )}
            {c?.status === "error" && c.lastError && <p className="rounded-xl bg-red-50 px-3 py-2.5 text-red-800">{c.lastError}</p>}
            {choosing && (
              <div className="space-y-3 rounded-2xl bg-powder-50 p-4">
                <p className="font-semibold">Hangi firma kullanılacak?</p>
                {companies.map((x) => (
                  <ActionForm key={x.id} action={saveParasutCompany} className="flex flex-wrap items-center gap-2"><input type="hidden" name="companyId" value={x.id} /><SubmitButton variant="outline" size="sm">{x.name}</SubmitButton><FormAlert /></ActionForm>
                ))}
                {!companies.length && (
                  <ActionForm action={saveParasutCompany} className="space-y-3"><Field label="Paraşüt firma numarası" name="companyId" hint="Paraşüt açıkken adres çubuğundaki sayı"><Input name="companyId" inputMode="numeric" maxLength={12} /></Field><SubmitButton size="sm">Firmayı doğrula</SubmitButton><FormAlert /></ActionForm>
                )}
              </div>
            )}
            {!connected && (
              <ol className="list-decimal space-y-4 pl-5 marker:font-bold marker:text-brand">
                <li><Out href="https://www.parasut.com/on-muhasebe-fiyatlari">Paraşüt&apos;te hesap açın</Out> ve e-Fatura başvurusunu tamamlayın. Ücretlidir, deneme süresi vardır.</li>
                <li><Out href="https://devhub.parasut.com/api-basvuru">Paraşüt geliştirici sayfasında</Out> “Paraşüt Kullanıcısıyım” seçeneğiyle API başvurusu yapın. Dönüş adresi olarak bunu yazın:
                  <span className="mt-1.5 flex flex-wrap items-center gap-2"><code className="min-w-0 rounded-lg bg-ivory px-2 py-1 text-xs break-all">{parasutRedirectUri()}</code><CopyButton text={parasutRedirectUri()} label="Kopyala" /></span></li>
                <li>Size verilen iki bilgiyi buraya yazın. Şifreli saklanır.
                  <ActionForm action={saveParasutApp} className="mt-3 space-y-3 rounded-2xl bg-ivory p-4">
                    <Field label="Client ID" name="clientId"><Input name="clientId" defaultValue={c?.clientId} autoComplete="off" /></Field>
                    <Field label="Client Secret" name="secret" hint={c ? "kayıtlı; değiştirmek için yeniden yazın" : undefined}><Input name="secret" type="password" autoComplete="new-password" /></Field>
                    <SubmitButton variant="soft">Kaydet</SubmitButton><FormAlert />
                  </ActionForm></li>
                {/* Düz bağlantı: hedef sayfa değil, Paraşüt'e yönlendiren uçtur (önceden yüklenmemeli) */}
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                <li>{c ? <a href={CONNECT} className={buttonClass()}>Paraşüt&apos;e bağlan</a> : "Kaydettikten sonra burada “Paraşüt'e bağlan” düğmesi çıkar."}</li>
              </ol>
            )}
            {c && <details><summary className="cursor-pointer text-muted">Bağlantıyı kaldır</summary><form action={disconnectParasut} className="mt-2"><button className={buttonClass("danger", "sm")}>Evet, kaldır</button></form></details>}
          </div>
        </Card>
        <Card className="h-fit">
          <CardHeader title="Mali müşavir" icon="UserRound" />
          <ActionForm action={saveAccountingSettings} keepValues className="space-y-3 px-5 pb-5">
            <p className="text-sm text-muted">Ay sonunda gelir gider ve fatura dökümü, Özet sekmesinden tek tuşla bu adrese gider.</p>
            <Field label="Adı" name="accountantName"><Input name="accountantName" defaultValue={settings.accountantName} maxLength={120} /></Field>
            <Field label="E-postası" name="accountantEmail"><Input name="accountantEmail" type="email" defaultValue={settings.accountantEmail} /></Field>
            <SubmitButton>Kaydet</SubmitButton><FormAlert />
          </ActionForm>
        </Card>
      </div>
    </div>
  );
}
