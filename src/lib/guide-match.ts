/**
 * Akıllı asistanın soru yanıtlayıcısı: çiftin yazdığı soruyu rehber yazılarıyla eşleştirir.
 * Ücretli yapay zekâ kullanmaz; kelime kökü eşleşmesine dayalı basit bir puanlama yapar. Saf fonksiyon, birim testi vardır.
 */
import { norm } from "@/lib/sentence-search";

type Matchable = { slug: string; title: string; keywords: string[]; excerpt: string; description: string };

const STOP = new Set(["ve", "ile", "icin", "nasil", "nedir", "neler", "ne", "kadar", "mi", "mu", "mı", "bir", "bu", "su", "da", "de", "ki", "hangi", "zaman", "olur", "olmali", "gerekir", "yapilir", "nereden", "ya", "en", "cok", "biz", "ben", "bizim", "benim", "var", "yok", "mi", "midir", "ise", "gibi"]);

/** Kelimelerin ilk 5 harfi kök sayılır: "davetiyeleri" ile "davetiye" eşleşir. */
const stems = (s: string) => [...new Set(norm(s).split(" ").filter((w) => w.length >= 3 && !STOP.has(w)).map((w) => w.slice(0, 5)))];

export function matchGuides<T extends Matchable>(question: string, guides: T[], limit = 5): T[] {
  const q = stems(question);
  if (!q.length) return [];
  const scored = guides.map((g) => {
    const title = new Set(stems(g.title));
    const kw = new Set(stems(g.keywords.join(" ")));
    const body = new Set(stems(`${g.excerpt} ${g.description}`));
    let score = 0;
    let hits = 0;
    for (const w of q) {
      const s = (title.has(w) ? 4 : 0) + (kw.has(w) ? 2 : 0) + (body.has(w) ? 1 : 0);
      if (s) hits++;
      score += s;
    }
    // Sorudaki kelimelerin çoğunu karşılayan yazılar öne çıkar
    return { g, score: score * (hits / q.length) };
  });
  return scored
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score || a.g.title.length - b.g.title.length)
    .slice(0, limit)
    .map((x) => x.g);
}
