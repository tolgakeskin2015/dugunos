import Link from "next/link";
import { and, desc, eq, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { ReservationHistory } from "@/components/reservations/history";
import { formatDate, formatTime } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { RESERVATION_STATUSES, STATUS_LABELS, STATUS_TONES, allowedTransitions, type ReservationStatus } from "@/lib/reservation-flow";
import { adminReservationAction } from "@/server/actions/reservations";
import { requireAdmin } from "@/server/authz";
import { getReservationEvents } from "@/server/reservations";

export const metadata = { title: "Rezervasyon ve Uyuşmazlık" };

export default async function ReservationsAdmin({ searchParams }: { searchParams: Promise<{ durum?: string; no?: string }> }) {
  await requireAdmin("admin.support.manage");
  const { durum, no } = await searchParams;
  const status = (RESERVATION_STATUSES as readonly string[]).includes(durum ?? "") ? (durum as ReservationStatus) : no ? null : "disputed";
  const code = (no ?? "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 16);
  const conds: SQL[] = [];
  if (status) conds.push(eq(s.reservations.status, status));
  if (code) conds.push(eq(s.reservations.code, code));
  // Çiftin kişisel bilgileri gösterilmez; yalnızca çift hesabının görünen adı
  const list = await db
    .select({ r: s.reservations, business: s.businesses.displayName, businessSlug: s.businesses.slug, couple: s.couples.displayName })
    .from(s.reservations)
    .innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId))
    .leftJoin(s.couples, eq(s.couples.id, s.reservations.coupleId))
    .where(conds.length ? and(...conds) : undefined)
    .orderBy(desc(s.reservations.updatedAt))
    .limit(100);
  const history = new Map(await Promise.all(list.map(async (x) => [x.r.id, await getReservationEvents(x.r.id)] as const)));

  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Rezervasyon ve Uyuşmazlık</h1>
      <p className="text-sm text-muted">Anlaşmazlık bildirilen rezervasyonlar tarafların açıklamalarıyla burada incelenir. Kararınız ve notunuz işlem geçmişine yazılır, iki taraf da bilgilendirilir.</p>
      <div className="flex flex-wrap items-center gap-2">
        {RESERVATION_STATUSES.map((k) => (
          <Link key={k} href={`?durum=${k}`} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${status === k ? "bg-brand text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>{STATUS_LABELS[k]}</Link>
        ))}
        <form className="ml-auto flex gap-2">
          <Input name="no" defaultValue={code} placeholder="DOS-…" aria-label="Rezervasyon numarası" className="h-9 w-40 text-sm" />
          <button className="rounded-full bg-plum px-3 text-xs font-semibold text-white">Ara</button>
        </form>
      </div>
      <Card>
        {list.length === 0 ? <EmptyState icon="CalendarCheck" title="Kayıt yok" text={status === "disputed" ? "Şu an incelenmeyi bekleyen anlaşmazlık yok." : undefined} /> : (
          <ul className="divide-y divide-line p-5">
            {list.map(({ r, business, businessSlug, couple }) => {
              const st = r.status as ReservationStatus;
              const next = allowedTransitions("admin", st);
              return (
                <li key={r.id} className="space-y-2 py-4">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-mono text-xs text-muted">{r.code}</span>
                    <Link href={`/firma/${businessSlug}`} className="font-medium hover:text-brand">{business}</Link>
                    <span className="text-muted">· {couple ?? "Platform dışı müşteri"} · {formatDate(r.startsAt)} {formatTime(r.startsAt)}{r.totalAmount ? ` · ${formatTRY(r.totalAmount)}` : ""}</span>
                    <Badge className="ml-auto" tone={STATUS_TONES[st]}>{STATUS_LABELS[st]}</Badge>
                  </div>
                  <details>
                    <summary className="cursor-pointer text-xs font-semibold text-brand">İşlem geçmişi</summary>
                    <div className="mt-2"><ReservationHistory events={history.get(r.id) ?? []} /></div>
                  </details>
                  {next.length > 0 && (
                    <ActionForm action={adminReservationAction} className="flex flex-wrap items-start gap-2">
                      <input type="hidden" name="id" value={r.id} />
                      <Textarea name="note" rows={1} required minLength={3} maxLength={1000} placeholder="Karar notu (taraflar görür)" aria-label="Karar notu" className="min-w-64 flex-1" />
                      <select name="status" aria-label="Yeni durum" className="h-10 rounded-xl border border-line bg-white px-3 text-sm">
                        {next.map((k) => <option key={k} value={k}>{STATUS_LABELS[k]}</option>)}
                      </select>
                      <SubmitButton size="sm">Kaydet</SubmitButton>
                      <div className="basis-full"><FormAlert /></div>
                    </ActionForm>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
