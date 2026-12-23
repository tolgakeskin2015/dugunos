import "server-only";
import { asc, eq } from "drizzle-orm";
import { SUPPORT_ENTRIES } from "@/content/destek";
import { db } from "@/db";
import { districts, supportEntries } from "@/db/schema";
import { searchHref } from "@/lib/search";
import { parseSentence } from "@/lib/sentence-search";
import { indexDoc, rank, type Doc, type SupportLink } from "@/lib/support";
import { getCategoryTree, getCities } from "@/server/queries/public";
import { searchBusinesses } from "@/server/queries/search";

export type Fact = { title: string; text: string; link?: SupportLink };
type EntryDoc = Doc & { fact: Fact; core?: boolean };
type GuideRow = [slug: string, title: string, excerpt: string, faq: [string, string][]];
type GuideDoc = Doc & { row: GuideRow };

const CORE = SUPPORT_ENTRIES.map((e) => indexDoc<EntryDoc>({ id: e.id, strong: `${e.soru} ${e.anahtar ?? ""}`, weak: e.cevap, core: e.temel, fact: { title: e.soru, text: e.cevap, link: e.link } }));

async function learned() {
  const rows = await db.select().from(supportEntries).where(eq(supportEntries.isActive, true)).orderBy(asc(supportEntries.createdAt)).limit(500);
  return rows.map((r) => indexDoc<EntryDoc>({ id: r.id, strong: r.question, weak: r.answer, fact: { title: r.question, text: r.answer } }));
}

// Rehber özeti statik dosyadadır (derlemede üretilir); ilk kullanımda okunur ve bellekte kalır
let guides: Promise<ReturnType<typeof indexDoc<GuideDoc>>[]> | null = null;
async function readGuides(): Promise<GuideRow[]> {
  const assets = (globalThis as unknown as Record<symbol, { env?: { ASSETS?: { fetch(r: Request): Promise<Response> } } } | undefined>)[Symbol.for("__cloudflare-context__")]?.env?.ASSETS;
  if (assets) {
    const res = await assets.fetch(new Request("https://assets.local/destek/rehber.json"));
    if (!res.ok) throw new Error(`rehber özeti okunamadı (${res.status})`);
    return (await res.json()) as GuideRow[];
  }
  const { readFile } = await import("node:fs/promises");
  return JSON.parse(await readFile("public/destek/rehber.json", "utf8")) as GuideRow[];
}
function loadGuides() {
  guides ??= readGuides()
    .then((rows) => rows.map((row) => indexDoc<GuideDoc>({ id: row[0], strong: row[1], weak: row[3].map((f) => f[0]).join(" "), row })))
    .catch((e) => {
      console.error("[destek] rehber:", e instanceof Error ? e.message : e);
      guides = null;
      return [];
    });
  return guides;
}

/** "Ankara'da fotoğrafçı var mı?" gibi sorular için gerçek arama sonucu. */
async function businessFact(q: string): Promise<Fact | null> {
  const tree = await getCategoryTree();
  const cities = await getCities();
  const ds = await db.select({ id: districts.id, name: districts.name, cityId: districts.cityId }).from(districts).orderBy(asc(districts.id));
  const categories = tree.flatMap((p) => [{ slug: p.slug, name: p.name, ids: [p.id, ...p.children.map((c) => c.id)] }, ...p.children.map((c) => ({ slug: c.slug, name: c.name, ids: [c.id] }))]);
  const r = parseSentence(q, { categories, cities, districts: ds });
  if (!r.kategori || !r.il) return null;
  const f = { kategori: r.kategori, il: r.il, ilce: r.ilce, sirala: "onerilen" as const, sayfa: 1 };
  const cat = categories.find((c) => c.slug === r.kategori)!;
  const place = r.understood.find((u) => u.startsWith("Yer: "))?.slice(5) ?? "";
  const { total } = await searchBusinesses(f, { categoryIds: cat.ids, cityId: cities.find((c) => c.slug === r.il)!.id });
  return {
    title: `${place} bölgesinde ${cat.name} firmaları`,
    text: total > 0 ? `DüğünOS'ta bu bölgede hizmet veren ${total} doğrulanmış firma var; bağlantıdan profillerini inceleyip teklif isteyebilir.` : "DüğünOS'ta bu bölge ve kategoride henüz yayında firma yok. Çift, anlaştığı firmayı panelindeki Firmamı Davet Et bölümünden davet edebilir.",
    link: total > 0 ? { href: searchHref({ kategori: r.kategori, il: r.il, ilce: r.ilce }), label: `${place}: ${cat.name}` } : undefined,
  };
}

/** Soruya en yakın bilgiler. `direct`: yapay zekâ olmadan da güvenle gösterilebilecek kadar isabetli kayıt. */
export async function findFacts(question: string, context = ""): Promise<{ facts: Fact[]; direct: Fact | null }> {
  const entries = [...(await learned()), ...CORE];
  const hits = rank(question, entries, 5);
  // "Peki kaç gün sürer?" gibi devam sorularında önceki soru da aramaya katılır
  const more = context ? rank(`${question} ${context}`, entries, 4) : [];
  const guideHits = rank(question, await loadGuides(), 3).filter((g) => g.coverage >= 0.5);
  const business = await businessFact(question).catch(() => null);

  const facts: Fact[] = [];
  const add = (f: Fact) => void (facts.some((x) => x.title === f.title) || facts.push(f));
  if (business) add(business);
  for (const h of [...hits, ...more]) add(h.doc.fact);
  for (const g of guideHits) {
    const [slug, title, excerpt, faq] = g.doc.row;
    const best = rank(question, faq.map((x, i) => indexDoc({ id: String(i), strong: x[0], weak: x[1] })), 2).map((x) => faq[Number(x.doc.id)]);
    add({ title: `Rehber yazısı: ${title}`, text: [excerpt, ...best.map(([q, a]) => `${q} ${a}`)].join(" ").slice(0, 900), link: { href: `/rehber/${slug}`, label: title } });
  }
  for (const e of CORE) if (e.doc.core) add(e.doc.fact);

  const top = hits[0];
  const clear = top && top.coverage >= 0.6 && (!hits[1] || top.score >= hits[1].score * 1.15);
  return { facts: facts.slice(0, 14), direct: clear ? top.doc.fact : business };
}
