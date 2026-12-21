import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { saveHero, saveJsonContent } from "@/server/actions/admin";
import { FileInput } from "@/components/ui/file-input";
import { directUploadsEnabled } from "@/server/storage";
import { requireAdmin } from "@/server/authz";
import { getSiteContent } from "@/server/queries/public";

export const metadata = { title: "Ana Sayfa Yönetimi" };
type Hero = { eyebrow: string; titleLine1: string; titleLine2: string; subtitle: string; badge: string; imageUrl: string };

function JsonEditor({ k, title, help, value }: { k: string; title: string; help: string; value: unknown }) {
  return (
    <Card>
      <CardHeader title={title} icon="Braces" />
      <ActionForm action={saveJsonContent} className="space-y-3 px-5 pb-5">
        <input type="hidden" name="key" value={k} />
        <p className="text-sm text-muted">{help}</p>
        <Field label="İçerik (JSON)" name="value"><Textarea name="value" rows={12} defaultValue={JSON.stringify(value, null, 2)} className="font-mono text-xs" /></Field>
        <FormAlert />
        <SubmitButton size="sm">Kaydet</SubmitButton>
      </ActionForm>
    </Card>
  );
}

export default async function HomeContentAdmin() {
  await requireAdmin("admin.content.manage");
  const [hero, tiles, features, stats] = await Promise.all([getSiteContent<Hero>("home.hero"), getSiteContent("home.categoryTiles"), getSiteContent("home.features"), getSiteContent("home.stats")]);
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Ana Sayfa Yönetimi</h1>
      <p className="text-sm text-muted">Ana sayfadaki metinler, görseller, kategori kutuları ve özellik kartları kod değişikliği gerekmeden buradan güncellenir. Değişiklikler anında yayına alınır ve denetim kaydına yazılır.</p>
      <Card>
        <CardHeader title="Hero alanı" icon="Image" />
        <ActionForm action={saveHero} className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
          <div className="sm:col-span-2"><FormAlert /></div>
          <Field label="Üst etiket" name="eyebrow"><Input name="eyebrow" defaultValue={hero.eyebrow} /></Field>
          <Field label="Rozet metni" name="badge" hint="® işareti marka tescili tamamlanmadan kullanılmamalıdır"><Input name="badge" defaultValue={hero.badge} /></Field>
          <Field label="Başlık 1. satır" name="titleLine1"><Input name="titleLine1" defaultValue={hero.titleLine1} /></Field>
          <Field label="Başlık 2. satır (pembe)" name="titleLine2"><Input name="titleLine2" defaultValue={hero.titleLine2} /></Field>
          <Field label="Alt metin" name="subtitle" className="sm:col-span-2"><Textarea name="subtitle" rows={2} defaultValue={hero.subtitle} /></Field>
          <Field label="Görsel adresi" name="imageUrl"><Input name="imageUrl" defaultValue={hero.imageUrl} /></Field>
          <Field label="Yeni görsel yükle" name="image" hint="Yüksek çözünürlüklü, yatay (en az 1600 px)"><FileInput direct={directUploadsEnabled()} optimize name="image" accept="image/jpeg,image/png,image/webp" /></Field>
          <SubmitButton className="sm:col-span-2 sm:justify-self-start">Kaydet</SubmitButton>
        </ActionForm>
      </Card>
      <JsonEditor k="home.categoryTiles" title="Kategori kutuları" help="Her kutu: label, slug (kategori adresi), image, icon." value={tiles} />
      <JsonEditor k="home.features" title="Özellik kartları" help='status: "live" yayındaki özellik, "planned" yakında etiketiyle gösterilir. Hazır olmayan özellik "live" yapılmamalıdır.' value={features} />
      <JsonEditor k="home.stats" title="İstatistik gösterimi" help="Sayılar gerçek kayıtlardan hesaplanır; belirtilen eşiklerin altındaki metrikler ana sayfada gösterilmez (sahte veya yanıltıcı sayı gösterilmez)." value={stats} />
    </div>
  );
}
