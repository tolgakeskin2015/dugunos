import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { invitingFirms } from "@/server/customer-invites";

/** Çifti davet eden firmalar. sinceDays: yalnızca son günlerde katılanlar (panelin ana sayfası). */
export async function InvitingFirms({ coupleId, sinceDays }: { coupleId: string; sinceDays?: number }) {
  const all = await invitingFirms(coupleId, sinceDays);
  if (!all.length) return null;
  return (
    <Card className="p-4 sm:p-5">
      <h2 className="flex items-center gap-2 font-semibold text-plum"><Icon name="HeartHandshake" className="size-5 text-brand" />Sizi davet eden {all.length > 1 ? "firmalar" : "firma"}</h2>
      <ul className="mt-3 divide-y divide-line">
        {all.map((f) => (
          <li key={f.id} className="flex flex-wrap items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
            <div className="min-w-0 flex-1 basis-60 text-sm">
              <Link href={`/firma/${f.slug}`} className="font-semibold hover:text-brand">{f.name}</Link>
              <p className="text-muted">{f.category}. Firma rezervasyonunuzu hesabınıza bağlamak isterse onayınız Rezervasyonlarım sayfasında istenir.</p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <Link href={`/firma/${f.slug}`} className="rounded-full px-3.5 py-2 ring-1 ring-line hover:text-brand">Profili gör</Link>
              <Link href={`/firma/${f.slug}#teklif-al`} className="rounded-full bg-powder-50 px-3.5 py-2 text-brand hover:bg-powder">Teklif iste</Link>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
