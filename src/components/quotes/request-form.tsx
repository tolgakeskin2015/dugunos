import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea, inputClass } from "@/components/ui/form";
import { CityDistrictFields } from "@/components/home/district-select";
import { todayISO } from "@/lib/dates";
import { createQuoteRequest } from "@/server/actions/quotes";

type Tree = { id: string; name: string; children: { id: string; name: string }[] }[];

/** Teklif talebi formu. businessId verilirse talep yalnızca o işletmeye gider (firma profilinden). */
export function QuoteRequestForm({
  tree,
  cities,
  defaults,
  businessId,
  fixedCategory,
}: {
  tree: Tree;
  cities: { id: number; name: string }[];
  defaults: { cityId?: number | null; districtId?: number | null; eventDate?: string | null; guestCount?: number | null };
  businessId?: string;
  fixedCategory?: { id: string; name: string };
}) {
  const today = todayISO();
  return (
    <ActionForm action={createQuoteRequest} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {businessId && <input type="hidden" name="businessIds" value={businessId} />}
      {fixedCategory ? (
        <input type="hidden" name="categoryId" value={fixedCategory.id} />
      ) : (
        <Field label="Hizmet" name="categoryId" className="sm:col-span-2">
          <Select name="categoryId" required defaultValue="">
            <option value="" disabled>Hizmet seçin</option>
            {tree.map((p) => (
              <optgroup key={p.id} label={p.name}>
                <option value={p.id}>{p.children.length ? `${p.name} (tümü)` : p.name}</option>
                {p.children.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </optgroup>
            ))}
          </Select>
        </Field>
      )}
      {!businessId && !fixedCategory && tree.length > 1 && (
        <details className="rounded-xl border border-line p-3 text-sm sm:col-span-2">
          <summary className="cursor-pointer font-medium text-ink">Aynı talepte başka hizmetler için de teklif alın <span className="font-normal text-muted">(isteğe bağlı, en fazla 5)</span></summary>
          <p className="mt-2 text-xs text-muted">Seçtiğiniz her hizmet için bölgenizdeki uygun işletmelere ayrı bir talep gider; tarih, kişi sayısı ve açıklamanız hepsine aynen eklenir. Teklifler panelinizde hizmet bazında listelenir.</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {tree.map((p) => (
              <label key={p.id} className="flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-powder-50">
                <input type="checkbox" name="extraCategoryIds" value={p.id} className="accent-brand" />
                {p.name}
              </label>
            ))}
          </div>
        </details>
      )}
      <CityDistrictFields
        cities={cities}
        defaultCity={defaults.cityId ?? undefined}
        defaultDistrict={defaults.districtId ?? undefined}
        selectClass={inputClass}
        required={false}
        cityLabel={<label htmlFor="cityId" className="mb-1.5 block text-sm font-medium">İl</label>}
        districtLabel={<label htmlFor="districtId" className="mb-1.5 block text-sm font-medium">İlçe (isteğe bağlı)</label>}
      />
      <Field label="Tarih" name="eventDate"><Input name="eventDate" type="date" min={today} defaultValue={defaults.eventDate ?? ""} /></Field>
      <Field label="Tarih esnekliği" name="dateFlex">
        <Select name="dateFlex" defaultValue="exact"><option value="exact">Tarih kesin</option><option value="flexible">Birkaç gün esnek</option><option value="undecided">Henüz belli değil</option></Select>
      </Field>
      <Field label="Kişi sayısı" name="guestCount"><Input name="guestCount" type="number" min={1} max={10000} defaultValue={defaults.guestCount ?? ""} /></Field>
      <Field label="Bütçe (₺, isteğe bağlı)" name="budget"><Input name="budget" inputMode="numeric" maxLength={30} placeholder="ör. 150.000" /></Field>
      <Field label="İhtiyacınız" name="notes" className="sm:col-span-2" hint="Konsept, saat, özel istekler… Telefon veya e-posta yazmayın; iletişim teklifi kabul edince açılır.">
        <Textarea name="notes" rows={4} minLength={10} maxLength={3000} required />
      </Field>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <SubmitButton pendingText="Gönderiliyor…">{businessId ? "Teklif iste" : "Uygun işletmelere gönder"}</SubmitButton>
        <FormAlert />
      </div>
      <p className="text-xs text-muted sm:col-span-2">{businessId ? "Talebiniz yalnızca bu işletmeye iletilir." : "Talebiniz bu bölgede hizmet veren en fazla 10 doğrulanmış işletmeye iletilir."} İşletmeler telefonunuzu ve e-postanızı görmez, yalnızca plandaki adınızı görür; teklifleri panelinizden karşılaştırırsınız.</p>
    </ActionForm>
  );
}
