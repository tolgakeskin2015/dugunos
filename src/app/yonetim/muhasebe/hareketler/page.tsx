import Link from "next/link";
import { EntryForm } from "@/components/accounting/entry-form";
import { AccountingHeader } from "@/components/accounting/header";
import { MonthNav } from "@/components/accounting/month-nav";
import { Badge } from "@/components/ui/badge";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { FileInput } from "@/components/ui/file-input";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { METHODS, OUT_CATEGORIES, VAT_RATES, categoryLabel, methodLabel } from "@/lib/accounting";
import { monthRange } from "@/lib/cashbook";
import { cn } from "@/lib/cn";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { addRecurring, attachDocument, confirmEntry, deleteEntry, deleteRecurring, toggleRecurring } from "@/server/actions/accounting";
import { requireAdmin } from "@/server/authz";
import { listEntries, listRecurring, type EntryFilter } from "@/server/queries/accounting";
import { directUploadsEnabled } from "@/server/storage";

export const metadata = { title: "Gelir ve gider | Muhasebe" };
const ROOT = "/yonetim/muhasebe/hareketler";
const FILTERS: [EntryFilter, string][] = [["tumu", "Tümü"], ["gelir", "Gelirler"], ["gider", "Giderler"], ["bekleyen", "Onay bekleyen"], ["belgesiz", "Belgesi eksik"]];
const ACCEPT = "application/pdf,image/jpeg,image/png,image/webp";
const plain = (k: number) => (k / 100).toLocaleString("tr-TR", { useGrouping: false, maximumFractionDigits: 2 });

export default async function EntriesPage({ searchParams }: { searchParams: Promise<{ ay?: string; durum?: string }> }) {
  await requireAdmin("admin.accounting.manage");
  const sp = await searchParams;
  const today = todayISO();
  const r = monthRange(sp.ay, today);
  const filter = FILTERS.find(([k]) => k === sp.durum)?.[0] ?? "tumu";
  const [rows, recurring] = await Promise.all([listEntries({ from: r.from, to: r.to, filter }), listRecurring()]);
  const direct = directUploadsEnabled();
  const monthly = filter !== "bekleyen" && filter !== "belgesiz";

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <AccountingHeader active={ROOT}>{monthly && <MonthNav range={r} extra={filter === "tumu" ? undefined : `durum=${filter}`} />}</AccountingHeader>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="order-2 space-y-5 xl:order-1">
          <Card>
            <nav aria-label="Hareket süzgeci" className="flex gap-2 overflow-x-auto px-5 pt-4 pb-3">
              {FILTERS.map(([k, l]) => (
                <Link key={k} href={`${ROOT}?ay=${r.key}${k === "tumu" ? "" : `&durum=${k}`}`} aria-current={k === filter ? "page" : undefined} className={cn("shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold", k === filter ? "bg-plum text-white" : "ring-1 ring-line hover:bg-powder-50")}>{l}</Link>
              ))}
            </nav>
            {rows.length === 0 ? (
              <EmptyState icon="Coins" title={monthly ? "Bu ay hareket yok" : filter === "bekleyen" ? "Onay bekleyen gider yok" : "Belgesi eksik gider yok"} text={monthly ? "Yandaki formdan ilk gelir ya da gideri yazın. Fatura tahsilatları buraya kendiliğinden düşer." : "Bu listede bekleyen iş kalmadı."} />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {rows.map((x) => (
                  <li key={x.id} className="py-3">
                    <div className="flex items-start gap-3">
                      <span className={cn("grid size-9 shrink-0 place-items-center rounded-full", x.direction === "in" ? "bg-green-50 text-success" : "bg-red-50 text-red-700")}><Icon name={x.direction === "in" ? "ArrowDown" : "ArrowUp"} className="size-4" /></span>
                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-2 font-medium break-words">{x.title}{!x.confirmed && <Badge tone="warning">Onay bekliyor</Badge>}</p>
                        <p className="text-xs text-muted">{[formatDate(x.occurredOn), categoryLabel(x.direction, x.category), x.counterparty, methodLabel(x.method), x.documentNo && `Belge ${x.documentNo}`].filter(Boolean).join(" · ")}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className={cn("font-semibold", x.direction === "in" ? "text-success" : "text-ink")}>{x.direction === "in" ? "+" : "−"}{formatTRY(x.amount, { decimals: x.amount % 100 !== 0 })}</p>
                        {x.vatAmount > 0 && <p className="text-[11px] text-muted">KDV {formatTRY(x.vatAmount, { decimals: true })}</p>}
                      </div>
                    </div>
                    {!x.confirmed ? (
                      <ActionForm action={confirmEntry} className="mt-3 grid gap-2 rounded-2xl bg-amber-50 p-3 sm:grid-cols-[130px_140px_minmax(0,1fr)_auto] sm:items-end">
                        <input type="hidden" name="id" value={x.id} />
                        <Field label="Gerçek tutar (₺)" name="amount"><Input name="amount" id={`onay-${x.id}`} inputMode="decimal" defaultValue={plain(x.amount)} /></Field>
                        <Field label="Belge no" name="documentNo"><Input name="documentNo" id={`belge-no-${x.id}`} maxLength={40} /></Field>
                        <Field label="Fatura" name="document"><FileInput name="document" id={`belge-${x.id}`} direct={direct} optimize accept={ACCEPT} /></Field>
                        <SubmitButton>Onayla</SubmitButton>
                        <div className="empty:hidden sm:col-span-4"><FormAlert /></div>
                      </ActionForm>
                    ) : null}
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 pl-12 text-xs font-semibold">
                      {x.invoiceId && <Link href={`/yonetim/muhasebe/faturalar/${x.invoiceId}`} className="text-brand hover:underline">Faturayı aç</Link>}
                      {x.assetId && <a href={`/api/v1/media/${x.assetId}`} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">Belgeyi aç</a>}
                      {x.confirmed && !x.assetId && x.direction === "out" && (
                        <details>
                          <summary className="cursor-pointer text-brand">Belge ekle</summary>
                          <ActionForm action={attachDocument} className="mt-2 flex flex-wrap items-center gap-2 font-normal">
                            <input type="hidden" name="id" value={x.id} />
                            <FileInput name="document" id={`ekle-${x.id}`} direct={direct} optimize accept={ACCEPT} required className="max-w-64" />
                            <SubmitButton size="sm">Ekle</SubmitButton><FormAlert />
                          </ActionForm>
                        </details>
                      )}
                      <details>
                        <summary className="cursor-pointer text-muted">Sil</summary>
                        <form action={deleteEntry} className="mt-2 flex items-center gap-2 font-normal"><input type="hidden" name="id" value={x.id} /><span>Bu kayıt silinsin mi?</span><button className={buttonClass("danger", "sm")}>Evet, sil</button></form>
                      </details>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="order-1 space-y-5 xl:order-2">
          <Card><CardHeader title="Yeni hareket" icon="PlusCircle" /><EntryForm today={today} direct={direct} /></Card>
          <Card>
            <CardHeader title="Düzenli giderler" icon="Repeat" />
            <div className="space-y-3 px-5 pb-5">
              <p className="text-sm text-muted">Sunucu, alan adı ve abonelik gibi giderleri bir kez yazın. Günü gelince deftere düşer, siz tutarı onaylarsınız.</p>
              {recurring.length > 0 && (
                <ul className="divide-y divide-line">
                  {recurring.map((x) => (
                    <li key={x.id} className={cn("flex flex-wrap items-center gap-2 py-2.5 text-sm", !x.active && "opacity-60")}>
                      <div className="min-w-0 flex-1"><p className="font-medium">{x.title}</p><p className="text-xs text-muted">{x.everyMonths === 12 ? "Her yıl" : "Her ay"} {formatTRY(x.amount)} · {x.active ? `sıradaki ${formatDate(x.nextOn)}` : "durduruldu"}</p></div>
                      <form action={toggleRecurring}><input type="hidden" name="id" value={x.id} /><button className="text-xs font-semibold text-brand hover:underline">{x.active ? "Durdur" : "Başlat"}</button></form>
                      <form action={deleteRecurring}><input type="hidden" name="id" value={x.id} /><ConfirmButton question="Silinsin mi?" ariaLabel={`${x.title} düzenli giderini sil`} className="grid size-8 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700"><Icon name="Trash2" className="size-4" /></ConfirmButton></form>
                    </li>
                  ))}
                </ul>
              )}
              <details className="rounded-2xl bg-ivory p-4">
                <summary className="cursor-pointer text-sm font-semibold text-brand">Düzenli gider ekle</summary>
                <ActionForm action={addRecurring} resetOnSuccess className="mt-3 grid grid-cols-2 gap-3">
                  <div className="col-span-2 empty:hidden"><FormAlert /></div>
                  <Field label="Açıklama" name="title" className="col-span-2"><Input name="title" id="duzenli-ad" maxLength={160} /></Field>
                  <Field label="Tür" name="category" className="col-span-2"><Select name="category" id="duzenli-tur">{Object.entries(OUT_CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                  <Field label="Tutar (₺)" name="amount"><Input name="amount" id="duzenli-tutar" inputMode="decimal" /></Field>
                  <Field label="KDV" name="vatRate"><Select name="vatRate" id="duzenli-kdv" defaultValue="0">{VAT_RATES.map((v) => <option key={v} value={v}>{v ? `%${v}` : "KDV yok"}</option>)}</Select></Field>
                  <Field label="Sıklık" name="everyMonths"><Select name="everyMonths" id="duzenli-siklik"><option value="1">Her ay</option><option value="12">Her yıl</option></Select></Field>
                  <Field label="İlk tarih" name="firstOn"><Input name="firstOn" id="duzenli-tarih" type="date" defaultValue={today} /></Field>
                  <Field label="Kime" name="counterparty"><Input name="counterparty" id="duzenli-kime" maxLength={160} /></Field>
                  <Field label="Yöntem" name="method"><Select name="method" id="duzenli-yontem" defaultValue="card">{Object.entries(METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                  <SubmitButton className="col-span-2">Ekle</SubmitButton>
                </ActionForm>
              </details>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
