import { beforeAll, describe, expect, it } from "vitest";
import { and, desc, eq } from "drizzle-orm";
import { createQuoteRequest, respondToBid, submitBid } from "@/server/actions/quotes";
import { getBusinessTender, getCoupleRequest, listBusinessTenders } from "@/server/queries/quotes";
import { recentRequests } from "@/server/queries/admin-marketplace";
import { formOf, requestSummary } from "@/lib/quote-forms";
import { cookieJar } from "../support/jar";
import { createBusiness, createCouple, createUser, db, form, loginAs, s } from "../support/factory";

async function send(fd: FormData) {
  try {
    return { state: await createQuoteRequest(undefined, fd), url: "" };
  } catch (e) {
    return { state: undefined, url: String((e as { digest?: string }).digest) };
  }
}

/** Balayı firması davetli sayısı değil, yolcu, gece ve destinasyon görür; teklifi de buna göre verir. */
describe("iş koluna özel talep ve teklif", () => {
  let partner: { id: string };
  let coupleId: string;
  let owner: { id: string };
  let biz: string;
  let balayi: string;
  let salonParent: string;
  let requestId: string;

  beforeAll(async () => {
    await db.delete(s.rateLimits);
    partner = await createUser("couple");
    coupleId = (await createCouple(partner.id)).couple.id;
    const cat = async (slug: string) => (await db.select().from(s.categories).where(eq(s.categories.slug, slug)))[0].id;
    balayi = await cat("balayi");
    salonParent = await cat("dugun-mekanlari");
    owner = await createUser("business");
    biz = (await createBusiness(owner.id)).id;
    await db.update(s.businesses).set({ primaryCategoryId: balayi }).where(eq(s.businesses.id, biz));
  });
  const asFirm = async () => {
    await loginAs(owner.id);
    cookieJar.set("dos_biz", biz);
  };

  it("talep seçilen hizmetin yanıtlarıyla kaydolur; bildirim özeti taşır, iletişim bilgisi gizlenir", async () => {
    await loginAs(partner.id);
    expect((await send(form({ categoryId: balayi, cityId: "34", businessIds: [biz], q_otel: "Uydurma" }))).state?.fieldErrors?.q_otel).toBeTruthy();
    // Hiç bilgi yoksa açıklama istenir
    expect((await send(form({ categoryId: balayi, cityId: "34", businessIds: [biz] }))).state?.fieldErrors?.notes).toBeTruthy();
    const r = await send(form({ categoryId: balayi, cityId: "34", businessIds: [biz], eventDate: "2030-06-15", guestCount: "2", q_destinasyon: "Maldivler 0532 111 22 33", q_gece: "7" }));
    requestId = r.url.match(/teklifler\/([0-9a-f-]{36})/)![1];
    const [item] = await db.select().from(s.requestItems).where(eq(s.requestItems.requestId, requestId));
    expect(item.details).toMatchObject({ form: "balayi", values: { gece: "7" } });
    expect(JSON.stringify(item.details)).not.toContain("0532");
    const [n] = await db.select().from(s.notifications).where(and(eq(s.notifications.userId, owner.id), eq(s.notifications.type, "new_request"))).orderBy(desc(s.notifications.createdAt)).limit(1);
    expect(n.body).toMatch(/^Gidiş 15 Haziran 2030 · 2 yolcu · Maldivler/);
    expect(n.body).toContain("7 gece");
  });

  it("firma balayı bilgileriyle teklif verir; kabulde takvim gece sayısı kadar dolar", async () => {
    await asFirm();
    const [t] = await listBusinessTenders(biz);
    const base = { tenderId: t.id, validDays: "14", message: "Tarihleriniz için yerimiz var.", desc_0: "Kişi başı paket", qty_0: "2", price_0: "45.000" };
    expect((await submitBid(undefined, form({ ...base, b_gidis: "2030-06-16", b_donus: "2030-06-15" })))?.fieldErrors?.b_donus).toBeTruthy();
    expect((await submitBid(undefined, form({ ...base, b_otel: "5 yıldızlı villa", b_gece: "6", b_gidis: "2030-06-16", b_donus: "2030-06-22", b_dahil: "Transfer\nVize" })))?.ok).toBe(true);
    const view = await getBusinessTender(biz, t.id);
    expect(view?.bid?.totalAmount).toBe(90_000_00);
    expect(view?.bid?.details).toMatchObject({ form: "balayi", values: { otel: "5 yıldızlı villa", gece: "6", dahil: ["Transfer", "Vize"] } });
    const [n] = await db.select().from(s.notifications).where(and(eq(s.notifications.userId, partner.id), eq(s.notifications.type, "new_bid")));
    expect(n.body).toContain("5 yıldızlı villa");

    await loginAs(partner.id);
    const req = await getCoupleRequest(coupleId, requestId);
    expect((await respondToBid(undefined, form({ id: req!.bids[0].id, decision: "accept" })))?.ok).toBe(true);
    const [res] = await db.select().from(s.reservations).where(eq(s.reservations.bidId, req!.bids[0].id));
    expect(res.guestCount).toBe(2);
    expect(res.startsAt.toISOString().slice(0, 10)).toBe("2030-06-16");
    expect(res.endsAt.toISOString().slice(0, 10)).toBe("2030-06-22");
  });

  it("eski talep (yanıtsız kayıt, 300 kişi) okunur kalır; balayında 300 kişi görünmez, eski biçimde teklif de geçerlidir", async () => {
    const [old] = await db.insert(s.requests).values({ coupleId, createdBy: partner.id, cityId: 34, eventDate: "2030-06-12", guestCount: 300, notes: "Balayı için teklif istiyoruz.", status: "open", publishedAt: new Date() }).returning();
    await db.insert(s.requestItems).values({ requestId: old.id, categoryId: balayi });
    const [tender] = await db.insert(s.tenders).values({ requestId: old.id, businessId: biz, notifiedAt: new Date() }).returning();
    await asFirm();
    const row = (await listBusinessTenders(biz)).find((x) => x.id === tender.id)!;
    expect(requestSummary(formOf(row.details, row), row, row.details)).toBe("12 Haziran 2030");
    expect((await recentRequests("all", 200)).find((x) => x.id === old.id)?.people).toBeNull();
    expect((await submitBid(undefined, form({ tenderId: tender.id, lines: "Paket | 80.000", validDays: "7", message: "Teklifimiz hazırdır." })))?.ok).toBe(true);
    await db.update(s.bids).set({ details: {} }).where(eq(s.bids.requestId, old.id));
    await loginAs(partner.id);
    const bid = (await getCoupleRequest(coupleId, old.id))!.bids[0];
    expect((await respondToBid(undefined, form({ id: bid.id, decision: "accept" })))?.ok).toBe(true);
    const [res] = await db.select().from(s.reservations).where(eq(s.reservations.bidId, bid.id));
    expect(res.guestCount).toBeNull();
  });

  it("ek hizmet kendi tarihini ve sayısını alır; davetli sayısı balayına geçmez", async () => {
    await loginAs(partner.id);
    const parent = (await db.select().from(s.categories).where(eq(s.categories.slug, "balayi-ve-seyahat")))[0].id;
    const salonOwner = await createUser("business");
    const salon = await createBusiness(salonOwner.id);
    await db.update(s.businesses).set({ primaryCategoryId: salonParent }).where(eq(s.businesses.id, salon.id));
    await send(form({ categoryId: salonParent, extraCategoryIds: [parent], cityId: "34", eventDate: "2031-05-10", guestCount: "250", notes: "Akşam düğünü istiyoruz.", [`x_${parent}_date`]: "2031-05-12", [`x_${parent}_people`]: "2", [`x_${parent}_q_gece`]: "5" }));
    const rows = await db.select({ r: s.requests, c: s.requestItems.categoryId, d: s.requestItems.details }).from(s.requests).innerJoin(s.requestItems, eq(s.requestItems.requestId, s.requests.id)).where(eq(s.requests.coupleId, coupleId));
    expect(rows.find((x) => x.c === salonParent)!.r).toMatchObject({ guestCount: 250, eventDate: "2031-05-10" });
    const b = rows.find((x) => x.c === parent)!;
    expect(b.r).toMatchObject({ guestCount: 2, eventDate: "2031-05-12" });
    expect(b.d).toEqual({ form: "balayi", values: { gece: "5" } });
  });
});
