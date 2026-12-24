import Link from "next/link";
import { Field } from "@/components/ui/form";

export function ConsentFields({ business }: { business?: boolean }) {
  return (
    <div className="space-y-3 rounded-2xl bg-powder-50/60 p-4 text-sm">
      <Field label="" name="kvkk">
        <label className="flex items-start gap-2.5">
          <input type="checkbox" name="kvkk" className="mt-0.5 size-4 accent-brand" required />
          <span>
            <Link href="/yasal/kvkk-aydinlatma-metni" target="_blank" className="font-medium text-brand underline">
              KVKK Aydınlatma Metni
            </Link>
            &apos;ni okudum ve anladım.
          </span>
        </label>
      </Field>
      <Field label="" name="terms">
        <label className="flex items-start gap-2.5">
          <input type="checkbox" name="terms" className="mt-0.5 size-4 accent-brand" required />
          <span>
            <Link href="/yasal/kullanim-kosullari" target="_blank" className="font-medium text-brand underline">
              Kullanım Koşulları
            </Link>
            {business ? (
              <>
                &apos;nı ve{" "}
                <Link href="/yasal/isletme-sozlesmesi" target="_blank" className="font-medium text-brand underline">
                  İşletme Üyelik ve Aracılık Sözleşmesi
                </Link>
                &apos;ni kabul ediyorum. Bilgilerimin doğruluğundan sorumluyum.
              </>
            ) : (
              <>&apos;nı kabul ediyorum.</>
            )}
          </span>
        </label>
      </Field>
      <label className="flex items-start gap-2.5 text-muted">
        <input type="checkbox" name="marketing" className="mt-0.5 size-4 accent-brand" />
        <span>
          Kampanya ve duyurular için e-postayla ticari elektronik ileti almak istiyorum (isteğe bağlı, istediğiniz zaman geri alabilirsiniz).{" "}
          <Link href="/yasal/ticari-ileti-onay-metni" target="_blank" className="underline">Onay metni</Link>
        </span>
      </label>
    </div>
  );
}
