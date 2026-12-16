import Link from "next/link";
import { Field } from "@/components/ui/form";

export function ConsentFields({ business }: { business?: boolean }) {
  return (
    <div className="space-y-3 rounded-2xl bg-powder-50/60 p-4 text-sm">
      <Field label="" name="kvkk">
        <label className="flex items-start gap-2.5">
          <input type="checkbox" name="kvkk" className="mt-0.5 size-4 accent-[#A82D60]" required />
          <span>
            <Link href="/yasal/kvkk-aydinlatma-metni" target="_blank" className="font-medium text-brand underline">
              KVKK Aydınlatma Metni
            </Link>
            &apos;ni okudum ve anladım.
          </span>
        </label>
      </Field>
      {business && (
        <Field label="" name="terms">
          <label className="flex items-start gap-2.5">
            <input type="checkbox" name="terms" className="mt-0.5 size-4 accent-[#A82D60]" required />
            <span>
              <Link href="/yasal/kullanim-kosullari" target="_blank" className="font-medium text-brand underline">
                Kullanım Koşulları
              </Link>
              &apos;nı kabul ediyorum. Bilgilerimin doğruluğundan sorumluyum.
            </span>
          </label>
        </Field>
      )}
      <label className="flex items-start gap-2.5 text-muted">
        <input type="checkbox" name="marketing" className="mt-0.5 size-4 accent-[#A82D60]" />
        <span>Kampanya ve duyurular için ticari elektronik ileti almak istiyorum (isteğe bağlı, istediğiniz zaman geri alabilirsiniz).</span>
      </label>
    </div>
  );
}
