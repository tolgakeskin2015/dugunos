import Link from "next/link";
import { and, asc, eq, gte, inArray, lt, lte } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { ModuleHeader, ModuleTabs } from "@/components/panel/module-tabs";
import { formatDate, relativeDue } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { WA_TEMPLATES, fillTemplate, waLink, waPhone, waTemplatesFromSettings, type WaTemplateKey } from "@/lib/venue";
import { saveWaTemplates } from "@/server/actions/venue";
import { requireBusiness } from "@/server/authz";
import { getSchedules } from "@/server/queries/venue";

export const metadata = { title: "WhatsApp Merkezi" };

type Item = { key: string; who: string; phone: string | null; title: string; meta: string; badge?: { label: string; tone: "danger" | "solid" | "brand" | "neutral" }; href?: string; text: string };

export default async function WhatsAppCenter({ searchParams }: { searchParams: Promise<{ liste?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "staff", "accountant"]);
  const { liste } = await searchParams;
  const tab = (liste && liste in WA_TEMPLATES ? liste : "payment") as WaTemplateKey;
  const tpl = waTemplatesFromSettings(ctx.business.settings);
  const biz = ctx.business.displayName;
  const now = new Date();
  const in7 = new Date(now.getTime() + 7 * 864e5);
  const ago30 = new Date(now.getTime() - 30 * 864e5);
  const ago3 = new Date(now.getTime() - 3 * 864e5);

  const [due, events, quotes, done] = await Promise.all([
    getSchedules(ctx.businessId, { untilDays: 7 }),
    db
      .select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt, name: s.customers.fullName, phone: s.customers.phone })
      .from(s.reservations)
      .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
      .where(and(eq(s.reservations.businessId, ctx.businessId), inArray(s.reservations.status, ["confirmed", "awaiting_deposit", "pending"]), gte(s.reservations.startsAt, now), lt(s.reservations.startsAt, in7)))
      .orderBy(asc(s.reservations.startsAt)),
    db
      .select({ id: s.customerQuotes.id, title: s.customerQuotes.title, total: s.customerQuotes.total, updatedAt: s.customerQuotes.updatedAt, customerId: s.customers.id, name: s.customers.fullName, phone: s.customers.phone })
      .from(s.customerQuotes)
      .innerJoin(s.customers, eq(s.customers.id, s.customerQuotes.customerId))
      .where(and(eq(s.customerQuotes.businessId, ctx.businessId), eq(s.customerQuotes.status, "sent"), lte(s.customerQuotes.updatedAt, ago3)))
      .orderBy(asc(s.customerQuotes.updatedAt))
      .limit(100),
    db
      .select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt, name: s.customers.fullName, phone: s.customers.phone })
      .from(s.reservations)
      .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
      .where(and(eq(s.reservations.businessId, ctx.businessId), eq(s.reservations.status, "completed"), gte(s.reservations.startsAt, ago30)))
      .orderBy(asc(s.reservations.startsAt)),
  ]);

  const lists: Record<WaTemplateKey, Item[]> = {
    payment: due.map((d) => {
      const rd = relativeDue(d.dueDate);
      return { key: d.id, who: d.customerName ?? "Müşteri", phone: d.customerPhone, title: `${d.label} · ${formatTRY(d.amount)}`, meta: `${d.resTitle ?? ""} · vade ${formatDate(d.dueDate, { day: "numeric", month: "short" })}`, badge: rd ?? undefined, href: d.reservationId ? `/isletme/rezervasyonlar/${d.reservationId}` : undefined, text: fillTemplate(tpl.payment, { musteri: d.customerName, isletme: biz, etkinlik: d.resTitle, vade: formatDate(d.dueDate), tutar: formatTRY(d.amount) }) };
    }),
    event: events.map((e) => ({ key: e.id, who: e.name ?? "Müşteri", phone: e.phone, title: e.title, meta: formatDate(e.startsAt, { weekday: "long", day: "numeric", month: "long" }), href: `/isletme/rezervasyonlar/${e.id}`, text: fillTemplate(tpl.event, { musteri: e.name, isletme: biz, etkinlik: e.title, tarih: formatDate(e.startsAt) }) })),
    quote: quotes.map((q) => ({ key: q.id, who: q.name, phone: q.phone, title: `${q.title} · ${formatTRY(q.total)}`, meta: `Gönderildi: ${formatDate(q.updatedAt, { day: "numeric", month: "short" })}`, href: `/isletme/musteriler/${q.customerId}`, text: fillTemplate(tpl.quote, { musteri: q.name, isletme: biz, teklif: `"${q.title}"` }) })),
    thanks: done.map((e) => ({ key: e.id, who: e.name ?? "Müşteri", phone: e.phone, title: e.title, meta: formatDate(e.startsAt, { day: "numeric", month: "long" }), href: `/isletme/rezervasyonlar/${e.id}`, text: fillTemplate(tpl.thanks, { musteri: e.name, isletme: biz, etkinlik: e.title }) })),
  };
  const items = lists[tab];
  const canEdit = ctx.role === "owner" || ctx.role === "manager";

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="MessageSquare" title="WhatsApp Merkezi" text="Kime ne zaman yazmanız gerektiğini listeler; mesaj hazır şablonla kendi WhatsApp'ınızdan tek tıkla açılır." />
      <ModuleTabs
        tabs={(Object.keys(WA_TEMPLATES) as WaTemplateKey[]).map((k) => ({ href: `/isletme/whatsapp?liste=${k}`, label: WA_TEMPLATES[k].label, icon: k === "payment" ? "Wallet" : k === "event" ? "CalendarHeart" : k === "quote" ? "FileText" : "Heart", count: lists[k].length, alert: k === "payment" }))}
        active={`/isletme/whatsapp?liste=${tab}`}
      />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <Card>
          <CardHeader title={`${WA_TEMPLATES[tab].label} (${items.length})`} icon="Send" />
          <p className="-mt-2 px-5 pb-3 text-xs text-muted">{WA_TEMPLATES[tab].hint}</p>
          {items.length === 0 ? (
            <EmptyState icon="CheckCircle2" title="Şu an yazmanız gereken kimse yok" text={tab === "payment" ? "Ödeme planı oluşturduğunuz rezervasyonların vadesi yaklaştığında burada listelenir." : tab === "event" ? "Önümüzdeki 7 gün içinde etkinlik yok." : tab === "quote" ? "3 günden uzun süredir yanıt bekleyen gönderilmiş teklif yok." : "Son 30 günde tamamlanmış etkinlik yok."} />
          ) : (
            <ul className="divide-y divide-line px-5 pb-3">
              {items.map((it) => (
                <li key={it.key} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-green-50 font-bold text-success">{it.who.slice(0, 1).toLocaleUpperCase("tr")}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{it.who} {it.badge && <Badge tone={it.badge.tone} className="ml-1">{it.badge.label}</Badge>}</p>
                    <p className="truncate text-sm">{it.href ? <Link href={it.href} className="hover:text-brand">{it.title}</Link> : it.title}</p>
                    <p className="text-xs text-muted">{it.meta}{!waPhone(it.phone) && " · telefon kayıtlı değil, WhatsApp'ta kişiyi siz seçersiniz"}</p>
                  </div>
                  <a href={waLink(it.phone, it.text)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-[#25d366] px-3.5 py-2 text-xs font-semibold text-white hover:opacity-90">
                    <Icon name="Send" className="size-3.5" />WhatsApp&apos;ta aç
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardHeader title="Mesaj şablonları" icon="PenLine" />
          {canEdit ? (
            <ActionForm action={saveWaTemplates} className="space-y-3 px-5 pb-5">
              <FormAlert />
              {(Object.keys(WA_TEMPLATES) as WaTemplateKey[]).map((k) => (
                <Field key={k} label={WA_TEMPLATES[k].label} name={k}><Textarea name={k} rows={4} defaultValue={tpl[k]} /></Field>
              ))}
              <p className="text-xs text-muted">Alanlar: {"{musteri}"}, {"{isletme}"}, {"{etkinlik}"}, {"{tarih}"}, {"{vade}"}, {"{tutar}"}, {"{teklif}"}. Boş bıraktığınız şablon varsayılana döner.</p>
              <SubmitButton size="sm">Şablonları kaydet</SubmitButton>
            </ActionForm>
          ) : (
            <p className="px-5 pb-5 text-sm text-muted">Şablonları işletme sahibi veya yöneticisi düzenleyebilir.</p>
          )}
          <p className="mx-5 mb-5 rounded-xl bg-powder-50 px-3 py-2 text-xs"><Icon name="Info" className="mr-1 inline size-3.5 text-brand" />Mesajlar ücretsizdir: DüğünOS SMS göndermez, WhatsApp kendi telefonunuzda hazır metinle açılır, siz gönderirsiniz.</p>
        </Card>
      </div>
    </div>
  );
}
