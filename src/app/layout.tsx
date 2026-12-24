import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/site/cookie-consent";
import { VisitTracker } from "@/components/site/visit-tracker";
import { NativeBridge } from "@/components/native/native-bridge";
import { NavProgress } from "@/components/ui/nav-progress";
import { BRAND } from "@/lib/brand";
import { NATIVE_APP_SCRIPT } from "@/lib/native-app";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"], display: "swap" });
// Playfair yalnızca çiftlerin düğün sitesi temalarında (font-serif) kullanılır.
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin", "latin-ext"], display: "swap", weight: ["500", "600", "700"], style: ["normal", "italic"], preload: false });
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin", "latin-ext"], display: "swap", weight: ["500", "600", "700"], style: ["normal"] });
// İtalik yalnızca ana sayfa tanıtımındaki vurgu satırında kullanılır: önceden yüklenmez (ilk açılışta 6 font dosyası az iner).
const poppinsItalic = Poppins({ variable: "--font-poppins-italic", subsets: ["latin", "latin-ext"], display: "swap", weight: ["600"], style: ["italic"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL ?? "https://dugunos.com"),
  title: { default: "DüğünOS — Evliliğin akıllı hali.", template: "%s | DüğünOS" },
  description:
    "Planlamadan alışverişe, organizasyondan ev kurmaya kadar evliliğe dair her şey DüğünOS'ta. Çiftler ve işletmeler için yapay zekâ destekli evlilik platformu.",
  applicationName: "DüğünOS",
  appleWebApp: { capable: true, title: "DüğünOS", statusBarStyle: "default" },
  openGraph: { siteName: "DüğünOS", locale: "tr_TR", type: "website", images: [{ url: BRAND.assets.ogImage, width: 1200, height: 630, alt: "DüğünOS — Evliliğin akıllı hali." }] },
  twitter: { card: "summary_large_image", images: [BRAND.assets.ogImage] },
};

export const viewport: Viewport = { themeColor: BRAND.colors.pink };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${inter.variable} ${poppins.variable} ${poppinsItalic.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: NATIVE_APP_SCRIPT }} />
        <NavProgress />
        {children}
        <CookieConsent />
        <VisitTracker />
        <NativeBridge />
      </body>
    </html>
  );
}
