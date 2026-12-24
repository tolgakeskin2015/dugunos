import { expect, test } from "@playwright/test";
import { acceptCookies, login, registerCouple, unique } from "./helpers";

/** Senaryo 1–3: çift kaydı, ihtiyaç analizi, eş daveti ve ortak bütçe. */
test("çift kaydolur, planını oluşturur, eşini davet eder; eş aynı planı görür", async ({ browser, baseURL }) => {
  const elif = unique("elif");
  const ahmet = unique("ahmet");

  const ctxA = await browser.newContext();
  await acceptCookies(ctxA, baseURL!);
  const a = await ctxA.newPage();
  await registerCouple(a, elif, "Elif");
  await a.waitForURL(/\/panel\/baslangic/);
  await a.fill("[name=partnerName]", "Ahmet");
  await a.selectOption("[name=cityId]", "48");
  await a.locator("[name=districtId] option", { hasText: "Fethiye" }).waitFor({ state: "attached" });
  await a.selectOption("[name=districtId]", { label: "Fethiye" });
  await a.fill("[name=weddingDate]", "2027-06-20");
  await a.fill("[name=totalBudget]", "1.000.000");
  await a.fill("[name=guestCount]", "300");
  await a.getByRole("button", { name: "Planımı Oluştur" }).click();
  await a.waitForURL(/\/panel(\?|$)/, { waitUntil: "commit" });
  await expect(a.getByRole("heading", { name: /Merhaba/ })).toBeVisible();
  await expect(a.getByText("Bütçe Takibi")).toBeVisible();

  // Eş daveti
  await a.goto("/panel/ayarlar");
  const inviteForm = a.locator("form", { has: a.locator("input[name=role][value=partner]") });
  await inviteForm.locator("[name=email]").fill(ahmet);
  await inviteForm.locator("button[type=submit]").click();
  const link = await a.locator("input[readonly]").first().inputValue();
  expect(link).toContain("/davet/");

  // Eş kendi hesabını açar ve daveti kabul eder
  const ctxB = await browser.newContext();
  await acceptCookies(ctxB, baseURL!);
  const b = await ctxB.newPage();
  await registerCouple(b, ahmet, "Ahmet");
  await b.waitForURL(/\/panel/);
  await b.goto(new URL(link).pathname);
  await b.getByRole("button", { name: /Kabul/ }).click();
  await b.waitForURL(/\/panel(\?|$)/, { waitUntil: "commit" });
  await expect(b.getByText("20 Haziran 2027")).toBeVisible();

  // Eşin eklediği harcama diğer eşin bütçesine yansır
  await b.goto("/panel/butce");
  const exp = b.locator("form", { has: b.locator("[name=plannedAmount]") }).first();
  await exp.locator("[name=title]").fill("Kır düğünü mekânı");
  await exp.locator("[name=budgetItemId]").selectOption({ index: 1 });
  await exp.locator("[name=plannedAmount]").fill("250.000");
  await exp.locator("button[type=submit]").click();
  await expect(b.getByText("Harcama eklendi")).toBeVisible();
  await a.goto("/panel/butce");
  await expect(a.getByText("Kır düğünü mekânı")).toBeVisible();
  await ctxA.close();
  await ctxB.close();
});

test("yanlış şifre ile giriş yapılamaz", async ({ page, baseURL }) => {
  await acceptCookies(page.context(), baseURL!);
  await login(page, unique("yok"), "YanlisSifre123");
  await expect(page.getByText(/E-posta veya şifre hatalı/)).toBeVisible();
  await expect(page).toHaveURL(/\/giris/);
});

/** Gerileme: il/ilçe boşken ilçe alanı formda hiç gelmiyor ve plan sessizce oluşturulamıyordu. */
test("yalnızca eş adıyla plan oluşur; güncelleme formu kayıtlı bilgilerle açılır", async ({ page, baseURL }) => {
  await acceptCookies(page.context(), baseURL!);
  await registerCouple(page, unique("sade"), "Zeynep");
  await page.waitForURL(/\/panel\/baslangic/);
  await page.fill("[name=partnerName]", "Can");
  await page.getByRole("button", { name: "Planımı Oluştur" }).click();
  await page.waitForURL(/\/panel(\?|$)/, { waitUntil: "commit" });
  await page.goto("/panel/baslangic");
  await expect(page.locator("[name=partnerName]")).toHaveValue("Can");
  await page.selectOption("[name=cityId]", "34");
  await page.fill("[name=guestCount]", "120");
  await page.getByRole("button", { name: "Değişiklikleri Kaydet" }).click();
  await page.waitForURL(/\/panel\/ayarlar/, { waitUntil: "commit" });
  await expect(page.locator("#plan")).toContainText("İstanbul");
});
