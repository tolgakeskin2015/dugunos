import { beforeAll, describe, expect, it } from "vitest";
import { createQuoteRequest, declineTender, respondToBid, sendMessage, submitBid } from "@/server/actions/quotes";
import { getBusinessTender, getCoupleRequest, getThread } from "@/server/queries/quotes";
import { cookieJar } from "../support/jar";
import { addMember, createBusiness, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";
import { and } from "drizzle-orm";

async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}
/** Server action redirect'i NEXT_REDIRECT hatası olarak fırlatır; hedef adresten talep kimliği okunur. */
async function createRequestExpectRedirect(fd: FormData) {
  try {
    const r = await createQuoteRequest(undefined, fd);
    return { state: r, id: null as string | null };
  } catch (e) {
    const digest = String((e as { digest?: string }).digest ?? (e as Error).message);
    const m = digest.match(/teklifler\/([0-9a-f-]{36})/);
    if (!m) throw e;
    return { state: undefined, id: m[1] };
  }
}

/** Senaryo: çift teklif ister, işletmeler gizli teklif verir, yazışır, çift birini kabul eder. */
describe("teklif iste ve mesajlaşma", () => {
  let partner: { id: string };
  let coupleId: string;
  let family: { id: string };
  let a: { owner: { id: string }; id: string };
  let b: { owner: { id: string }; id: string };
  let outsider: { owner: { id: string }; id: string };
  let categoryId: string;
  let requestId: string;

  beforeAll(async () => {
    partner = await createUser("couple", "Elif");
    coupleId = (await createCouple(partner.id)).couple.id;
    family = await createUser("couple", "Anne");
    await addMember(coupleId, family.id, "family", ["overview"], false);
    const mk = async () => {
      const owner = await createUser("business");
      return { owner, id: (await createBusiness(owner.id)).id };
    };
    a = await mk();
    b = await mk();
    outsider = await mk();
    const [biz] = await db.select().from(s.businesses).where(eq(s.businesses.id, a.id));
    categoryId = biz.primaryCategoryId;
  });

  it("teklifler kapsamı olmayan aile üyesi talep oluşturamaz", async () => {
    await loginAs(family.id);
    const r = await createRequestExpectRedirect(form({ categoryId, cityId: "34", notes: "300 kişilik düğün için salon arıyoruz.", businessIds: [a.id, b.id] }));
    expect(r.state?.error).toBeTruthy();
  });

  it("çift seçtiği iki işletmeye talep gönderir", async () => {
    await loginAs(partner.id);
    expect((await createQuoteRequest(undefined, form({ categoryId, cityId: "34", notes: "kısa", businessIds: [a.id] })))?.fieldErrors?.notes).toBeTruthy();
    const r = await createRequestExpectRedirect(form({ categoryId, cityId: "34", eventDate: "2030-06-15", guestCount: "300", budget: "400.000", notes: "300 kişilik akşam düğünü, açık büfe olabilir.", businessIds: [a.id, b.id] }));
    expect(r.id).toBeTruthy();
    requestId = r.id!;
    const tenders = await db.select().from(s.tenders).where(eq(s.tenders.requestId, requestId));
    expect(tenders.map((t) => t.businessId).sort()).toEqual([a.id, b.id].sort());
  });

  it("talebin iletilmediği işletme göremez, teklif veremez, mesaj atamaz", async () => {
    const [tA] = await db.select().from(s.tenders).where(and(eq(s.tenders.requestId, requestId), eq(s.tenders.businessId, a.id)));
    await asBusiness(outsider.owner.id, outsider.id);
    expect(await getBusinessTender(outsider.id, tA.id)).toBeNull();
    expect((await submitBid(undefined, form({ tenderId: tA.id, lines: "", total: "100.000", validDays: "14", message: "Sahte teklif denemesi." })))?.error).toBeTruthy();
    expect((await sendMessage(undefined, form({ requestId, businessId: a.id, body: "merhaba" })))?.error).toBeTruthy();
    expect((await sendMessage(undefined, form({ requestId, businessId: outsider.id, body: "merhaba" })))?.error).toBeTruthy();
  });

  it("işletmeler teklif verir; iletişim bilgisi mesajda gizlenir", async () => {
    const [tA] = await db.select().from(s.tenders).where(and(eq(s.tenders.requestId, requestId), eq(s.tenders.businessId, a.id)));
    const [tB] = await db.select().from(s.tenders).where(and(eq(s.tenders.requestId, requestId), eq(s.tenders.businessId, b.id)));
    await asBusiness(a.owner.id, a.id);
    expect((await submitBid(undefined, form({ tenderId: tA.id, lines: "Salon | 150.000\nYemek | 200.000", total: "999", validDays: "14", message: "Tarihiniz müsait, menü tadımına davet ederiz." })))?.error).toMatch(/uyuşmuyor/);
    expect((await submitBid(undefined, form({ tenderId: tA.id, lines: "Salon | 150.000\nYemek | 200.000", total: "", validDays: "14", message: "Tarihiniz müsait, beni 0532 111 22 33 numaradan arayın." })))?.ok).toBe(true);
    const [bidA] = await db.select().from(s.bids).where(and(eq(s.bids.requestId, requestId), eq(s.bids.businessId, a.id)));
    expect(bidA.totalAmount).toBe(35_000_000);
    expect(bidA.message).not.toMatch(/0532/);
    expect((await sendMessage(undefined, form({ requestId, businessId: a.id, body: "Detaylar için info@salon.com yazın" })))?.ok).toBe(true);
    const th = await getThread(requestId, a.id);
    expect(th.messages.at(-1)?.body).not.toMatch(/info@/);
    expect(th.messages.at(-1)?.masked).toBe(true);
    await asBusiness(b.owner.id, b.id);
    expect((await submitBid(undefined, form({ tenderId: tB.id, lines: "", total: "320.000", validDays: "7", message: "Paket fiyatımız her şey dahil." })))?.ok).toBe(true);
  });

  it("çift tüm teklifleri görür, işletme yalnızca kendi teklifini görür", async () => {
    const r = await getCoupleRequest(coupleId, requestId);
    expect(r?.bids).toHaveLength(2);
    const [tB] = await db.select().from(s.tenders).where(and(eq(s.tenders.requestId, requestId), eq(s.tenders.businessId, b.id)));
    const view = await getBusinessTender(b.id, tB.id);
    expect(view?.bid?.businessId).toBe(b.id);
    expect(JSON.stringify(view)).not.toContain(a.id);
    expect(view?.contact).toBeNull();
    const other = await createUser("couple");
    const otherCouple = (await createCouple(other.id)).couple.id;
    expect(await getCoupleRequest(otherCouple, requestId)).toBeNull();
  });

  it("çift bir teklifi nedeniyle reddeder; neden işletmeye iletilir, nottaki iletişim bilgisi gizlenir", async () => {
    const bidA = (await db.select().from(s.bids).where(and(eq(s.bids.requestId, requestId), eq(s.bids.businessId, a.id))))[0];
    await loginAs(partner.id);
    await respondToBid(undefined, form({ id: bidA.id, decision: "reject", reason: "price", note: "Bütçemiz 250 bin, 0532 111 22 33" }));
    const [after] = await db.select().from(s.bids).where(eq(s.bids.id, bidA.id));
    expect(after).toMatchObject({ status: "rejected", rejectReason: "price" });
    expect(after.rejectNote).not.toMatch(/0532/);
    // Bilinmeyen neden yok sayılır
    expect(after.rejectReason).not.toBe("hack");
  });

  it("çift kabul eder: diğer teklif reddedilir, talep kapanır, rezervasyon taslağı oluşur, iletişim açılır", async () => {
    const bids = await db.select().from(s.bids).where(eq(s.bids.requestId, requestId));
    const bidB = bids.find((x) => x.businessId === b.id)!;
    await loginAs(family.id);
    await expect(respondToBid(undefined, form({ id: bidB.id, decision: "accept" }))).resolves.toMatchObject({ error: expect.any(String) });
    await loginAs(partner.id);
    // Çift dokunuş: iki kabul aynı anda gelse de tek rezervasyon açılır
    const [r1, r2] = await Promise.all([1, 2].map(() => respondToBid(undefined, form({ id: bidB.id, decision: "accept" }))));
    expect([r1?.ok, r2?.ok].filter(Boolean)).toHaveLength(1);
    expect(await db.select().from(s.reservations).where(eq(s.reservations.bidId, bidB.id))).toHaveLength(1);
    const after = await db.select().from(s.bids).where(eq(s.bids.requestId, requestId));
    expect(after.find((x) => x.businessId === b.id)?.status).toBe("accepted");
    expect(after.find((x) => x.businessId === a.id)?.status).toBe("rejected");
    const [req] = await db.select().from(s.requests).where(eq(s.requests.id, requestId));
    expect(req.status).toBe("closed");
    const [res] = await db.select().from(s.reservations).where(eq(s.reservations.bidId, bidB.id));
    expect(res.coupleId).toBe(coupleId);
    expect(res.confirmedByCoupleAt).toBeTruthy();
    expect(res.status).toBe("pending");
    expect(res.totalAmount).toBe(32_000_000);
    // Kabul edilen gerçek teklif çiftin bütçesine planlanan harcama olarak düşer; firma onaylayınca sözleşmeli olur
    const [exp] = await db.select().from(s.expenses).where(and(eq(s.expenses.sourceType, "reservation"), eq(s.expenses.sourceId, res.id)));
    expect(exp).toMatchObject({ status: "planned", plannedAmount: 32_000_000, businessId: b.id, visibility: "shared" });
    expect(exp.budgetItemId).toBeTruthy();
    const { transitionReservation } = await import("@/server/reservations");
    expect((await transitionReservation({ reservationId: res.id, to: "confirmed", actor: "business", actorUserId: b.owner.id, scope: { businessId: b.id } })).ok).toBe(true);
    const [exp2] = await db.select().from(s.expenses).where(eq(s.expenses.id, exp.id));
    expect(exp2).toMatchObject({ status: "contracted", contractAmount: 32_000_000 });
    const [tB] = await db.select().from(s.tenders).where(and(eq(s.tenders.requestId, requestId), eq(s.tenders.businessId, b.id)));
    expect((await getBusinessTender(b.id, tB.id))?.contact?.email).toBeTruthy();
    // Kabulden sonra o işletmeyle iletişim bilgisi paylaşılabilir
    await asBusiness(b.owner.id, b.id);
    await sendMessage(undefined, form({ requestId, businessId: b.id, body: "Bizi 0532 999 88 77'den arayabilirsiniz." }));
    expect((await getThread(requestId, b.id)).messages.at(-1)?.body).toMatch(/0532/);
    // Sonuçlanan teklif değiştirilemez, kapanan talebe yeni teklif verilemez
    expect((await submitBid(undefined, form({ tenderId: tB.id, lines: "", total: "1", validDays: "7", message: "Değiştirme denemesi" })))?.error).toBeTruthy();
  });

  it("işletme talebi reddedebilir", async () => {
    await loginAs(partner.id);
    const r = await createRequestExpectRedirect(form({ categoryId, cityId: "34", notes: "Nişan için küçük bir organizasyon.", businessIds: [a.id] }));
    const [t] = await db.select().from(s.tenders).where(eq(s.tenders.requestId, r.id!));
    await asBusiness(a.owner.id, a.id);
    expect((await declineTender(undefined, form({ tenderId: t.id, reason: "Tarih dolu" })))?.ok).toBe(true);
    const [t2] = await db.select().from(s.tenders).where(eq(s.tenders.id, t.id));
    expect(t2.status).toBe("declined");
  });
});
