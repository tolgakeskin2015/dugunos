import { CIFT_GUIDES } from "./cift";
import { DAMAT_GUIDES } from "./damat";
import { GELIN_GUIDES } from "./gelin";
import { AUDIENCES, TOPICS, type Audience, type Guide, type Topic } from "./types";
import { EK_DAMAT } from "./ek-damat";
import { EK_HUKUK } from "./ek-hukuk";
import { EK_KINA } from "./ek-kina";
import { EK_CEYIZ } from "./ek-ceyiz";
import { EK_CIFT } from "./ek-cift";
import { EK_GELINLIK } from "./ek-gelinlik";
import { EK_GUZELLIK } from "./ek-guzellik";
import { EK_MEKAN } from "./ek-mekan";
import { DERIN } from "./derin";
import { EK_FOTOGRAF } from "./ek-fotograf";
import { EK_DAVETIYE } from "./ek-davetiye";
import { EK_BALAYI } from "./ek-balayi";
import { EK_ORGANIZASYON } from "./ek-organizasyon";
import { EK_TOREN } from "./ek-toren";
import { EK_MISAFIR } from "./ek-misafir";
import { EK_GELENEK } from "./ek-gelenek";
import { EK_GELENEK2 } from "./ek-gelenek2";
import { EK_RESMI } from "./ek-resmi";
import { EK_HAZIRLIK } from "./ek-hazirlik";
import { EK_YEDI } from "./ek-yedi";
import { EK_SEKIZ } from "./ek-sekiz";
import { EK_DOKUZ } from "./ek-dokuz";
import { EK_ON } from "./ek-on";
import { EK_ONBIR } from "./ek-onbir";
import { EK_ONIKI } from "./ek-oniki";
import { EK_ONUC } from "./ek-onuc";
import { EK_ONDORT } from "./ek-ondort";
import { EK_ONBES } from "./ek-onbes";
import { EK_ONALTI } from "./ek-onalti";
import { EK_ONYEDI } from "./ek-onyedi";
import { EK_ONSEKIZ } from "./ek-onsekiz";
import { EK_ONDOKUZ } from "./ek-ondokuz";
import { EK_YIRMI } from "./ek-yirmi";
import { EK_YIRMIBIR } from "./ek-yirmibir";
import { EK_YIRMIIKI } from "./ek-yirmiiki";
import { EK_YIRMIUC } from "./ek-yirmiuc";
import { EK_YIRMIDORT } from "./ek-yirmidort";
import { EK_YIRMIBES } from "./ek-yirmibes";
import { EK_YIRMIALTI } from "./ek-yirmialti";
import { EK_YIRMIYEDI } from "./ek-yirmiyedi";
import { EK_YIRMISEKIZ } from "./ek-yirmisekiz";
import { EK_YIRMIDOKUZ } from "./ek-yirmidokuz";
import { EK_OTUZ } from "./ek-otuz";
import { EK_OTUZBIR } from "./ek-otuzbir";
import { EK_OTUZIKI } from "./ek-otuziki";
import { EK_OTUZUC } from "./ek-otuzuc";
import { EK_OTUZDORT } from "./ek-otuzdort";
import { EK_OTUZBES } from "./ek-otuzbes";
import { EK_OTUZALTI } from "./ek-otuzalti";
import { EK_OTUZYEDI } from "./ek-otuzyedi";
import { EK_OTUZSEKIZ } from "./ek-otuzsekiz";
import { EK_OTUZDOKUZ } from "./ek-otuzdokuz";
import { EK_KIRK } from "./ek-kirk";
import { EK_KIRKBIR } from "./ek-kirkbir";
import { EK_KIRKIKI } from "./ek-kirkiki";
import { EK_KIRKUC } from "./ek-kirkuc";
import { EK_KIRKDORT } from "./ek-kirkdort";
import { EK_KIRKBES } from "./ek-kirkbes";
import { EK_KIRKALTI } from "./ek-kirkalti";
import { EK_KIRKYEDI } from "./ek-kirkyedi";
import { EK_KIRKSEKIZ } from "./ek-kirksekiz";
import { EK_KIRKDOKUZ } from "./ek-kirkdokuz";
import { EK_ELLI } from "./ek-elli";
import { EK_ELLIBIR } from "./ek-ellibir";
import { EK_ELLIIKI } from "./ek-elliiki";
import { EK_ELLIUC } from "./ek-elliuc";
import { EK_ELLIDORT } from "./ek-ellidort";
import { EK_ELLIBES } from "./ek-ellibes";
import { EK_ELLIALTI } from "./ek-ellialti";
import { EK_ELLIYEDI } from "./ek-elliyedi";
import { EK_ELLISEKIZ } from "./ek-ellisekiz";
import { EK_ELLIDOKUZ } from "./ek-ellidokuz";
import { EK_ALTMIS } from "./ek-altmis";
import { EK_ALTMISBIR } from "./ek-altmisbir";
import { EK_ALTMISIKI } from "./ek-altmisiki";
import { EK_ALTMISUC } from "./ek-altmisuc";
import { EK_ALTMISDORT } from "./ek-altmisdort";
import { EK_ALTMISBES } from "./ek-altmisbes";
import { EK_ALTMISALTI } from "./ek-altmisalti";
import { EK_ALTMISYEDI } from "./ek-altmisyedi";
import { EK_ALTMISSEKIZ } from "./ek-altmissekiz";
import { EK_ALTMISDOKUZ } from "./ek-altmisdokuz";
import { EK_YETMIS } from "./ek-yetmis";
import { EK_YETMISBIR } from "./ek-yetmisbir";
import { EK_YETMISIKI } from "./ek-yetmisiki";
import { EK_YETMISUC } from "./ek-yetmisuc";
import { EK_YETMISDORT } from "./ek-yetmisdort";
import { EK_YETMISBES } from "./ek-yetmisbes";
import { EK_YETMISALTI } from "./ek-yetmisalti";
import { EK_YETMISYEDI } from "./ek-yetmisyedi";
import { EK_YETMISSEKIZ } from "./ek-yetmissekiz";
import { EK_YETMISDOKUZ } from "./ek-yetmisdokuz";
import { EK_SEKSEN } from "./ek-seksen";
import { EK_SEKSENBIR } from "./ek-seksenbir";
import { EK_SEKSENIKI } from "./ek-sekseniki";
import { EK_SEKSENUC } from "./ek-seksenuc";
import { EK_SEKSENDORT } from "./ek-seksendort";
import { EK_SEKSENBES } from "./ek-seksenbes";
import { EK_SEKSENALTI } from "./ek-seksenalti";
import { EK_SEKSENYEDI } from "./ek-seksenyedi";
import { EK_SEKSENSEKIZ } from "./ek-seksensekiz";
import { EK_SEKSENDOKUZ } from "./ek-seksendokuz";
import { EK_DOKSAN } from "./ek-doksan";
import { EK_DOKSANBIR } from "./ek-doksanbir";
import { EK_DOKSANIKI } from "./ek-doksaniki";
import { EK_DOKSANUC } from "./ek-doksanuc";
import { EK_DOKSANDORT } from "./ek-doksandort";
import { EK_DOKSANBES } from "./ek-doksanbes";
import { EK_DOKSANALTI } from "./ek-doksanalti";
import { EK_DOKSANYEDI } from "./ek-doksanyedi";
import { EK_DOKSANSEKIZ } from "./ek-doksansekiz";
import { EK_DOKSANDOKUZ } from "./ek-doksandokuz";
import { EK_YUZ } from "./ek-yuz";
import { EK_YUZBIR } from "./ek-yuzbir";
import { EK_YUZIKI } from "./ek-yuziki";
import { EK_YUZUC } from "./ek-yuzuc";
import { EK_YUZDORT } from "./ek-yuzdort";
import { EK_YUZBES } from "./ek-yuzbes";
import { EK_YUZALTI } from "./ek-yuzalti";
import { EK_YUZYEDI } from "./ek-yuzyedi";
import { EK_YUZSEKIZ } from "./ek-yuzsekiz";
import { EK_YUZDOKUZ } from "./ek-yuzdokuz";
import { EK_YUZON } from "./ek-yuzon";
import { EK_YUZONBIR } from "./ek-yuzonbir";
import { EK_YUZONIKI } from "./ek-yuzoniki";
import { EK_YUZONUC } from "./ek-yuzonuc";
import { EK_YUZONDORT } from "./ek-yuzondort";
import { EK_YUZONBES } from "./ek-yuzonbes";
import { EK_YUZONALTI } from "./ek-yuzonalti";
import { EK_YUZONYEDI } from "./ek-yuzonyedi";
import { EK_YUZONSEKIZ } from "./ek-yuzonsekiz";
import { EK_YUZONDOKUZ } from "./ek-yuzondokuz";
import { EK_YUZYIRMI } from "./ek-yuzyirmi";
import { EK_YUZYIRMIBIR } from "./ek-yuzyirmibir";
import { EK_YUZYIRMIIKI } from "./ek-yuzyirmiiki";
import { EK_YUZYIRMIUC } from "./ek-yuzyirmiuc";
import { EK_YUZYIRMIDORT } from "./ek-yuzyirmidort";
import { EK_YUZYIRMIBES } from "./ek-yuzyirmibes";
import { EK_YUZYIRMIALTI } from "./ek-yuzyirmialti";
import { EK_YUZYIRMIYEDI } from "./ek-yuzyirmiyedi";
import { EK_YUZYIRMISEKIZ } from "./ek-yuzyirmisekiz";
import { EK_YUZYIRMIDOKUZ } from "./ek-yuzyirmidokuz";
import { EK_YUZOTUZ } from "./ek-yuzotuz";
import { EK_YUZOTUZBIR } from "./ek-yuzotuzbir";
import { EK_YUZOTUZIKI } from "./ek-yuzotuziki";
import { EK_YUZOTUZUC } from "./ek-yuzotuzuc";
import { EK_YUZOTUZDORT } from "./ek-yuzotuzdort";
import { EK_YUZOTUZBES } from "./ek-yuzotuzbes";
import { EK_YUZOTUZALTI } from "./ek-yuzotuzalti";
import { EK_YUZOTUZYEDI } from "./ek-yuzotuzyedi";
import { EK_YUZOTUZSEKIZ } from "./ek-yuzotuzsekiz";
import { EK_YUZOTUZDOKUZ } from "./ek-yuzotuzdokuz";
import { EK_YUZKIRK } from "./ek-yuzkirk";
import { EK_YUZKIRKBIR } from "./ek-yuzkirkbir";
import { EK_YUZKIRKIKI } from "./ek-yuzkirkiki";
import { EK_YUZKIRKUC } from "./ek-yuzkirkuc";
import { EK_YUZKIRKDORT } from "./ek-yuzkirkdort";
import { EK_YUZKIRKBES } from "./ek-yuzkirkbes";
import { EK_YUZKIRKALTI } from "./ek-yuzkirkalti";
import { EK_YUZKIRKYEDI } from "./ek-yuzkirkyedi";
import { EK_YUZKIRKSEKIZ } from "./ek-yuzkirksekiz";
import { EK_YUZKIRKDOKUZ } from "./ek-yuzkirkdokuz";
import { EK_YUZELLI } from "./ek-yuzelli";
import { EK_YUZELLIBIR } from "./ek-yuzellibir";
import { EK_YUZELLIIKI } from "./ek-yuzelliiki";
import { EK_YUZELLIUC } from "./ek-yuzelliuc";
import { EK_YUZELLIDORT } from "./ek-yuzellidort";
import { EK_YUZELLIBES } from "./ek-yuzellibes";
import { EK_YUZELLIALTI } from "./ek-yuzellialti";
import { EK_YUZELLIYEDI } from "./ek-yuzelliyedi";
import { EK_YUZELLISEKIZ } from "./ek-yuzellisekiz";
import { EK_YUZELLIDOKUZ } from "./ek-yuzellidokuz";
import { EK_YUZALTMIS } from "./ek-yuzaltmis";
import { EK_YUZALTMISBIR } from "./ek-yuzaltmisbir";
import { EK_YUZALTMISIKI } from "./ek-yuzaltmisiki";
import { EK_YUZALTMISUC } from "./ek-yuzaltmisuc";
import { EK_YUZALTMISDORT } from "./ek-yuzaltmisdort";
import { EK_YUZALTMISBES } from "./ek-yuzaltmisbes";
import { EK_YUZALTMISALTI } from "./ek-yuzaltmisalti";
import { EK_YUZALTMISYEDI } from "./ek-yuzaltmisyedi";
import { EK_YUZALTMISSEKIZ } from "./ek-yuzaltmissekiz";
import { EK_YUZALTMISDOKUZ } from "./ek-yuzaltmisdokuz";
import { EK_YUZYETMIS } from "./ek-yuzyetmis";
import { EK_YUZYETMISBIR } from "./ek-yuzyetmisbir";
import { EK_YUZYETMISIKI } from "./ek-yuzyetmisiki";
import { EK_YUZYETMISUC } from "./ek-yuzyetmisuc";
import { EK_YUZYETMISDORT } from "./ek-yuzyetmisdort";

export { AUDIENCES, TOPICS };
export type { Audience, Guide, Topic };

const ALL: Guide[] = [...GELIN_GUIDES, ...DAMAT_GUIDES, ...CIFT_GUIDES, ...EK_DAMAT, ...EK_HUKUK, ...EK_KINA, ...EK_CEYIZ, ...EK_CIFT, ...EK_GELINLIK, ...EK_GUZELLIK, ...EK_MEKAN, ...EK_FOTOGRAF, ...EK_DAVETIYE, ...EK_BALAYI, ...EK_ORGANIZASYON, ...EK_TOREN, ...EK_MISAFIR, ...EK_GELENEK, ...EK_GELENEK2, ...EK_RESMI, ...EK_HAZIRLIK, ...EK_YEDI, ...EK_SEKIZ, ...EK_DOKUZ, ...EK_ON, ...EK_ONBIR, ...EK_ONIKI, ...EK_ONUC, ...EK_ONDORT, ...EK_ONBES, ...EK_ONALTI, ...EK_ONYEDI, ...EK_ONSEKIZ, ...EK_ONDOKUZ, ...EK_YIRMI, ...EK_YIRMIBIR, ...EK_YIRMIIKI, ...EK_YIRMIUC, ...EK_YIRMIDORT, ...EK_YIRMIBES, ...EK_YIRMIALTI, ...EK_YIRMIYEDI, ...EK_YIRMISEKIZ, ...EK_YIRMIDOKUZ, ...EK_OTUZ, ...EK_OTUZBIR, ...EK_OTUZIKI, ...EK_OTUZUC, ...EK_OTUZDORT, ...EK_OTUZBES, ...EK_OTUZALTI, ...EK_OTUZYEDI, ...EK_OTUZSEKIZ, ...EK_OTUZDOKUZ, ...EK_KIRK, ...EK_KIRKBIR, ...EK_KIRKIKI, ...EK_KIRKUC, ...EK_KIRKDORT, ...EK_KIRKBES, ...EK_KIRKALTI, ...EK_KIRKYEDI, ...EK_KIRKSEKIZ, ...EK_KIRKDOKUZ, ...EK_ELLI, ...EK_ELLIBIR, ...EK_ELLIIKI, ...EK_ELLIUC, ...EK_ELLIDORT, ...EK_ELLIBES, ...EK_ELLIALTI, ...EK_ELLIYEDI, ...EK_ELLISEKIZ, ...EK_ELLIDOKUZ, ...EK_ALTMIS, ...EK_ALTMISBIR, ...EK_ALTMISIKI, ...EK_ALTMISUC, ...EK_ALTMISDORT, ...EK_ALTMISBES, ...EK_ALTMISALTI, ...EK_ALTMISYEDI, ...EK_ALTMISSEKIZ, ...EK_ALTMISDOKUZ, ...EK_YETMIS, ...EK_YETMISBIR, ...EK_YETMISIKI, ...EK_YETMISUC, ...EK_YETMISDORT, ...EK_YETMISBES, ...EK_YETMISALTI, ...EK_YETMISYEDI, ...EK_YETMISSEKIZ, ...EK_YETMISDOKUZ, ...EK_SEKSEN, ...EK_SEKSENBIR, ...EK_SEKSENIKI, ...EK_SEKSENUC, ...EK_SEKSENDORT, ...EK_SEKSENBES, ...EK_SEKSENALTI, ...EK_SEKSENYEDI, ...EK_SEKSENSEKIZ, ...EK_SEKSENDOKUZ, ...EK_DOKSAN, ...EK_DOKSANBIR, ...EK_DOKSANIKI, ...EK_DOKSANUC, ...EK_DOKSANDORT, ...EK_DOKSANBES, ...EK_DOKSANALTI, ...EK_DOKSANYEDI, ...EK_DOKSANSEKIZ, ...EK_DOKSANDOKUZ, ...EK_YUZ, ...EK_YUZBIR, ...EK_YUZIKI, ...EK_YUZUC, ...EK_YUZDORT, ...EK_YUZBES, ...EK_YUZALTI, ...EK_YUZYEDI, ...EK_YUZSEKIZ, ...EK_YUZDOKUZ, ...EK_YUZON, ...EK_YUZONBIR, ...EK_YUZONIKI, ...EK_YUZONUC, ...EK_YUZONDORT, ...EK_YUZONBES, ...EK_YUZONALTI, ...EK_YUZONYEDI, ...EK_YUZONSEKIZ, ...EK_YUZONDOKUZ, ...EK_YUZYIRMI, ...EK_YUZYIRMIBIR, ...EK_YUZYIRMIIKI, ...EK_YUZYIRMIUC, ...EK_YUZYIRMIDORT, ...EK_YUZYIRMIBES, ...EK_YUZYIRMIALTI, ...EK_YUZYIRMIYEDI, ...EK_YUZYIRMISEKIZ, ...EK_YUZYIRMIDOKUZ, ...EK_YUZOTUZ, ...EK_YUZOTUZBIR, ...EK_YUZOTUZIKI, ...EK_YUZOTUZUC, ...EK_YUZOTUZDORT, ...EK_YUZOTUZBES, ...EK_YUZOTUZALTI, ...EK_YUZOTUZYEDI, ...EK_YUZOTUZSEKIZ, ...EK_YUZOTUZDOKUZ, ...EK_YUZKIRK, ...EK_YUZKIRKBIR, ...EK_YUZKIRKIKI, ...EK_YUZKIRKUC, ...EK_YUZKIRKDORT, ...EK_YUZKIRKBES, ...EK_YUZKIRKALTI, ...EK_YUZKIRKYEDI, ...EK_YUZKIRKSEKIZ, ...EK_YUZKIRKDOKUZ, ...EK_YUZELLI, ...EK_YUZELLIBIR, ...EK_YUZELLIIKI, ...EK_YUZELLIUC, ...EK_YUZELLIDORT, ...EK_YUZELLIBES, ...EK_YUZELLIALTI, ...EK_YUZELLIYEDI, ...EK_YUZELLISEKIZ, ...EK_YUZELLIDOKUZ, ...EK_YUZALTMIS, ...EK_YUZALTMISBIR, ...EK_YUZALTMISIKI, ...EK_YUZALTMISUC, ...EK_YUZALTMISDORT, ...EK_YUZALTMISBES, ...EK_YUZALTMISALTI, ...EK_YUZALTMISYEDI, ...EK_YUZALTMISSEKIZ, ...EK_YUZALTMISDOKUZ, ...EK_YUZYETMIS, ...EK_YUZYETMISBIR, ...EK_YUZYETMISIKI, ...EK_YUZYETMISUC, ...EK_YUZYETMISDORT];

/** Derinleştirme bölümleri (derin/*.ts) yazının sonuna eklenir. */
export const GUIDES: Guide[] = ALL.map((g) => (DERIN[g.slug] ? { ...g, body: `${g.body.trimEnd()}\n\n${DERIN[g.slug].trim()}` } : g));
export const DERIN_SLUGS = Object.keys(DERIN);

const BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));

export function getGuide(slug: string) {
  return BY_SLUG.get(slug) ?? null;
}

export function guidesFor(audience: Audience) {
  return GUIDES.filter((g) => g.audience === audience);
}

export function relatedGuides(g: Guide, limit = 3) {
  const picked = g.related.map((s) => BY_SLUG.get(s)).filter((x): x is Guide => !!x);
  for (const other of GUIDES) {
    if (picked.length >= limit) break;
    if (other.slug !== g.slug && other.audience === g.audience && !picked.includes(other)) picked.push(other);
  }
  return picked.slice(0, limit);
}

/** Türkçe metin için dakikada ~200 kelime. */
export function readingMinutes(g: Guide) {
  const words = `${g.body} ${g.faq.map((f) => `${f.q} ${f.a}`).join(" ")}`.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function isAudience(s: string): s is Audience {
  return s in AUDIENCES;
}

/** Bir kategori sayfasında gösterilecek rehberler (yazının "ilgili hizmetler" bağlantılarına göre). */
export function guidesForCategory(slugs: string[], limit = 3) {
  const hrefs = new Set(slugs.map((s) => `/kategori/${s}`));
  return GUIDES.filter((g) => g.services.some((s) => hrefs.has(s.href))).slice(0, limit);
}

export function guidesForTopic(topic: Topic) {
  return GUIDES.filter((g) => g.topic === topic);
}

export function isTopic(s: string): s is Topic {
  return s in TOPICS;
}
