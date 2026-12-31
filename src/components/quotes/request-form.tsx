import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { RequestServices, type ServiceOption } from "@/components/quotes/request-services";
import { cn } from "@/lib/cn";
import { todayISO } from "@/lib/dates";
import { quoteFormFor, type QuoteForm } from "@/lib/quote-forms";
import { createQuoteRequest } from "@/server/actions/quotes";

type Cat = { id: string; name: string; slug: string; moduleKey: string | null };
type Tree = (Cat & { children: Cat[] })[];

/**
 * Teklif talebi formu: sorular seçilen hizmete göre açılır (lib/quote-forms).
 * businessId verilirse talep yalnızca o işletmeye gider (firma profilinden).
 */
export function QuoteRequestForm({
  tree,
  cities,
  defaults,
  businessId,
  directory,
  fixedCategory,
}: {
  tree: Tree;
  cities: { id: number; name: string }[];
  defaults: { cityId?: number | null; districtId?: number | null; eventDate?: string | null; guestCount?: number | null };
  businessId?: string;
  /** Üye olmayan firma (rehber kaydı) */
  directory?: { slug: string; name: string };
  fixedCategory?: Cat;
}) {
  // İstemciye yalnızca bu sayfada açılabilecek formlar gider
  const forms: Record<string, QuoteForm> = {};
  const keyOf = (c: Cat) => {
    const f = quoteFormFor(c);
    forms[f.key] = f;
    return f.key;
  };
  const options: ServiceOption[] = tree.map((p) => ({ id: p.id, name: p.name, formKey: keyOf(p), children: p.children.map((c) => ({ id: c.id, name: c.name, formKey: keyOf(c) })) }));
  const fixed = fixedCategory && { id: fixedCategory.id, formKey: keyOf(fixedCategory) };
  // Firma profilinde form dar yan sütunda durur; geniş ekranda tek sütuna iner
  const grid = cn("grid grid-cols-1 gap-3 sm:grid-cols-2", (businessId || directory) && "lg:grid-cols-1");
  return (
    <ActionForm action={createQuoteRequest} className={grid}>
      {businessId && <input type="hidden" name="businessIds" value={businessId} />}
      {directory && <input type="hidden" name="rehberKaydi" value={directory.slug} />}
      <RequestServices options={options} forms={forms} fixed={fixed} defaults={defaults} today={todayISO()} grid={grid} cities={cities} />
      <Field label="Bütçe (₺, isteğe bağlı)" name="budget"><Input name="budget" inputMode="numeric" maxLength={30} placeholder="ör. 150.000" /></Field>
      <Field label="Eklemek istedikleriniz" name="notes" className="col-span-full" hint="Telefon veya e-posta yazmayın; iletişim teklifi kabul edince açılır.">
        <Textarea name="notes" rows={4} maxLength={3000} placeholder={fixed ? forms[fixed.formKey].notesHint : "Beklentinizi ve özel isteklerinizi yazın…"} />
      </Field>
      {directory && (
        <label className="col-span-full flex items-start gap-2 text-sm">
          <input type="checkbox" name="uyelereDe" defaultChecked className="mt-0.5 size-4 shrink-0 accent-brand" /> Aynı talebi bölgemdeki üye firmalara da ilet
        </label>
      )}
      <div className="col-span-full flex flex-wrap items-center gap-3">
        <SubmitButton pendingText="Gönderiliyor…">{businessId || directory ? "Teklif iste" : "Uygun işletmelere gönder"}</SubmitButton>
        <FormAlert />
      </div>
      <p className="col-span-full text-xs text-muted">{directory ? "Bu firma henüz üye değil: talebiniz, firma hesabını açıp onaylandığında ona iletilir." : businessId ? "Talebiniz yalnızca bu işletmeye iletilir." : "Talebiniz bu bölgede hizmet veren en fazla 10 doğrulanmış işletmeye iletilir."} İşletmeler telefonunuzu ve e-postanızı görmez, yalnızca plandaki adınızı görür; teklifleri panelinizden karşılaştırırsınız.</p>
    </ActionForm>
  );
}
