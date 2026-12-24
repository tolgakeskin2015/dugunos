import type { BrowserContext, Page } from "@playwright/test";

export async function acceptCookies(ctx: BrowserContext, baseURL: string) {
  await ctx.addCookies([{ name: "dos_cookie_pref", value: encodeURIComponent(JSON.stringify({ analytics: false, marketing: false })), url: baseURL }]);
}
export const unique = (p: string) => `${p}${Date.now()}${Math.floor(Math.random() * 1000)}@e2e.test`;

export async function registerCouple(page: Page, email: string, firstName = "Elif") {
  await page.goto("/kayit/cift");
  await page.fill("[name=firstName]", firstName);
  await page.fill("[name=lastName]", "Test");
  await page.fill("[name=email]", email);
  await page.fill("[name=password]", "GucluSifre123!");
  await page.check("[name=kvkk]");
  await page.check("[name=terms]");
  await page.click("button[type=submit]");
}

export async function login(page: Page, email: string, password: string) {
  await page.goto("/giris");
  await page.fill("[name=email]", email);
  await page.fill("[name=password]", password);
  await page.click("button[type=submit]");
}
