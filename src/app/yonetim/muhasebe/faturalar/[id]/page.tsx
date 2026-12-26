import Link from "next/link";
import { notFound } from "next/navigation";
import { AccountingHeader } from "@/components/accounting/header";
import { Badge } from "@/components/ui/badge";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { FileInput } from "@/components/ui/file-input";
import { ActionForm, Field, FieldError, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { DOCUMENT_TYPES, INVOICE_STATUS, METHODS, lineNet, methodLabel } from "@/lib/accounting";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { deleteInvoice, issueInvoice, markCancelled, markIssued, recordCollection } from "@/server/actions/accounting";
import { getConnection } from "@/server/accounting/parasut";
import { requireAdmin } from "@/server/authz";
import { getInvoice } from "@/server/queries/accounting";
import { directUploadsEnabled } from "@/server/storage";

export const metadata = { title: "Fatura | Muhasebe" };
const ROOT = "/yonetim/muhasebe/faturalar";
const tl = (v: number) => formatTRY(v, { decimals: true });

export default async function InvoiceDetail({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin("admin.accounting.manage");
  const { id } = await params;
  const data = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id) ? await getInvoice(id) : null;
  if (!data) notFound();
  const { invoice: inv, customer, paid, collections } = data;
  const connected = (await getConnection())?.status === "connected";
  const b = { ...customer, ...(inv.buyer ?? {}) };
  const st = INVOICE_STATUS[inv.status];
  const open = inv.status === "draft" || inv.status === "failed";
  const started = !!inv.externalId || !!inv.pendingStep;
  const left = inv.total - paid;
  const today = todayISO();

  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <AccountingHeader active={ROOT} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href={ROOT} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="ChevronLeft" className="size-4" /> Faturalar</Link>
        {inv.pdfAssetId && <a href={`/api/v1/media/${inv.pdfAssetId}`} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "sm")}><Icon name="Download" className="size-4" /> Fatura dosyasını aç</a>}
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <Card className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-5">
            <div><p className="text-sm text-muted">{inv.documentType ? DOCUMENT_TYPES[inv.documentType] : "Fatura"}</p><h2 className="font-display text-2xl font-semibold text-plum">{inv.number ?? (inv.status === "draft" ? "Taslak" : "Numara bekleniyor")}</h2></div>
            <Badge tone={st.tone}>{st.label}</Badge>
          </div>
          <div className="grid gap-5 py-5 text-sm sm:grid-cols-2">
            <div><p className="mb-1 text-xs font-semibold text-muted">Alıcı</p><p className="font-semibold">{b.name}</p><p>{b.address}</p><p>{b.district} / {b.city}</p><p>{b.kind === "person" ? "T.C. kimlik no" : `${b.taxOffice} V.D.`} {b.taxNumber}</p>{b.email && <p className="break-all">{b.email}</p>}</div>
            <dl className="grid h-fit grid-cols-[auto_1fr] gap-x-4 gap-y-1"><dt className="text-muted">{open ? "Hazırlandı" : "Fatura tarihi"}</dt><dd>{formatDate(inv.issueDate)}</dd><dt className="text-muted">Son ödeme</dt><dd>{formatDate(inv.dueDate)}</dd>{inv.provider && inv.status !== "draft" && <><dt className="text-muted">Kesildiği yer</dt><dd>{inv.provider === "parasut" ? "Paraşüt" : "Elle kaydedildi"}</dd></>}</dl>
          </div>
          <div className="overflow-x-auto">
            <table className="card-table w-full min-w-[460px] text-sm">
              <thead><tr className="border-b border-line text-left text-xs text-muted"><th className="py-2 font-semibold">Hizmet</th><th className="py-2 text-right font-semibold">Adet</th><th className="py-2 text-right font-semibold">Birim fiyat</th><th className="py-2 text-right font-semibold">KDV</th><th className="py-2 text-right font-semibold">Tutar</th></tr></thead>
              <tbody>{inv.lines.map((l, i) => <tr key={i} className="border-b border-line/60"><td className="py-2.5 pr-3">{l.title}</td><td data-label="Adet" className="py-2.5 text-right">{l.quantity}</td><td data-label="Birim fiyat" className="py-2.5 text-right whitespace-nowrap">{tl(l.unitPrice)}</td><td data-label="KDV" className="py-2.5 text-right">%{l.vatRate}</td><td data-label="Tutar" className="py-2.5 text-right whitespace-nowrap">{tl(lineNet(l))}</td></tr>)}</tbody>
            </table>
          </div>
          <dl className="mt-4 ml-auto grid w-full max-w-64 grid-cols-2 gap-y-1 text-sm"><dt className="text-muted">KDV hariç</dt><dd className="text-right">{tl(inv.net)}</dd><dt className="text-muted">KDV</dt><dd className="text-right">{tl(inv.vat)}</dd><dt className="font-semibold">Toplam</dt><dd className="text-right text-lg font-bold text-plum">{tl(inv.total)}</dd></dl>
          {inv.note && <p className="mt-5 rounded-xl bg-ivory p-3 text-sm">{inv.note}</p>}
        </Card>

        <div className="space-y-5">
          {inv.status === "sending" && (
            <Card className="space-y-2 p-5 text-sm"><p className="flex items-center gap-2 font-semibold"><Icon name="Hourglass" className="size-4 text-brand" /> Paraşüt belgeyi hazırlıyor</p><p className="text-muted">Bu sayfayı kapatabilirsiniz. Bir sorun olursa bildirim gelir.</p>{inv.error && <p className="text-amber-800">{inv.error}</p>}</Card>
          )}
          {open && (
            <Card>
              <CardHeader title={inv.status === "failed" ? "Fatura kesilemedi" : "Faturayı kes"} icon={inv.status === "failed" ? "TriangleAlert" : "FileText"} />
              <div className="space-y-4 px-5 pb-5 text-sm">
                {inv.error && <p className="rounded-xl bg-red-50 px-3 py-2.5 text-red-800">{inv.error}</p>}
                {connected ? (
                  <ActionForm action={issueInvoice} className="space-y-3">
                    <input type="hidden" name="id" value={inv.id} />
                    <p>Paraşüt, alıcı e-Fatura kullanıyorsa e-Fatura, kullanmıyorsa e-Arşiv Fatura keser. Fatura tarihi bugün olur.</p>
                    <label className="flex items-start gap-2.5"><input type="checkbox" name="confirm" className="mt-0.5 size-4 accent-[#DC0052]" /> <span>Bilgileri kontrol ettim. Kesilen resmî faturanın geri alınması ayrıca iptal gerektirir.</span></label>
                    <FieldError name="confirm" />
                    <SubmitButton className="w-full" pendingText="Kesiliyor…">{inv.status === "failed" ? "Yeniden dene" : `${tl(inv.total)} tutarında faturayı kes`}</SubmitButton>
                    <FormAlert />
                  </ActionForm>
                ) : (
                  <div className="space-y-2 rounded-2xl bg-ivory p-4"><p>Faturayı buradan tek tuşla kesmek için muhasebe programını bağlayın.</p><ButtonLink href="/yonetim/muhasebe/ayarlar" variant="outline" size="sm">Bağlantıyı aç</ButtonLink></div>
                )}
                {!started && (
                  <>
                    <details className="rounded-2xl border border-line p-4">
                      <summary className="cursor-pointer font-semibold">Başka yerde kestim, kaydet</summary>
                      <ActionForm action={markIssued} keepValues className="mt-3 space-y-3">
                        <input type="hidden" name="id" value={inv.id} />
                        <Field label="Belge" name="documentType"><Select name="documentType"><option value="e_archive">e-Arşiv Fatura</option><option value="e_invoice">e-Fatura</option></Select></Field>
                        <Field label="Fatura numarası" name="number"><Input name="number" maxLength={40} /></Field>
                        <Field label="Fatura tarihi" name="issueDate"><Input name="issueDate" type="date" max={today} defaultValue={today} /></Field>
                        <Field label="Fatura dosyası" name="document" hint="isteğe bağlı"><FileInput name="document" direct={directUploadsEnabled()} accept="application/pdf" /></Field>
                        <SubmitButton variant="soft">Kesildi olarak kaydet</SubmitButton>
                        <FormAlert />
                      </ActionForm>
                    </details>
                    <div className="flex items-center justify-between gap-3">
                      <Link href={`${ROOT}/yeni?duzenle=${inv.id}`} className="font-semibold text-brand hover:underline">Düzenle</Link>
                      <details className="text-right"><summary className="cursor-pointer text-muted">Taslağı sil</summary><form action={deleteInvoice} className="mt-2"><input type="hidden" name="id" value={inv.id} /><button className={buttonClass("danger", "sm")}>Evet, sil</button></form></details>
                    </div>
                  </>
                )}
              </div>
            </Card>
          )}
          {inv.status === "issued" && (
            <Card>
              <CardHeader title="Tahsilat" icon="Wallet" />
              <div className="space-y-4 px-5 pb-5 text-sm">
                <p className={left > 0 ? "" : "font-semibold text-success"}>{left > 0 ? <>Kalan tutar: <strong>{tl(left)}</strong></> : "Tamamı tahsil edildi."}</p>
                {collections.length > 0 && <ul className="divide-y divide-line">{collections.map((c) => <li key={c.id} className="flex justify-between gap-3 py-2"><span>{formatDate(c.occurredOn)} · {methodLabel(c.method)}</span><span className="font-semibold">{tl(c.amount)}</span></li>)}</ul>}
                {left > 0 && (
                  <ActionForm key={left} action={recordCollection} className="grid grid-cols-2 gap-3">
                    <input type="hidden" name="id" value={inv.id} />
                    <Field label="Tutar (₺)" name="amount"><Input name="amount" inputMode="decimal" defaultValue={(left / 100).toLocaleString("tr-TR", { useGrouping: false, maximumFractionDigits: 2 })} /></Field>
                    <Field label="Tarih" name="occurredOn"><Input name="occurredOn" type="date" max={today} defaultValue={today} /></Field>
                    <Field label="Yöntem" name="method" className="col-span-2"><Select name="method">{Object.entries(METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                    <SubmitButton className="col-span-2">Ödeme alındı</SubmitButton>
                    <div className="col-span-2 empty:hidden"><FormAlert /></div>
                  </ActionForm>
                )}
              </div>
            </Card>
          )}
          {(inv.status === "issued" || (inv.status === "failed" && started)) && (
            <details className="rounded-2xl border border-line bg-white p-5 text-sm">
              <summary className="cursor-pointer font-semibold">Fatura iptal edildi</summary>
              <ActionForm action={markCancelled} className="mt-3 space-y-3">
                <input type="hidden" name="id" value={inv.id} />
                <p className="text-muted">Resmî iptali önce {inv.provider === "parasut" ? "Paraşüt'te" : "faturayı kestiğiniz yerde"} yapın. Burası yalnızca kaydı günceller.</p>
                <label className="flex items-start gap-2.5"><input type="checkbox" name="confirm" className="mt-0.5 size-4 accent-[#DC0052]" /> Resmî iptali yaptım.</label>
                <FieldError name="cancelConfirm" />
                <SubmitButton variant="outline" size="sm">İptal edildi olarak işaretle</SubmitButton>
                <FormAlert />
              </ActionForm>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
