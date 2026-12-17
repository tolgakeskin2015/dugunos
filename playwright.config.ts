import { defineConfig, devices } from "@playwright/test";

/**
 * Uçtan uca testler. Varsayılan olarak çalışan bir sunucuya (E2E_BASE_URL) bağlanır.
 * Yönetici senaryosu için E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD gerekir (npm run admin:create ile oluşturulur).
 * Tarayıcı: PLAYWRIGHT_CHROME_PATH verilirse sistemdeki Chrome kullanılır.
 */
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
    locale: "tr-TR",
    timezoneId: "Europe/Istanbul",
    launchOptions: process.env.PLAYWRIGHT_CHROME_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROME_PATH, args: ["--no-sandbox"] } : undefined,
  },
  projects: [
    { name: "masaustu", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } }, testIgnore: /mobil/ },
    { name: "mobil", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 } }, testMatch: /mobil/ },
  ],
});
