import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { SUPPORT_ENTRIES, SUPPORT_TOPICS } from "@/content/destek";
import { DAILY_NEURON_CAP, indexDoc, isSensitive, neuronsFor, parseMailDraft, parseReply, rank, redact, stripQuoted, usableReply, wantsHuman } from "@/lib/support";

describe("kişisel bilgi gizleme", () => {
  it("e-posta, telefon, kimlik, iban, kart ve bilinen adları çıkarır", () => {
    const t = redact("Ben Ayşe Kaya, 0532 123 45 67 ya da ayse@ornek.com. TC 12345678901, TR12 0006 4000 0011 2345 6789 01, kart 4242 4242 4242 4242", ["Ayşe Kaya"]);
    for (const x of ["Ayşe", "Kaya", "532", "ayse@", "12345678901", "0006", "4242"]) expect(t).not.toContain(x);
  });
  it("tutar, tarih ve misafir sayısına dokunmaz", () => {
    const t = "350 kişilik düğün 15.06.2027, bütçem 1.250.000 TL";
    expect(redact(t)).toBe(t);
  });
});

describe("niyet", () => {
  it("insan isteğini tanır, olağan soruyu karıştırmaz", () => {
    for (const q of ["Canlı destek var mı?", "bir insanla görüşmek istiyorum", "Beni yetkiliye bağlayın", "müşteri temsilcisi"]) expect(wantsHuman(q), q).toBe(true);
    for (const q of ["200 insan için salon arıyorum", "Yetkili satıcı mısınız?", "Teklif nasıl alırım?"]) expect(wantsHuman(q), q).toBe(false);
  });
  it("şikâyet, para iadesi ve hukuk konularını işaretler", () => {
    for (const q of ["Firmadan şikayetçiyim", "kaporamı geri istiyorum", "Para iadesi alabilir miyim", "avukatıma vereceğim", "verilerimi silin"]) expect(isSensitive(q), q).toBe(true);
    for (const q of ["Kapora nasıl ödenir?", "Üyelik ücretli mi?", "Bütçemi nasıl takip ederim?"]) expect(isSensitive(q), q).toBe(false);
  });
});

describe("bilgi bankası", () => {
  it("kimlikler benzersiz, bağlantılar gerçek sayfalara gider, her konunun hazır sorusu var", () => {
    expect(new Set(SUPPORT_ENTRIES.map((e) => e.id)).size).toBe(SUPPORT_ENTRIES.length);
    for (const t of SUPPORT_TOPICS) expect(SUPPORT_ENTRIES.filter((e) => e.konu === t.key && e.hazir).length).toBeGreaterThan(2);
    const roots = ["(site)", "(auth)", "", "panel/(app)"];
    for (const e of SUPPORT_ENTRIES.filter((x) => x.link)) {
      const p = e.link!.href.split(/[?#]/)[0].replace(/^\//, "");
      const dynamic = /^(rehber|yasal|akademi)\/[^/]+$/.test(p);
      const ok = dynamic ? existsSync(`src/app/(site)/${p.split("/")[0]}/[slug]/page.tsx`) : roots.some((r) => existsSync(`src/app/${r}/${p}/page.tsx`)) || existsSync(`src/app/panel/(app)/${p.replace(/^panel\/?/, "")}/page.tsx`);
      expect(ok, `${e.id}: ${e.link!.href}`).toBe(true);
    }
  });
  it("gerçek sorularda doğru kaydı öne çıkarır", () => {
    const docs = SUPPORT_ENTRIES.map((e) => indexDoc({ id: e.id, strong: `${e.soru} ${e.anahtar ?? ""}`, weak: e.cevap }));
    const cases: [string, string][] = [["çiftler için üyelik paralı mı", "ucret"], ["kaporayı size mi yatırıyorum", "odeme"], ["eşimi nasıl davet ederim", "es-davet"], ["mobil uygulama var mı play store", "uygulama"], ["nikah için hangi belgeler lazım", "nikah"], ["firma sahte mi güvenilir mi", "guvenilir"]];
    for (const [q, id] of cases) expect(rank(q, docs, 3).map((x) => x.doc.id), q).toContain(id);
  });
});

describe("model yanıtı", () => {
  it("kaynakları, insan işaretini ve biçimi ayıklar", () => {
    const r = parseReply("<think>hmm</think>**Evet**, ücretsizdir. [B1] [B3, B4]\nhttps://kotu.site [INSAN]");
    expect(r).toMatchObject({ sources: [1, 3, 4], human: true });
    expect(r.text).toBe("Evet, ücretsizdir.");
  });
  it("yabancı alfabeli ve boş yanıtı reddeder", () => {
    expect(usableReply("Düğün 婚礼 planı")).toBe(false);
    expect(usableReply("")).toBe(false);
  });
  it("e-posta sınıfını ve gövdeyi ayırır", () => {
    expect(parseMailDraft("REKLAM")).toEqual({ kind: "reklam" });
    expect(parseMailDraft("**HASSAS**\nnot")).toEqual({ kind: "hassas" });
    expect(parseMailDraft("Anlamadım")).toEqual({ kind: "bos" });
    expect(parseMailDraft("SORU\nMerhaba [ad],\n\nÜyelik çiftler için ücretsizdir. [B1]\n\nSaygılarımızla,\nDüğünOS")).toEqual({ kind: "soru", text: "Üyelik çiftler için ücretsizdir." });
  });
  it("alıntılanan eski yazışmayı atar", () => {
    expect(stripQuoted("Teşekkürler, peki fiyat?\n\n15 Haz 2026 Pzt tarihinde şunu yazdı:\n> eski")).toBe("Teşekkürler, peki fiyat?");
    expect(stripQuoted("Olur\n\nKimden: a@b.com\nTarih: dün\nKonu: x\neski")).toBe("Olur");
  });
  it("bir sohbet yanıtı günlük hakkın küçük bir bölümüdür", () => {
    expect(neuronsFor("@cf/google/gemma-4-26b-a4b-it", 2500, 200)).toBeLessThan(DAILY_NEURON_CAP / 200);
  });
});
