import Link from "next/link";
import type { ReactNode } from "react";
import { ModuleHeader, Stat } from "@/components/panel/module-tabs";
import { ApproveAll } from "@/components/social/approve-all";
import { whenLabel } from "@/components/social/post-card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { AUTO_INVITE_MAX_DAILY, IYS_VALID_DAYS, companyReady } from "@/lib/auto-invite";
import { importIysResult, markOptoutsReported, saveAutoInviteSettings } from "@/server/actions/auto-invite";
import { requireAdmin } from "@/server/authz";
import { autoInviteStats, unreportedOptouts } from "@/server/auto-invite";
import { getAutoInviteSettings } from "@/server/auto-invite-settings";
import { socialStock } from "@/server/social/stock";

export const metadata = { title: "Tanıtım ve Davet" };
export const dynamic = "force-dynamic";

/** Yasal metinlerde yayımlanan şirket unvanı */
const DEFAULT_TITLE = "TATİLPOİNT TURİZM TİCARET LİMİTED ŞİRKETİ";
const CSV = "/yonetim/otomatik/tanitim/iys.csv";
const hours = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

function Step({ ok, title, children }: { ok: boolean; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${ok ? "bg-green-50 text-success" : "bg-amber-50 text-amber-700"}`}>
        <Icon name={ok ? "Check" : "Hourglass"} className="size-3.5" />
        <span className="sr-only">{ok ? "Tamam" : "Bekliyor"}</span>
      </span>
      <div className="min-w-0 flex-1 space-y-2">
        <p className="font-semibold">{title}</p>
        {children}
      </div>
    </li>
  );
}

export default async function PromotionPage() {
  const { perms } = await requireAdmin("admin.businesses.manage");
  const [settings, st, outs, stock] = await Promise.all([getAutoInviteSettings(), autoInviteStats(), unreportedOptouts(), socialStock()]);
  const company = companyReady(settings.sender);
  const toCheck = st.unchecked + st.stale;
  const state = !settings.enabled ? { tone: "neutral" as const, label: "Kapalı" } : st.ready ? { tone: "success" as const, label: "Çalışıyor" } : { tone: "warning" as const, label: st.waiting ? "İYS denetimi bekliyor" : "Sırada firma yok" };

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <ModuleHeader icon="Megaphone" title="Tanıtım ve Davet" text="Sosyal medya paylaşımları ve firma davetleri buradan sırayla yürür." />

      {perms.has("admin.social.manage") && (
        <Card className="space-y-4 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-plum">Sosyal medya</h2>
              <p className="mt-1 max-w-2xl text-sm text-muted">
                {stock.mode === "otomatik" ? "Onaysız paylaşım açık: hazır gönderiler boş saatlere kendiliğinden yerleşir." : "Onaysız paylaşım kapalı: siz onaylamadan hiçbir gönderi paylaşılmaz."} Haftada {stock.perWeek} paylaşım saati tanımlı.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ButtonLink href="/yonetim/sosyal-medya/icerikler?durum=taslak" variant="soft" size="sm">Gönderileri gör</ButtonLink>
              <ButtonLink href="/yonetim/sosyal-medya/hesaplar" variant="ghost" size="sm">Çalışma şekli ve saatler</ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
            <Stat label="Onayınızı bekleyen" value={stock.drafts} icon="Hourglass" />
            <Stat label="Planlanan" value={stock.planned} icon="CalendarClock" hint={stock.plannedUntil ? `Son paylaşım: ${whenLabel(stock.plannedUntil)}` : "Takvim boş"} tone={stock.planned ? "success" : "danger"} />
            <Stat label="Eldeki içerik" value={stock.days === null ? "Saat tanımlı değil" : `${stock.days} gün yeter`} icon="Layers" />
          </div>
          <ApproveAll count={stock.drafts} />
        </Card>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_420px]">
        <Card className="space-y-5 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="flex flex-wrap items-center gap-2 font-display text-xl font-semibold text-plum">Firma davetleri <Badge tone={state.tone}>{state.label}</Badge></h2>
              <p className="mt-1 text-sm text-muted">Listenize eklediğiniz firmalara davet e-postası hafta içi sırayla gider. Bir firmaya bir kez gönderilir.</p>
            </div>
            <ButtonLink href="/yonetim/firma-davetleri" variant="soft" size="sm">Firma ekle</ButtonLink>
          </div>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            <Stat label="Sırada bekleyen" value={st.waiting} icon="Users" />
            <Stat label="Gönderime hazır" value={st.ready} icon="BadgeCheck" tone="success" />
            <Stat label="Denetim bekleyen" value={toCheck} icon="ShieldCheck" />
            <Stat label="Bugün gönderilen" value={st.today} icon="Send" />
          </div>
          <ol className="space-y-5 border-t border-line pt-5 text-sm leading-relaxed">
            <Step ok={company} title="Şirket bilgileri">
              <p className="text-muted">Her davette şirket unvanı ve MERSİS numarası yazmalıdır. {company ? "Kayıtlı." : "Gönderim ayarlarından girin."}</p>
            </Step>
            <Step ok={st.waiting > 0 && toCheck === 0} title="Adresleri İYS'ye yükleyin">
              <p className="text-muted">Firmalara önceden izin almadan davet gönderilebilir, ancak adreslerin önce İleti Yönetim Sistemi&apos;ne (İYS) &quot;tacir&quot; olarak kaydedilmesi ve ret verip vermediklerine bakılması gerekir.</p>
              {toCheck > 0 ? <a href={CSV} download className={buttonClass("outline", "sm")}><Icon name="Download" className="size-4" /> {toCheck} adresi indir</a> : <p className="text-muted">{st.waiting ? "Denetlenecek adres kalmadı." : "Önce davet listesine e-postası olan firmalar ekleyin."}</p>}
              <p className="text-xs text-muted">Dosyanın sütunları: izin türü, izin kaynağı, alıcı, durum, tarih, alıcı tipi. İYS ekranı farklı bir şablon isterse adresleri o şablona kopyalayın.</p>
            </Step>
            <Step ok={st.ready > 0} title="İYS sonucunu geri yükleyin">
              <p className="text-muted">İYS&apos;den tacir izin listesini (CSV ya da Excel) indirip buraya yükleyin. Onaylılar sıraya girer, ret verenlere gönderilmez. Sonuç {IYS_VALID_DAYS} gün geçerlidir; süre dolunca gönderim durur ve size haber verilir.</p>
              <ActionForm action={importIysResult} resetOnSuccess className="space-y-3">
                <Field label="İYS izin listesi" name="file"><input id="file" type="file" name="file" accept=".csv,.txt,.xlsx" required className="block w-full text-sm" /></Field>
                <FormAlert />
                <SubmitButton size="sm" variant="outline" pendingText="İşleniyor…">Sonucu yükle</SubmitButton>
              </ActionForm>
              {st.refused > 0 && <p className="text-muted">Bugüne kadar {st.refused} firma İYS&apos;de ret vermiş görünüyor.</p>}
            </Step>
          </ol>
        </Card>

        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="font-display text-xl font-semibold text-plum">Gönderim ayarları</h2>
            <ActionForm action={saveAutoInviteSettings} keepValues className="mt-4 space-y-4">
              <label className="flex cursor-pointer gap-3 rounded-2xl border border-line p-3 has-[:checked]:border-brand has-[:checked]:bg-powder-50">
                <input type="checkbox" name="enabled" key={String(settings.enabled)} defaultChecked={settings.enabled} className="mt-1 size-4 accent-brand" />
                <span><span className="block text-sm font-semibold">Davetleri otomatik gönder</span><span className="block text-sm text-muted">Yalnızca İYS denetiminden geçen adreslere gider.</span></span>
              </label>
              <Field label="Şirket unvanı" name="title"><Input name="title" defaultValue={settings.sender.title || DEFAULT_TITLE} /></Field>
              <Field label="MERSİS numarası" name="mersis" hint="(16 rakam)"><Input name="mersis" inputMode="numeric" defaultValue={settings.sender.mersis} /></Field>
              <Field label="Günlük davet" name="daily" hint={`(en fazla ${AUTO_INVITE_MAX_DAILY})`}><Input name="daily" type="number" min={1} max={AUTO_INVITE_MAX_DAILY} defaultValue={settings.daily} required /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Başlangıç" name="from"><Select key={settings.from} name="from" defaultValue={settings.from}>{hours(8, 19).map((h) => <option key={h} value={h}>{String(h).padStart(2, "0")}:00</option>)}</Select></Field>
                <Field label="Bitiş" name="to"><Select key={settings.to} name="to" defaultValue={settings.to}>{hours(9, 20).map((h) => <option key={h} value={h}>{String(h).padStart(2, "0")}:00</option>)}</Select></Field>
              </div>
              <FormAlert />
              <SubmitButton>Ayarları kaydet</SubmitButton>
            </ActionForm>
          </Card>

          <Card className="space-y-3 p-5 text-sm">
            <h2 className="flex flex-wrap items-center gap-2 font-display text-xl font-semibold text-plum">Ret bildirimleri {outs.length > 0 && <Badge tone="danger">{outs.length}</Badge>}</h2>
            <p className="text-muted">E-postadaki &quot;abonelikten çık&quot; bağlantısını kullananlara bir daha davet gitmez. Bu retler 3 iş günü içinde İYS&apos;ye de işlenmelidir.</p>
            {outs.length > 0 && <a href={`${CSV}?tur=ret`} download className={buttonClass("outline", "sm")}><Icon name="Download" className="size-4" /> Ret listesini indir</a>}
            <ActionForm action={markOptoutsReported} className="space-y-3">
              <input type="hidden" name="ids" value={outs.map((o) => o.id).join(",")} />
              <FormAlert />
              {outs.length > 0 && <SubmitButton size="sm" variant="soft">İYS&apos;ye bildirdim</SubmitButton>}
            </ActionForm>
            {outs.length === 0 && <p className="text-muted">Bekleyen ret yok.</p>}
          </Card>
          <p className="px-1 text-xs text-muted"><Link href="/yonetim/firma-davetleri" className="font-semibold text-brand hover:underline">Firma Davetleri</Link> ekranındaki tekil davetleri göndermeden önce de adresi İYS&apos;de denetleyin.</p>
        </div>
      </div>
    </div>
  );
}
