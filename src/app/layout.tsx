import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/site/cookie-consent";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"], display: "swap" });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "latin-ext"], display: "swap", weight: ["500", "600", "700"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL ?? "https://dugunos.com"),
  title: { default: "DüğünOS — Evliliğin akıllı hali.", template: "%s | DüğünOS" },
  description:
    "Planlamadan alışverişe, organizasyondan ev kurmaya kadar evliliğe dair her şey DüğünOS'ta. Çiftler ve işletmeler için yapay zekâ destekli evlilik platformu.",
  applicationName: "DüğünOS",
  appleWebApp: { capable: true, title: "DüğünOS", statusBarStyle: "default" },
  openGraph: { siteName: "DüğünOS", locale: "tr_TR", type: "website" },
};

export const viewport: Viewport = { themeColor: "#A82D60" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}
