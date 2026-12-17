/**
 * DEMO VERİLERİ — yalnızca APP_ENV = demo | development | test ortamında çalışır.
 * Tüm kayıtlar is_demo = true ile işaretlenir; canlı ortamda listelenmez ve "Demo" etiketiyle gösterilir.
 *   npm run db:seed:demo
 * Giriş bilgileri (şifre tüm demo hesaplar için aynı): DEMO_PASSWORD veya "DemoSifre2026!"
 */
import { and, eq, inArray, sql } from "drizzle-orm";
import { hash } from "@node-rs/argon2";
import { scriptDb } from "./client";
import * as s from "../schema";
import { buildTasks } from "../../lib/task-templates";
import { splitBudget } from "../../lib/budget";

const APP_ENV = process.env.APP_ENV ?? "development";
if (!["demo", "development", "test"].includes(APP_ENV)) {
  console.error(`Demo verileri ${APP_ENV} ortamına yüklenemez.`);
  process.exit(1);
}

const PASSWORD = process.env.DEMO_PASSWORD ?? "DemoSifre2026!";
const DOMAIN = "demo.dugunos.local";
const TL = (n: number) => n * 100;
const day = (offset: number, hour = 12) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offset);
  d.setUTCHours(hour - 3, 0, 0, 0);
  return d;
};
const isoDay = (offset: number) => day(offset).toISOString().slice(0, 10);

async function main() {
  const { db, close } = scriptDb();
  const passwordHash = await hash(PASSWORD, { memoryCost: 19456, timeCost: 2, parallelism: 1, algorithm: 2 });

  // Önceki demo kayıtlarını temizle (yalnızca is_demo = true olanlar)
  const demoUsers = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.isDemo, true));
  const demoBiz = await db.select({ id: s.businesses.id }).from(s.businesses).where(eq(s.businesses.isDemo, true));
  const demoCouples = await db.select({ id: s.couples.id }).from(s.couples).where(eq(s.couples.isDemo, true));
  if (demoBiz.length) {
    const ids = demoBiz.map((b) => b.id);
    await db.delete(s.reviews).where(inArray(s.reviews.businessId, ids));
    await db.delete(s.payments).where(inArray(s.payments.businessId, ids));
    await db.delete(s.reservations).where(inArray(s.reservations.businessId, ids));
    await db.delete(s.bids).where(inArray(s.bids.businessId, ids));
    await db.delete(s.tenders).where(inArray(s.tenders.businessId, ids));
    await db.delete(s.conversations).where(inArray(s.conversations.businessId, ids));
    await db.delete(s.appointments).where(inArray(s.appointments.businessId, ids));
    await db.delete(s.customers).where(inArray(s.customers.businessId, ids));
    await db.delete(s.packages).where(inArray(s.packages.ownerBusinessId, ids));
    await db.delete(s.subscriptions).where(inArray(s.subscriptions.businessId, ids));
    await db.delete(s.businesses).where(inArray(s.businesses.id, ids));
  }
  if (demoCouples.length) await db.delete(s.couples).where(inArray(s.couples.id, demoCouples.map((c) => c.id)));
  if (demoUsers.length) {
    const ids = demoUsers.map((u) => u.id);
    await db.delete(s.auditLogs).where(inArray(s.auditLogs.actorUserId, ids));
    await db.delete(s.users).where(inArray(s.users.id, ids));
  }

  async function user(email: string, first: string, last: string, accountType: "couple" | "business") {
    const [u] = await db.insert(s.users).values({ email: `${email}@${DOMAIN}`, passwordHash, accountType, isDemo: true, emailVerifiedAt: new Date() }).returning();
    await db.insert(s.userProfiles).values({ userId: u.id, firstName: first, lastName: last });
    return u;
  }
  const cat = async (slug: string) => (await db.select().from(s.categories).where(eq(s.categories.slug, slug)))[0];
  const district = async (cityId: number, name: string) => (await db.select().from(s.districts).where(and(eq(s.districts.cityId, cityId), eq(s.districts.name, name))))[0];
  const [freePlan] = await db.select().from(s.subscriptionPlans).where(eq(s.subscriptionPlans.key, "ucretsiz"));

  // ───── İşletmeler ─────
  const BIZ = [
    { key: "salon", name: "Demo Kristal Davet Salonu", cat: "dugun-salonlari", city: 34, dist: "Kadıköy", owner: ["Murat", "Demir"], price: 850, unit: "kisi" },
    { key: "gelinlik", name: "Demo Beyaz Rüya Gelinlik", cat: "gelinlik", city: 34, dist: "Şişli", owner: ["Selin", "Arslan"], price: 25000, unit: "adet" },
    { key: "foto", name: "Demo Işık Fotoğraf Stüdyosu", cat: "fotografci", city: 35, dist: "Konak", owner: ["Can", "Yıldız"], price: 30000, unit: "paket" },
    { key: "org", name: "Demo Fethiye Kır Düğünü Organizasyon", cat: "kir-dugunu", city: 48, dist: "Fethiye", owner: ["Deniz", "Kaya"], price: 1200, unit: "kisi", capacity: 400 },
    { key: "kuyumcu", name: "Demo Altın Halka Kuyumculuk", cat: "alyans", city: 6, dist: "Çankaya", owner: ["Ayşe", "Çelik"] },
  ] as { key: string; name: string; cat: string; city: number; dist: string; owner: string[]; price?: number; unit?: string; capacity?: number }[];
  const created: Record<string, { id: string; ownerId: string }> = {};
  for (const b of BIZ) {
    const category = (await cat(b.cat)) ?? (await db.select().from(s.categories).where(sql`${s.categories.parentId} is not null`).limit(1))[0];
    const d = await district(b.city, b.dist);
    const u = await user(`${b.key}`, b.owner[0], b.owner[1], "business");
    const [row] = await db
      .insert(s.businesses)
      .values({
        legalName: `${b.name} Ltd. Şti.`,
        displayName: b.name,
        slug: `demo-${b.key}`,
        contactName: `${b.owner[0]} ${b.owner[1]}`,
        taxOffice: "Demo",
        taxNumber: "0000000000",
        phone: "0000 000 00 00",
        email: `${b.key}@${DOMAIN}`,
        cityId: b.city,
        districtId: d.id,
        address: "Demo adres – gerçek bir işletme değildir.",
        description: "Bu bir DEMO işletmedir. Sistemin nasıl çalıştığını göstermek için oluşturulmuştur; gerçek bir firma değildir.",
        priceFrom: b.price ? TL(b.price) : null,
        priceUnit: b.unit ?? null,
        capacity: b.capacity ?? null,
        primaryCategoryId: category.id,
        status: "approved",
        verifiedAt: new Date(),
        isDemo: true,
        createdBy: u.id,
      })
      .returning();
    await db.insert(s.businessMembers).values({ businessId: row.id, userId: u.id, role: "owner" });
    await db.insert(s.businessCategories).values({ businessId: row.id, categoryId: category.id }).onConflictDoNothing();
    await db.insert(s.serviceAreas).values({ businessId: row.id, cityId: b.city, districtId: null }).onConflictDoNothing();
    if (freePlan) await db.insert(s.subscriptions).values({ planId: freePlan.id, businessId: row.id });
    created[b.key] = { id: row.id, ownerId: u.id };
  }

  // Salon işletmesi için operasyon verileri
  const salon = created.salon;
  const [hall] = await db.insert(s.bookableResources).values({ businessId: salon.id, kind: "hall", name: "Kristal Salon", capacity: 600, bufferHours: 2 }).returning();
  await db.insert(s.bookableResources).values({ businessId: salon.id, kind: "hall", name: "Bahçe Alanı", capacity: 300, bufferHours: 2 });
  const customers = await db
    .insert(s.customers)
    .values([
      { businessId: salon.id, fullName: "Demo Zeynep Aydın", partnerName: "Emre Aydın", phone: "0000", eventDate: day(45, 20), stage: "won", source: "manual" },
      { businessId: salon.id, fullName: "Demo Buse Koç", partnerName: "Kerem Koç", phone: "0000", eventDate: day(80, 20), stage: "offer", source: "manual" },
      { businessId: salon.id, fullName: "Demo Ece Şahin", partnerName: "Mert Şahin", eventDate: day(120, 20), stage: "lead", source: "dugunos" },
      { businessId: salon.id, fullName: "Demo İrem Polat", partnerName: "Onur Polat", eventDate: day(-20, 20), stage: "completed", source: "referral" },
    ])
    .returning();
  const [r1] = await db
    .insert(s.reservations)
    .values({ businessId: salon.id, resourceId: hall.id, customerId: customers[0].id, title: "Zeynep & Emre Düğünü", startsAt: day(45, 19), endsAt: day(45, 25), guestCount: 450, totalAmount: TL(420000), status: "confirmed", confirmedByBusinessAt: new Date() })
    .returning();
  const [r2] = await db
    .insert(s.reservations)
    .values({ businessId: salon.id, resourceId: hall.id, customerId: customers[3].id, title: "İrem & Onur Düğünü", startsAt: day(-20, 19), endsAt: day(-20, 25), guestCount: 380, totalAmount: TL(360000), status: "completed" })
    .returning();
  await db.insert(s.reservations).values({ businessId: salon.id, resourceId: hall.id, customerId: customers[1].id, title: "Buse & Kerem (opsiyon)", startsAt: day(80, 19), endsAt: day(80, 25), guestCount: 300, totalAmount: TL(310000), status: "pending" });
  await db.insert(s.appointments).values([
    { businessId: salon.id, customerId: customers[1].id, kind: "tasting", title: "Menü tadımı – Buse & Kerem", startsAt: day(0, 15) },
    { businessId: salon.id, customerId: customers[2].id, kind: "meeting", title: "Salon gezisi – Ece & Mert", startsAt: day(2, 11) },
  ]);
  await db.insert(s.payments).values([
    { businessId: salon.id, reservationId: r1.id, kind: "deposit", amount: TL(100000), method: "transfer", paidAt: day(-60), payerLabel: "Zeynep Aydın", recordedBy: salon.ownerId },
    { businessId: salon.id, reservationId: r2.id, kind: "deposit", amount: TL(90000), method: "transfer", paidAt: day(-110), recordedBy: salon.ownerId },
    { businessId: salon.id, reservationId: r2.id, kind: "installment", amount: TL(130000), method: "card", paidAt: day(-50), recordedBy: salon.ownerId },
    { businessId: salon.id, reservationId: r2.id, kind: "full", amount: TL(140000), method: "transfer", paidAt: day(-21), recordedBy: salon.ownerId },
    { businessId: salon.id, reservationId: r1.id, kind: "installment", amount: TL(60000), method: "card", paidAt: day(-3), recordedBy: salon.ownerId },
  ]);
  await db.insert(s.businessTasks).values([
    { businessId: salon.id, title: "Zeynep & Emre için masa planını kesinleştir", dueAt: day(3, 10), createdBy: salon.ownerId },
    { businessId: salon.id, title: "Bahçe alanı ışıklandırma bakımı", dueAt: day(1, 14), createdBy: salon.ownerId },
    { businessId: salon.id, title: "Ocak ayı fiyat listesini güncelle", dueAt: day(7, 9), createdBy: salon.ownerId },
  ]);
  // Örnek paketler (ana sayfa "Özel Seçimler")
  const pk = [
    { name: "Ekonomik Düğün Paketi", tier: "ekonomik", description: "Salon, temel menü ve standart dekor.", amount: 180000 },
    { name: "Premium Düğün Paketi", tier: "premium", description: "Salon, zengin menü, fotoğraf ve DJ.", amount: 320000 },
    { name: "Lüks Düğün Paketi", tier: "luks", description: "Salon, özel menü, canlı müzik ve tam organizasyon.", amount: 520000 },
  ];
  for (const [i, p] of pk.entries()) {
    const [row] = await db.insert(s.packages).values({ ownerBusinessId: salon.id, name: p.name, tier: p.tier, description: p.description, status: "active", isDemo: true }).returning();
    await db.insert(s.packageItems).values({ packageId: row.id, providerBusinessId: salon.id, description: p.description, amount: TL(p.amount), sortOrder: i });
  }

  // ───── Çift ─────
  const elif = await user("elif", "Elif", "Yılmaz", "couple");
  const ahmet = await user("ahmet", "Ahmet", "Kaya", "couple");
  const [couple] = await db.insert(s.couples).values({ displayName: "Elif & Ahmet", createdBy: elif.id, isDemo: true }).returning();
  await db.insert(s.coupleMembers).values([
    { coupleId: couple.id, userId: elif.id, role: "partner", relationLabel: "gelin" },
    { coupleId: couple.id, userId: ahmet.id, role: "partner", relationLabel: "damat" },
  ]);
  // Değerlendirme akışını denemek için: tamamlanmış ve çiftin onayladığı bir hizmet (yorum YAZILMAMIŞ),
  // bir de salonun çifte gönderdiği onay daveti. Demo ortamında sahte yorum üretilmez.
  await db.insert(s.reservations).values([
    { businessId: created.gelinlik.id, coupleId: couple.id, title: "Demo nişanlık dikimi ve provası", startsAt: day(-14, 14), endsAt: day(-14, 16), totalAmount: TL(45000), status: "completed", confirmedByBusinessAt: day(-40), confirmedByCoupleAt: day(-39) },
    { businessId: created.salon.id, title: "Demo Elif & Ahmet nişan yemeği", startsAt: day(30, 19), endsAt: day(30, 23), guestCount: 120, totalAmount: TL(150000), status: "confirmed", inviteEmail: elif.email.toLowerCase(), inviteSentAt: new Date() },
  ]);
  const fethiye = await district(48, "Fethiye");
  const weddingDate = isoDay(150);
  const [project] = await db
    .insert(s.weddingProjects)
    .values({ coupleId: couple.id, weddingDate, weddingTime: "19:30", cityId: 48, districtId: fethiye.id, guestCount: 300, concept: "kir", needsAnalysis: { needs: ["salon", "gelinlik", "fotograf", "organizasyon"] }, onboardingCompletedAt: new Date() })
    .returning();
  const total = TL(1_000_000);
  const [budget] = await db.insert(s.weddingBudgets).values({ projectId: project.id, totalAmount: total }).returning();
  const items = await db.insert(s.budgetItems).values(splitBudget(total).map((x, i) => ({ budgetId: budget.id, key: x.key, name: x.name, allocatedAmount: x.amount, sortOrder: i }))).returning();
  const tasks = buildTasks(weddingDate, ["salon", "gelinlik", "fotograf", "organizasyon"]);
  const insertedTasks = await db.insert(s.weddingTasks).values(tasks.map((t) => ({ ...t, projectId: project.id, ownerUserId: elif.id }))).returning();
  for (const t of insertedTasks.slice(0, Math.floor(insertedTasks.length / 3))) await db.update(s.weddingTasks).set({ status: "done", completedAt: new Date() }).where(eq(s.weddingTasks.id, t.id));
  const item = (key: string) => items.find((i) => i.key === key) ?? items[0];
  const [e1] = await db
    .insert(s.expenses)
    .values({ projectId: project.id, budgetItemId: item("salon").id, title: "Kır düğünü mekânı", vendorName: "Demo Fethiye Kır Düğünü", status: "contracted", plannedAmount: TL(280000), contractAmount: TL(275000), depositAmount: TL(60000), ownerUserId: elif.id, sourceType: "manual" })
    .returning();
  await db.insert(s.expenses).values([
    { projectId: project.id, budgetItemId: item("gelinlik_damatlik").id, title: "Gelinlik", vendorName: "Demo Beyaz Rüya", status: "planned", plannedAmount: TL(65000), ownerUserId: elif.id, sourceType: "manual" },
    { projectId: project.id, budgetItemId: item("foto_video").id, title: "Düğün fotoğrafı ve klip", status: "planned", plannedAmount: TL(45000), ownerUserId: ahmet.id, sourceType: "manual" },
  ]);
  await db.insert(s.payments).values({ projectId: project.id, expenseId: e1.id, kind: "deposit", amount: TL(60000), method: "transfer", paidAt: day(-10), payerUserId: elif.id, recordedBy: elif.id });
  await db.insert(s.guests).values([
    { projectId: project.id, fullName: "Demo Hatice Yılmaz", side: "gelin", groupName: "Aile", partySize: 2, rsvpStatus: "yes" },
    { projectId: project.id, fullName: "Demo Mehmet Kaya", side: "damat", groupName: "Aile", partySize: 4, rsvpStatus: "yes" },
    { projectId: project.id, fullName: "Demo Ofis Arkadaşları", side: "ortak", groupName: "İş", partySize: 12, rsvpStatus: "pending" },
    { projectId: project.id, fullName: "Demo Zehra Demir", side: "gelin", groupName: "Arkadaşlar", partySize: 2, rsvpStatus: "maybe", attendingCount: 1, rsvpSource: "guest", rsvpAt: day(-2), rsvpMessage: "İzin alabilirsem geleceğim!", mealPreference: "Vejetaryen" },
  ]);
  // Demo düğün sitesi (yalnızca demo ortamında; adres "demo-" ile başlar)
  await db.insert(s.invitations).values({
    projectId: project.id,
    slug: "demo-elif-ahmet",
    title: "Elif & Ahmet",
    message: "Hayatımızın en özel gününde sizi de aramızda görmekten mutluluk duyarız.",
    venueName: "Demo Fethiye Kır Düğünü",
    venueAddress: "Fethiye, Muğla (demo adres)",
    programme: [{ time: "19:00", label: "Karşılama" }, { time: "20:00", label: "Nikâh töreni" }, { time: "20:30", label: "Yemek ve eğlence" }],
    showDetailsPublicly: false,
    isPublic: true,
    publishedAt: new Date(),
  });

  console.log(`✓ Demo verileri yüklendi (${APP_ENV}).`);
  console.log(`  Çift: elif@${DOMAIN} / ahmet@${DOMAIN}`);
  console.log(`  İşletme: salon@${DOMAIN} (ve gelinlik, foto, org, kuyumcu)`);
  console.log(`  Şifre: ${process.env.DEMO_PASSWORD ? "(DEMO_PASSWORD)" : PASSWORD}`);
  await close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
