import Link from "next/link";
import { notFound } from "next/navigation";
import { AccountingHeader } from "@/components/accounting/header";
import { LineEditor } from "@/components/accounting/line-editor";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { INTERNET_PAYMENTS } from "@/lib/accounting";
import { todayISO } from "@/lib/dates";
import { saveInvoice } from "@/server/actions/accounting";
import { requireAdmin } from "@/server/authz";
import { buyerFromBusiness, buyerFromCustomer, buyerOptions, getInvoice } from "@/server/queries/accounting";

export const metadata = { title: "Fatura hazırla | Muhasebe" };
const ROOT = "/yonetim/muhasebe/faturalar";
const isId = (v: unknown): v is string => typeof v === "string" && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(v);

export default async function InvoiceForm({ searchParams }: { searchParams: Promise<{ q?: string; firma?: string; musteri?: string; duzenle?: string }> }) {
  await requireAdmin("admin.accounting.manage");
  const sp = await searchParams;
  const editing = isId(sp.duzenle) ? await getInvoice(sp.duzenle) : null;
  const editable = editing && ["draft", "failed"].includes(editing.invoice.status) && !editing.invoice.externalId && !editing.invoice.pendingStep;
  if (sp.duzenle && !editable) notFound();
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const picked = isId(sp.firma) ? await buyerFromBusiness(sp.firma) : isId(sp.musteri) ? await buyerFromCustomer(sp.musteri) : null;
  const options = editing || picked ? null : await buyerOptions(q);
  const b = editing?.customer ?? picked;
  const inv = editing?.invoice;
  const sale = inv?.internetSale;
  const due = new Date(`${todayISO()}T12:00:00Z`);
  due.setUTCDate(due.getUTCDate() + 7);

  return (
    <div className="mx-auto max-w-[1000px] space-y-5">
      <AccountingHeader active={ROOT} />
      <Link href={inv ? `${ROOT}/${inv.id}` : ROOT} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="ChevronLeft" className="size-4" /> {inv ? "Faturaya dön" : "Faturalar"}</Link>
      {options && (
        <Card>
          <CardHeader title="Kime kesilecek?" icon="Search" />
          <div className="space-y-3 px-5 pb-5">
            <form className="flex gap-2"><Input name="q" defaultValue={q} placeholder="Kayıtlı firma ya da önceki müşteri ara" aria-label="Alıcı ara" /><button className={buttonClass("soft")}>Bul</button></form>
            {(options.customers.length > 0 || options.firms.length > 0) && (
              <ul className="flex flex-wrap gap-2 text-sm">
                {options.customers.map((c) => <li key={c.id}><Link href={`?musteri=${c.id}`} className="block rounded-full bg-powder-50 px-3 py-1.5 font-medium hover:bg-powder">{c.name}</Link></li>)}
                {options.firms.map((f) => <li key={f.id}><Link href={`?firma=${f.id}`} className="block rounded-full px-3 py-1.5 font-medium ring-1 ring-line hover:bg-powder-50">{f.name}</Link></li>)}
              </ul>
            )}
            <p className="text-sm text-muted">{q && !options.customers.length && !options.firms.length ? "Eşleşen kayıt yok. Bilgileri aşağıya elle yazabilirsiniz." : "Listeden seçince vergi ve adres bilgileri kendiliğinden dolar. İsterseniz aşağıya elle yazın."}</p>
          </div>
        </Card>
      )}
      <ActionForm key={b?.taxNumber ?? "bos"} action={saveInvoice} keepValues className="space-y-5">
        <input type="hidden" name="id" value={inv?.id ?? ""} />
        <input type="hidden" name="businessId" value={b?.businessId ?? ""} />
        <Card>
          <CardHeader title="Alıcı" icon="UserRound" action={picked ? { label: "Başka alıcı", href: `${ROOT}/yeni` } : undefined} />
          <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2">
            <Field label="Alıcı türü" name="kind"><Select name="kind" defaultValue={b?.kind ?? "company"}><option value="company">Firma</option><option value="person">Kişi</option></Select></Field>
            <Field label="Unvan ya da ad soyad" name="name"><Input name="name" defaultValue={b?.name} maxLength={255} /></Field>
            <Field label="Vergi no ya da T.C. kimlik no" name="taxNumber"><Input name="taxNumber" defaultValue={b?.taxNumber} inputMode="numeric" maxLength={11} autoComplete="off" /></Field>
            <Field label="Vergi dairesi" name="taxOffice" hint="kişide boş bırakın"><Input name="taxOffice" defaultValue={b?.taxOffice ?? ""} maxLength={120} /></Field>
            <Field label="E-posta" name="email"><Input name="email" type="email" defaultValue={b?.email ?? ""} /></Field>
            <Field label="Telefon" name="phone"><Input name="phone" type="tel" defaultValue={b?.phone ?? ""} maxLength={32} /></Field>
            <Field label="Adres" name="address" className="sm:col-span-2"><Input name="address" defaultValue={b?.address} maxLength={500} /></Field>
            <Field label="İl" name="city"><Input name="city" defaultValue={b?.city} maxLength={80} /></Field>
            <Field label="İlçe" name="district"><Input name="district" defaultValue={b?.district} maxLength={80} /></Field>
          </div>
        </Card>
        <Card>
          <CardHeader title="Hizmetler" icon="ListChecks" />
          <div className="px-5 pb-5"><p className="mb-3 text-sm text-muted">Birim fiyatları KDV hariç yazın.</p><LineEditor initial={inv?.lines ?? []} /></div>
        </Card>
        <Card>
          <CardHeader title="Ödeme ve not" icon="CreditCard" />
          <div className="grid gap-4 px-5 pb-5 sm:grid-cols-2">
            <Field label="Son ödeme günü" name="dueDate"><Input name="dueDate" type="date" min={todayISO()} defaultValue={inv && inv.dueDate >= todayISO() ? inv.dueDate : due.toISOString().slice(0, 10)} /></Field>
            <Field label="Fatura notu" name="note" hint="isteğe bağlı" className="sm:col-span-2"><Textarea name="note" rows={2} maxLength={500} defaultValue={inv?.note ?? ""} /></Field>
            <div className="group rounded-2xl bg-ivory p-4 sm:col-span-2">
              <label className="flex items-start gap-3 text-sm font-medium"><input type="checkbox" name="internet" defaultChecked={!!sale} className="mt-0.5 size-4 accent-[#DC0052]" /> Ödeme site üzerinden, internetten alındı</label>
              <div className="mt-4 hidden gap-4 group-has-[input[name=internet]:checked]:grid sm:grid-cols-3">
                <Field label="Ödeme şekli" name="paymentType"><Select name="paymentType" defaultValue={sale?.paymentType}>{Object.entries(INTERNET_PAYMENTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                <Field label="Ödeme kuruluşu ya da banka" name="platform"><Input name="platform" defaultValue={sale?.platform} maxLength={80} /></Field>
                <Field label="Ödeme tarihi" name="paymentDate"><Input name="paymentDate" type="date" max={todayISO()} defaultValue={sale?.paymentDate ?? todayISO()} /></Field>
              </div>
            </div>
          </div>
        </Card>
        <FormAlert />
        <div className="flex flex-wrap items-center gap-3"><SubmitButton size="lg">Taslağı kaydet</SubmitButton><p className="text-sm text-muted">Kaydedince fatura kesilmez. Sonraki ekranda kontrol edip onaylarsınız.</p></div>
      </ActionForm>
    </div>
  );
}
