import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { and, eq } from "drizzle-orm";
import { BookingForm } from "@/components/site/booking-form";
import { db } from "@/db";
import * as s from "@/db/schema";
import { BOOKING, bookingFromSettings } from "@/lib/booking";
import { todayISO } from "@/lib/dates";
import { professionOf } from "@/server/queries/profession";
import { mediaImg } from "@/lib/media-variants";

type P = { params: Promise<{ slug: string }> };

const load = cache(async (slug: string) => {
  const [b] = await db.select().from(s.businesses).where(and(eq(s.businesses.slug, slug), eq(s.businesses.status, "approved")));
  if (!b) return null;
  const key = (await professionOf(b)).key;
  return BOOKING[key] ? { b, kind: BOOKING[key], booking: bookingFromSettings(b.settings, key) } : null;
});

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const v = await load((await params).slug);
  return { title: v ? `${v.b.displayName} randevu` : "Randevu", robots: { index: false, follow: true } };
}

/** Firmanın Instagram'a koyduğu randevu talebi sayfası. */
export default async function BookingPage({ params }: P) {
  const v = await load((await params).slug);
  if (!v) notFound();
  const { b, booking, kind } = v;
  return (
    <div className="bg-ivory px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-xl space-y-6">
        <header className="text-center">
          {b.logoAssetId && (
            // eslint-disable-next-line @next/next/no-img-element
            <img {...mediaImg(b.logoAssetId, "80px")} alt="" className="mx-auto mb-4 size-20 rounded-2xl bg-white object-cover ring-1 ring-line" />
          )}
          <h1 className="font-display text-3xl font-semibold text-plum">{b.displayName}</h1>
          <p className="mt-1 text-muted">{kind.title}. Gün ve hizmeti seçin, işletme sizi arayıp saati kesinleştirsin.</p>
          {booking.note && <p className="mt-3 rounded-2xl bg-white p-3 text-sm whitespace-pre-line ring-1 ring-line">{booking.note}</p>}
        </header>
        <section className="rounded-3xl bg-white p-5 shadow-soft ring-1 ring-line sm:p-7">
          {booking.enabled ? <BookingForm slug={b.slug} services={booking.services} today={todayISO()} /> : <p className="py-6 text-center text-muted">Bu işletme şu an bağlantıdan randevu almıyor. Firma sayfasından iletişime geçebilirsiniz.</p>}
        </section>
        <p className="text-center text-sm"><Link href={`/firma/${b.slug}`} className="font-semibold text-brand">Firma sayfasını ve paketlerini gör</Link></p>
      </div>
    </div>
  );
}
