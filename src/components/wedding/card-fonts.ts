import { Alex_Brush, Cinzel, Cormorant_Garamond, Dancing_Script, Great_Vibes, Josefin_Sans, Marcellus, Montserrat, Parisienne, Pinyon_Script, Playfair_Display } from "next/font/google";
import type { FontKey } from "@/lib/invitation-card";

// Davetiye yazı tipleri (Türkçe karakterler için latin-ext). Yalnızca davetiye sayfalarında yüklenir.
const greatvibes = Great_Vibes({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", preload: false });
const alexbrush = Alex_Brush({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", preload: false });
const dancing = Dancing_Script({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], display: "swap", preload: false });
const playfair = Playfair_Display({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], style: ["normal", "italic"], display: "swap", preload: false });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], style: ["normal", "italic"], display: "swap", preload: false });
const cinzel = Cinzel({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], display: "swap", preload: false });
const montserrat = Montserrat({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], style: ["normal", "italic"], display: "swap", preload: false });
const pinyon = Pinyon_Script({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", preload: false });
const parisienne = Parisienne({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", preload: false });
const marcellus = Marcellus({ subsets: ["latin", "latin-ext"], weight: "400", display: "swap", preload: false });
const josefin = Josefin_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], display: "swap", preload: false });

const ALL = { greatvibes, alexbrush, dancing, playfair, cormorant, cinzel, montserrat, pinyon, parisienne, marcellus, josefin } as const;

/** Yazı tipi anahtarı → CSS font-family (SVG ve canvas çizimi için) */
export const CARD_FONT_FAMILY: Record<FontKey, string> = Object.fromEntries(Object.entries(ALL).map(([k, f]) => [k, f.style.fontFamily])) as Record<FontKey, string>;

/** Bu sınıflar sayfaya eklendiğinde yazı tiplerinin @font-face tanımları yüklenir. */
export const CARD_FONT_CLASSES = Object.values(ALL).map((f) => f.className).join(" ");
