import { beforeAll, describe, expect, it } from "vitest";
import { createQuoteRequest, sendMessage, submitBid } from "@/server/actions/quotes";
import { saveAutoReply } from "@/server/actions/deals";
import { saveBusinessStyle } from "@/server/actions/business-style";
import { getThread, listFollowUps } from "@/server/queries/quotes";
import { searchBusinesses } from "@/server/queries/search";
import { refreshReviewSummary } from "@/server/review-summary";
import { parseSearchParams } from "@/lib/search";
import { cookieJar } from "../support/jar";
import { and, createBusiness, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}
async function createRequest(fd: FormData) {
  try {
    await createQuoteRequest(undefined, fd);
  } catch (e) {
    const m = String((e as { digest?: string }).digest ?? (e as Error).message).match(/teklifler\/([0-9a-f-]{36})/);
    if (m) return m[1];
    throw e;
  }
  throw new Error("talep oluşmadı");
}

/** Senaryo: otomatik karşılama, takip listesi, tarz etiketleri ve aramada filtreler. */
describe("işletme: otomatik karşılama, takip, tarz", () => {
  let partner: { id: string };
  let a: { owner: { id: string }; id: string };
  let b: { owner: { id: string }; id: string };
  let categoryId: string;
  let requestId: string;

  beforeAll(async () => {
    partner = await createUser("couple", "Elif");
    await createCouple(partner.id);
    const mk = async () => {
      const owner = await createUser("business");
      return { owner, id: (await createBusiness(owner.id)).id };
    };
    a = await mk();
    b = await mk();
    categoryId = (await db.select().from(s.businesses).where(eq(s.businesses.id, a.id)))[0].primaryCategoryId;
  });

  it("karşılama metni kuralları: açmak için metin gerekir, iletişim bilgisi yazılamaz", async () => {
    await asBusiness(a.owner.id, a.id);
    expect((await saveAutoReply(undefined, form({ enabled: "on", body: "kısa" })))?.fieldErrors?.body).toBeTruthy();
    expect((await saveAutoReply(undefined, form({ enabled: "on", body: "Merhaba {cift}, bizi 0532 111 22 33 numaradan arayın lütfen." })))?.fieldErrors?.body).toBeTruthy();
    expect((await saveAutoReply(undefined, form({ enabled: "on", body: "Merhaba {cift}, {tarih} için talebiniz bize ulaştı. Sevgiler, {firma}" })))?.ok).toBe(true);
  });

  it("talep gelince açık olan işletmeden otomatik, etiketli ilk mesaj düşer; kapalı olandan düşmez", async () => {
    await loginAs(partner.id);
    requestId = await createRequest(form({ categoryId, cityId: "34", eventDate: "2030-06-15", guestCount: "200", notes: "200 kişilik akşam düğünü için teklif rica ederiz.", businessIds: [a.id, b.id] }));
    const ta = await getThread(requestId, a.id);
    expect(ta.messages).toHaveLength(1);
    expect(ta.messages[0].automated).toBe(true);
    expect(ta.messages[0].body).toMatch(/^Merhaba Test & Çift, 15 Haziran 2030/);
    expect(ta.messages[0].body).toMatch(/Sevgiler, isletme-/);
    expect((await getThread(requestId, b.id)).messages).toHaveLength(0);
  });

  it("3 günü geçen ve çiftin yanıt vermediği teklif takip listesine düşer; çift yazınca çıkar", async () => {
    const [tB] = await db.select().from(s.tenders).where(and(eq(s.tenders.requestId, requestId), eq(s.tenders.businessId, b.id)));
    await asBusiness(b.owner.id, b.id);
    expect((await submitBid(undefined, form({ tenderId: tB.id, lines: "", total: "320.000", validDays: "14", message: "Paket fiyatımız her şey dahil." })))?.ok).toBe(true);
    expect(await listFollowUps(b.id)).toHaveLength(0);
    await db.update(s.bids).set({ submittedAt: new Date(Date.now() - 5 * 86400_000) }).where(and(eq(s.bids.requestId, requestId), eq(s.bids.businessId, b.id)));
    const f = await listFollowUps(b.id);
    expect(f.map((x) => x.tenderId)).toEqual([tB.id]);
    expect(await listFollowUps(a.id)).toHaveLength(0);
    await loginAs(partner.id);
    expect((await sendMessage(undefined, form({ requestId, businessId: b.id, body: "Teşekkürler, düşünüyoruz." })))?.ok).toBe(true);
    expect(await listFollowUps(b.id)).toHaveLength(0);
  });

  it("tarz etiketleri kaydedilir, aramada filtrelenir; nitelikler yalnızca gelinlik firmasına yazılır", async () => {
    await asBusiness(a.owner.id, a.id);
    expect((await saveBusinessStyle(undefined, form({ styleTags: ["klasik", "modern", "bohem", "rustik", "sahil", "luks"] })))?.error).toBeTruthy();
    expect((await saveBusinessStyle(undefined, form({ styleTags: ["bohem", "uydurma"], attr_yaka: ["v"] })))?.ok).toBe(true);
    const [biz] = await db.select().from(s.businesses).where(eq(s.businesses.id, a.id));
    expect(biz.styleTags).toEqual(["bohem"]);
    expect(biz.attributes).toEqual({ yaka: ["v"] }); // test firması gelinlik kategorisinde
    // Gelinlik dışı firma: nitelik alanı yok sayılır
    const [other] = await db.select().from(s.categories).where(eq(s.categories.slug, "fotograf-ve-video"));
    expect(other).toBeTruthy();
    {
      await db.update(s.businesses).set({ primaryCategoryId: other.id }).where(eq(s.businesses.id, b.id));
      await asBusiness(b.owner.id, b.id);
      expect((await saveBusinessStyle(undefined, form({ styleTags: ["modern"], attr_yaka: ["v"] })))?.ok).toBe(true);
      expect((await db.select().from(s.businesses).where(eq(s.businesses.id, b.id)))[0].attributes).toEqual({});
      await db.update(s.businesses).set({ primaryCategoryId: biz.primaryCategoryId, styleTags: [] }).where(eq(s.businesses.id, b.id));
    }
    const { items } = await searchBusinesses(parseSearchParams({ stil: "bohem" }), { cityId: 34 });
    expect(items.map((i) => i.id)).toContain(a.id);
    expect(items.map((i) => i.id)).not.toContain(b.id);
    const any = await searchBusinesses(parseSearchParams({}), { cityId: 34, anyStyles: ["bohem", "sahil"] });
    expect(any.items.find((i) => i.id === a.id)?.styleTags).toEqual(["bohem"]);
  });

  it("gelinlik niteliği filtresi yalnızca beyan eden firmayı getirir", async () => {
    await db.update(s.businesses).set({ attributes: { yaka: ["v", "kalp"], kol: ["uzun"] } }).where(eq(s.businesses.id, b.id));
    const ids = (f: Record<string, string>) => searchBusinesses(parseSearchParams(f), { cityId: 34 }).then((r) => r.items.map((i) => i.id));
    expect(await ids({ yaka: "kalp" })).toContain(b.id);
    expect(await ids({ yaka: "kalp" })).not.toContain(a.id); // a yalnızca "v" beyan etti
    expect(await ids({ yaka: "kalp", kol: "kisa" })).not.toContain(b.id);
  });

  it("yapay zekâ anahtarı yokken özet üretilmez; yetersiz yorumda eski özet silinir", async () => {
    await db.update(s.businesses).set({ reviewSummary: "eski", reviewSummaryAt: new Date() }).where(eq(s.businesses.id, a.id));
    expect(await refreshReviewSummary(a.id)).toBeNull();
    const [biz] = await db.select().from(s.businesses).where(eq(s.businesses.id, a.id));
    expect(biz.reviewSummary).toBeNull();
  });
});
