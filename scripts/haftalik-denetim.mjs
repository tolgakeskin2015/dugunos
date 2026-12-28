// Canlı siteyi ziyaretçi gibi dolaşır: bozuk sayfa, bozuk bağlantı, eksik başlık/açıklama, yavaşlık.
// Her hafta site haritasının farklı bir dilimine bakar; yaklaşık bir dakika sürer. Yalnızca okur.
// Kullanım: node scripts/haftalik-denetim.mjs [https://dugunos.com] [sayfa sayısı]
const base = new URL(process.argv[2] ?? "https://dugunos.com").origin;
const limit = Number(process.argv[3] ?? 400);
const WEEK = Math.floor(Date.now() / (7 * 864e5));
const ALWAYS = ["/", "/kategoriler", "/rehber", "/araclar", "/paketler", "/isletmeler-icin", "/ciftler-icin", "/cozumler", "/akademi", "/kampanyalar", "/dugun-planla", "/stil-testi", "/gercek-dugunler", "/ara", "/giris", "/kayit/cift", "/kayit/isletme"];

const issues = [];
const add = (kind, url, detail = "") => issues.push({ kind, url: url.replace(base, ""), detail });

async function get(url, method = "GET") {
  const started = performance.now();
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { method, redirect: "manual", signal: AbortSignal.timeout(20_000), headers: { "user-agent": "Mozilla/5.0 (compatible; dugunos-haftalik-denetim)", accept: "text/html,*/*" } });
      const body = method === "GET" ? await res.text() : "";
      if (res.status >= 500 && attempt < 2) continue;
      return { status: res.status, headers: res.headers, body, ms: Math.round(performance.now() - started) };
    } catch (e) {
      if (attempt >= 2) return { status: 0, headers: new Headers(), body: "", ms: Math.round(performance.now() - started), error: e.name };
    }
  }
}
async function pool(items, size, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()); }));
}
const attr = (tag, name) => new RegExp(`\\b${name}="([^"]*)"`, "i").exec(tag)?.[1]?.replaceAll("&amp;", "&");

const health = await get(`${base}/api/health`);
if (health.status !== 200 || !health.body.includes('"ok":true')) add("site-saglik", `${base}/api/health`, `durum ${health.status}`);
// Site haritası il il bölünmüştür: dizindeki bütün dosyalar okunur
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replaceAll("&amp;", "&"));
const index = await get(`${base}/sitemap-index.xml`);
const listed = [];
await pool(locs(index.body), 6, async (url) => {
  const r = await get(url);
  if (r.status !== 200) add("site-haritasi-acilmiyor", url, `durum ${r.status}`);
  listed.push(...locs(r.body));
});
listed.sort();
if (!listed.length) add("site-haritasi-bos", `${base}/sitemap-index.xml`, `durum ${index.status}`);

const step = Math.max(1, Math.ceil(listed.length / Math.max(1, limit - ALWAYS.length)));
const slice = listed.filter((_, i) => i % step === WEEK % step);
const inSitemap = new Set(slice);
const pages = [...new Set([...ALWAYS.map((p) => base + p), ...slice])];
const links = new Map();
const titles = new Map();
const times = [];

await pool(pages, 6, async (url) => {
  const r = await get(url);
  times.push({ url: url.replace(base, "") || "/", ms: r.ms });
  if (r.status !== 200) return add("sayfa-acilmiyor", url, r.error ?? `durum ${r.status} ${r.headers.get("location") ?? ""}`.trim());
  if (r.ms > 4000) add("yavas", url, `${r.ms} ms`);
  const h = r.body;
  const metas = h.match(/<meta\b[^>]*>/gi) ?? [];
  const meta = (n) => attr(metas.find((m) => attr(m, "name") === n) ?? "", "content");
  const title = /<title[^>]*>([^<]*)<\/title>/i.exec(h)?.[1]?.trim();
  const noindex = /noindex/.test(meta("robots") ?? "");
  if (!title) add("baslik-yok", url);
  if (inSitemap.has(url)) {
    if (noindex) add("haritada-ama-noindex", url);
    const d = meta("description");
    if (!d) add("aciklama-yok", url);
    else if (d.length < 60 || d.length > 200) add("aciklama-uzunlugu", url, `${d.length} karakter`);
    const h1 = (h.match(/<h1\b/gi) ?? []).length;
    if (h1 !== 1) add("h1-sayisi", url, String(h1));
    const canonical = attr((h.match(/<link\b[^>]*>/gi) ?? []).find((l) => attr(l, "rel") === "canonical") ?? "", "href");
    if (!canonical) add("canonical-yok", url);
    else if (canonical.replace(/\/$/, "") !== url.replace(/\/$/, "")) add("canonical-farkli", url, canonical);
    if (title) titles.set(title, [...(titles.get(title) ?? []), url.replace(base, "")]);
  }
  for (const m of h.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { JSON.parse(m[1]); } catch { add("yapisal-veri-bozuk", url); }
  }
  const refs = [...(h.match(/<a\b[^>]*>/gi) ?? []).map((t) => attr(t, "href")), ...(h.match(/<img\b[^>]*>/gi) ?? []).map((t) => attr(t, "src"))];
  for (const ref of refs) {
    if (!ref || /^(#|mailto:|tel:|data:|javascript:)/.test(ref)) continue;
    const u = new URL(ref, url);
    u.hash = "";
    if (u.origin === base && !links.has(u.href)) links.set(u.href, url);
  }
});
for (const [t, urls] of titles) if (urls.length > 1) add("ayni-baslik", urls[0], `${t} (${urls.length} sayfa)`);

const rest = [...links.keys()].filter((u) => !pages.includes(u) && !/\/(panel|isletme|yonetim)(\/|$)/.test(new URL(u).pathname)).sort();
const linkStep = Math.max(1, Math.ceil(rest.length / 300));
const checked = rest.filter((_, i) => i % linkStep === WEEK % linkStep);
await pool(checked, 8, async (u) => {
  let r = await get(u, "HEAD");
  if (r.status === 405) r = await get(u);
  if (r.status === 0 || r.status >= 400) add("bozuk-baglanti", u, `durum ${r.status || r.error}, bulunduğu sayfa: ${links.get(u).replace(base, "") || "/"}`);
});

times.sort((a, b) => a.ms - b.ms);
const at = (q) => times[Math.min(times.length - 1, Math.floor(times.length * q))]?.ms;
const byKind = Object.groupBy(issues, (i) => i.kind);
console.log(JSON.stringify({
  site: base, sitemapUrls: listed.length, pages: pages.length, links: checked.length,
  ms: { median: at(0.5), p95: at(0.95) }, slowest: times.slice(-5).reverse(),
  counts: Object.fromEntries(Object.entries(byKind).map(([k, v]) => [k, v.length])),
  issues: Object.fromEntries(Object.entries(byKind).map(([k, v]) => [k, v.slice(0, 25)])),
}, null, 2));
