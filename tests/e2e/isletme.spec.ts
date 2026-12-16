import { expect, test } from "@playwright/test";
import path from "node:path";
import { acceptCookies, login, unique } from "./helpers";

const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD;

/** İşletme kaydı → yönetici onayı → pazaryerinde görünürlük; rezervasyon çakışması. */
test("işletme kaydolur, yönetici onaylar, işletme il/ilçe sayfasında listelenir", async ({ browser, baseURL }) => {
  test.skip(!ADMIN_EMAIL || !ADMIN_PASSWORD, "E2E_ADMIN_EMAIL/E2E_ADMIN_PASSWORD tanımlı değil");
  const email = unique("salon");
  const name = `E2E Salon ${Date.now()}`;
  const ctx = await browser.newContext();
  await acceptCookies(ctx, baseURL!);
  const p = await ctx.newPage();
  await p.goto("/kayit/isletme");
  for (const [k, v] of Object.entries({ firstName: "Murat", lastName: "Demir", email, password: "GucluSifre123!", phone: "05321234567", businessEmail: email, legalName: `${name} Ltd. Şti.`, displayName: name, taxOffice: "Kadıköy", taxNumber: "1234567890", address: "Caferağa Mah. Moda Cad. No:10 Kadıköy" }))
    await p.fill(`[name=${k}]`, v);
  const catValue = await p.locator("[name=categoryId] option", { hasText: "Düğün salonu" }).first().getAttribute("value");
  await p.selectOption("[name=categoryId]", catValue!);
  await p.selectOption("[name=cityId]", "34");
  await p.locator("[name=districtId] option", { hasText: "Kadıköy" }).waitFor({ state: "attached" });
  await p.selectOption("[name=districtId]", { label: "Kadıköy" });
  await p.setInputFiles("[name=licenses]", path.join(__dirname, "fixtures", "belge.png"));
  await p.check("[name=kvkk]");
  await p.check("[name=terms]");
  await p.click("button[type=submit]");
  await p.waitForURL(/\/isletme(\?|$)/);
  await expect(p.getByText("Başvurunuz inceleniyor")).toBeVisible();

  // Onaysız işletme pazaryerinde görünmez
  const pub = await ctx.newPage();
  await pub.goto("/istanbul/kadikoy/dugun-salonlari");
  await expect(pub.getByText(name)).toHaveCount(0);

  // Rezervasyon çakışması (Senaryo 17)
  await p.goto("/isletme/takvim");
  const res = p.locator("form", { has: p.locator("[name=bufferHours]") });
  await res.locator("[name=name]").fill("Kristal Salon");
  await res.locator("button[type=submit]").click();
  await expect(p.getByText("Kaynak eklendi")).toBeVisible();
  const make = async (title: string) => {
    const f = p.locator("#yeni form");
    await f.locator("[name=title]").fill(title);
    await f.locator("[name=resourceId]").selectOption({ label: "Kristal Salon" });
    await f.locator("[name=date]").fill("2027-06-20");
    await f.locator("[name=start]").fill("19:00");
    await f.locator("[name=end]").fill("23:00");
    await f.locator("button[type=submit]").click();
  };
  await make("Düğün A");
  await expect(p.getByText("Rezervasyon oluşturuldu")).toBeVisible();
  await make("Düğün B");
  await expect(p.getByText(/çakışıyor/)).toBeVisible();

  // Yönetici onayı
  const adminCtx = await browser.newContext();
  await acceptCookies(adminCtx, baseURL!);
  const adm = await adminCtx.newPage();
  await login(adm, ADMIN_EMAIL!, ADMIN_PASSWORD!);
  await adm.waitForURL(/\/yonetim/);
  await adm.goto("/yonetim/isletme-onaylari");
  const card = adm.locator("div", { has: adm.getByRole("heading", { name }) }).filter({ has: adm.getByRole("button", { name: "Onayla" }) }).last();
  await card.getByRole("button", { name: "Onayla" }).click();
  await expect(adm.getByRole("heading", { name })).toHaveCount(0);

  await pub.goto("/istanbul/kadikoy/dugun-salonlari");
  await expect(pub.getByText(name)).toBeVisible();
  await ctx.close();
  await adminCtx.close();
});
