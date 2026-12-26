import Link from "next/link";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/charts";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { CopyButton } from "@/components/wedding/copy-button";
import { SIDES, TROUSSEAU_CATEGORIES, TROUSSEAU_STARTER, TROUSSEAU_STATUS, summarizeTrousseau, trousseauShareText, type Side } from "@/lib/couple-tools";
import { formatTRY } from "@/lib/money";
import { whatsappShareUrl } from "@/lib/wedding-site";
import { addTrousseauItem, addTrousseauStarter, deleteTrousseauItem, setTrousseauStatus, updateTrousseauItem } from "@/server/actions/couple-tools";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Çeyiz Listem" };

type SP = Promise<{ durum?: string; taraf?: string }>;

const kurusToInput = (k: number | null) => (k ? (k % 100 ? (k / 100).toFixed(2).replace(".", ",") : String(k / 100)) : "");

export default async function TrousseauPage({ searchParams }: { searchParams: SP }) {
  const base = await requireCouple("trousseau");
  const ctx = { ...base, projectId: base.projectId! };
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const sp = await searchParams;
  const durum = sp.durum === "alinacak" || sp.durum === "tamam" ? sp.durum : null;
  const taraf = sp.taraf && sp.taraf in SIDES ? (sp.taraf as Side) : null;

  const all = await db.select().from(s.trousseauItems).where(eq(s.trousseauItems.projectId, ctx.projectId)).orderBy(asc(s.trousseauItems.category), asc(s.trousseauItems.createdAt));
  const sum = summarizeTrousseau(all);
  const items = all.filter((i) => (!durum || (durum === "alinacak" ? i.status === "needed" : i.status !== "needed")) && (!taraf || i.side === taraf));
  const byCat = TROUSSEAU_CATEGORIES.map((c) => ({ c, rows: items.filter((i) => i.category === c) })).filter((g) => g.rows.length);
  const share = trousseauShareText(all, true);
  const q = (p: Record<string, string | null>) => {
    const u = new URLSearchParams();
    const next = { durum, taraf, ...p };
    for (const [k, v] of Object.entries(next)) if (v) u.set(k, v);
    const str = u.toString();
    return `/panel/ceyiz${str ? `?${str}` : ""}`;
  };
  const chip = (active: boolean) => `rounded-full px-3 py-1 text-sm ${active ? "bg-brand text-white" : "bg-white text-ink ring-1 ring-line hover:bg-powder-50"}`;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Çeyiz Listem</h1>
          <p className="mt-1 text-sm text-muted">Alınacakları kategorilere ayırın, kim alacağını ve aldıklarınızı işaretleyin. Eşiniz ve yetki verdiğiniz aile üyeleri aynı listeyi görür. Ücretsizdir.</p>
        </div>
        {all.length > 0 && (
          <div className="flex items-center gap-2">
            <a href={whatsappShareUrl(share)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-brand shadow-soft hover:bg-powder-50">
              <Icon name="Send" className="size-4" />Alınacakları WhatsApp ile paylaş
            </a>
            <CopyButton value={share} label="Listeyi kopyala" />
          </div>
        )}
      </div>

      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        {[
          ["Toplam kalem", sum.total, "Gift"],
          ["Alındı / hediye", sum.done, "CheckCircle2"],
          ["Alınacak", sum.needed, "ListChecks"],
          ["Harcanan", sum.spent ? formatTRY(sum.spent) : "—", "Wallet"],
        ].map(([l, v, i]) => (
          <Card key={l as string} className="flex items-center gap-4 p-5">
            <Icon name={i as string} className="size-8 text-brand" />
            <div>
              <p className="text-sm text-muted">{l}</p>
              <p className="text-2xl font-bold text-ink">{v}</p>
            </div>
          </Card>
        ))}
      </div>
      {sum.total > 0 && (
        <Card className="p-5">
          <div className="flex items-center justify-between text-sm"><span className="font-medium text-ink">Tamamlanma</span><span className="font-semibold text-brand">%{sum.percent}</span></div>
          <ProgressBar value={sum.percent} className="mt-2" />
          {sum.planned > 0 && <p className="mt-2 text-xs text-muted">Alınacaklara girdiğiniz tutarların toplamı: {formatTRY(sum.planned)}</p>}
        </Card>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Link href={q({ durum: null })} className={chip(!durum)}>Tümü</Link>
            <Link href={q({ durum: "alinacak" })} className={chip(durum === "alinacak")}>Alınacak</Link>
            <Link href={q({ durum: "tamam" })} className={chip(durum === "tamam")}>Alındı</Link>
            <span className="mx-1 w-px bg-line" />
            <Link href={q({ taraf: null })} className={chip(!taraf)}>Herkes</Link>
            {(Object.keys(SIDES) as Side[]).map((k) => <Link key={k} href={q({ taraf: k })} className={chip(taraf === k)}>{SIDES[k]}</Link>)}
          </div>

          {all.length === 0 ? (
            <EmptyState icon="Gift" title="Çeyiz listeniz boş" text="“Hazır listeden başla” bölümünden kategori seçerek hızlıca başlayın ya da kendi kalemlerinizi ekleyin." />
          ) : byCat.length === 0 ? (
            <EmptyState icon="Search" title="Bu filtrede kalem yok" compact />
          ) : (
            byCat.map(({ c, rows }) => (
              <Card key={c}>
                <CardHeader title={<span>{c} <span className="text-sm font-normal text-muted">· {sum.byCategory[c]?.done ?? 0}/{sum.byCategory[c]?.total ?? 0}</span></span>} />
                <ul className="divide-y divide-line">
                  {rows.map((it) => {
                    const done = it.status !== "needed";
                    return (
                      <li key={it.id} className="px-5 py-3">
                        <div className="flex flex-wrap items-center gap-3">
                          {canEdit ? (
                            <form action={setTrousseauStatus}>
                              <input type="hidden" name="id" value={it.id} />
                              <input type="hidden" name="status" value={done ? "needed" : "bought"} />
                              <button aria-label={done ? "Alınacak olarak işaretle" : "Alındı olarak işaretle"} className={`grid size-6 place-items-center rounded-full border-2 ${done ? "border-success bg-success text-white" : "border-line hover:border-brand"}`}>
                                {done && <Icon name="Check" className="size-3.5" strokeWidth={3} />}
                              </button>
                            </form>
                          ) : (
                            <span className={`grid size-6 place-items-center rounded-full border-2 ${done ? "border-success bg-success text-white" : "border-line"}`}>{done && <Icon name="Check" className="size-3.5" strokeWidth={3} />}</span>
                          )}
                          <div className="min-w-0 flex-1">
                            <p className={`font-medium ${done ? "text-muted line-through" : "text-ink"}`}>
                              {it.name}{it.quantity > 1 && <span className="ml-1 text-sm text-muted">× {it.quantity}</span>}
                            </p>
                            {it.note && <p className="text-xs text-muted">{it.note}</p>}
                          </div>
                          {it.side !== "ortak" && <Badge tone={it.side === "gelin" ? "brand" : "neutral"}>{SIDES[it.side as Side]}</Badge>}
                          {it.status === "gift" && <Badge tone="success">Hediye</Badge>}
                          {it.amount ? <span className="text-sm font-medium text-ink">{formatTRY(it.amount)}</span> : null}
                          {canEdit && (
                            <div className="flex items-center gap-1">
                              {!done && (
                                <form action={setTrousseauStatus}>
                                  <input type="hidden" name="id" value={it.id} />
                                  <input type="hidden" name="status" value="gift" />
                                  <button className="rounded-full px-2 py-1 text-xs font-medium text-brand hover:bg-powder-50">Hediye geldi</button>
                                </form>
                              )}
                              <details className="relative">
                                <summary className="cursor-pointer list-none rounded-full p-1.5 text-muted hover:bg-powder-50 hover:text-brand" aria-label="Düzenle"><Icon name="Pencil" className="size-4" /></summary>
                                <div className="absolute right-0 z-10 mt-1 w-72 rounded-xl border border-line bg-white p-4 shadow-soft">
                                  <ActionForm action={updateTrousseauItem} className="grid gap-2">
                                    <input type="hidden" name="id" value={it.id} />
                                    <Field label="Ürün" name="name"><Input name="name" defaultValue={it.name} required /></Field>
                                    <div className="grid grid-cols-2 gap-2">
                                      <Field label="Adet" name="quantity"><Input name="quantity" type="number" min={1} max={999} defaultValue={it.quantity} /></Field>
                                      <Field label="Tutar (₺)" name="amount"><Input name="amount" inputMode="decimal" defaultValue={kurusToInput(it.amount)} /></Field>
                                    </div>
                                    <Field label="Kategori" name="category"><Select name="category" defaultValue={it.category}>{TROUSSEAU_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Select></Field>
                                    <Field label="Kim alacak" name="side"><Select name="side" defaultValue={it.side}>{(Object.keys(SIDES) as Side[]).map((k) => <option key={k} value={k}>{SIDES[k]}</option>)}</Select></Field>
                                    <Field label="Not" name="note"><Input name="note" defaultValue={it.note ?? ""} placeholder="Renk, ölçü, mağaza…" /></Field>
                                    <div className="flex items-center gap-2"><SubmitButton size="sm">Kaydet</SubmitButton><FormAlert /></div>
                                  </ActionForm>
                                </div>
                              </details>
                              <form action={deleteTrousseauItem}>
                                <input type="hidden" name="id" value={it.id} />
                                <button aria-label={`${it.name} sil`} className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700"><Icon name="Trash2" className="size-4" /></button>
                              </form>
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            ))
          )}
        </div>

        <div className="space-y-5">
          {canEdit && (
            <Card className="p-5">
              <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Plus" className="size-5 text-brand" />Kalem ekle</h2>
              <ActionForm action={addTrousseauItem} resetOnSuccess className="mt-3 grid gap-3">
                <Field label="Ürün" name="name"><Input name="name" required placeholder="ör. Yemek takımı" /></Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Kategori" name="category"><Select name="category" defaultValue="Mutfak">{TROUSSEAU_CATEGORIES.map((c) => <option key={c}>{c}</option>)}</Select></Field>
                  <Field label="Adet" name="quantity"><Input name="quantity" type="number" min={1} max={999} defaultValue={1} /></Field>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Kim alacak" name="side"><Select name="side" defaultValue="ortak">{(Object.keys(SIDES) as Side[]).map((k) => <option key={k} value={k}>{SIDES[k]}</option>)}</Select></Field>
                  <Field label="Tutar (isteğe bağlı)" name="amount"><Input name="amount" inputMode="decimal" placeholder="₺" /></Field>
                </div>
                <div className="flex items-center gap-3"><SubmitButton>Ekle</SubmitButton><FormAlert /></div>
              </ActionForm>
            </Card>
          )}
          {canEdit && (
            <Card className="p-5">
              <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="ListChecks" className="size-5 text-brand" />Hazır listeden başla</h2>
              <p className="mt-1 text-xs text-muted">Yaygın kalemleri tek seferde ekler. Listede aynı adla olanlar tekrar eklenmez; istemediklerinizi sonra silebilirsiniz.</p>
              <ActionForm action={addTrousseauStarter} className="mt-3 space-y-2">
                {(Object.keys(TROUSSEAU_STARTER) as (keyof typeof TROUSSEAU_STARTER)[]).map((c) => (
                  <label key={c} className="flex items-start gap-2 text-sm">
                    <input type="checkbox" name="cat" value={c} defaultChecked={all.length === 0} className="mt-1 accent-brand" />
                    <span><span className="font-medium text-ink">{c}</span> <span className="text-muted">({TROUSSEAU_STARTER[c].length})</span></span>
                  </label>
                ))}
                <div className="flex items-center gap-3 pt-1"><SubmitButton variant="soft" size="sm">Seçilenleri ekle</SubmitButton><FormAlert /></div>
              </ActionForm>
            </Card>
          )}
          <Card className="p-5 text-sm">
            <p className="flex items-center gap-2 font-semibold text-ink"><Icon name="Sofa" className="size-4 text-brand" />Büyük alımlar için</p>
            <p className="mt-1 text-muted">Mobilya ve beyaz eşyayı oda ölçüleriyle <Link href="/panel/ev-kurma" className="text-brand hover:underline">Ev Kurma Merkezim</Link>&apos;de, sipariş ve teslimatları <Link href="/panel/satin-alimlar" className="text-brand hover:underline">Satın Alımlarım</Link>&apos;da takip edin. Çeyiz durumları: {Object.values(TROUSSEAU_STATUS).join(", ")}.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
