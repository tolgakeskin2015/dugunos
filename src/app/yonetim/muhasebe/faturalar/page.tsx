import Link from "next/link";
import { AccountingHeader } from "@/components/accounting/header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { DOCUMENT_TYPES, INVOICE_STATUS } from "@/lib/accounting";
import { cn } from "@/lib/cn";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { requireAdmin } from "@/server/authz";
import { INVOICE_PAGE, listInvoices, type InvoiceFilter } from "@/server/queries/accounting";

export const metadata = { title: "Faturalar | Muhasebe" };
const ROOT = "/yonetim/muhasebe/faturalar";
const FILTERS: [InvoiceFilter, string][] = [["tumu", "Tümü"], ["taslak", "Kesilecek"], ["tahsilat", "Tahsil edilecek"], ["kesilen", "Kesilen"]];

export default async function InvoicesPage({ searchParams }: { searchParams: Promise<{ liste?: string; q?: string; s?: string }> }) {
  await requireAdmin("admin.accounting.manage");
  const sp = await searchParams;
  const filter = FILTERS.find(([k]) => k === sp.liste)?.[0] ?? "tumu";
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const page = Math.max(1, Math.min(10_000, Math.trunc(Number(sp.s)) || 1));
  const { rows, total } = await listInvoices({ filter, q, page });
  const pages = Math.max(1, Math.ceil(total / INVOICE_PAGE));
  const today = todayISO();
  const href = (s: number) => `${ROOT}?${new URLSearchParams({ liste: filter, ...(q ? { q } : {}), s: String(s) })}`;

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <AccountingHeader active={ROOT}><ButtonLink href={`${ROOT}/yeni`}><Icon name="Plus" className="size-4" /> Yeni fatura</ButtonLink></AccountingHeader>
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-4 pb-3">
          <nav aria-label="Fatura süzgeci" className="flex max-w-full gap-2 overflow-x-auto">
            {FILTERS.map(([k, l]) => <Link key={k} href={`${ROOT}?liste=${k}`} aria-current={k === filter ? "page" : undefined} className={cn("shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold", k === filter ? "bg-plum text-white" : "ring-1 ring-line hover:bg-powder-50")}>{l}</Link>)}
          </nav>
          <form className="flex w-full gap-2 sm:w-auto"><input type="hidden" name="liste" value={filter} /><Input name="q" defaultValue={q} placeholder="Alıcı, fatura no, vergi no" aria-label="Faturalarda ara" className="sm:w-64" /><button className={buttonClass("soft")}>Ara</button></form>
        </div>
        {rows.length === 0 ? (
          <EmptyState icon="FileText" title={q ? "Eşleşen fatura yok" : "Bu listede fatura yok"} text={q ? "Aramayı kısaltıp yeniden deneyin." : "Yeni fatura düğmesiyle taslak oluşturun. Siz onaylamadan hiçbir fatura kesilmez."} />
        ) : (
          <ul className="divide-y divide-line">
            {rows.map((x) => {
              const st = INVOICE_STATUS[x.status];
              const left = x.total - x.paid;
              const late = x.status === "issued" && left > 0 && x.dueDate < today;
              return (
                <li key={x.id}>
                  <Link href={`${ROOT}/${x.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3.5 hover:bg-powder-50">
                    <div className="min-w-0 flex-1 basis-52"><p className="truncate font-semibold">{x.buyer?.name ?? x.customer}</p><p className="text-xs text-muted">{[x.number ?? "Numarasız", x.documentType && DOCUMENT_TYPES[x.documentType], formatDate(x.issueDate)].filter(Boolean).join(" · ")}</p></div>
                    <div className="flex flex-wrap gap-1.5">
                      <Badge tone={st.tone}>{st.label}</Badge>
                      {x.status === "issued" && <Badge tone={left <= 0 ? "success" : late ? "danger" : "warning"}>{left <= 0 ? "Tahsil edildi" : late ? "Ödeme gecikti" : x.paid > 0 ? "Kısmen ödendi" : "Ödeme bekliyor"}</Badge>}
                    </div>
                    <span className="ml-auto text-right font-bold">{formatTRY(x.total, { decimals: true })}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
        {pages > 1 && (
          <div className="flex items-center justify-between border-t border-line px-5 py-3 text-sm">
            {page > 1 ? <Link href={href(page - 1)} className="font-semibold text-brand">Önceki</Link> : <span />}
            <span className="text-muted">{page} / {pages}</span>
            {page < pages ? <Link href={href(page + 1)} className="font-semibold text-brand">Sonraki</Link> : <span />}
          </div>
        )}
      </Card>
    </div>
  );
}
