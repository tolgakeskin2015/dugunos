import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Inbox } from "@/components/quotes/inbox";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { TEMPLATE_FIELDS } from "@/lib/deals";
import { deleteReplyTemplate, saveAutoReply, saveReplyTemplate } from "@/server/actions/deals";
import { quoteFormOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { listConversations } from "@/server/queries/quotes";

export const metadata = { title: "Mesajlar" };

const AUTO_REPLY_DEFAULT =
  "Merhaba {cift}, talebiniz bize ulaştı, teşekkür ederiz! {tarih} tarihi için müsaitliğimizi kontrol edip en kısa sürede size özel teklifimizi göndereceğiz. Bu arada sorularınızı buradan yazabilirsiniz. Sevgiler, {firma}";

const STARTERS = (guests: boolean) => [
  { title: "İlk yanıt", body: `Merhaba {cift}, talebiniz için teşekkür ederiz! {tarih} için müsaitliğimizi kontrol ettik. ${guests ? "{misafir} kişilik organizasyonunuz için size" : "Size"} özel teklifimizi hazırlıyoruz; aklınızdaki soruları buradan iletebilirsiniz. Sevgiler, {firma}` },
  { title: "Nazik takip", body: "Merhaba {cift}, gönderdiğimiz teklifi inceleme fırsatınız oldu mu? {tarih} tarihi için ayırdığımız seçeneği bir süre daha tutabiliyoruz. Paketi ihtiyacınıza göre uyarlamamızı isterseniz yazmanız yeterli. Sevgiler, {firma}" },
  { title: "Tanışma randevusu", body: "Merhaba {cift}, hizmetimizi yakından tanımanız için sizi bir tanışma görüşmesine davet etmek isteriz. Size uygun gün ve saatleri yazabilir misiniz?" },
];

export default async function BusinessMessages() {
  const ctx = await requireBusiness();
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const [rows, templates] = await Promise.all([
    listConversations({ businessId: ctx.businessId, userId: ctx.viewer.id }),
    db.select().from(s.businessReplyTemplates).where(eq(s.businessReplyTemplates.businessId, ctx.businessId)).orderBy(desc(s.businessReplyTemplates.createdAt)),
  ]);
  const starters = STARTERS(!!(await quoteFormOf(ctx.business)).people?.guests);
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Mesajlar</h1>
        <p className="text-muted">Çiftlerle teklif talepleri üzerinden yazışmalarınız. Hızlı yanıt, teklifinizin kabul edilme şansını artırır.</p>
      </div>
      <Inbox
        items={rows.map((r) => ({ id: r.id, href: r.tenderId ? `/isletme/teklifler/${r.tenderId}#mesajlar` : "/isletme/teklifler", name: r.coupleName ?? "Çift", last: r.last, lastMessageAt: r.lastMessageAt, unread: r.unread }))}
        emptyText="Size iletilen teklif taleplerinde çiftlerle buradan yazışabilirsiniz."
      />

      <Card id="otomatik-karsilama">
        <CardHeader title="Otomatik karşılama" icon="Zap" />
        <div className="space-y-3 px-5 pb-5">
          <p className="text-sm text-muted">
            Açıkken her yeni teklif talebine sizin adınıza hemen bu mesaj gider; çift beklemede kalmaz. Mesaj çifte &ldquo;otomatik yanıt&rdquo; etiketiyle görünür, asıl teklifinizi yine siz gönderirsiniz.
          </p>
          {canManage ? (
            <ActionForm action={saveAutoReply} className="grid gap-3">
              <label className="flex items-center gap-2 text-sm font-medium text-ink">
                <input type="checkbox" name="enabled" defaultChecked={ctx.business.autoReplyEnabled} className="size-4 accent-brand" /> Yeni taleplere otomatik karşılama gönder
              </label>
              <Field label="Karşılama metni" name="body"><Textarea name="body" rows={4} maxLength={2000} defaultValue={ctx.business.autoReplyBody ?? AUTO_REPLY_DEFAULT} /></Field>
              <div className="flex items-center gap-3"><SubmitButton variant="soft" size="sm">Kaydet</SubmitButton><FormAlert /></div>
            </ActionForm>
          ) : (
            <p className="text-sm text-muted">{ctx.business.autoReplyEnabled ? "Açık." : "Kapalı."} Değiştirmek için işletme sahibi veya yöneticisi olmalısınız.</p>
          )}
        </div>
      </Card>

      <Card id="sablonlar">
        <CardHeader title="Hazır yanıtlar" icon="Sparkles" />
        <div className="space-y-4 px-5 pb-5">
          <p className="text-sm text-muted">
            Sık yazdığınız mesajları kaydedin; teklif ve mesaj ekranında tek tıkla ekleyin. Şu alanlar çifte göre otomatik dolar:{" "}
            {Object.entries(TEMPLATE_FIELDS).map(([k, v]) => <span key={k} className="mr-2 inline-block whitespace-nowrap"><code className="rounded bg-powder-50 px-1 text-brand">{k}</code> {v.toLocaleLowerCase("tr")}</span>)}
          </p>
          {templates.length > 0 && (
            <ul className="divide-y divide-line rounded-xl border border-line">
              {templates.map((t) => (
                <li key={t.id} className="flex items-start justify-between gap-3 p-3">
                  <div className="min-w-0">
                    <p className="font-medium text-ink">{t.title}</p>
                    <p className="line-clamp-2 whitespace-pre-line text-sm text-muted">{t.body}</p>
                  </div>
                  <form action={deleteReplyTemplate}>
                    <input type="hidden" name="id" value={t.id} />
                    <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${t.title} şablonunu sil`}><Icon name="Trash2" className="size-4" /></button>
                  </form>
                </li>
              ))}
            </ul>
          )}
          <ActionForm action={saveReplyTemplate} resetOnSuccess className="grid gap-3">
            <Field label="Şablon adı" name="title"><Input name="title" maxLength={80} defaultValue={templates.length ? "" : starters[0].title} placeholder="ör. Fiyat bilgisi" /></Field>
            <Field label="Metin" name="body"><Textarea name="body" rows={4} maxLength={2000} defaultValue={templates.length ? "" : starters[0].body} /></Field>
            <div className="flex items-center gap-3"><SubmitButton variant="soft" size="sm">Şablonu kaydet</SubmitButton><FormAlert /></div>
          </ActionForm>
        </div>
      </Card>
    </div>
  );
}
