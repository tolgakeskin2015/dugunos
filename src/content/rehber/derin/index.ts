import { CEYIZ } from "./ceyiz";
import { CIFT } from "./cift";
import { DAMAT } from "./damat";
import { GELINLIK } from "./gelinlik";
import { GUZELLIK } from "./guzellik";
import { HUKUK } from "./hukuk";
import { KINA } from "./kina";
import { MEKAN } from "./mekan";
import { TEMEL } from "./temel";

/** slug → yazının sonuna eklenecek Markdown bölümleri */
export const DERIN: Record<string, string> = { ...HUKUK, ...DAMAT, ...CIFT, ...KINA, ...CEYIZ, ...GELINLIK, ...GUZELLIK, ...MEKAN, ...TEMEL };
