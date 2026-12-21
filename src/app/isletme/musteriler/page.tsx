import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { formatDate } from "@/lib/dates";
import { addCustomer, setCustomerStage } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Müşteri Yönetimi" };
const STAGES = { lead: "Aday", offer: "Teklif verildi", won: "Kazanıldı", lost: "Kaybedildi", completed: "Tamamlandı" } as const;
const SOURCE: Record<string, string> = { manual: "Manuel", dugunos: "DüğünOS", referral: "Referans" };

export default async function CustomersPage({ searchParams }: { searchParams: Promise<{ asama?: string }> }) {
  const ctx = await requireBusiness();
  const { asama } = await searchParams;
  const all = await db.select().from(s.customers).where(eq(s.customers.businessId, ctx.businessId)).orderBy(desc(s.customers.createdAt));
  const list = asama && asama in STAGES ? all.filter((c) => c.stage === asama) : all;
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Müşteri Yönetimi (CRM)</h1>
      <div className="flex flex-wrap gap-2">
        <a href="?" className={`rounded-full px-3 py-1.5 text-sm font-semibold ${!asama ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line"}`}>Tümü ({all.length})</a>
        {(Object.keys(STAGES) as (keyof typeof STAGES)[]).map((k) => (
          <a key={k} href={`?asama=${k}`} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${asama === k ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line"}`}>
            {STAGES[k]} ({all.filter((c) => c.stage === k).length})
          </a>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <Card>
          <CardHeader title={`Müşteriler (${list.length})`} icon="UserRound" />
          {list.length === 0 ? (
            <EmptyState icon="UserPlus" title="Henüz müşteri yok" text="Görüştüğünüz çiftleri ekleyin; aşamalarını takip edin, rezervasyon ve tahsilatlarla ilişkilendirin. DüğünOS üzerinden size gelen teklif talepleri de buraya kendiliğinden düşer ve teklif verip kazandıkça aşaması güncellenir." />
          ) : (
            <div className="overflow-x-auto px-5 pb-4">
              <table className="w-full min-w-[720px] text-sm">
                <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Müşteri</th><th className="font-medium">İletişim</th><th className="font-medium">Etkinlik</th><th className="font-medium">Kaynak</th><th className="font-medium">Aşama</th></tr></thead>
                <tbody>
                  {list.map((c) => (
                    <tr key={c.id} className="border-b border-line/60 align-top">
                      <td className="py-2.5"><span className="font-medium">{c.fullName}</span>{c.partnerName && <span className="block text-xs text-muted">& {c.partnerName}</span>}{c.notes && <span className="mt-1 block max-w-xs text-xs text-muted line-clamp-2">{c.notes}</span>}</td>
                      <td className="text-xs">{c.phone && <span className="block">{c.phone}</span>}{c.email && <span className="block text-muted">{c.email}</span>}</td>
                      <td>{c.eventDate ? formatDate(c.eventDate) : "—"}</td>
                      <td>{SOURCE[c.source] ?? c.source}</td>
                      <td>
                        <form action={setCustomerStage} className="flex flex-wrap gap-1">
                          <input type="hidden" name="id" value={c.id} />
                          {(Object.keys(STAGES) as (keyof typeof STAGES)[]).map((k) => (
                            <button key={k} name="stage" value={k} className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${c.stage === k ? "brand-gradient text-white" : "bg-stone-100 text-stone-600 hover:bg-powder-50"}`}>{STAGES[k]}</button>
                          ))}
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
        <Card id="yeni">
          <CardHeader title="Müşteri ekle" icon="UserPlus" />
          <ActionForm action={addCustomer} resetOnSuccess className="grid gap-3 px-5 pb-5">
            <FormAlert />
            <Field label="Ad soyad" name="fullName"><Input name="fullName" required /></Field>
            <Field label="Eşinin adı" name="partnerName"><Input name="partnerName" /></Field>
            <Field label="Telefon" name="phone"><Input name="phone" type="tel" /></Field>
            <Field label="E-posta" name="email"><Input name="email" type="email" /></Field>
            <Field label="Etkinlik tarihi" name="eventDate"><Input name="eventDate" type="date" /></Field>
            <Field label="Not" name="notes"><Textarea name="notes" rows={3} /></Field>
            <SubmitButton>Kaydet</SubmitButton>
            <p className="text-xs text-muted">Müşteri kişisel verileri yalnızca sizin işletmenizde görünür ve KVKK kapsamında veri sorumlusu sıfatıyla sizin sorumluluğunuzdadır.</p>
          </ActionForm>
        </Card>
      </div>
    </div>
  );
}
