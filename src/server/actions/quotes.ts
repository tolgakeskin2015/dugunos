"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, gte, inArray, ne, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { zodFieldErrors, type ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import { isDemoEnv } from "@/lib/env";
import { parseTRYToKurus } from "@/lib/money";
import { MAX_BUSINESSES_PER_REQUEST, MAX_REQUESTS_PER_DAY, MAX_SERVICES_PER_REQUEST, REQUEST_OPEN_DAYS, maskContactInfo, parseBidLines, readBidRows } from "@/lib/quotes";
import { bidFields, briefText, formOf, peopleCount, quoteFormFor, readQuoteValues, requestSummary, reservationSpan, type QuoteDetails } from "@/lib/quote-forms";
import { formatTRY } from "@/lib/money";
import { REJECT_REASONS, fillTemplate, type RejectReason } from "@/lib/deals";
import { formatDate, todayISO } from "@/lib/dates";
import { syncCrm } from "@/server/crm-sync";
import { AuthzError, assertBusiness, assertCouple, getViewer, hasCoupleScope, loadCoupleContext } from "@/server/authz";
import { notify } from "@/server/notify";
import { logReservationEvent } from "@/server/reservations";
import { hasAbusiveText } from "@/lib/abusive-text";
import { DIRECTORY_REQUEST_DAYS, isDirectorySlug } from "@/lib/directory";
import { notifyAdminsLater } from "@/server/admins";
import { coupleHasWaiting, queueDirectoryInvite } from "@/server/directory-requests";
import { getDirectoryFirm } from "@/server/queries/directory";
import { conversationBlock } from "@/server/queries/quotes";
import { getCategoryTree, listPublicBusinesses } from "@/server/queries/public";
import { addReservationExpense } from "@/server/reservation-budget";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const uuid = z.string().uuid();
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

async function notifyBusiness(businessId: string, n: { type: string; title: string; body?: string; link?: string }) {
  const ms = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
  for (const m of ms) await notify(m.userId, n);
}
async function notifyCouple(coupleId: string, n: { type: string; title: string; body?: string; link?: string }) {
  const ms = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, coupleId), eq(s.coupleMembers.role, "partner")));
  for (const m of ms) await notify(m.userId, n);
}

// ───────────── Çift: teklif talebi ─────────────

/**
 * Talep oluşturur ve eşleşen (veya seçilen) onaylı işletmelere iletir.
 * İşletmeler çiftin iletişim bilgisini görmez; yazışma ve teklif platform içinde yürür.
 */
export async function createQuoteRequest(_: ActionState, fd: FormData): Promise<ActionState> {
  const created: string[] = [];
  const skipped: string[] = [];
  try {
    const ctx = await assertCouple("offers", { edit: true });
    const parsed = z
      .object({
        categoryId: z.string({ message: "Hizmet seçin." }).uuid("Hizmet seçin."),
        cityId: z.coerce.number({ message: "İl seçin." }).int().min(1, "İl seçin.").max(81),
        districtId: z.coerce.number().int().positive().optional().or(z.literal("").transform(() => undefined)),
        eventDate: isoDate.optional().or(z.literal("").transform(() => undefined)),
        dateFlex: z.enum(["exact", "flexible", "undecided"]).default("exact"),
        guestCount: z.coerce.number().int().min(1).max(10000).optional().or(z.literal("").transform(() => undefined)),
        budget: z.string().max(30).optional(),
        notes: z.string().trim().max(3000).default(""),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.eventDate && d.eventDate < todayISO()) return { fieldErrors: { eventDate: "Etkinlik tarihi geçmişte olamaz." } };
    const budget = d.budget ? parseTRYToKurus(d.budget) : null;
    if (d.budget && budget === null) return { fieldErrors: { budget: "Bütçeyi rakamla yazın (ör. 150.000)." } };
    // Telefon, e-posta ve bağlantılar mesajlardaki gibi teklif kabulüne kadar gizlenir
    const mask = (x: string) => maskContactInfo(x).text;
    const notes = mask(d.notes);

    // Hedef işletmeler: formdan seçilenler (profilden tek firma) ya da bölge+kategori eşleşmesi
    const chosen = fd.getAll("businessIds").map(String).filter((x) => uuid.safeParse(x).success);
    // Tek taleple birden çok hizmet: ek hizmetler yalnızca bölge eşleşmeli taleplerde (profilden tek firmaya değil)
    const extra = chosen.length ? [] : fd.getAll("extraCategoryIds").map(String).filter((x) => uuid.safeParse(x).success && x !== d.categoryId);
    const wanted = [d.categoryId, ...new Set(extra)].slice(0, MAX_SERVICES_PER_REQUEST);

    const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(s.requests).where(and(eq(s.requests.coupleId, ctx.coupleId), gte(s.requests.createdAt, new Date(Date.now() - 86400_000))));
    if (n + wanted.length > MAX_REQUESTS_PER_DAY) return { error: n >= MAX_REQUESTS_PER_DAY ? "Bugün için talep sınırına ulaştınız. Yarın tekrar deneyin." : `Bugün en fazla ${MAX_REQUESTS_PER_DAY - n} hizmet için daha talep oluşturabilirsiniz.` };

    // Üye olmayan firma (rehber): talep açılır, firmaya ancak üye olup onaylanınca iletilir
    const firmSlug = fd.get("rehberKaydi");
    const firm = firmSlug === null ? null : isDirectorySlug(firmSlug) ? await getDirectoryFirm(firmSlug) : null;
    if (firmSlug !== null && !firm) return { error: "Bu firmanın kaydı artık yayında değil. Bölgenizdeki diğer firmalardan teklif isteyebilirsiniz." };
    if (firm && (chosen.length || extra.length || d.categoryId !== firm.categoryId)) return { error: "Kategori bulunamadı." };
    if (firm && (await coupleHasWaiting(ctx.coupleId, firm.id))) return { error: "Bu firmadan zaten teklif istediniz. Talebiniz Tekliflerim sayfasında duruyor." };
    const toMembers = !firm || fd.get("uyelereDe") === "on";

    const tree = await getCategoryTree();
    const findCat = (id: string) => tree.find((p) => p.id === id) ?? tree.flatMap((p) => p.children).find((c) => c.id === id);
    if (!findCat(d.categoryId)) return { error: "Kategori bulunamadı." };
    // Her hizmetin kendi soruları, tarihi ve kişi sayısı (ek hizmetlerin alanları x_<kategori>_ ile başlar)
    const mainForm = quoteFormFor(findCat(d.categoryId)!);
    const fieldErrors: Record<string, string> = {};
    const asks = new Map<string, { details: QuoteDetails; eventDate: string | null; people: number | null }>();
    for (const categoryId of wanted) {
      const cat = findCat(categoryId);
      if (!cat) continue;
      const main = categoryId === d.categoryId;
      const f = quoteFormFor(cat);
      const { values, errors } = readQuoteValues(f.fields, fd, main ? "q_" : `x_${categoryId}_q_`, mask);
      Object.assign(fieldErrors, errors);
      let eventDate = d.eventDate ?? null;
      let people = f.people ? (d.guestCount ?? null) : null;
      if (!main) {
        if (!(f.date.role === "event" && mainForm.date.role === "event")) {
          const name = `x_${categoryId}_date`;
          const own = isoDate.safeParse(fd.get(name));
          eventDate = own.success ? own.data : null;
          if (eventDate && eventDate < todayISO()) fieldErrors[name] = "Tarih geçmişte olamaz.";
        }
        if (!(f.people?.guests && mainForm.people?.guests)) {
          const own = z.coerce.number().int().min(1).max(10000).safeParse(fd.get(`x_${categoryId}_people`));
          people = f.people && own.success ? own.data : null;
        }
      }
      asks.set(categoryId, { details: { form: f.key, values }, eventDate, people });
    }
    // Hizmete özel sorular yanıtlandıysa açıklama yazmak zorunlu değildir
    if (d.notes.length < 10 && (d.notes || !Object.keys(asks.get(d.categoryId)?.details.values ?? {}).length)) fieldErrors.notes = "İhtiyacınızı kısaca anlatın (en az 10 karakter).";
    if (Object.keys(fieldErrors).length) return { fieldErrors };
    if (d.districtId) {
      const [dist] = await db.select({ id: s.districts.id }).from(s.districts).where(and(eq(s.districts.id, d.districtId), eq(s.districts.cityId, d.cityId)));
      if (!dist) return { error: "İlçe bu ile ait değil." };
    }

    for (const categoryId of wanted) {
      const cat = findCat(categoryId);
      if (!cat) continue;
      const parent = tree.find((p) => p.id === categoryId);
      const categoryIds = parent ? [parent.id, ...parent.children.map((c) => c.id)] : [categoryId];
      let targets: string[];
      if (chosen.length) {
        const rows = await db
          .select({ id: s.businesses.id })
          .from(s.businesses)
          .where(and(inArray(s.businesses.id, chosen.slice(0, MAX_BUSINESSES_PER_REQUEST)), eq(s.businesses.status, "approved"), isDemoEnv ? undefined : eq(s.businesses.isDemo, false)));
        targets = rows.map((r) => r.id);
      } else if (!toMembers) {
        targets = [];
      } else {
        const matched = await listPublicBusinesses({ categoryIds, cityId: d.cityId, districtId: d.districtId, limit: MAX_BUSINESSES_PER_REQUEST });
        targets = matched.map((b) => b.id);
      }
      if (!targets.length && !firm) {
        skipped.push(cat.name);
        continue;
      }
      // Ek hizmetlerde bütçe ana hizmete yazılır; ek hizmetler bütçesiz gider (firmalar kendi fiyatını önerir)
      const ask = asks.get(categoryId)!;
      const form = quoteFormFor(cat);
      const itemBudget = categoryId === d.categoryId ? budget : null;
      const requestId = await db.transaction(async (tx) => {
        const [req] = await tx
          .insert(s.requests)
          .values({
            coupleId: ctx.coupleId,
            projectId: ctx.projectId,
            createdBy: ctx.viewer.id,
            kind: "single",
            cityId: d.cityId,
            districtId: d.districtId ?? null,
            eventDate: ask.eventDate,
            dateFlex: ask.eventDate ? d.dateFlex : "undecided",
            guestCount: ask.people,
            totalBudget: itemBudget,
            notes: notes || null,
            status: "open",
            publishedAt: new Date(),
            closesAt: new Date(Date.now() + (firm ? DIRECTORY_REQUEST_DAYS : REQUEST_OPEN_DAYS) * 86400_000),
          })
          .returning({ id: s.requests.id });
        const [item] = await tx.insert(s.requestItems).values({ requestId: req.id, categoryId, budget: itemBudget, details: ask.details }).returning({ id: s.requestItems.id });
        if (firm) await tx.insert(s.directoryRequests).values({ requestId: req.id, firmId: firm.id });
        if (targets.length) await tx.insert(s.tenders).values(targets.map((businessId) => ({ requestId: req.id, businessId, matchedItemIds: [item.id], notifiedAt: new Date() })));
        await syncCrm(tx, { businessIds: targets, coupleId: ctx.coupleId, stage: "lead", eventDate: ask.eventDate, note: "DüğünOS teklif talebi" });
        return req.id;
      });
      const summary = requestSummary(form, { eventDate: ask.eventDate, dateFlex: ask.eventDate ? d.dateFlex : null, guestCount: ask.people }, ask.details);
      const body = `${summary}${itemBudget ? ` · Bütçe ${formatTRY(itemBudget)}` : ""}`;
      for (const b of targets) await notifyBusiness(b, { type: "new_request", title: `Yeni teklif talebi: ${cat.name}`, body, link: "/isletme/teklifler" });
      await sendAutoReplies(requestId, targets, ctx.coupleId, { eventDate: ask.eventDate, guestCount: ask.people, tarihYok: templateDate(form) });
      await audit({ actorUserId: ctx.viewer.id, action: "request.create", entityType: "request", entityId: requestId, metadata: { businesses: targets.length, ...(firm ? { rehber: firm.slug } : {}) } });
      if (firm) await announceDirectoryRequest(firm, summary);
      created.push(requestId);
    }
    if (!created.length) return { error: "Bu bölge ve kategoride şu an doğrulanmış işletme yok. Farklı bir ilçe ya da il seçebilirsiniz." };
    revalidatePath("/panel", "layout");
  } catch (e) {
    return fail(e);
  }
  if (created.length === 1 && !skipped.length) redirect(`/panel/teklifler/${created[0]}?gonderildi=1`);
  redirect(`/panel/teklifler?gonderildi=${created.length}${skipped.length ? `&eslesmeyen=${encodeURIComponent(skipped.join(", "))}` : ""}`);
}

/** Yönetime haber verir ve firmanın e-postası varsa davet sırasına ekler (İYS denetimi olmadan gönderilmez). Çiftin adı yazılmaz. */
async function announceDirectoryRequest(f: { id: string; name: string; district: string; city: string }, summary: string) {
  await queueDirectoryInvite(f.id).catch((e) => console.error("[rehber-talep]", e instanceof Error ? e.message : e));
  await notifyAdminsLater("admin.businesses.manage", { type: "directory_request", title: `Üye olmayan firmadan teklif istendi: ${f.name}`, body: `${f.district}/${f.city}. ${summary}`, link: "/yonetim/firma-rehberi/talepler" });
}

/** Hazır yanıtlarda tarih yoksa yazılacak karşılık. */
const templateDate = (f: { date: { short?: string } }) => (f.date.short ? `${f.date.short.toLocaleLowerCase("tr")} tarihiniz` : "düğün tarihiniz");

export async function cancelQuoteRequest(fd: FormData) {
  const ctx = await assertCouple("offers", { edit: true });
  const id = uuid.parse(fd.get("id"));
  const [cancelled] = await db.update(s.requests).set({ status: "cancelled" }).where(and(eq(s.requests.id, id), eq(s.requests.coupleId, ctx.coupleId), eq(s.requests.status, "open"))).returning({ id: s.requests.id });
  if (!cancelled) return revalidatePath("/panel", "layout");
  // Teklif veren firmalar boşuna beklemesin
  const bidders = await db.select({ businessId: s.bids.businessId, tenderId: s.tenders.id }).from(s.bids).innerJoin(s.tenders, and(eq(s.tenders.requestId, s.bids.requestId), eq(s.tenders.businessId, s.bids.businessId))).where(and(eq(s.bids.requestId, id), eq(s.bids.status, "submitted")));
  await db.update(s.bids).set({ status: "expired" }).where(and(eq(s.bids.requestId, id), eq(s.bids.status, "submitted")));
  for (const b of bidders) await notifyBusiness(b.businessId, { type: "new_bid", title: "Çift teklif talebini iptal etti", link: `/isletme/teklifler/${b.tenderId}` });
  await audit({ actorUserId: ctx.viewer.id, action: "request.cancel", entityType: "request", entityId: id });
  revalidatePath("/panel", "layout");
  revalidatePath("/isletme", "layout");
}

/** Teklifi kabul et: diğer teklifler reddedilir, talep kapanır, çift onaylı bir rezervasyon taslağı oluşur. */
export async function respondToBid(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    return await decideBid(fd);
  } catch (e) {
    return fail(e);
  }
}

async function decideBid(fd: FormData): Promise<ActionState> {
  const ctx = await assertCouple("offers", { edit: true });
  if (ctx.role !== "partner") throw new AuthzError("Teklifi yalnızca çiftin kendisi kabul edebilir.");
  const id = uuid.parse(fd.get("id"));
  const accept = fd.get("decision") === "accept";
  const [row] = await db
    .select({ bid: s.bids, req: s.requests })
    .from(s.bids)
    .innerJoin(s.requests, eq(s.requests.id, s.bids.requestId))
    .where(and(eq(s.bids.id, id), eq(s.requests.coupleId, ctx.coupleId)));
  if (!row || row.bid.status !== "submitted") throw new AuthzError("Teklif bulunamadı veya artık geçerli değil.");
  if (accept && row.bid.validUntil && row.bid.validUntil < new Date()) throw new AuthzError("Bu teklifin geçerlilik süresi dolmuş.");
  if (!accept) {
    const reason = z.enum(Object.keys(REJECT_REASONS) as [RejectReason, ...RejectReason[]]).nullable().catch(null).parse(fd.get("reason") || null);
    const note = maskContactInfo(String(fd.get("note") ?? "").trim().slice(0, 300)).text.slice(0, 300) || null;
    await db.update(s.bids).set({ status: "rejected", rejectReason: reason, rejectNote: note }).where(eq(s.bids.id, id));
    await syncCrm(db, { businessIds: [row.bid.businessId], coupleId: ctx.coupleId, stage: "lost" });
    const [tender] = await db.select({ id: s.tenders.id }).from(s.tenders).where(and(eq(s.tenders.requestId, row.req.id), eq(s.tenders.businessId, row.bid.businessId)));
    await notifyBusiness(row.bid.businessId, {
      type: "new_bid",
      title: reason ? `Teklifiniz tercih edilmedi: ${REJECT_REASONS[reason]}` : "Teklifiniz çift tarafından reddedildi",
      link: tender ? `/isletme/teklifler/${tender.id}` : "/isletme/teklifler",
    });
    await audit({ actorUserId: ctx.viewer.id, action: "bid.reject", entityType: "bid", entityId: id });
    revalidatePath("/panel", "layout");
    return { ok: true, message: "Teklif reddedildi; işletmeye bildirildi." };
  }
  if (row.req.status !== "open") throw new AuthzError("Bu talep kapanmış. Sayfayı yenileyip tekrar deneyin.");
  const [project] = ctx.projectId ? await db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId)) : [];
  const day = row.req.eventDate ?? project?.weddingDate ?? null;
  const [couple] = await db.select({ name: s.couples.displayName }).from(s.couples).where(eq(s.couples.id, ctx.coupleId));
  // Teklifin hizmet kategorisi (bütçe kalemini bulmak için): talepte birden çok hizmet varsa firmanın ana kategorisine uyan kalem
  const reqItems = await db.select({ categoryId: s.requestItems.categoryId, details: s.requestItems.details, slug: s.categories.slug, moduleKey: s.categories.moduleKey }).from(s.requestItems).innerJoin(s.categories, eq(s.categories.id, s.requestItems.categoryId)).where(eq(s.requestItems.requestId, row.req.id));
  const [bizCat] = await db.select({ id: s.businesses.primaryCategoryId }).from(s.businesses).where(eq(s.businesses.id, row.bid.businessId));
  const reqItem = reqItems.find((i) => i.categoryId === bizCat?.id) ?? reqItems[0];
  // Takvim kaydı hizmete göre açılır: balayında gidiş günü ve gece sayısı, düğünde akşam saati
  const form = reqItem ? formOf(reqItem.details, reqItem) : quoteFormFor({ slug: "" });
  const { startsAt, endsAt } = reservationSpan(form, day ?? new Date(Date.now() + 30 * 86400_000).toISOString().slice(0, 10), [row.bid.details, reqItem?.details]);
  const { others, reservationId } = await db.transaction(async (tx) => {
    // Çift dokunuşta ya da iki eş aynı anda kabul ettiğinde yalnızca ilki geçerli olur; tek rezervasyon açılır
    const [closed] = await tx.update(s.requests).set({ status: "closed" }).where(and(eq(s.requests.id, row.req.id), eq(s.requests.status, "open"))).returning({ id: s.requests.id });
    const [won] = closed ? await tx.update(s.bids).set({ status: "accepted" }).where(and(eq(s.bids.id, id), eq(s.bids.status, "submitted"))).returning({ id: s.bids.id }) : [];
    if (!won) throw new AuthzError("Bu talep için az önce karar verildi. Sayfayı yenileyin.");
    const rest = await tx.update(s.bids).set({ status: "rejected" }).where(and(eq(s.bids.requestId, row.req.id), ne(s.bids.id, id), eq(s.bids.status, "submitted"))).returning({ businessId: s.bids.businessId });
    const [created] = await tx.insert(s.reservations).values({
      businessId: row.bid.businessId,
      coupleId: ctx.coupleId,
      bidId: id,
      title: `${couple?.name ?? "Çift"} — DüğünOS teklifi`,
      startsAt,
      endsAt,
      guestCount: peopleCount(form, row.req.guestCount, reqItem?.details),
      totalAmount: row.bid.totalAmount,
      status: "pending",
      confirmedByCoupleAt: new Date(),
      createdBy: ctx.viewer.id,
    }).returning({ id: s.reservations.id });
    await logReservationEvent(tx, { reservationId: created.id, actorUserId: ctx.viewer.id, side: "couple", kind: "created", to: "pending", note: "Çift teklifi kabul etti; firma onayı bekleniyor." });
    // Gerçek teklif bütçeye işlenir: kabul edilen tutar ilgili bütçe kalemine planlanan harcama olur
    await addReservationExpense(tx, { reservationId: created.id, projectId: ctx.projectId ?? null, businessId: row.bid.businessId, categoryId: reqItem?.categoryId ?? bizCat?.id ?? null, amount: row.bid.totalAmount, ownerUserId: ctx.viewer.id, dueDate: day });
    await syncCrm(tx, { businessIds: [row.bid.businessId], coupleId: ctx.coupleId, stage: "won", eventDate: day });
    await syncCrm(tx, { businessIds: rest.map((r) => r.businessId), coupleId: ctx.coupleId, stage: "lost" });
    return { others: rest, reservationId: created.id };
  });
  await notifyBusiness(row.bid.businessId, { type: "reservation_confirmed", title: "Teklifiniz kabul edildi! Rezervasyonu onaylayın veya kapora isteyin.", link: `/isletme/rezervasyonlar/${reservationId}` });
  for (const o of others) await notifyBusiness(o.businessId, { type: "new_bid", title: "Çift başka bir teklifi tercih etti", link: "/isletme/teklifler" });
  await audit({ actorUserId: ctx.viewer.id, action: "bid.accept", entityType: "bid", entityId: id, metadata: { requestId: row.req.id } });
  revalidatePath("/panel", "layout");
  revalidatePath("/isletme", "layout");
  return { ok: true, message: "Teklifi kabul ettiniz. İşletme rezervasyonu onaylayınca bildirim alacaksınız." };
}

// ───────────── İşletme: teklif verme ─────────────

async function ownTender(businessId: string, tenderId: string) {
  const [t] = await db
    .select({ t: s.tenders, req: s.requests, details: s.requestItems.details, slug: s.categories.slug, moduleKey: s.categories.moduleKey })
    .from(s.tenders)
    .innerJoin(s.requests, eq(s.requests.id, s.tenders.requestId))
    .innerJoin(s.requestItems, eq(s.requestItems.requestId, s.requests.id))
    .innerJoin(s.categories, eq(s.categories.id, s.requestItems.categoryId))
    .where(and(eq(s.tenders.id, tenderId), eq(s.tenders.businessId, businessId)));
  return t ?? null;
}

export async function submitBid(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z
      .object({
        tenderId: uuid,
        lines: z.string().max(10000).default(""),
        total: z.string().max(30).optional(),
        validDays: z.coerce.number().int().min(1, "Geçerlilik en az 1 gün olmalı.").max(90),
        message: z.string().trim().min(10, "Çifte kısa bir açıklama yazın (en az 10 karakter).").max(4000),
        cancellationTerms: z.string().trim().max(2000).optional(),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const d = parsed.data;
    const t = await ownTender(ctx.businessId, d.tenderId);
    if (!t) return { error: "Talep bulunamadı." };
    if (ctx.business.status !== "approved") return { error: "Firmanız şu anda yayında değil, bu yüzden teklif gönderilemez." };
    if (t.req.status !== "open") return { error: "Bu talep artık teklife açık değil." };
    // Süre dolduktan sonra yeni teklif alınmaz; önceden verilmiş teklif güncellenebilir
    if (t.req.closesAt && t.req.closesAt < new Date() && t.t.status !== "bid") return { error: "Bu talebin son teklif günü geçti." };
    const form = formOf(t.details, t);
    const clean = (x: string) => maskContactInfo(x).text;
    const { values: info, errors } = readQuoteValues(bidFields(form), fd, "b_", clean);
    if (info.gidis && info.donus && info.donus <= info.gidis) errors.b_donus = "Dönüş, gidişten sonra olmalı.";
    if (Object.keys(errors).length) return { fieldErrors: errors };
    const rows = readBidRows(fd);
    if (rows.fieldErrors) return { fieldErrors: rows.fieldErrors };
    const { items, error } = rows.items.length ? { items: rows.items, error: undefined } : parseBidLines(d.lines);
    if (error) return { error };
    for (const i of items) i.description = clean(i.description).slice(0, 300);
    const sum = items.reduce((a, i) => a + i.amount, 0);
    const total = d.total ? parseTRYToKurus(d.total) : sum;
    if (total === null || total <= 0) return { error: "Toplam tutarı girin ya da kalem ekleyin." };
    if (items.length && d.total && total !== sum) return { error: "Kalemlerin toplamı ile toplam tutar uyuşmuyor. Toplam alanını boş bırakabilirsiniz." };
    const message = maskContactInfo(d.message).text;
    const values = {
      status: "submitted",
      totalAmount: total,
      validUntil: new Date(Date.now() + d.validDays * 86400_000),
      message,
      cancellationTerms: d.cancellationTerms ? maskContactInfo(d.cancellationTerms).text : null,
      details: { form: form.key, values: info } satisfies QuoteDetails,
      submittedAt: new Date(),
      createdBy: ctx.viewer.id,
    };
    const bidId = await db.transaction(async (tx) => {
      const [b] = await tx
        .insert(s.bids)
        .values({ requestId: t.req.id, businessId: ctx.businessId, ...values })
        .onConflictDoUpdate({ target: [s.bids.requestId, s.bids.businessId], set: { ...values, updatedAt: new Date() }, where: sql`${s.bids.status} in ('draft','submitted','withdrawn')` })
        .returning({ id: s.bids.id });
      if (!b) throw new AuthzError("Bu talep için teklifiniz sonuçlanmış; değiştirilemez.");
      await tx.delete(s.bidItems).where(eq(s.bidItems.bidId, b.id));
      if (items.length) await tx.insert(s.bidItems).values(items.map((i) => ({ bidId: b.id, description: i.description, amount: i.amount, providerBusinessId: ctx.businessId })));
      await tx.update(s.tenders).set({ status: "bid", viewedAt: t.t.viewedAt ?? new Date() }).where(eq(s.tenders.id, t.t.id));
      await syncCrm(tx, { businessIds: [ctx.businessId], coupleId: t.req.coupleId, stage: "offer", eventDate: t.req.eventDate });
      return b.id;
    });
    await notifyCouple(t.req.coupleId, { type: "new_bid", title: `${ctx.business.displayName} teklif gönderdi`, body: [formatTRY(total), briefText(form.bid.fields, { values: info })].filter(Boolean).join(" · "), link: `/panel/teklifler/${t.req.id}` });
    await audit({ actorUserId: ctx.viewer.id, action: "bid.submit", entityType: "bid", entityId: bidId, metadata: { requestId: t.req.id } });
    revalidatePath("/isletme", "layout");
    revalidatePath("/panel", "layout");
    return { ok: true, message: "Teklifiniz çifte iletildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function declineTender(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const id = uuid.parse(fd.get("tenderId"));
    const reason = z.string().trim().max(500).parse(fd.get("reason") ?? "");
    const t = await ownTender(ctx.businessId, id);
    if (!t) return { error: "Talep bulunamadı." };
    await db.update(s.tenders).set({ status: "declined", declineReason: reason || null }).where(eq(s.tenders.id, id));
    await db.update(s.bids).set({ status: "withdrawn" }).where(and(eq(s.bids.requestId, t.req.id), eq(s.bids.businessId, ctx.businessId), eq(s.bids.status, "submitted")));
    await audit({ actorUserId: ctx.viewer.id, action: "tender.decline", entityType: "tender", entityId: id });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Talep reddedildi. Çifte yalnızca 'müsait değil' bilgisi gösterilir." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Mesajlaşma (talep bağlamında) ─────────────

/**
 * Çift ↔ işletme yazışması. Yetki: çiftin "teklifler" kapsamına sahip üyesi ya da talebin iletildiği işletmenin üyesi.
 * Teklif kabul edilene kadar iletişim bilgileri maskelenir.
 */
export async function sendMessage(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const viewer = await getViewer();
    if (!viewer) throw new AuthzError("Oturum açın.");
    // Spam ve bildirim taşkını koruması: kullanıcı başına saatte 60 mesaj
    if (!(await rateLimit(`msg:${viewer.id}`, 60, 3600))) return { error: "Kısa sürede çok fazla mesaj gönderdiniz. Lütfen biraz sonra tekrar deneyin." };
    const parsed = z.object({ requestId: uuid, businessId: uuid, body: z.string().trim().min(1, "Mesaj yazın.").max(4000) }).safeParse({ requestId: fd.get("requestId"), businessId: fd.get("businessId"), body: fd.get("body") ?? "" });
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const d = parsed.data;
    const [tender] = await db.select({ t: s.tenders, coupleId: s.requests.coupleId }).from(s.tenders).innerJoin(s.requests, eq(s.requests.id, s.tenders.requestId)).where(and(eq(s.tenders.requestId, d.requestId), eq(s.tenders.businessId, d.businessId)));
    if (!tender) return { error: "Yazışma bulunamadı." };
    let side: "couple" | "business";
    if (viewer.accountType === "couple") {
      const cc = await loadCoupleContext(viewer);
      if (!cc || cc.coupleId !== tender.coupleId || !hasCoupleScope(cc, "offers") || (cc.role !== "partner" && !cc.canEdit)) return { error: "Yazışma bulunamadı." };
      side = "couple";
    } else if (viewer.accountType === "business") {
      const ctx = await assertBusiness(["owner", "manager", "staff"]);
      if (ctx.businessId !== d.businessId) return { error: "Yazışma bulunamadı." };
      if (ctx.business.status === "suspended") return { error: "Hesabınız askıda olduğu için mesaj gönderilemez." };
      side = "business";
    } else return { error: "Yazışma bulunamadı." };

    const blocked = await conversationBlock(tender.coupleId, d.businessId);
    if (blocked) return { error: blocked === side ? "Bu kişiyi engellediniz. Yazmak için önce engeli kaldırın." : "Bu yazışma kapatıldı, yeni mesaj gönderilemez." };
    if (hasAbusiveText(d.body)) return { error: "Mesajınızda hakaret veya uygunsuz ifade var. Lütfen düzenleyip yeniden gönderin." };

    const [accepted] = await db.select({ id: s.bids.id }).from(s.bids).where(and(eq(s.bids.requestId, d.requestId), eq(s.bids.businessId, d.businessId), eq(s.bids.status, "accepted")));
    const { text, masked } = accepted ? { text: d.body, masked: false } : maskContactInfo(d.body);
    const convId = await getOrCreateConversation(d.requestId, d.businessId, tender.coupleId);
    await db.insert(s.messages).values({ conversationId: convId, senderUserId: viewer.id, body: text, masked });
    await db.update(s.conversations).set({ lastMessageAt: new Date() }).where(eq(s.conversations.id, convId));
    await db.insert(s.conversationParticipants).values({ conversationId: convId, userId: viewer.id, lastReadAt: new Date() }).onConflictDoUpdate({ target: [s.conversationParticipants.conversationId, s.conversationParticipants.userId], set: { lastReadAt: new Date() } });
    if (side === "couple") await notifyBusiness(d.businessId, { type: "new_message", title: "Çiftten yeni mesaj", link: `/isletme/teklifler/${tender.t.id}#mesajlar` });
    else await notifyCouple(tender.coupleId, { type: "new_message", title: "İşletmeden yeni mesaj", link: `/panel/teklifler/${d.requestId}?firma=${d.businessId}#mesajlar` });
    revalidatePath("/panel", "layout");
    revalidatePath("/isletme", "layout");
    return { ok: true, message: masked ? "Mesaj gönderildi. İletişim bilgileri teklif kabul edilene kadar gizlenir." : "Mesaj gönderildi." };
  } catch (e) {
    return fail(e);
  }
}

/**
 * Otomatik karşılama: açık olan işletmeler için talebe hemen bir yanıt düşer (çift beklemede kalmaz).
 * Mesaj "otomatik yanıt" olarak işaretlenir ve iletişim bilgileri her zamanki gibi gizlenir.
 */
async function sendAutoReplies(requestId: string, businessIds: string[], coupleId: string, info: { eventDate: string | null; guestCount: number | null; tarihYok: string }) {
  if (!businessIds.length) return;
  const rows = await db
    .select({ id: s.businesses.id, name: s.businesses.displayName, body: s.businesses.autoReplyBody })
    .from(s.businesses)
    .where(and(inArray(s.businesses.id, businessIds), eq(s.businesses.autoReplyEnabled, true)));
  if (!rows.length) return;
  const [couple] = await db.select({ name: s.couples.displayName }).from(s.couples).where(eq(s.couples.id, coupleId));
  for (const b of rows) {
    if (!b.body?.trim()) continue;
    const [owner] = await db
      .select({ userId: s.businessMembers.userId })
      .from(s.businessMembers)
      .where(and(eq(s.businessMembers.businessId, b.id), eq(s.businessMembers.role, "owner")))
      .limit(1);
    if (!owner) continue;
    const filled = fillTemplate(b.body, { cift: couple?.name, tarih: info.eventDate ? formatDate(info.eventDate) : null, misafir: info.guestCount, firma: b.name, tarihYok: info.tarihYok });
    const { text, masked } = maskContactInfo(filled);
    const convId = await getOrCreateConversation(requestId, b.id, coupleId);
    await db.insert(s.messages).values({ conversationId: convId, senderUserId: owner.userId, body: text, masked, automated: true });
    await db.update(s.conversations).set({ lastMessageAt: new Date() }).where(eq(s.conversations.id, convId));
  }
}

async function getOrCreateConversation(requestId: string, businessId: string, coupleId: string) {
  const [existing] = await db.select({ id: s.conversations.id }).from(s.conversations).where(and(eq(s.conversations.contextType, "request"), eq(s.conversations.contextId, requestId), eq(s.conversations.businessId, businessId)));
  if (existing) return existing.id;
  const [c] = await db
    .insert(s.conversations)
    .values({ coupleId, businessId, contextType: "request", contextId: requestId, subject: "Teklif talebi" })
    .onConflictDoNothing()
    .returning({ id: s.conversations.id });
  if (c) return c.id;
  const [again] = await db.select({ id: s.conversations.id }).from(s.conversations).where(and(eq(s.conversations.contextType, "request"), eq(s.conversations.contextId, requestId), eq(s.conversations.businessId, businessId)));
  return again.id;
}
