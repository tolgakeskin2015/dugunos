import Link from "next/link";
import { SourceField } from "@/components/site/visit-tracker";
import { ConsentFields } from "@/components/auth/consent-fields";
import { CityDistrictFields } from "@/components/home/district-select";
import { ActionForm, Field, FieldError, FormAlert, FormIncomplete, Input, Label, Select, SubmitButton, inputClass } from "@/components/ui/form";
import { registerBusiness } from "@/server/actions/auth";
import { FileInput } from "@/components/ui/file-input";
import { directUploadsEnabled } from "@/server/storage";
import { leafCategories } from "@/lib/categories";
import { getCategoryTree, getCities } from "@/server/queries/public";
import { isInviteCode } from "@/lib/vendor-invite";
import { loadInvite } from "@/server/vendor-invites";
import { isDirectorySlug } from "@/lib/directory";
import { getDirectoryFirm } from "@/server/queries/directory";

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

export default async function BusinessRegister({ searchParams }: { searchParams: Promise<{ davet?: string; kayit?: string }> }) {
  const { davet, kayit } = await searchParams;
  const [cities, tree, loaded, listing] = await Promise.all([getCities(), getCategoryTree(), davet && isInviteCode(davet) ? loadInvite(davet) : null, isDirectorySlug(kayit) ? getDirectoryFirm(kayit) : null]);
  // Davet bağlantısından gelindiyse bilinen bilgiler forma önceden yazılır
  const invite = loaded && !loaded.invite.registeredAt ? loaded.invite : null;
  // Rehber kaydından ("Firmamı ücretsiz aç") gelindiyse rehberdeki bilgiler yazılır
  const inv = invite ?? (listing ? { code: null, businessName: listing.name, contactName: null, email: listing.email, phone: /^444/.test(listing.phone ?? "") || /^0850/.test(listing.phone ?? "") ? null : listing.phone, categoryId: listing.categoryId, cityId: listing.cityId, districtId: listing.districtId } : null);
  const [first, ...rest] = (inv?.contactName ?? "").split(" ");
  return (
    <>
      <p className="text-sm font-semibold text-brand">İşletme sahibiyim</p>
      <h1 className="mt-1 font-display text-4xl font-semibold text-plum">İşletmenizi kaydedin</h1>
      <p className="mt-2 text-muted">
        Kayıt ücretsizdir. Başvurunuz DüğünOS ekibi tarafından belgeleriyle incelenir; onaylandıktan sonra işletmeniz <strong>doğrulanmış işletme</strong> olarak pazaryerinde yayımlanır. Bu sürede yönetim panelinizi kullanabilirsiniz.
      </p>
      {inv && (
        <p className="mt-4 rounded-2xl border border-brand/20 bg-powder/60 px-4 py-3 text-sm text-plum">
          <strong>{inv.businessName}</strong> {invite ? "için gönderilen davetle kayıt oluyorsunuz." : "firmasını açıyorsunuz."} Bildiğimiz bilgileri sizin için doldurduk, kontrol edip eksikleri tamamlayın.
        </p>
      )}
      <div className="mt-6 rounded-2xl border border-line bg-white p-5 text-sm">
        <h2 className="font-semibold text-plum">Başlamadan önce</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
          <li>“İsteğe bağlı” yazmayan bütün alanlar zorunludur.</li>
          <li><strong className="text-ink">Belge zorunlu:</strong> vergi levhası, işyeri ruhsatı gibi 1 ile 5 arası belge. PDF ya da fotoğraf olabilir.</li>
          <li><strong className="text-ink">Fotoğraf isteğe bağlı:</strong> en fazla 10 tane. Sonra panelinizden de ekleyebilirsiniz.</li>
          <li>Her dosya en fazla 10 MB olabilir. Word, Excel, video ve HEIC dosyaları kabul edilmez.</li>
        </ul>
      </div>
      <ActionForm action={registerBusiness} keepValues className="mt-8 space-y-5">
        {invite && <input type="hidden" name="inviteCode" value={invite.code} />}
        {!invite && listing && <input type="hidden" name="rehberKaydi" value={listing.slug} />}
        <FormAlert />
        <SourceField />
        <Section n={1} title="Yetkili kişi ve giriş bilgileri">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Yetkili adı" name="firstName">
              <Input name="firstName" autoComplete="given-name" defaultValue={first || undefined} required />
            </Field>
            <Field label="Yetkili soyadı" name="lastName">
              <Input name="lastName" autoComplete="family-name" defaultValue={rest.join(" ") || undefined} required />
            </Field>
          </div>
          <Field label="Giriş e-postası" name="email" hint="(daha önce DüğünOS'ta kullanılmamış olmalı)">
            <Input name="email" type="email" autoComplete="email" defaultValue={inv?.email ?? undefined} required />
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
            <Input name="displayName" placeholder="Örn. Zeynep Düğün Salonu" defaultValue={inv?.businessName} required />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Vergi dairesi" name="taxOffice">
              <Input name="taxOffice" required />
            </Field>
            <Field label="Vergi / T.C. kimlik no" name="taxNumber" hint="(10 ya da 11 rakam)">
              <Input name="taxNumber" inputMode="numeric" maxLength={11} required />
            </Field>
            <Field label="Firma telefonu" name="phone" hint="(cep ya da sabit)">
              <Input name="phone" type="tel" placeholder="0532 123 45 67" defaultValue={inv?.phone ?? undefined} required />
            </Field>
            <Field label="Firma e-postası" name="businessEmail">
              <Input name="businessEmail" type="email" defaultValue={inv?.email ?? undefined} required />
            </Field>
          </div>
          <Field label="Sektör" name="categoryId">
            <Select name="categoryId" required defaultValue={inv?.categoryId ?? ""}>
              <option value="" disabled>
                Sektör seçin
              </option>
              {tree.map((g) => (
                <optgroup key={g.id} label={g.name}>
                  {leafCategories(g).map((c) => (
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
            <CityDistrictFields cities={cities} defaultCity={inv?.cityId ?? undefined} defaultDistrict={inv?.districtId ?? undefined} required selectClass={inputClass} cityLabel={<Label htmlFor="cityId">İl</Label>} districtLabel={<Label htmlFor="districtId">İlçe</Label>} />
          </div>
          <Field label="Firma adresi" name="address" hint="(açık adres, en az 10 karakter)">
            <Input name="address" autoComplete="street-address" defaultValue={!invite ? (listing?.address ?? undefined) : undefined} required />
          </Field>
          <Field label="Hizmet verilen diğer iller" name="serviceCityIds" hint="(firmanın bulunduğu il otomatik eklenir)">
            <details className="rounded-xl border border-line">
              <summary className="cursor-pointer px-3.5 py-2.5 text-sm text-muted">İl seçmek için açın</summary>
              <div className="grid max-h-56 grid-cols-2 gap-1 overflow-y-auto border-t border-line p-3 sm:grid-cols-3">
                {cities.map((c) => (
                  <label key={c.id} className="flex items-center gap-2 text-sm">
                    <input type="checkbox" name="serviceCityIds" value={c.id} className="size-4 accent-brand" /> {c.name}
                  </label>
                ))}
              </div>
            </details>
          </Field>
        </Section>

        <Section n={4} title="Belgeler ve görseller">
          <Field label="Faaliyet belgeleri" name="licenses" hint="(zorunlu: en az 1, en fazla 5 dosya. PDF, JPG, PNG ya da WEBP, dosya başına en fazla 10 MB)">
            <FileInput direct={directUploadsEnabled()} name="licenses" max={5} multiple accept="application/pdf,image/jpeg,image/png,image/webp" required />
          </Field>
          <p className="-mt-2 text-xs text-muted">Belgeler yalnızca DüğünOS doğrulama ekibi tarafından görüntülenir ve herkese açık yayımlanmaz.</p>
          <Field label="Firma logosu" name="logo" hint="(isteğe bağlı: 1 dosya. JPG, PNG ya da WEBP, en fazla 10 MB)">
            <FileInput direct={directUploadsEnabled()} optimize name="logo" accept="image/jpeg,image/png,image/webp" />
          </Field>
          <Field label="İşletme fotoğrafları" name="photos" hint="(isteğe bağlı: en fazla 10 fotoğraf. JPG, PNG ya da WEBP, fotoğraf başına en fazla 10 MB)">
            <FileInput direct={directUploadsEnabled()} optimize name="photos" max={10} multiple accept="image/jpeg,image/png,image/webp" />
          </Field>
        </Section>

        <ConsentFields business />
        <FormIncomplete>Başvurunuz henüz gönderilmedi.</FormIncomplete>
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
