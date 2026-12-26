import { expect, test } from "@playwright/test";
import { acceptCookies } from "./helpers";

/** Senaryo 16: Mobil uyumluluk — yatay taşma olmamalı, menü erişilebilir olmalı. */
// window.innerWidth taşan sayfayla birlikte büyür; ölçü olarak ekranın kendi genişliği kullanılır. 320: küçük telefon ya da büyütülmüş ekran
for (const width of [390, 320])
  for (const url of ["/", "/kategoriler", "/ara", "/kayit/cift", "/kayit/isletme", "/giris", "/yasal/kvkk-aydinlatma-metni"]) {
    test(`mobilde taşma yok: ${url} (${width})`, async ({ page, baseURL }) => {
      await page.setViewportSize({ width, height: 844 });
      await acceptCookies(page.context(), baseURL!);
      await page.goto(url);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    });
  }

test("ana sayfada sahte istatistik ve tescil işareti yok", async ({ page, baseURL }) => {
  await acceptCookies(page.context(), baseURL!);
  await page.goto("/");
  const text = await page.locator("body").innerText();
  expect(text).not.toContain("20.000+");
  expect(text).not.toContain("4.9/5");
  expect(text).not.toContain("®");
});
