/**
 * DüğünOS kurumsal kimliği — JS/TS tarafındaki tek kaynak.
 * CSS tarafındaki karşılıkları src/app/globals.css içindeki @theme değişkenleridir (--color-brand, --color-plum …).
 * Logo ve ikon dosyaları public/brand/ klasöründedir; ayrıntılar docs/KURUMSAL-KIMLIK.md.
 */
export const BRAND = {
  name: "DüğünOS",
  domain: "dugunos.com",
  url: "https://dugunos.com",
  slogan: "Evliliğin akıllı hali.",
  colors: {
    pink: "#FF005E", // Ana pembe — aksiyon butonları
    plum: "#5A005B", // Koyu mürdüm — kurumsal alanlar
    pinkSoft: "#FF5FA3", // Yardımcı pembe
    powder: "#FFE6F1", // Açık pudra — yardımcı arka planlar
    white: "#FFFFFF",
    background: "#FAFAFC", // Açık arka plan
    ink: "#241B2B", // Ana metin
    muted: "#6B6170",
    line: "#EEE6EE",
  },
  fonts: { heading: "Poppins", body: "Inter" },
  assets: {
    logo: "/brand/logo-primary.svg", // Açık zemin
    logoPng: "/brand/logo-primary.png",
    logoWhite: "/brand/logo-white.svg", // Koyu / mürdüm / pembe zemin
    logoBlack: "/brand/logo-black.svg", // Tek renk baskı
    logoDark: "/brand/logo-dark.svg", // Koyu zemin, renkli amblem
    symbol: "/brand/brand-symbol.svg",
    symbolWhite: "/brand/brand-symbol-white.svg",
    ogImage: "/brand/og-image.png",
  },
  /** logo-primary.svg en/boy oranı (1425 × 343) — logo hiçbir yerde esnetilmez */
  logoRatio: 1425 / 343,
} as const;
