/**
 * İl/ilçe düğün rehberlerinin birbirine ne kadar benzediğini ölçer (kopya içerik kontrolü).
 * Kelime 5'lilerinde (shingle) Jaccard benzerliği: aynı ildeki ilçe çiftleri ve rastgele il çiftleri.
 * Çalıştırma: npx tsx scripts/rehber-benzerlik.ts
 */
import cities from "../src/db/seed/cities.json";
import { cityMarriage, districtMarriage } from "../src/lib/tuik";
import { yerelRehber, type RehberGirdi } from "../src/lib/yerel-rehber";

type C = { name: string; slug: string; region: string; districts: { name: string; slug: string }[] };
const bos = { salon: [], gelinlik: [], kuafor: [], fotograf: [] };

function metin(g: RehberGirdi) {
  const r = yerelRehber(g);
  return [...r.bolumler.flatMap((b) => [b.baslik, ...b.paragraflar, ...(b.maddeler ?? [])]), ...r.sss.flatMap((f) => [f.s, f.c])].join(" ");
}
function shingles(t: string, n = 5) {
  const w = t.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean);
  const s = new Set<string>();
  for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(" "));
  return { s, words: w.length };
}
const jac = (a: Set<string>, b: Set<string>) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i); };

const pages: { key: string; il: string; s: Set<string>; words: number }[] = [];
for (const c of cities as C[]) {
  const m = cityMarriage(c.slug)!;
  const names = new Map(c.districts.map((d) => [d.slug, d.name]));
  const dig = (ex?: string) => m.topDistricts.filter((x) => x.slug !== ex).map((x) => ({ ...x, name: names.get(x.slug)! }));
  const base = { cityName: c.name, citySlug: c.slug, region: c.region, m, firms: {}, firmTotal: 0, prices: bos, ilceSayisi: c.districts.length };
  pages.push({ key: c.slug, il: "", ...shingles(metin({ ...base, kind: "city", name: c.name, slug: c.slug, digerIlceler: dig() })) });
  for (const d of c.districts) {
    const dm = districtMarriage(c.slug, d.slug)!;
    pages.push({ key: `${c.slug}/${d.slug}`, il: c.slug, ...shingles(metin({ ...base, kind: "district", name: d.name, slug: d.slug, d: dm, digerIlceler: dig(d.slug) })) });
  }
}
const ilce = pages.filter((p) => p.il);
const iller = pages.filter((p) => !p.il);
const same: number[] = [], cross: number[] = [], il: number[] = [];
const byIl = new Map<string, typeof ilce>();
for (const p of ilce) byIl.set(p.il, [...(byIl.get(p.il) ?? []), p]);
let best = { v: 0, a: "", b: "" };
for (const list of byIl.values()) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) { const v = jac(list[i].s, list[j].s); same.push(v); if (v > best.v) best = { v, a: list[i].key, b: list[j].key }; }
if (process.env.EN_BENZER) console.log("en benzer çift:", best);
for (let k = 0; k < 3000; k++) { const a = ilce[(k * 7919) % ilce.length], b = ilce[(k * 104729 + 13) % ilce.length]; if (a.il !== b.il) cross.push(jac(a.s, b.s)); }
for (let i = 0; i < iller.length; i++) for (let j = i + 1; j < iller.length; j++) il.push(jac(iller[i].s, iller[j].s));
const st = (v: number[]) => { v.sort((a, b) => a - b); const q = (p: number) => v[Math.floor(p * (v.length - 1))].toFixed(3); return `ort ${(v.reduce((a, b) => a + b, 0) / v.length).toFixed(3)} · medyan ${q(0.5)} · %95 ${q(0.95)} · en yüksek ${q(1)}`; };
const w = pages.map((p) => p.words).sort((a, b) => a - b);
console.log(`sayfa: ${pages.length} · kelime: en az ${w[0]}, medyan ${w[Math.floor(w.length / 2)]}, en çok ${w[w.length - 1]}`);
console.log("aynı ildeki ilçeler :", st(same));
console.log("farklı illerin ilçeleri:", st(cross));
console.log("il sayfaları         :", st(il));
