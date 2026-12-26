import Link from "next/link";
import { redirect } from "next/navigation";
import { and, asc, desc, eq, isNull, isNotNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { GIFT_KINDS, GOLD_TYPES, describeGift, summarizeGifts, thankYouText, type GoldType } from "@/lib/gifts";
import { formatTRY } from "@/lib/money";
import { whatsappShareUrl } from "@/lib/wedding-site";
import { giftAction, saveGift } from "@/server/actions/gifts";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Takı & Hediye Defteri" };

const TABS = [
  { key: "tumu", label: "Tümü" },
  { key: "bekleyen", label: "Teşekkür bekleyen" },
  { key: "tesekkur", label: "Teşekkür edildi" },
] as const;

const money = (kurus: number, cur: string) => (cur === "TRY" ? formatTRY(kurus) : `${(kurus / 100).toLocaleString("tr-TR")} ${cur}`);

export default async function GiftLedgerPage({ searchParams }: { searchParams: Promise<{ sekme?: string }> }) {
  const ctx = await requireCouple();
  if (ctx.role !== "partner") redirect("/panel?yetki=yok");
  const projectId = ctx.projectId!;
  const { sekme } = await searchParams;
  const tab = TABS.find((t) => t.key === sekme)?.key ?? "tumu";
  const [all, guestList, events] = await Promise.all([
    db
      .select({ r: s.giftRecords, phone: s.guests.phone, eventTitle: s.weddingEvents.title })
      .from(s.giftRecords)
      .leftJoin(s.guests, eq(s.guests.id, s.giftRecords.guestId))
      .leftJoin(s.weddingEvents, eq(s.weddingEvents.id, s.giftRecords.eventId))
      .where(and(eq(s.giftRecords.projectId, projectId), tab === "bekleyen" ? isNull(s.giftRecords.thankedAt) : tab === "tesekkur" ? isNotNull(s.giftRecords.thankedAt) : undefined))
      .orderBy(desc(s.giftRecords.createdAt))
      .limit(1000),
    db.select({ id: s.guests.id, name: s.guests.fullName }).from(s.guests).where(eq(s.guests.projectId, projectId)).orderBy(asc(s.guests.fullName)).limit(2000),
    db.select({ id: s.weddingEvents.id, title: s.weddingEvents.title }).from(s.weddingEvents).where(eq(s.weddingEvents.projectId, projectId)).orderBy(asc(s.weddingEvents.sortOrder)),
  ]);
  const totals = summarizeGifts(
    tab === "tumu" ? all.map((x) => x.r) : await db.select().from(s.giftRecords).where(eq(s.giftRecords.projectId, projectId)),
  );

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Takı & Hediye Defteri</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            Takılan altınları, para ve hediyeleri kimden geldiğiyle birlikte not edin; teşekkür mesajlarını tek tıkla gönderin. Bu defteri yalnızca siz ikiniz görürsünüz, aile üyeleriyle paylaşılmaz.
          </p>
        </div>
        {totals.total > 0 && <a href="/panel/hediye-defteri/defter.csv" className={buttonClass("soft", "sm")}><Icon name="FileText" className="size-4" /> Excel&apos;e aktar</a>}
      </div>

      <div className="stat-grid grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <p className="text-sm text-muted">Takılar</p>
          {Object.keys(totals.gold).length === 0 ? <p className="mt-1 text-2xl font-semibold text-ink">—</p> : (
            <ul className="mt-1 space-y-0.5 text-sm">
              {Object.entries(totals.gold).map(([k, n]) => <li key={k} className="flex justify-between"><span>{GOLD_TYPES[k as GoldType]}</span><span className="font-semibold">{n}</span></li>)}
            </ul>
          )}
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted">Para</p>
          {Object.keys(totals.cash).length === 0 ? <p className="mt-1 text-2xl font-semibold text-ink">—</p> : (
            <ul className="mt-1 space-y-0.5">
              {Object.entries(totals.cash).map(([cur, v]) => <li key={cur} className="text-2xl font-semibold text-ink">{money(v, cur)}</li>)}
            </ul>
          )}
          {totals.items > 0 && <p className="mt-1 text-sm text-muted">+ {totals.items} hediye</p>}
        </Card>
        <Card className="p-5">
          <p className="text-sm text-muted">Teşekkür</p>
          <p className="mt-1 text-2xl font-semibold text-ink">{totals.thanked} / {totals.total}</p>
          <div className="mt-2 h-2 rounded-full bg-powder-50"><div className="h-2 rounded-full bg-success" style={{ width: `${totals.total ? Math.round((totals.thanked / totals.total) * 100) : 0}%` }} /></div>
        </Card>
      </div>
      <p className="text-xs text-muted">Altının TL karşılığı gösterilmez; kur her gün değiştiği için adet olarak tutulur.</p>

      <Card>
        <CardHeader title="Deftere ekle" icon="Plus" />
        <ActionForm action={saveGift} resetOnSuccess className="group/gift grid gap-3 px-5 pb-5 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Kimden" name="giverName" className="lg:col-span-2"><Input name="giverName" list="misafirler" maxLength={160} placeholder="ör. Ayşe Teyze ve ailesi" required /></Field>
          <datalist id="misafirler">{guestList.map((g) => <option key={g.id} value={g.name} />)}</datalist>
          <Field label="Misafir listesinden (isteğe bağlı)" name="guestId" className="lg:col-span-2" hint="Seçerseniz teşekkür mesajı misafirin telefonuna hazırlanır.">
            <Select name="guestId" defaultValue=""><option value="">Seçmeyin</option>{guestList.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}</Select>
          </Field>
          <Field label="Tür" name="kind"><Select name="kind" defaultValue="altin">{Object.entries(GIFT_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
          <Field label="Takı türü" name="goldType" className="hidden group-has-[option[value=altin]:checked]/gift:block"><Select name="goldType" defaultValue="ceyrek"><option value="">—</option>{Object.entries(GOLD_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
          <Field label="Adet" name="quantity" className="hidden group-has-[option[value=altin]:checked]/gift:block"><Input name="quantity" type="number" min={1} max={500} defaultValue={1} /></Field>
          <div className="hidden group-has-[option[value=para]:checked]/gift:grid grid-cols-[1fr_104px] gap-2">
            <Field label="Tutar" name="amount"><Input name="amount" inputMode="decimal" placeholder="ör. 2.500" /></Field>
            <Field label="Birim" name="currency"><Select name="currency" defaultValue="TRY"><option>TRY</option><option>EUR</option><option>USD</option><option>GBP</option></Select></Field>
          </div>
          <Field label="Açıklama" name="description" className="sm:col-span-2" hint="Hediyede zorunlu, ör. kahve makinesi"><Input name="description" maxLength={300} /></Field>
          {events.length > 0 && (
            <Field label="Etkinlik" name="eventId"><Select name="eventId" defaultValue=""><option value="">—</option>{events.map((e) => <option key={e.id} value={e.id}>{e.title}</option>)}</Select></Field>
          )}
          <div className="flex items-end gap-3 sm:col-span-2 lg:col-span-4"><SubmitButton size="sm">Ekle</SubmitButton><FormAlert /></div>
        </ActionForm>
      </Card>

      <nav className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link key={t.key} href={`/panel/hediye-defteri?sekme=${t.key}`} className={`rounded-full px-4 py-1.5 text-sm font-medium ${tab === t.key ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>{t.label}</Link>
        ))}
      </nav>
      {all.length === 0 ? (
        <EmptyState icon="Gift" title={tab === "tumu" ? "Defter henüz boş" : "Bu listede kayıt yok"} text="Düğünden sonra zarfları ve takıları açarken kayıtları buraya ekleyin; ailenizden birine söyleyip siz yazabilirsiniz." />
      ) : (
        <Card className="divide-y divide-line">
          {all.map(({ r, phone, eventTitle }) => (
            <div key={r.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="min-w-0">
                <p className="font-semibold text-ink">{r.giverName} {r.thankedAt && <Badge tone="success">Teşekkür edildi</Badge>}</p>
                <p className="text-sm text-muted">
                  {r.kind === "para" && r.amount ? `${money(r.amount, r.currency)} · ` : ""}{describeGift(r)}{eventTitle ? ` · ${eventTitle}` : ""}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a href={whatsappShareUrl(thankYouText(r.giverName, r.kind, ctx.coupleName), phone)} target="_blank" rel="noopener noreferrer" className={buttonClass("soft", "sm")}>
                  <Icon name="Send" className="size-4" /> Teşekkür yaz
                </a>
                <form action={giftAction}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="op" value={r.thankedAt ? "unthanked" : "thanked"} />
                  <button className="rounded-full px-3 py-1.5 text-sm font-medium ring-1 ring-line hover:text-brand">{r.thankedAt ? "Geri al" : "Teşekkür ettim"}</button>
                </form>
                <form action={giftAction}>
                  <input type="hidden" name="id" value={r.id} />
                  <input type="hidden" name="op" value="delete" />
                  <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${r.giverName} kaydını sil`}><Icon name="Trash2" className="size-4" /></button>
                </form>
              </div>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}
