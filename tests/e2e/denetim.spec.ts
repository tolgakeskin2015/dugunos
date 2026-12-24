import { expect, test, type Page } from "@playwright/test";
import { acceptCookies, login, registerCouple, unique } from "./helpers";

/**
 * Uçtan uca denetim (2026-12): bir çiftin üyelik öncesi plandan rezervasyona kadar tüm yolculuğu ve
 * işletmenin aynı talebi panelinden yanıtlaması. Demo verisi (npm run db:seed:demo) gerekir:
 * işletme salon@demo.dugunos.local, profil /firma/demo-salon.
 */
const DEMO_PASS = "DemoSifre2026!";
const SALON = "salon@demo.dugunos.local";

async function noServerError(p: Page, path: string) {
  const r = await p.goto(path);
  expect(r?.status(), path).toBeLessThan(400);
  await expect(p.locator("body")).not.toContainText("Bir şeyler ters gitti");
}

test.describe.configure({ mode: "serial" });
test.setTimeout(180_000);
test.use({ actionTimeout: 10_000, navigationTimeout: 20_000 });

test("üyelik öncesi oluşturulan düğün planı kayıttan sonra eksiksiz aktarılır", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext();
  await acceptCookies(ctx, baseURL!);
  const p = await ctx.newPage();
  const plan = "tarih=2028-09-16&il=48&misafir=250&butce=900000&hizmet=salon&hizmet=fotograf&hizmet=gelinlik&konsept=K%C4%B1r%20d%C3%BC%C4%9F%C3%BCn%C3%BC";
  await p.goto(`/dugun-planla?${plan}`);
  await expect(p.getByRole("heading", { level: 1 })).toBeVisible();
  await p.getByRole("link", { name: /Planımı ücretsiz kaydet/ }).first().click();
  await p.waitForURL(/\/kayit\/cift/);
  const email = unique("plan");
  await p.fill("[name=firstName]", "Zeynep");
  await p.fill("[name=lastName]", "Test");
  await p.fill("[name=email]", email);
  await p.fill("[name=password]", "GucluSifre123!");
  await p.check("[name=kvkk]");
  await p.check("[name=terms]");
  await p.click("button[type=submit]");
  await p.waitForURL(/\/panel\/baslangic/);
  console.log("ADIM: Planlayıcıda girilen her değer ihtiyaç analizine hazır gelir");
  // Planlayıcıda girilen her değer ihtiyaç analizine hazır gelir
  await expect(p.locator("[name=weddingDate]")).toHaveValue("2028-09-16");
  await expect(p.locator("[name=guestCount]")).toHaveValue("250");
  await expect(p.locator("[name=totalBudget]")).toHaveValue("900.000");
  await expect(p.locator("[name=cityId]")).toHaveValue("48");
  await expect(p.locator("[name=concept]")).toHaveValue("Kır düğünü");
  const checked = await p.locator("[name=needs]:checked").evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value).sort());
  expect(checked).toEqual(["fotograf", "gelinlik", "salon"]);
  await p.locator("[name=districtId] option", { hasText: "Fethiye" }).waitFor({ state: "attached" });
  await p.selectOption("[name=districtId]", { label: "Fethiye" });
  await p.fill("[name=partnerName]", "Kerem");
  await p.click("button[type=submit]");
  await p.waitForURL(/\/panel(\?|$)/, { waitUntil: "commit" });
  await expect(p.getByText("16 Eylül 2028").first()).toBeVisible();
  console.log("ADIM: Bütçe kalemleri seçilen hizmetlere göre oluştu");
  // Bütçe kalemleri seçilen hizmetlere göre oluştu
  await p.goto("/panel/butce");
  await expect(p.getByText(/900\.000/).first()).toBeVisible();
  await ctx.close();
});

test("çift paneli: bütçe-ödeme, misafir, düğün sitesi, masa planı, düğün günü, yazdırma, favori, karşılaştırma", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext();
  await acceptCookies(ctx, baseURL!);
  const p = await ctx.newPage();
  const errors: string[] = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await registerCouple(p, unique("cift"), "Elif");
  await p.waitForURL(/\/panel\/baslangic/);
  await p.fill("[name=partnerName]", "Ahmet");
  await p.selectOption("[name=cityId]", "34");
  await p.locator("[name=districtId] option", { hasText: "Kadıköy" }).waitFor({ state: "attached" });
  await p.selectOption("[name=districtId]", { label: "Kadıköy" });
  await p.fill("[name=weddingDate]", "2028-06-17");
  await p.fill("[name=totalBudget]", "750.000");
  await p.fill("[name=guestCount]", "200");
  await p.click("button[type=submit]");
  await p.waitForURL(/\/panel(\?|$)/, { waitUntil: "commit" });

  console.log("ADIM: Bütçe: harcama + ödeme → ödemeler sayfasında görünür");
  // Bütçe: harcama + ödeme → ödemeler sayfasında görünür
  await p.goto("/panel/butce");
  const exp = p.locator("form", { has: p.locator("[name=plannedAmount]") }).first();
  await exp.locator("[name=title]").fill("Fotoğrafçı kaparosu");
  await exp.locator("[name=budgetItemId]").selectOption({ index: 1 });
  await exp.locator("[name=plannedAmount]").fill("40.000");
  await exp.locator("button[type=submit]").click();
  await expect(p.getByText("Harcama eklendi")).toBeVisible();
  await p.getByText("Ödeme kaydet").first().click();
  const pay = p.locator("form", { has: p.locator("[name=expenseId]") }).first();
  await pay.locator("[name=amount]").fill("10.000");
  await pay.locator("button[type=submit]").click();
  await expect(p.getByText(/10\.000/).first()).toBeVisible();
  await noServerError(p, "/panel/odemeler");
  await expect(p.getByText("Fotoğrafçı kaparosu").first()).toBeVisible();

  console.log("ADIM: Misafir listesi");
  // Misafir listesi
  await p.goto("/panel/misafirler");
  const g = p.locator("form", { has: p.locator("[name=fullName]") }).first();
  await g.locator("[name=fullName]").fill("Ayşe Yılmaz");
  await g.locator("[name=partySize]").fill("2");
  await g.locator("button[type=submit]").click();
  await expect(p.getByText("Ayşe Yılmaz").first()).toBeVisible();

  console.log("ADIM: Düğün sitesi (dijital davetiye + LCV) kaydedilir ve yayımlanır");
  // Düğün sitesi (dijital davetiye + LCV) kaydedilir ve yayımlanır
  await p.goto("/panel/dugun-sitesi");
  const site = p.locator("form", { has: p.locator("[name=slug]") }).first();
  const slug = `e2e-${Date.now()}`;
  await site.locator("[name=slug]").fill(slug);
  await site.locator("[name=title]").fill("Elif & Ahmet");
  await site.locator("button[type=submit]").click();
  await expect(p.getByText(/kaydedildi/i).first()).toBeVisible();
  const publish = p.locator("form", { has: p.locator("input[name=publish]") }).first();
  if (await publish.count()) await publish.locator("button").first().click();
  await p.waitForTimeout(800);
  const pub = await ctx.newPage();
  const site200 = await pub.goto(`/dugun/${slug}`);
  expect(site200?.status()).toBeLessThan(400);
  await expect(pub.getByText("Elif & Ahmet").first()).toBeVisible();
  await pub.close();

  console.log("ADIM: Masa ve oturma planı");
  // Masa ve oturma planı
  await p.goto("/panel/salon-tasarimi");
  const t = p.locator("form", { has: p.locator("[name=shape]") }).first();
  await t.locator("[name=capacity]").fill("10");
  await t.locator("[name=count]").fill("2");
  await t.locator("button[type=submit]").click();
  await expect(p.locator("option", { hasText: "Masa 2 (10 boş)" }).first()).toBeAttached();

  console.log("ADIM: Düğün günü programı + yazdırma");
  // Düğün günü programı + yazdırma
  await p.goto("/panel/dugun-gunu");
  const prog = p.locator("form", { has: p.locator("[name=startTime]") }).first();
  await prog.locator("[name=startTime]").fill("19:00");
  await prog.locator("[name=title]").fill("Nikâh töreni");
  await prog.locator("button[type=submit]").click();
  await expect(p.getByText("Nikâh töreni").first()).toBeVisible();
  await noServerError(p, "/panel/dugun-gunu-yazdir");
  await expect(p.getByText("Nikâh töreni").first()).toBeVisible();

  console.log("ADIM: Firma arama ve filtreleme → favori → karşılaştırma");
  // Firma arama ve filtreleme → favori → karşılaştırma
  await noServerError(p, "/ara?kategori=dugun-mekanlari&il=34");
  await expect(p.getByText("Demo Kristal Davet Salonu").first()).toBeVisible();
  await noServerError(p, "/ara?kategori=dugun-mekanlari&il=81");
  await expect(p.getByText("Demo Kristal Davet Salonu")).toHaveCount(0);
  await p.goto("/firma/demo-salon");
  await p.getByRole("button", { name: /Favori/ }).first().click();
  await p.waitForTimeout(600);
  await noServerError(p, "/panel/favoriler");
  await expect(p.getByText("Demo Kristal Davet Salonu").first()).toBeVisible();

  console.log("ADIM: Diğer modüller hatasız açılır");
  // Diğer modüller hatasız açılır
  for (const path of ["/panel/planlama", "/panel/bildirimler", "/panel/rezervasyonlar", "/panel/teklifler", "/panel/mesajlar", "/panel/davetiye-tasarla", "/panel/asistan", "/panel/notlar", "/panel/basili-urunler", "/panel/hediye-defteri"])
    await noServerError(p, path);
  expect(errors, errors.join("\n")).toEqual([]);
  await ctx.close();
});

test("teklif → işletme yanıtı → kabul → rezervasyon her iki panelde, mesaj ve bildirim", async ({ browser, baseURL }) => {
  const cctx = await browser.newContext();
  await acceptCookies(cctx, baseURL!);
  const c = await cctx.newPage();
  await registerCouple(c, unique("teklif"), "Merve");
  await c.waitForURL(/\/panel\/baslangic/);
  await c.fill("[name=partnerName]", "Burak");
  await c.selectOption("[name=cityId]", "34");
  await c.locator("[name=districtId] option", { hasText: "Kadıköy" }).waitFor({ state: "attached" });
  await c.selectOption("[name=districtId]", { label: "Kadıköy" });
  await c.fill("[name=weddingDate]", "2028-07-22");
  await c.fill("[name=guestCount]", "180");
  await c.click("button[type=submit]");
  await c.waitForURL(/\/panel(\?|$)/, { waitUntil: "commit" });

  console.log("ADIM: Firma profilinden doğrudan teklif isteği");
  // Firma profilinden doğrudan teklif isteği
  await c.goto("/firma/demo-salon#teklif-al");
  const note = `E2E denetim talebi ${Date.now()} kır temalı akşam düğünü`;
  const rf = c.locator("#teklif-al form");
  await rf.locator("[name=notes]").fill(note);
  await rf.locator("button[type=submit]").click();
  await expect(c.getByText(/gönderildi|iletildi/i).first()).toBeVisible();

  console.log("ADIM: İşletme talebi görür ve teklif verir");
  // İşletme talebi görür ve teklif verir
  const bctx = await browser.newContext();
  await acceptCookies(bctx, baseURL!);
  const b = await bctx.newPage();
  await login(b, SALON, DEMO_PASS);
  await b.waitForURL(/\/isletme/);
  await b.goto("/isletme/teklifler");
  await b.locator('a[href^="/isletme/teklifler/"]', { hasText: "22 Temmuz 2028" }).first().click();
  await b.waitForURL(/\/isletme\/teklifler\/.+/);
  // Akıllı taslak işletmenin fiyatından kalemleri ve mesajı doldurur; işletme kalemlerle gönderir
  const bid = b.locator("form", { has: b.locator("[name=tenderId]") }).filter({ has: b.locator("[name=price_0]") }).first();
  await expect(bid.locator("[name=price_0]")).not.toHaveValue("");
  await bid.locator("[name=total]").fill("");
  await bid.getByRole("button", { name: "Teklifi gönder" }).click();
  await expect(b.getByText("Teklifiniz çifte iletildi.")).toBeVisible();

  console.log("ADIM: Bildirim: çifte yeni teklif bildirimi düşer");
  // Bildirim: çifte yeni teklif bildirimi düşer
  await c.goto("/panel/bildirimler");
  await expect(c.getByText(/teklif/i).first()).toBeVisible();

  console.log("ADIM: Çift teklifi kabul eder → rezervasyon her iki tarafta");
  // Çift teklifi kabul eder → rezervasyon her iki tarafta
  await c.goto("/panel/teklifler");
  await c.locator('a[href^="/panel/teklifler/"]').first().click();
  await c.waitForURL(/\/panel\/teklifler\/.+/);
  await expect(c.getByText("Demo Kristal Davet Salonu").first()).toBeVisible();
  await c.getByText("Teklifi kabul et", { exact: true }).first().click();
  await c.getByRole("button", { name: "Evet, kabul ediyorum" }).first().click();
  await expect(c.getByText("Teklifi kabul ettiniz.").first()).toBeVisible();
  await c.waitForLoadState("networkidle");
  await c.goto("/panel/rezervasyonlar");
  await expect(c.getByText("Demo Kristal Davet Salonu").first()).toBeVisible();
  await b.goto("/isletme/takvim?ay=2028-07");
  await expect(b.getByText(/Merve|Burak/).first()).toBeVisible();

  console.log("ADIM: Mesajlaşma: çift yazar, işletme görür");
  // Mesajlaşma: çift yazar, işletme görür
  await c.goto("/panel/teklifler");
  await c.locator('a[href^="/panel/teklifler/"]').first().click();
  await c.waitForURL(/\/panel\/teklifler\/.+/);
  const box = c.locator("textarea[name=body]").first();
  await box.fill("Merhaba, menü tadımı için randevu alabilir miyiz?");
  await box.locator("xpath=ancestor::form").locator("button[type=submit]").click();
  await expect(c.getByText("menü tadımı için randevu").first()).toBeVisible();
  await noServerError(c, "/panel/mesajlar");
  await expect(c.getByText("Demo Kristal Davet Salonu").first()).toBeVisible();
  await b.goto("/isletme/mesajlar");
  await b.locator('a[href*="#mesajlar"]').first().click();
  await expect(b.getByText("menü tadımı için randevu").first()).toBeVisible();
  await cctx.close();
  await bctx.close();
});

test("işletme paneli: galeri, video, hizmet bölgesi ve tüm modüller; profil satış sayfası", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext();
  await acceptCookies(ctx, baseURL!);
  const b = await ctx.newPage();
  const errors: string[] = [];
  b.on("pageerror", (e) => errors.push(e.message));
  await login(b, SALON, DEMO_PASS);
  await b.waitForURL(/\/isletme/);
  for (const path of ["/isletme", "/isletme/takvim", "/isletme/teklifler", "/isletme/musteriler", "/isletme/finans", "/isletme/urunler", "/isletme/raporlar", "/isletme/is-ortaklari", "/isletme/belgeler", "/isletme/yorumlar", "/isletme/mesajlar", "/isletme/bildirimler", "/isletme/personel", "/isletme/stok", "/isletme/pazarlama", "/isletme/operasyon"])
    await noServerError(b, path);

  await b.goto("/isletme/ayarlar#videolar");
  const vf = b.locator("form", { has: b.locator("[name=videos]") });
  await vf.locator("[name=videos]").fill("https://www.youtube.com/watch?v=dQw4w9WgXcQ | Salon turu");
  await vf.locator("button[type=submit]").click();
  await expect(b.getByText("1 video kaydedildi.")).toBeVisible();

  const af = b.locator("form", { has: b.locator("[name=cityIds]") });
  await af.locator("label", { hasText: "Ankara" }).locator("input").check();
  await af.locator("button[type=submit]").click();
  await expect(b.getByText(/il kaydedildi/)).toBeVisible();

  const pub = await ctx.newPage();
  await pub.goto("/firma/demo-salon?tarih=2030-05-18#musaitlik");
  await expect(pub.locator("#videolar iframe")).toHaveCount(1);
  await expect(pub.getByText(/müsait görünüyor|dolu görünüyor/)).toBeVisible();
  await expect(pub.getByText("Ankara").first()).toBeVisible();
  expect(errors, errors.join("\n")).toEqual([]);
  await ctx.close();
});
