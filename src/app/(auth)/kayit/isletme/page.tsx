import Link from "next/link";
import { ConsentFields } from "@/components/auth/consent-fields";
import { CityDistrictFields } from "@/components/home/district-select";
import { ActionForm, Field, FormAlert, Input, Label, Select, SubmitButton, inputClass } from "@/components/ui/form";
import { registerBusiness } from "@/server/actions/auth";
import { FileInput } from "@/components/ui/file-input";
import { directUploadsEnabled } from "@/server/storage";
import { getCategoryTree, getCities } from "@/server/queries/public";

export const metadata = { title: "İşletme Kaydı" };
// Kategori/il listesi ve yükleme yöntemi canlı ayarlardan gelir; derleme anında dondurulmaz.
export const dynamic = "force-dynamic";

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="space-y-4 rounded-2xl border border-line bg-white p-5">
      <legend className="px-1 text-sm font-semibold text-brand">
        {n}. {title}
      </legend>
      {children}
    </fieldset>
  );
}

export default async function BusinessRegister() {
  const [cities, tree] = await Promise.all([getCities(), getCategoryTree()]);
  return (
    <>
      <p className="text-sm font-semibold text-brand">İşletme sahibiyim</p>
      <h1 className="mt-1 font-serif text-4xl font-semibold text-plum">İşletmenizi kaydedin</h1>
      <p className="mt-2 text-muted">
        Kayıt ücretsizdir. Başvurunuz DüğünOS ekibi tarafından belgeleriyle incelenir; onaylandıktan sonra işletmeniz <strong>doğrulanmış işletme</strong> olarak pazaryerinde yayımlanır. Bu sürede yönetim panelinizi kullanabilirsiniz.
      </p>
      <ActionForm action={registerBusiness} className="mt-8 space-y-5">
        <FormAlert />
        <Section n={1} title="Yetkili kişi ve giriş bilgileri">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Yetkili adı" name="firstName">
              <Input name="firstName" autoComplete="given-name" required />
            </Field>
            <Field label="Yetkili soyadı" name="lastName">
              <Input name="lastName" autoComplete="family-name" required />
            </Field>
          </div>
          <Field label="Giriş e-postası" name="email">
            <Input name="email" type="email" autoComplete="email" required />
          </Field>
          <Field label="Şifre" name="password" hint="(en az 10 karakter, harf ve rakam)">
            <Input name="password" type="password" autoComplete="new-password" required />
          </Field>
        </Section>

        <Section n={2} title="Firma ve vergi bilgileri">
          <Field label="Firma unvanı" name="legalName" hint="(vergi levhasındaki gibi)">
            <Input name="legalName" required />
          </Field>
          <Field label="Pazaryerinde görünecek ad" name="displayName">
            <Input name="displayName" placeholder="Örn. Zeynep Düğün Salonu" required />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Vergi dairesi" name="taxOffice">
              <Input name="taxOffice" required />
            </Field>
            <Field label="Vergi / T.C. kimlik no" name="taxNumber">
              <Input name="taxNumber" inputMode="numeric" maxLength={11} required />
            </Field>
            <Field label="Firma telefonu" name="phone">
              <Input name="phone" type="tel" placeholder="0 2xx xxx xx xx" required />
            </Field>
            <Field label="Firma e-postası" name="businessEmail">
              <Input name="businessEmail" type="email" required />
            </Field>
          </div>
          <Field label="Sektör" name="categoryId">
            <Select name="categoryId" required defaultValue="">
              <option value="" disabled>
                Sektör seçin
              </option>
              {tree.map((g) => (
                <optgroup key={g.id} label={g.name}>
                  {g.children.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </Select>
          </Field>
        </Section>

        <Section n={3} title="Adres ve hizmet bölgeleri">
          <div className="grid gap-4 sm:grid-cols-2">
            <CityDistrictFields cities={cities} required selectClass={inputClass} cityLabel={<Label htmlFor="cityId">İl</Label>} districtLabel={<Label htmlFor="districtId">İlçe</Label>} />
          </div>
          <Field label="Firma adresi" name="address">
            <Input name="address" autoComplete="street-address" required />
          </Field>
          <Field label="Hizmet verilen diğer iller" name="serviceCityIds" hint="(firmanın bulunduğu il otomatik eklenir)">
            <details className="rounded-xl border border-line">
              <summary className="cursor-pointer px-3.5 py-2.5 text-sm text-muted">İl seçmek için açın</summary>
              <div className="grid max-h-56 grid-cols-2 gap-1 overflow-y-auto border-t border-line p-3 sm:grid-cols-3">
                {cities.map((c) => (
                  <label key={c.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="serviceCityIds" value={c.id} className="size-4 accent-[#A82D60]" /> {c.name}
                  </label>
                ))}
              </div>
            </details>
          </Field>
        </Section>

        <Section n={4} title="Belgeler ve görseller">
          <Field label="Faaliyet belgeleri" name="licenses" hint="(vergi levhası, işyeri ruhsatı vb. — PDF/JPG/PNG, en fazla 5 dosya, dosya başına 10 MB)">
            <FileInput direct={directUploadsEnabled()} name="licenses" multiple accept="application/pdf,image/jpeg,image/png,image/webp" required />
          </Field>
          <p className="-mt-2 text-xs text-muted">Belgeler yalnızca DüğünOS doğrulama ekibi tarafından görüntülenir ve herkese açık yayımlanmaz.</p>
          <Field label="Firma logosu" name="logo" hint="(isteğe bağlı)">
            <FileInput direct={directUploadsEnabled()} name="logo" accept="image/jpeg,image/png,image/webp" />
          </Field>
          <Field label="İşletme fotoğrafları" name="photos" hint="(isteğe bağlı, en fazla 10)">
            <FileInput direct={directUploadsEnabled()} name="photos" multiple accept="image/jpeg,image/png,image/webp" />
          </Field>
        </Section>

        <ConsentFields business />
        <SubmitButton size="lg" className="w-full" pendingText="Başvuru gönderiliyor…">
          Başvuruyu Gönder
        </SubmitButton>
      </ActionForm>
      <p className="mt-6 text-center text-sm text-muted">
        Zaten hesabınız var mı?{" "}
        <Link href="/giris" className="font-semibold text-brand hover:underline">
          Giriş yapın
        </Link>
      </p>
    </>
  );
}
