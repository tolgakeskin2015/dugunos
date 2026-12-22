import { beforeEach, describe, expect, it } from "vitest";
import { acceptAsAppointment, createGroupBooking, declineRequest, requestAppointment, saveBooking, saveCommissionRates } from "@/server/actions/booking";
import { controlProof, decideAlbum, deleteProofItems, pickPhoto, saveProof, submitPicks } from "@/server/actions/photo-proofs";
import { saveProgramView } from "@/server/actions/program";
import { todayISO } from "@/lib/dates";
import { commissionOf, workRows } from "@/lib/staff-day";
import { GET } from "@/app/secim/[token]/foto/[id]/route";
import { assertBusiness } from "@/server/authz";
import { addProofItem } from "@/server/photo-proofs";
import { jobsBetween } from "@/server/queries/job-sheets";
import { cookieJar } from "../support/jar";
import { createBusiness, createUser, db, eq, form, loginAs, s } from "../support/factory";

type Firm = { owner: { id: string }; id: string; slug: string };
const iso = (n: number) => new Date(Date.parse(`${todayISO()}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");

async function firm(profession: string): Promise<Firm> {
  const owner = await createUser("business");
  const b = await createBusiness(owner.id);
  await db.update(s.businesses).set({ status: "approved" }).where(eq(s.businesses.id, b.id));
  const f = { owner, id: b.id, slug: b.slug };
  await as(f);
  await saveProgramView(undefined, form({ profession }));
  return f;
}
async function as(f: Firm) {
  await loginAs(f.owner.id);
  cookieJar.set("dos_biz", f.id);
}
const visitor = () => cookieJar.clear();
beforeEach(async () => void (await db.delete(s.rateLimits)));

describe("fotoğraf seçimi ve albüm onayı", () => {
  const proofOf = async (id: string) => (await db.select().from(s.photoProofs).where(eq(s.photoProofs.reservationId, id)))[0];
  const stepsOf = async (id: string) => (await db.select().from(s.jobSheets).where(eq(s.jobSheets.reservationId, id)))[0]?.steps ?? {};
  async function upload(proofId: string, kind: string, name: string) {
    const fd = form({ proofId, kind, name });
    fd.set("file", new File([PNG], name, { type: "image/png" }));
    fd.set("thumb", new File([PNG], name, { type: "image/png" }));
    return addProofItem(await assertBusiness(), fd);
  }
  async function setup() {
    const f = await firm("fotograf");
    const [r] = await db.insert(s.reservations).values({ businessId: f.id, title: "Çekim", startsAt: new Date(), endsAt: new Date(Date.now() + 36e5), status: "confirmed" }).returning();
    expect((await saveProof(undefined, form({ reservationId: r.id, maxPicks: "2", message: "" })))?.ok).toBe(true);
    const p = await proofOf(r.id);
    const ids: string[] = [];
    for (const n of ["IMG_1.png", "IMG_2.png", "IMG_10.png"]) ids.push(((await upload(p.id, "photo", n)) as { id: string }).id);
    return { f, r, p, ids };
  }
  const photo = (token: string, id: string) => GET(new Request(`http://x/secim/${token}/foto/${id}?k=1`), { params: Promise.resolve({ token, id }) });

  it("seçim sınırı aşılmaz, gönderilince kilitlenir ve iş adımı işaretlenir; firma yeniden açabilir", async () => {
    const { f, r, p, ids } = await setup();
    visitor();
    const both = await Promise.all(ids.map((id) => pickPhoto(p.token, id, true)));
    expect(both.filter((x) => "error" in x)).toHaveLength(1);
    expect((await photo(p.token, ids[0])).status).toBe(200);
    expect((await photo("x".repeat(32), ids[0])).status).toBe(404);
    expect((await submitPicks(undefined, form({ token: p.token, note: "Kapak: IMG_1" })))?.ok).toBe(true);
    expect((await submitPicks(undefined, form({ token: p.token, note: "" })))?.error).toBeTruthy();
    expect(await pickPhoto(p.token, ids[0], false)).toHaveProperty("error");
    expect(await stepsOf(r.id)).toEqual({ secim: todayISO() });
    expect(await db.$count(s.notifications, eq(s.notifications.userId, f.owner.id))).toBe(1);

    // Başka firma dokunamaz
    const other = await firm("fotograf");
    await controlProof(form({ id: p.id, op: "reopen" }));
    expect((await saveProof(undefined, form({ reservationId: r.id, maxPicks: "9", message: "" })))?.error).toBeTruthy();
    expect((await deleteProofItems(undefined, form({ id: p.id, kind: "photo" })))?.error).toBeTruthy();
    expect(await upload(p.id, "photo", "a.png")).toHaveProperty("error");
    expect((await proofOf(r.id)).submittedAt).not.toBeNull();
    expect(other.id).not.toBe(f.id);

    await as(f);
    await controlProof(form({ id: p.id, op: "reopen" }));
    expect(await stepsOf(r.id)).toEqual({});
    await controlProof(form({ id: p.id, op: "renew" }));
    expect((await photo(p.token, ids[0])).status).toBe(404);
    const fresh = await proofOf(r.id);
    expect((await photo(fresh.token, ids[0])).status).toBe(200);
    await controlProof(form({ id: p.id, op: "close" }));
    expect((await photo(fresh.token, ids[0])).status).toBe(404);
    expect((await deleteProofItems(undefined, form({ id: p.id, kind: "photo" })))?.ok).toBe(true);
    expect(await db.$count(s.photoProofItems, eq(s.photoProofItems.proofId, p.id))).toBe(0);
  });

  it("albüm: değişiklik istenir, yeni sayfa yüklenince yeniden onaya açılır, onay adımı işaretler", async () => {
    const { r, p } = await setup();
    expect((await decideAlbum(undefined, form({ token: p.token, decision: "approved" })))?.error).toBeTruthy();
    await upload(p.id, "album", "01.png");
    expect((await decideAlbum(undefined, form({ token: p.token, decision: "changes", note: "" })))?.fieldErrors).toBeTruthy();
    expect((await decideAlbum(undefined, form({ token: p.token, decision: "changes", note: "3. sayfa" })))?.ok).toBe(true);
    expect((await decideAlbum(undefined, form({ token: p.token, decision: "approved" })))?.error).toBeTruthy();
    await upload(p.id, "album", "02.png");
    expect(await proofOf(r.id)).toMatchObject({ albumStatus: "waiting", albumNote: null });
    expect((await decideAlbum(undefined, form({ token: p.token, decision: "approved" })))?.ok).toBe(true);
    expect(await stepsOf(r.id)).toEqual({ onay: todayISO() });
  });
});

describe("randevu bağlantısı, grup randevusu ve prim", () => {
  const ask = (f: Firm, over: Record<string, string> = {}) => requestAppointment(undefined, form({ slug: f.slug, fullName: "Ayşe Yılmaz", phone: "0532 111 22 33", service: "Gelin saçı ve makyajı", date: iso(3), time: "10:00", people: "2", note: "", consent: "1", ...over }));
  const requests = (f: Firm) => db.select().from(s.appointmentRequests).where(eq(s.appointmentRequests.businessId, f.id));
  const open = (over: Record<string, string>) => createGroupBooking(undefined, form({ requestId: "", fullName: "Ayşe Yılmaz", phone: "05321112233", date: iso(0), start: "10:00", end: "13:00", resourceId: "", kisiler: JSON.stringify([{ saat: "10:00", ad: "Gelin", hizmet: "Gelin saçı", personel: "Zeynep Kaya", tutar: "5.000" }, { saat: "11:00", ad: "Anne", hizmet: "Fön", personel: "zeynep  kaya", tutar: "1.000" }]), ...over }));

  it("kapalı bağlantı talep almaz; geçersiz bilgi, bot ve geçmiş tarih reddedilir", async () => {
    const f = await firm("kuafor");
    visitor();
    expect((await ask(f))?.error).toBeTruthy();
    await as(f);
    expect((await saveBooking(undefined, form({ enabled: "1", services: "Gelin saçı ve makyajı\nFön", note: "" })))?.ok).toBe(true);
    visitor();
    expect((await ask(f, { phone: "123" }))?.fieldErrors?.phone).toBeTruthy();
    expect((await ask(f, { consent: "" }))?.fieldErrors?.consent).toBeTruthy();
    expect((await ask(f, { date: iso(-1) }))?.fieldErrors?.date).toBeTruthy();
    expect((await ask(f, { service: "Uydurma" }))?.fieldErrors?.service).toBeTruthy();
    expect((await ask(f, { website: "spam" }))?.ok).toBe(true);
    expect(await requests(f)).toHaveLength(0);
    expect((await ask(f))?.ok).toBe(true);
    expect(await requests(f)).toHaveLength(1);
    await db.update(s.businesses).set({ status: "suspended" }).where(eq(s.businesses.id, f.id));
    expect((await ask(f))?.error).toBeTruthy();
  });

  it("onaylanan talep grup randevusuna döner, çakışmada açık kalır, iki kez onaylanamaz; prim personele göre hesaplanır", async () => {
    const f = await firm("kuafor");
    await saveBooking(undefined, form({ enabled: "1", services: "Gelin saçı ve makyajı", note: "" }));
    await ask(f);
    await ask(f);
    const [q, q2] = await requests(f);
    const other = await firm("kuafor");
    expect((await open({ requestId: q.id }))?.error).toBeTruthy();
    await declineRequest(form({ id: q.id }));
    expect((await requests(f)).every((x) => x.status === "new")).toBe(true);
    expect(await db.$count(s.reservations, eq(s.reservations.businessId, other.id))).toBe(0);

    await as(f);
    expect((await open({ requestId: q.id, kisiler: JSON.stringify([{ ad: "Gelin", tutar: "bin" }]) }))?.fieldErrors?.kisiler).toBeTruthy();
    expect((await open({ requestId: q.id }))?.ok).toBe(true);
    expect((await open({ requestId: q.id, start: "15:00", end: "16:00" }))?.error).toBeTruthy();
    // Aynı saatte kapasite dolu: talep beklemede kalır
    expect((await open({ requestId: q2.id }))?.error).toBeTruthy();
    expect((await requests(f)).find((x) => x.id === q2.id)?.status).toBe("new");
    expect((await open({ requestId: q2.id, start: "15:00", end: "16:00" }))?.ok).toBe(true);
    const res = await db.select().from(s.reservations).where(eq(s.reservations.businessId, f.id));
    expect(res.map((r) => [r.status, r.totalAmount, r.guestCount])).toEqual([["confirmed", 600_000, 2], ["confirmed", 600_000, 2]]);
    // Aynı telefon ikinci müşteri kartı açmaz
    expect(await db.$count(s.customers, eq(s.customers.businessId, f.id))).toBe(1);

    const rows = workRows(await jobsBetween(f.id, iso(0), iso(1)));
    expect(rows.map((r) => r.time)).toEqual(["10:00", "10:00", "11:00", "11:00"]);
    expect(commissionOf(rows, "Zeynep Kaya", 10)).toEqual({ count: 4, revenue: 1_200_000, commission: 120_000 });
    const [st] = await db.insert(s.businessStaff).values({ businessId: f.id, fullName: "Zeynep Kaya" }).returning();
    expect((await saveCommissionRates(undefined, form({ [`rate_${st.id}`]: "120" })))?.error).toBeTruthy();
    expect((await saveCommissionRates(undefined, form({ [`rate_${st.id}`]: "15" })))?.ok).toBe(true);
    expect((await db.select().from(s.businessStaff).where(eq(s.businessStaff.id, st.id)))[0].commissionRate).toBe(15);
  });

  it("gelinlikçide onaylanan talep prova randevusu olur, kıyafet rezervasyonu açılmaz", async () => {
    const f = await firm("gelinlik");
    await saveBooking(undefined, form({ enabled: "1", services: "Gelinlik denemesi", note: "" }));
    await ask(f, { service: "Gelinlik denemesi" });
    const [q] = await requests(f);
    const go = () => acceptAsAppointment(undefined, form({ requestId: q.id, date: iso(4), start: "14:00" }));
    const r = await Promise.all([go(), go()]);
    expect(r.filter((x) => x?.ok)).toHaveLength(1);
    expect(await db.$count(s.appointments, eq(s.appointments.businessId, f.id))).toBe(1);
    expect(await db.$count(s.reservations, eq(s.reservations.businessId, f.id))).toBe(0);
  });
});
