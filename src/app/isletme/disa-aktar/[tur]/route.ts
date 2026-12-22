import { asc, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { monthRange } from "@/lib/cashbook";
import { csvResponse } from "@/lib/csv";
import { todayISO } from "@/lib/dates";
import { IMPORT_FIELDS, type ImportKind } from "@/lib/import-sheet";
import { STATUS_LABELS, type ReservationStatus } from "@/lib/reservation-flow";
import { PAY_METHOD } from "@/lib/venue";
import { getBusinessContext } from "@/server/authz";
import { cashMovements } from "@/server/queries/cashbook";

const tl = (k: number | null) => (k === null ? "" : (k / 100).toFixed(2).replace(".", ","));
const day = (d: Date | null) => (d ? new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "2-digit", month: "2-digit", year: "numeric" }).format(d) : "");
const time = (d: Date) => new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", hour: "2-digit", minute: "2-digit" }).format(d);

/** Firma kendi kayıtlarını istediği zaman Excel'de açılan dosya olarak alır. Sütun adları içe aktarmayla aynıdır. */
export async function GET(req: Request, { params }: { params: Promise<{ tur: string }> }) {
  const { tur } = await params;
  const ctx = await getBusinessContext();
  if (!ctx) return new Response("Yetkiniz yok", { status: 403 });
  const manager = ctx.role === "owner" || ctx.role === "manager";
  const bid = ctx.businessId;
  const stamp = todayISO();

  if (tur === "sablon-musteriler" || tur === "sablon-rezervasyonlar") {
    const kind: ImportKind = tur === "sablon-musteriler" ? "customers" : "reservations";
    const sample: Record<string, string> = { name: "Ayşe Yılmaz", partner: "Mehmet Kaya", phone: "0532 000 00 00", email: "", date: "14.06.2027", start: "19:00", end: "23:30", title: "", resource: "", guests: "", total: "150.000", paid: "30.000", paidOn: "05.01.2027", notes: "Örnek satır, silebilirsiniz" };
    return csvResponse([IMPORT_FIELDS[kind].map((f) => f.label), IMPORT_FIELDS[kind].map((f) => sample[f.key] ?? "")], `dugunos-${tur}.csv`);
  }
  if (tur === "kasa") {
    if (!manager && ctx.role !== "accountant") return new Response("Yetkiniz yok", { status: 403 });
    const r = monthRange(new URL(req.url).searchParams.get("ay") ?? undefined, stamp);
    const rows = await cashMovements(bid, r.from, r.to);
    return csvResponse(
      [["Tarih", "Giriş (TL)", "Çıkış (TL)", "Açıklama", "Ayrıntı", "Yöntem"], ...[...rows].reverse().map((x) => [x.day.split("-").reverse().join("."), x.type === "in" ? tl(x.amount) : "", x.type === "out" ? tl(x.amount) : "", x.title, x.detail, x.method ? (PAY_METHOD[x.method as keyof typeof PAY_METHOD] ?? x.method) : ""])],
      `dugunos-kasa-${r.key}.csv`,
    );
  }
  if (!manager) return new Response("Yetkiniz yok", { status: 403 });
  if (tur === "musteriler") {
    const rows = await db.select().from(s.customers).where(eq(s.customers.businessId, bid)).orderBy(asc(s.customers.fullName));
    return csvResponse([["Ad soyad", "Eşinin adı", "Telefon", "E-posta", "Etkinlik tarihi", "Not"], ...rows.map((c) => [c.fullName, c.partnerName, c.phone, c.email, day(c.eventDate), c.notes])], `dugunos-musteriler-${stamp}.csv`);
  }
  if (tur === "rezervasyonlar") {
    const rows = await db
      .select({ r: s.reservations, customer: s.customers.fullName, partner: s.customers.partnerName, phone: s.customers.phone, email: s.customers.email, couple: s.couples.displayName, resource: s.bookableResources.name, paid: sql<number>`coalesce((select sum(case when p.kind = 'refund' then -p.amount else p.amount end) from payments p where p.reservation_id = ${s.reservations.id} and p.business_id = ${bid}), 0)`.mapWith(Number) })
      .from(s.reservations)
      .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
      .leftJoin(s.couples, eq(s.couples.id, s.reservations.coupleId))
      .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
      .where(eq(s.reservations.businessId, bid))
      .orderBy(desc(s.reservations.startsAt));
    return csvResponse(
      [["Rezervasyon no", "Müşteri adı", "Eşinin adı", "Telefon", "E-posta", "Tarih", "Başlangıç saati", "Bitiş saati", "İş / başlık", "Salon / ekip / kıyafet", "Kişi sayısı", "Toplam tutar", "Alınan ödeme", "Durum"], ...rows.map((x) => [x.r.code, x.customer ?? x.couple, x.partner, x.phone, x.email, day(x.r.startsAt), time(x.r.startsAt), time(x.r.endsAt), x.r.title, x.resource, x.r.guestCount, tl(x.r.totalAmount), tl(x.paid), STATUS_LABELS[x.r.status as ReservationStatus] ?? x.r.status])],
      `dugunos-rezervasyonlar-${stamp}.csv`,
    );
  }
  return new Response("Bulunamadı", { status: 404 });
}
