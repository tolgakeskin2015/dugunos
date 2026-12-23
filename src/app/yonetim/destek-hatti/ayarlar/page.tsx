import { DESK, DeskHeader } from "@/components/support/desk-header";
import { TryBox } from "@/components/support/try-box";
import { Stat } from "@/components/panel/module-tabs";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Select, SubmitButton } from "@/components/ui/form";
import { DAILY_NEURON_CAP, SUPPORT_MODELS } from "@/lib/support";
import { saveSupportSettings } from "@/server/actions/support-desk";
import { requireAdmin } from "@/server/authz";
import { usageToday } from "@/server/support/ai";
import { supportSummary } from "@/server/support/chat";
import { readSupportSettings } from "@/server/support/settings";

export const metadata = { title: "Ayarlar ve deneme | Destek Hattı" };
export const dynamic = "force-dynamic";

export default async function SupportSettingsPage() {
  await requireAdmin("admin.support.manage");
  const settings = await readSupportSettings();
  const usage = await usageToday();
  const week = await supportSummary(7);
  const models = Object.entries(SUPPORT_MODELS).map(([key, m]) => ({ key, label: m.label }));
  return (
    <div className="mx-auto max-w-[1000px] space-y-5">
      <DeskHeader active={`${DESK}/ayarlar`} waiting={week.waiting} />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Sorulan (7 gün)" value={week.questions} icon="MessageSquare" />
        <Stat label="Size aktarılan" value={week.handedOff} icon="UserRound" />
        <Stat label="İşe yaradı / yaramadı" value={`${week.good} / ${week.bad}`} icon="CircleCheck" />
        <Stat label="Bugünkü ücretsiz hak" value={`%${Math.min(100, Math.round((usage.neurons / DAILY_NEURON_CAP) * 100))}`} icon="Zap" hint={`${usage.calls} yapay zekâ yanıtı`} />
      </div>
      <Card>
        <CardHeader title="Ayarlar" icon="Settings" />
        <ActionForm action={saveSupportSettings} keepValues className="space-y-4 px-5 pb-5">
          <Toggle name="chat" on={settings.chat} title="Sitede sohbet düğmesi" text="Ziyaretçiler, çiftler ve işletmeler sağ alttaki düğmeden yazışabilir." />
          <Toggle name="mailDrafts" on={settings.mailDrafts} title="E-postalara yanıt taslağı" text="info@dugunos.com adresine gelen sorulara taslak hazırlanır. Siz Gönder'e basmadan hiçbir e-posta gitmez; şikâyet, para ve hukuk konularında taslak yazılmaz." />
          <Field label="Yapay zekâ modeli" name="model"><Select name="model" defaultValue={settings.model}>{models.map((m) => <option key={m.key} value={m.key}>{m.label}</option>)}</Select></Field>
          <p className="text-[13px] text-muted">Yalnızca Cloudflare&apos;in ücretsiz günlük hakkı kullanılır. Hak dolunca yapay zekâ durur, hazır yanıtlar ve size aktarma çalışmaya devam eder; ücret çıkmaz.</p>
          <FormAlert />
          <SubmitButton>Ayarları kaydet</SubmitButton>
        </ActionForm>
      </Card>
      <Card>
        <CardHeader title="Asistanı deneyin" icon="Bot" />
        <TryBox models={models} model={settings.model} />
      </Card>
    </div>
  );
}

function Toggle({ name, on, title, text }: { name: string; on: boolean; title: string; text: string }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-line p-4 has-checked:border-brand/40 has-checked:bg-powder-50/50">
      <input type="checkbox" name={name} defaultChecked={on} className="mt-0.5 size-5 accent-brand" />
      <span><span className="block text-sm font-semibold">{title}</span><span className="block text-[13px] text-muted">{text}</span></span>
    </label>
  );
}
