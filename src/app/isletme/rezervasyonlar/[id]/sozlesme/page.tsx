import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Icon } from "@/components/ui/icon";
import { PrintButton } from "@/components/ui/print-button";
import { formatDate, formatTime } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { contractTemplateFromSettings, fillTemplate } from "@/lib/venue";
import { professionOf } from "@/server/queries/profession";
import { contractFor } from "@/lib/profession";
import { requireBusiness } from "@/server/authz";
import { getSchedules } from "@/server/queries/venue";

export const metadata = { title: "Sözleşme çıktısı" };

export default async function ContractPrint({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [row] = await db
    .select({ r: s.reservations, resource: s.bookableResources.name, customer: s.customers.fullName, partner: s.customers.partnerName, phone: s.customers.phone, couple: s.couples.displayName })
    .from(s.reservations)
    .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
    .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
    .leftJoin(s.couples, eq(s.couples.id, s.reservations.coupleId))
    .where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId)));
  if (!row) notFound();
  const { r } = row;
  const b = ctx.business;
  const plan = (await getSchedules(ctx.businessId, { status: "all", reservationId: r.id })).filter((x) => x.status !== "cancelled");
  const blank = "………………";
  const text = fillTemplate(contractTemplateFromSettings(b.settings, contractFor(await professionOf(b))), {
    isletme: b.displayName,
    unvan: b.legalName,
    vergi: `${b.taxOffice} V.D. ${b.taxNumber}`,
    musteri: row.customer ? `${row.customer}${row.partner ? ` & ${row.partner}` : ""}` : (row.couple ?? blank),
    telefon: row.phone ?? blank,
    etkinlik: r.title,
    tarih: formatDate(r.startsAt),
    saat: `${formatTime(r.startsAt)}–${formatTime(r.endsAt)}`,
    salon: row.resource ?? blank,
    kisi: r.guestCount ? String(r.guestCount) : blank,
    tutar: r.totalAmount ? formatTRY(r.totalAmount, { decimals: true }) : blank,
    kapora: r.depositAmount ? formatTRY(r.depositAmount, { decimals: true }) : blank,
    odeme_plani: plan.length ? plan.map((x) => `- ${formatDate(x.dueDate)}: ${formatTRY(x.amount, { decimals: true })} (${x.label})`).join("\n") : "- Taraflarca belirlenecektir.",
    bugun: formatDate(new Date()),
    rezervasyon_no: r.code,
  });
  // Doldurulmamış yer tutucular boşluk çizgisine çevrilir
  const finalText = text.replace(/\{[a-zçğıöşü_]+\}/gi, blank);

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <Link href={`/isletme/rezervasyonlar/${r.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />Rezervasyon</Link>
        <div className="flex items-center gap-2">
          <Link href="/isletme/belgeler#sablon" className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold ring-1 ring-line hover:bg-powder-50">Şablonu düzenle</Link>
          <PrintButton />
        </div>
      </div>
      <p className="rounded-xl bg-powder-50 px-4 py-3 text-xs print:hidden"><Icon name="Info" className="mr-1 inline size-3.5 text-brand" />Bu çıktı sizin şablonunuzdan üretilir; hukuki içerikten işletme sorumludur. İmzalı nüshayı Sözleşmeler & Belgeler bölümüne yükleyip çiftin onayına sunabilirsiniz.</p>
      <article className="rounded-3xl bg-white p-10 text-[15px] leading-relaxed ring-1 ring-line print:rounded-none print:p-0 print:ring-0">
        <div className="whitespace-pre-line">{finalText}</div>
        <div className="mt-16 grid grid-cols-2 gap-10 text-center text-sm">
          <div className="border-t border-ink/40 pt-2">Hizmet veren<br />{b.legalName}</div>
          <div className="border-t border-ink/40 pt-2">Müşteri<br />{row.customer ?? row.couple ?? ""}</div>
        </div>
      </article>
    </div>
  );
}
