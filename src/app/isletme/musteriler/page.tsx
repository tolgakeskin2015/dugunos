import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { addCustomer, setCustomerStage } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";
import { assignCustomer } from "@/server/actions/venue";
import { memberOptions } from "@/server/queries/venue";
import { ModuleHeader } from "@/components/panel/module-tabs";

export const metadata = { title: "Müşteri Yönetimi" };
const STAGES = { lead: "Aday", offer: "Teklif verildi", won: "Kazanıldı", lost: "Kaybedildi", completed: "Tamamlandı" } as const;
const SOURCE: Record<string, string> = { manual: "Manuel", dugunos: "DüğünOS", referral: "Referans", link: "Randevu linki", invite: "Davetiniz" };

export default async function CustomersPage({ searchParams }: { searchParams: Promise<{ asama?: string; temsilci?: string }> }) {
  const ctx = await requireBusiness();
  const { asama, temsilci } = await searchParams;
  const [all, members] = await Promise.all([db.select().from(s.customers).where(eq(s.customers.businessId, ctx.businessId)).orderBy(desc(s.customers.createdAt)), memberOptions(ctx.businessId)]);
  const canAssign = ctx.role === "owner" || ctx.role === "manager";
  const list = all.filter((c) => (!asama || !(asama in STAGES) || c.stage === asama) && (!temsilci || (temsilci === "yok" ? !c.assignedUserId : c.assignedUserId === temsilci)));
  const q = (k: string, v?: string) => {
    const p = new URLSearchParams();
    if (asama && k !== "asama") p.set("asama", asama);
    if (temsilci && k !== "temsilci") p.set("temsilci", temsilci);
    if (v) p.set(k, v);
    return `?${p}`;
  };
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="UserRound" title="Müşteri Yönetimi (CRM)" text="Adaydan sözleşmeye tüm müşteriler, temsilciler ve teklifler.">
        {members.length > 1 && (
          <div className="flex flex-wrap gap-1 rounded-full bg-white p-1 ring-1 ring-line text-xs">
            <Link href={q("temsilci")} className={`rounded-full px-2.5 py-1 font-semibold ${!temsilci ? "bg-powder text-plum" : "text-muted hover:bg-powder-50"}`}>Tüm temsilciler</Link>
            {members.map((m) => <Link key={m.id} href={q("temsilci", m.id)} className={`rounded-full px-2.5 py-1 font-semibold ${temsilci === m.id ? "bg-powder text-plum" : "text-muted hover:bg-powder-50"}`}>{m.firstName}</Link>)}
            <Link href={q("temsilci", "yok")} className={`rounded-full px-2.5 py-1 font-semibold ${temsilci === "yok" ? "bg-powder text-plum" : "text-muted hover:bg-powder-50"}`}>Atanmamış</Link>
          </div>
        )}
        {ctx.role !== "accountant" && ctx.business.status === "approved" && <Link href="/isletme/davet" className={buttonClass("primary", "sm")}><Icon name="Send" className="size-4" />Müşteri davet et</Link>}
        {canAssign && <Link href="/isletme/musteriler/aktar" className={buttonClass("outline", "sm")}><Icon name="FileUp" className="size-4" />Excel&apos;den aktar</Link>}
      </ModuleHeader>
      <div className="flex flex-wrap gap-2">
        <a href={q("asama")} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${!asama ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line"}`}>Tümü ({all.length})</a>
        {(Object.keys(STAGES) as (keyof typeof STAGES)[]).map((k) => (
          <a key={k} href={q("asama", k)} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${asama === k ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line"}`}>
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
              <table className="card-table w-full min-w-[860px] text-sm">
                <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Müşteri</th><th className="font-medium">İletişim</th><th className="font-medium">Etkinlik</th><th className="font-medium">Kaynak</th><th className="font-medium">Temsilci</th><th className="font-medium">Aşama</th></tr></thead>
                <tbody>
                  {list.map((c) => (
                    <tr key={c.id} className="border-b border-line/60 align-top">
                      <td className="py-2.5"><Link href={`/isletme/musteriler/${c.id}`} className="font-medium hover:text-brand">{c.fullName}</Link>{c.partnerName && <span className="block text-xs text-muted">& {c.partnerName}</span>}{c.notes && <span className="mt-1 block max-w-xs text-xs text-muted line-clamp-2">{c.notes}</span>}</td>
                      <td data-label="İletişim" className="text-xs">{c.phone && <span className="block">{c.phone}</span>}{c.email && <span className="block text-muted">{c.email}</span>}</td>
                      <td data-label="Etkinlik">{c.eventDate ? formatDate(c.eventDate) : "—"}</td>
                      <td data-label="Kaynak">{SOURCE[c.source] ?? c.source}</td>
                      <td data-label="Temsilci">
                        {canAssign ? (
                          <form action={assignCustomer} className="flex items-center gap-1">
                            <input type="hidden" name="id" value={c.id} />
                            <select name="userId" defaultValue={c.assignedUserId ?? ""} aria-label="Satış temsilcisi" className="h-7 max-w-32 rounded-full border border-line bg-white px-2 text-xs">
                              <option value="">—</option>
                              {members.map((m) => <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
                            </select>
                            <button className="rounded-full bg-powder-50 px-2 py-0.5 text-[11px] font-semibold text-brand hover:bg-powder">Ata</button>
                          </form>
                        ) : (
                          <span className="text-xs">{(() => { const m = members.find((x) => x.id === c.assignedUserId); return m ? `${m.firstName} ${m.lastName}` : "—"; })()}</span>
                        )}
                      </td>
                      <td data-label="Aşama">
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
