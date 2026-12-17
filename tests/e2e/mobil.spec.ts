import { expect, test } from "@playwright/test";
import { acceptCookies } from "./helpers";

/** Senaryo 16: Mobil uyumluluk — yatay taşma olmamalı, menü erişilebilir olmalı. */
for (const url of ["/", "/kategoriler", "/kayit/cift", "/kayit/isletme", "/giris", "/yasal/kvkk-aydinlatma-metni"]) {
  test(`mobilde taşma yok: ${url}`, async ({ page, baseURL }) => {
    await acceptCookies(page.context(), baseURL!);
    await page.goto(url);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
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
