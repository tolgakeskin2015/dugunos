import { CEYIZ } from "./ceyiz";
import { CIFT } from "./cift";
import { DAMAT } from "./damat";
import { HUKUK } from "./hukuk";
import { KINA } from "./kina";

/** slug → yazının sonuna eklenecek Markdown bölümleri */
export const DERIN: Record<string, string> = { ...HUKUK, ...DAMAT, ...CIFT, ...KINA, ...CEYIZ };
