import "server-only";
import { and, asc, eq, gte, inArray, lt } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { Viewer } from "@/lib/auth/session";
import { formatDate, formatTime, todayISO } from "@/lib/dates";
import { sortPlan } from "@/lib/day-plan";
import { getBusinessContext, getCoupleContext, hasCoupleScope } from "@/server/authz";
import { listDayPlan } from "./day-plan";

/** mobil/www/plan.js bu biçimi okur; alan eklemek serbest, ad değiştirmek eski uygulamaları bozar. */
export type OfflineSummary = {
  v: 1;
  savedAt: string;
  title: string;
  subtitle: string;
  /** Geri sayım için YYYY-AA-GG */
  date: string | null;
  sections: { title: string; items: { time: string; title: string; detail: string }[] }[];
  phones: { name: string; phone: string }[];
};

const longDate = (d: string) => formatDate(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export async function offlineSummary(viewer: Viewer): Promise<OfflineSummary> {
  const base: OfflineSummary = { v: 1, savedAt: new Date().toISOString(), title: "", subtitle: "", date: null, sections: [], phones: [] };
  if (viewer.accountType === "couple") {
    const ctx = await getCoupleContext();
    if (!ctx?.projectId) return base;
    const [p] = await db.select({ date: s.weddingProjects.weddingDate, time: s.weddingProjects.weddingTime }).from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId));
    base.title = ctx.coupleName;
    base.date = p?.date ?? null;
    base.subtitle = p?.date ? `${longDate(p.date)}${p.time ? ` · ${p.time}` : ""}` : "Düğün tarihi henüz seçilmedi";
    if (hasCoupleScope(ctx, "wedding_day")) {
      const items = sortPlan(await listDayPlan(ctx.projectId), p?.date ?? null);
      if (items.length) base.sections.push({ title: "Düğün günü akışı", items: items.slice(0, 100).map((i) => ({ time: i.startTime, title: i.title, detail: [i.location, i.responsible, i.businessName].filter(Boolean).join(" · ") })) });
    }
    if (hasCoupleScope(ctx, "reservations")) {
      base.phones = (
        await db
          .selectDistinct({ name: s.businesses.displayName, phone: s.businesses.phone })
          .from(s.reservations)
          .innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId))
          .where(and(eq(s.reservations.coupleId, ctx.coupleId), eq(s.reservations.status, "confirmed")))
          .limit(30)
      ).filter((b): b is { name: string; phone: string } => !!b.phone);
    }
    return base;
  }
  if (viewer.accountType === "business") {
    const ctx = await getBusinessContext();
    if (!ctx) return base;
    const from = new Date(`${todayISO()}T00:00:00+03:00`);
    const to = new Date(from.getTime() + 7 * 864e5);
    const [jobs, appts] = await Promise.all([
      db
        .select({ title: s.reservations.title, startsAt: s.reservations.startsAt, detail: s.bookableResources.name })
        .from(s.reservations)
        .leftJoin(s.bookableResources, eq(s.bookableResources.id, s.reservations.resourceId))
        .where(and(eq(s.reservations.businessId, ctx.businessId), inArray(s.reservations.status, ["confirmed", "awaiting_deposit"]), gte(s.reservations.startsAt, from), lt(s.reservations.startsAt, to)))
        .orderBy(asc(s.reservations.startsAt))
        .limit(100),
      db
        .select({ title: s.appointments.title, startsAt: s.appointments.startsAt })
        .from(s.appointments)
        .where(and(eq(s.appointments.businessId, ctx.businessId), eq(s.appointments.status, "scheduled"), gte(s.appointments.startsAt, from), lt(s.appointments.startsAt, to)))
        .orderBy(asc(s.appointments.startsAt))
        .limit(100),
    ]);
    base.title = ctx.business.displayName;
    base.subtitle = "Önümüzdeki 7 gün";
    const days = new Map<string, OfflineSummary["sections"][number]>();
    for (const r of [...jobs.map((j) => ({ ...j, detail: j.detail ?? "İş" })), ...appts.map((a) => ({ ...a, detail: "Randevu" }))].sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())) {
      const day = formatDate(r.startsAt, { weekday: "long", day: "numeric", month: "long" });
      if (!days.has(day)) days.set(day, { title: day, items: [] });
      days.get(day)!.items.push({ time: formatTime(r.startsAt), title: r.title, detail: r.detail });
    }
    base.sections = [...days.values()];
    return base;
  }
  return { ...base, title: "Yönetim", subtitle: "" };
}
