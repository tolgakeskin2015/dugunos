import { beforeAll, describe, expect, it } from "vitest";
import { inviteCoupleToReservation, moderateReview, replyToReview, reportReview, resolveReviewReport, respondReservationInvite, submitReview } from "@/server/actions/reviews";
import { setReservationStatus } from "@/server/actions/business";
import { cookieJar } from "../support/jar";
import { addMember, createBusiness, createCouple, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function adminWithRole(key: string) {
  const u = await createUser("admin");
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, key));
  await db.insert(s.userRoles).values({ userId: u.id, roleId: role.id });
  return u;
}
async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}

const review = (reservationId: string, extra: Record<string, string> = {}) =>
  form({ reservationId, rating: "5", kalite: "5", iletisim: "5", zamanlama: "4", fiyat: "4", sozlesme: "5", recommend: "yes", title: "Harika bir gece", body: "Salon ekibi baştan sona çok ilgiliydi, her şey konuştuğumuz gibi oldu.", ...extra });

/** Senaryo: doğrulanmış değerlendirme — sahte yorum yolları kapalı, işletme yanıtı ve itiraz, yönetici denetimi. */
describe("doğrulanmış değerlendirme sistemi", () => {
  let owner: { id: string };
  let bizId: string;
  let otherOwner: { id: string };
  let otherBizId: string;
  let partner: { id: string; email: string };
  let coupleId: string;
  let family: { id: string };
  let resId: string;
  let reviewId: string;

  beforeAll(async () => {
    owner = await createUser("business");
    bizId = (await createBusiness(owner.id)).id;
    otherOwner = await createUser("business");
    otherBizId = (await createBusiness(otherOwner.id)).id;
    partner = await createUser("couple", "Elif");
    coupleId = (await createCouple(partner.id)).couple.id;
    family = await createUser("couple", "Anne");
    await addMember(coupleId, family.id, "family", ["reservations"], true);
    const [r] = await db
      .insert(s.reservations)
      .values({ businessId: bizId, title: "Düğün yemeği", startsAt: new Date(Date.now() - 3 * 86400_000), endsAt: new Date(Date.now() - 3 * 86400_000 + 6 * 3600_000), status: "confirmed" })
      .returning();
    resId = r.id;
  });

  it("çift bağlanmadan değerlendirme yazılamaz; başka işletme davet gönderemez", async () => {
    await loginAs(partner.id);
    expect((await submitReview(undefined, review(resId)))?.error).toBeTruthy();
    await asBusiness(otherOwner.id, otherBizId);
    expect((await inviteCoupleToReservation(undefined, form({ id: resId, email: partner.email })))?.error).toBeTruthy();
  });

  it("işletme davet eder, yalnızca o e-postanın sahibi kabul edebilir", async () => {
    await asBusiness(owner.id, bizId);
    expect((await inviteCoupleToReservation(undefined, form({ id: resId, email: partner.email.toUpperCase() })))?.ok).toBe(true);
    const stranger = await createUser("couple");
    await createCouple(stranger.id);
    await loginAs(stranger.id);
    await expect(respondReservationInvite(undefined, form({ id: resId, decision: "accept" }))).resolves.toMatchObject({ error: expect.any(String) });
    await loginAs(partner.id);
    await respondReservationInvite(undefined, form({ id: resId, decision: "accept" }));
    const [r] = await db.select().from(s.reservations).where(eq(s.reservations.id, resId));
    expect(r.coupleId).toBe(coupleId);
    expect(r.confirmedByCoupleAt).toBeTruthy();
  });

  it("hizmet tamamlanmadan ve aile üyesi tarafından yazılamaz", async () => {
    await loginAs(partner.id);
    expect((await submitReview(undefined, review(resId)))?.error).toMatch(/tamamlandıktan/);
    await asBusiness(owner.id, bizId);
    await setReservationStatus(form({ id: resId, status: "completed" }));
    await loginAs(family.id);
    expect((await submitReview(undefined, review(resId)))?.error).toBeTruthy();
  });

  it("çift yazar, yorum denetime düşer ve herkese açık değildir", async () => {
    await loginAs(partner.id);
    expect((await submitReview(undefined, review(resId, { body: "kısa" })))?.fieldErrors?.body).toBeTruthy();
    expect((await submitReview(undefined, review(resId, { body: "Çok iyiydi ama beni 0532 111 22 33'ten arayın, anlatırım her şeyi." })))?.ok).toBe(true);
    const [rv] = await db.select().from(s.reviews).where(eq(s.reviews.reservationId, resId));
    reviewId = rv.id;
    expect(rv.status).toBe("pending");
    expect(rv.flags).toContain("telefon numarası");
    // İkinci gönderim yeni kayıt açmaz, mevcut yorumu günceller
    expect((await submitReview(undefined, review(resId)))?.ok).toBe(true);
    const all = await db.select().from(s.reviews).where(eq(s.reviews.reservationId, resId));
    expect(all).toHaveLength(1);
    expect(all[0].flags).toEqual([]);
    await asBusiness(owner.id, bizId);
    expect((await replyToReview(undefined, form({ id: reviewId, reply: "Teşekkürler" })))?.error).toBeTruthy();
  });

  it("işletme ve denetçi yayınlayamaz; içerik editörü yayınlar", async () => {
    await asBusiness(owner.id, bizId);
    await expect(moderateReview(undefined, form({ id: reviewId, decision: "publish", note: "" }))).resolves.toHaveProperty("error");
    await loginAs((await adminWithRole("auditor")).id);
    expect((await moderateReview(undefined, form({ id: reviewId, decision: "publish", note: "" })))?.error).toBeTruthy();
    const editor = await adminWithRole("content_editor");
    await loginAs(editor.id);
    expect((await moderateReview(undefined, form({ id: reviewId, decision: "reject", note: "" })))?.fieldErrors?.note).toBeTruthy();
    expect((await moderateReview(undefined, form({ id: reviewId, decision: "publish", note: "" })))?.ok).toBe(true);
    const [rv] = await db.select().from(s.reviews).where(eq(s.reviews.id, reviewId));
    expect(rv.status).toBe("published");
    expect(rv.publishedAt).toBeTruthy();
    const logs = await db.select().from(s.auditLogs).where(eq(s.auditLogs.entityId, reviewId));
    expect(logs.map((l) => l.action)).toEqual(expect.arrayContaining(["review.create", "review.update", "review.publish"]));
  });

  it("yalnızca kendi işletmesi yanıt verir; yorumu değiştiremez", async () => {
    await asBusiness(otherOwner.id, otherBizId);
    expect((await replyToReview(undefined, form({ id: reviewId, reply: "Sahte yanıt" })))?.error).toBeTruthy();
    await asBusiness(owner.id, bizId);
    expect((await replyToReview(undefined, form({ id: reviewId, reply: "Güzel sözleriniz için teşekkür ederiz." })))?.ok).toBe(true);
    const [rv] = await db.select().from(s.reviews).where(eq(s.reviews.id, reviewId));
    expect(rv.businessReply).toMatch(/teşekkür/);
    expect(rv.rating).toBe(5);
  });

  it("itiraz bir kez yapılır; yönetici kabul ederse yorum kaldırılır", async () => {
    await asBusiness(owner.id, bizId);
    expect((await reportReview(undefined, form({ id: reviewId, reason: "false_info", details: "kısa" })))?.fieldErrors).toBeTruthy();
    expect((await reportReview(undefined, form({ id: reviewId, reason: "false_info", details: "Bu tarihte böyle bir sorun yaşanmadı." })))?.ok).toBe(true);
    expect((await reportReview(undefined, form({ id: reviewId, reason: "other", details: "Tekrar itiraz ediyorum." })))?.error).toBeTruthy();
    const [rep] = await db.select().from(s.reviewReports).where(eq(s.reviewReports.reviewId, reviewId));
    await loginAs((await adminWithRole("operations")).id);
    expect((await resolveReviewReport(undefined, form({ id: rep.id, decision: "upheld", note: "Kişisel veri içeriyor." })))?.ok).toBe(true);
    const [rv] = await db.select().from(s.reviews).where(eq(s.reviews.id, reviewId));
    expect(rv.status).toBe("hidden");
  });
});
