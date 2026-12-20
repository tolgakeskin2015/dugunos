import { beforeAll, describe, expect, it } from "vitest";
import { deleteReplyTemplate, saveDeal, saveReplyTemplate, setDealStatus } from "@/server/actions/deals";
import { listLiveDeals, liveDealsForBusiness } from "@/server/queries/deals";
import { todayISO } from "@/lib/dates";
import { cookieJar } from "../support/jar";
import { createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

async function asBusiness(userId: string, businessId: string) {
  await loginAs(userId);
  cookieJar.set("dos_biz", businessId);
}
const plus = (n: number) => new Date(Date.now() + n * 86400_000).toISOString().slice(0, 10);

/** Senaryo: onaylı işletme kampanya yayınlar; onaysız işletme yayınlayamaz; başkasının kampanyasına dokunulamaz. */
describe("kampanyalar ve hazır yanıtlar", () => {
  let a: { owner: { id: string }; id: string };
  let b: { owner: { id: string }; id: string };
  let pending: { owner: { id: string }; id: string };

  beforeAll(async () => {
    const mk = async (st: "approved" | "pending" = "approved") => {
      const owner = await createUser("business");
      return { owner, id: (await createBusiness(owner.id, st)).id };
    };
    a = await mk();
    b = await mk();
    pending = await mk("pending");
  });

  const base = (extra: Record<string, string> = {}) => form({ title: "Hafta içi düğünlere indirim", kind: "percent", percent: "15", validFrom: todayISO(), validUntil: plus(30), ...extra });

  it("kurallar: onay, tarih, yüzde sınırı, iletişim bilgisi yasağı", async () => {
    await asBusiness(pending.owner.id, pending.id);
    expect((await saveDeal(undefined, base()))?.error).toMatch(/onaylandıktan/);
    await asBusiness(a.owner.id, a.id);
    expect((await saveDeal(undefined, base({ percent: "95" })))?.fieldErrors?.percent).toBeTruthy();
    expect((await saveDeal(undefined, base({ validUntil: plus(400) })))?.fieldErrors?.validUntil).toBeTruthy();
    expect((await saveDeal(undefined, base({ validFrom: plus(5), validUntil: plus(2) })))?.fieldErrors?.validUntil).toBeTruthy();
    expect((await saveDeal(undefined, base({ description: "Bilgi için 0532 111 22 33" })))?.fieldErrors?.description).toBeTruthy();
    expect((await saveDeal(undefined, base()))?.ok).toBe(true);
    expect((await saveDeal(undefined, base({ title: "Gelecek ay kampanyası", validFrom: plus(10), validUntil: plus(20) })))?.ok).toBe(true);
  });

  it("yalnızca yayın aralığındaki aktif kampanya listelenir; durdurulan görünmez", async () => {
    const live = await liveDealsForBusiness(a.id);
    expect(live.map((d) => d.title)).toEqual(["Hafta içi düğünlere indirim"]);
    expect((await listLiveDeals()).some((r) => r.deal.businessId === a.id)).toBe(true);
    await setDealStatus(form({ id: live[0].id, op: "paused" }));
    expect(await liveDealsForBusiness(a.id)).toHaveLength(0);
  });

  it("başka işletme kampanyayı düzenleyemez veya silemez", async () => {
    const [deal] = await db.select().from(s.businessDeals).where(eq(s.businessDeals.businessId, a.id));
    await asBusiness(b.owner.id, b.id);
    expect((await saveDeal(undefined, base({ id: deal.id, title: "Ele geçirildi" })))?.error).toBeTruthy();
    await setDealStatus(form({ id: deal.id, op: "delete" }));
    const [still] = await db.select().from(s.businessDeals).where(eq(s.businessDeals.id, deal.id));
    expect(still.title).not.toBe("Ele geçirildi");
  });

  it("aktif kampanya sınırı 5", async () => {
    await asBusiness(b.owner.id, b.id);
    for (let i = 0; i < 5; i++) expect((await saveDeal(undefined, base({ title: `Kampanya numarası ${i}` })))?.ok).toBe(true);
    expect((await saveDeal(undefined, base({ title: "Altıncı kampanya" })))?.error).toBeTruthy();
  });

  it("hazır yanıt şablonları işletmeye özeldir", async () => {
    await asBusiness(a.owner.id, a.id);
    expect((await saveReplyTemplate(undefined, form({ title: "İlk yanıt", body: "Merhaba {cift}, teşekkürler!" })))?.ok).toBe(true);
    const [tpl] = await db.select().from(s.businessReplyTemplates).where(eq(s.businessReplyTemplates.businessId, a.id));
    await asBusiness(b.owner.id, b.id);
    await deleteReplyTemplate(form({ id: tpl.id }));
    expect(await db.select().from(s.businessReplyTemplates).where(eq(s.businessReplyTemplates.id, tpl.id))).toHaveLength(1);
  });
});
