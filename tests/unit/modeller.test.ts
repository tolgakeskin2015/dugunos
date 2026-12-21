import { describe, expect, it } from "vitest";
import { CATEGORY_TREE } from "@/db/seed/categories";
import { KATEGORI_MODELLERI, STIL_GORSELLERI, findModel, modelSearchHref, modellerForCategory, stilGorsel, tumModeller } from "@/content/modeller";
import { getGuide } from "@/content/rehber";
import { GELINLIK_ATTRIBUTES, STYLE_TAGS } from "@/lib/styles";

const allSlugs = new Set(CATEGORY_TREE.flatMap((g) => [g.slug, ...g.children.map((c) => c.slug)]));

const texts = (k: (typeof KATEGORI_MODELLERI)[number]) => [
  k.baslik,
  k.ozet,
  ...k.gruplar.flatMap((g) => [g.baslik, g.aciklama ?? "", ...g.modeller.flatMap((m) => [m.ad, m.ozet, ...m.uygun, ...m.ipucu])]),
  ...(k.secim ? [k.secim.baslik, ...k.secim.maddeler.flatMap((x) => [x.ad, x.metin])] : []),
  ...k.sss.flatMap((f) => [f.s, f.c]),
];

describe("kategori model ve tür rehberleri", () => {
  it("yalnızca gerçek kategorilere bağlanır ve her kategori bir kez tanımlanır", () => {
    const seen = new Set<string>();
    for (const k of KATEGORI_MODELLERI) {
      expect(allSlugs.has(k.kategori), k.kategori).toBe(true);
      expect(seen.has(k.kategori), `çift tanım: ${k.kategori}`).toBe(false);
      seen.add(k.kategori);
    }
  });

  it("model adresleri kategori içinde benzersizdir ve bulunabilir", () => {
    for (const k of KATEGORI_MODELLERI) {
      const slugs = tumModeller(k).map((m) => m.slug);
      expect(new Set(slugs).size, k.kategori).toBe(slugs.length);
      for (const s of slugs) {
        expect(s).toMatch(/^[a-z0-9-]+$/);
        expect(findModel(k.kategori, s)?.m.slug).toBe(s);
      }
    }
  });

  it("rehber, alt kategori, filtre ve tarz bağlantıları gerçektir", () => {
    for (const k of KATEGORI_MODELLERI)
      for (const m of tumModeller(k)) {
        if (m.rehber) expect(getGuide(m.rehber), `${k.kategori}/${m.slug} → ${m.rehber}`).toBeTruthy();
        if (m.kategori) expect(allSlugs.has(m.kategori), m.kategori).toBe(true);
        if (m.stil) expect(m.stil in STYLE_TAGS, m.stil).toBe(true);
        for (const [g, v] of Object.entries(m.filtre ?? {})) {
          const def = GELINLIK_ATTRIBUTES[g as keyof typeof GELINLIK_ATTRIBUTES];
          expect(def && v && v in def.options, `${m.slug}: ${g}=${v}`).toBe(true);
        }
      }
  });

  it("rakam, fiyat, yüzde veya veriye dayanmayan popülerlik iddiası içermez", () => {
    for (const k of KATEGORI_MODELLERI)
      for (const t of texts(k)) {
        expect(t, `${k.kategori}: ${t}`).not.toMatch(/\d|%|₺|\bTL\b|\blira\b/i);
        expect(t, `${k.kategori}: ${t}`).not.toMatch(/en (çok|fazla) (tercih|satılan|seçilen|beğenilen)|en popüler|bir numara/i);
      }
  });

  it("her model yeterli içerik taşır", () => {
    for (const k of KATEGORI_MODELLERI) {
      expect(k.sss.length, k.kategori).toBeGreaterThan(0);
      for (const m of tumModeller(k)) {
        expect(m.ozet.length, m.slug).toBeGreaterThan(110);
        expect(m.uygun.length, m.slug).toBeGreaterThan(0);
        expect(m.ipucu.length, m.slug).toBeGreaterThan(0);
      }
    }
  });

  it("arama bağlantısı filtreleri taşır; ana kategori alt kategorilerin rehberlerini toplar", () => {
    const balik = findModel("gelinlik", "balik")!;
    expect(modelSearchHref("gelinlik", balik.m)).toBe("/ara?kategori=gelinlik&etek=balik");
    const salon = findModel("dugun-mekanlari", "kir-dugunu")!;
    expect(modelSearchHref("dugun-mekanlari", salon.m)).toBe("/kategori/kir-dugunu");
    expect(modellerForCategory("gelinlik-ve-damatlik", ["gelinlik", "damatlik", "nisanlik", "abiye"]).map((k) => k.kategori)).toEqual(["gelinlik", "damatlik", "nisanlik", "abiye"]);
  });

  it("görseller yalnızca var olan rehber/stil sayfalarına bağlanır, tanımsız görsel gösterilmez", () => {
    for (const key of STIL_GORSELLERI) {
      const [k, m] = key.split("/");
      expect(m === "kapak" || Boolean(findModel(k, m)), key).toBe(true);
    }
    expect(stilGorsel("gelinlik", "olmayan-model")).toBeNull();
  });

  it("bölüm başlıkları rakip sitelerin kalıbını ('X'e göre Y modelleri') tekrar etmez", () => {
    for (const k of KATEGORI_MODELLERI) {
      expect(k.baslik).not.toMatch(/Modelleri$/);
      for (const g of k.gruplar) expect(g.baslik, g.baslik).not.toMatch(/göre .*modelleri/i);
    }
  });
});
