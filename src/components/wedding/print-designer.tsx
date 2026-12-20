"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { CARD_FONTS, CARD_TEMPLATES, switchTemplate, type CardDesign, type FontKey, type TemplateKey } from "@/lib/invitation-card";
import { PRODUCTS, PRODUCT_DEFAULT_TOP, STICKER_SIZES, parseNameLines, parseTables, productCards, sheetFor, type ProductInput, type ProductKey } from "@/lib/print-products";
import { downloadPng, downloadSheetPdf } from "./card-export";
import { InvitationCardSvg } from "./invitation-card";

const KEY = "dos_basili_urunler";

export function PrintDesigner({ design: initialDesign, input: initialInput, guestLines, hasSavedCard }: { design: CardDesign; input: ProductInput; guestLines: string; hasSavedCard: boolean }) {
  const [product, setProduct] = useState<ProductKey>("etiket");
  const [d, setD] = useState(initialDesign);
  const [inp, setInp] = useState<ProductInput>(initialInput);
  const [sticker, setSticker] = useState(50);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) setInp((x) => ({ ...x, ...(JSON.parse(raw) as Partial<ProductInput>) }));
      } catch {
        /* bozuk kayıt yok sayılır */
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const setI = (p: Partial<ProductInput>) =>
    setInp((x) => {
      const n = { ...x, ...p };
      localStorage.setItem(KEY, JSON.stringify(n));
      return n;
    });

  const cards = useMemo(() => productCards(product, d, inp), [product, d, inp]);
  const sheet = sheetFor(product, sticker);
  const perPage = sheet.cols * sheet.rows;
  const multi = product === "masa" || product === "isimlik";
  const base = [d.name1, d.name2].filter(Boolean).join("-").toLocaleLowerCase("tr-TR").replace(/[^a-z0-9ğüşıöç]+/g, "-") || "dugun";

  const run = async (kind: "pdf" | "png") => {
    if (!cards.length) return;
    setBusy(kind);
    setErr(null);
    try {
      if (kind === "png") await downloadPng(cards[0], `${base}-${product}.png`, sheet.item.w);
      else await downloadSheetPdf(cards, sheet, `${base}-${product}.pdf`, { fill: !multi, guides: product !== "etiket" });
    } catch {
      setErr("Dosya hazırlanamadı. Tarayıcınızı güncelleyip tekrar deneyin.");
    } finally {
      setBusy(null);
    }
  };

  const pick = (p: ProductKey) => {
    setProduct(p);
    const def = PRODUCT_DEFAULT_TOP[p];
    // Etiket ve pano farklı varsayılan metin kullanır; kullanıcı değiştirmediyse güncellenir
    if (def && Object.values(PRODUCT_DEFAULT_TOP).some((v) => v?.top === inp.top)) setI({ top: def.top, line: def.line });
  };

  const label = (t: string, el: React.ReactNode, hint?: string, full = true) => (
    <label className={`block ${full ? "sm:col-span-2" : ""}`}>
      <span className="mb-1.5 block text-sm font-medium text-ink">{t}</span>
      {el}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2" role="tablist">
        {(Object.keys(PRODUCTS) as ProductKey[]).map((p) => (
          <button key={p} type="button" role="tab" aria-selected={product === p} onClick={() => pick(p)} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${product === p ? "bg-brand text-white" : "bg-white text-ink ring-1 ring-line hover:bg-powder-50"}`}>
            <Icon name={PRODUCTS[p].icon} className="size-4" />{PRODUCTS[p].label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="font-semibold text-ink">{PRODUCTS[product].label}</h2>
            <p className="mt-1 text-xs text-muted">{PRODUCTS[product].hint}</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {label("Birinci isim", <input className={inputClass} maxLength={40} value={d.name1} onChange={(e) => setD({ ...d, name1: e.target.value })} />, undefined, false)}
              {label("İkinci isim", <input className={inputClass} maxLength={40} value={d.name2} onChange={(e) => setD({ ...d, name2: e.target.value })} />, undefined, false)}
              {product !== "isimlik" && label("Tarih", <input className={inputClass} maxLength={30} value={inp.date} onChange={(e) => setI({ date: e.target.value })} />, "ör. 12.06.2027", false)}
              {product === "etiket" && label("Etiket boyutu", <select className={inputClass} value={sticker} onChange={(e) => setSticker(Number(e.target.value))}>{STICKER_SIZES.map((s) => <option key={s} value={s}>{s / 10} cm çap (A4&apos;e {sheetFor("etiket", s).cols * sheetFor("etiket", s).rows} adet)</option>)}</select>, undefined, false)}
              {(product === "etiket" || product === "pano") && (
                <>
                  {label("Üst yazı", <input className={inputClass} maxLength={40} value={inp.top} onChange={(e) => setI({ top: e.target.value })} />)}
                  {label("Kısa mesaj", <input className={inputClass} maxLength={90} value={inp.line} onChange={(e) => setI({ line: e.target.value })} />)}
                </>
              )}
              {product === "masa" &&
                label("Masa adları (her satıra bir masa)", <textarea className={inputClass} rows={6} value={inp.tables} onChange={(e) => setI({ tables: e.target.value })} placeholder={"1\n2\nAile masası\nGelin tarafı"} />, `${parseTables(inp.tables).length || 1} kart hazırlanacak.`)}
              {product === "isimlik" && (
                <div className="sm:col-span-2">
                  {label(
                    "Misafir adları (her satıra bir kişi)",
                    <textarea className={inputClass} rows={8} value={inp.names} onChange={(e) => setI({ names: e.target.value })} placeholder={"Ayşe Yılmaz | Masa 5\nMehmet Kaya | Masa 2"} />,
                    `İsteğe bağlı masa için "Ad Soyad | Masa 5" yazın. ${parseNameLines(inp.names).length} kart hazırlanacak.`,
                  )}
                  {guestLines && (
                    <button type="button" onClick={() => setI({ names: guestLines })} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                      <Icon name="Users" className="size-4" />Misafir listemden doldur
                    </button>
                  )}
                </div>
              )}
              {product === "menu" &&
                label(
                  "Menü",
                  <textarea className={inputClass} rows={9} value={inp.menu} onChange={(e) => setI({ menu: e.target.value })} placeholder={"#Başlangıç\nMercimek çorbası\n\n#Ana yemek\nKuzu tandır\nPilav\n\n#Tatlı\nDüğün pastası"} />,
                  "Her satır bir yemek. Bölüm başlığı için satırın başına # koyun, bölümler arasında bir satır boş bırakın.",
                )}
            </div>
          </section>

          <section className="rounded-2xl border border-line bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-semibold text-ink">Tasarım</h2>
              <Link href="/panel/davetiye-tasarla" className="text-sm font-semibold text-brand hover:underline">{hasSavedCard ? "Davetiyenizle aynı tasarım" : "Önce davetiyenizi tasarlayın"}</Link>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {(Object.keys(CARD_TEMPLATES) as TemplateKey[]).map((k) => (
                <button key={k} type="button" onClick={() => setD(switchTemplate(d, k))} aria-pressed={d.template === k} className={`rounded-xl px-2 py-2 text-xs font-medium ${d.template === k ? "bg-powder-50 text-brand ring-2 ring-brand" : "ring-1 ring-line hover:bg-ivory"}`}>
                  <span className="mx-auto mb-1 block size-6 rounded-full ring-1 ring-line" style={{ background: CARD_TEMPLATES[k].colors.bg, boxShadow: `inset 0 0 0 6px ${CARD_TEMPLATES[k].colors.accent}` }} />
                  {CARD_TEMPLATES[k].label}
                </button>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {([["bg", "Zemin"], ["ink", "Yazı"], ["accent", "Vurgu"]] as const).map(([k, l]) => (
                <label key={k} className="flex items-center gap-2 text-sm">
                  <input type="color" value={d.colors[k]} onChange={(e) => setD({ ...d, colors: { ...d.colors, [k]: e.target.value.toUpperCase() } })} className="size-9 cursor-pointer rounded-lg border-0 bg-transparent" />
                  {l}
                </label>
              ))}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {([["nameFont", "İsim"], ["bodyFont", "Metin"]] as const).map(([k, l]) => (
                <label key={k} className="block text-sm">
                  <span className="sr-only">{l} yazı tipi</span>
                  <select className={inputClass} value={d[k]} onChange={(e) => setD({ ...d, [k]: e.target.value as FontKey })} aria-label={`${l} yazı tipi`}>
                    {(Object.keys(CARD_FONTS) as FontKey[]).map((f) => <option key={f} value={f}>{l}: {CARD_FONTS[f].label.split(" (")[0]}</option>)}
                  </select>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-4 lg:self-start">
          <div className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-ink">Önizleme</h2>
              <span className="text-xs text-muted">{cards.length > 1 ? `${cards.length} kart · ${Math.ceil(cards.length / perPage)} sayfa` : multi ? `${cards.length} kart` : `A4'e ${perPage} adet`}</span>
            </div>
            <div className="mt-4 grid place-items-center rounded-xl bg-ivory p-4">
              {cards[0] ? (
                <InvitationCardSvg layout={cards[0]} className={`${product === "menu" ? "max-h-[520px] w-auto" : "w-full"} ${cards[0].clip ? "" : "rounded-lg"} shadow-soft`} title={`${PRODUCTS[product].label} önizlemesi`} />
              ) : (
                <p className="py-10 text-sm text-muted">Misafir adlarını yazın veya listenizden doldurun.</p>
              )}
            </div>
            {cards.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {cards.slice(1, 7).map((c, i) => <InvitationCardSvg key={i} layout={c} className="h-16 w-auto shrink-0 rounded shadow-soft" title="Kart" />)}
                {cards.length > 7 && <span className="self-center text-xs text-muted">+{cards.length - 7}</span>}
              </div>
            )}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" disabled={!cards.length || !!busy} onClick={() => run("pdf")} className={buttonClass("primary", "md")}>
                <Icon name="FileText" className="size-4" />{busy === "pdf" ? "Hazırlanıyor…" : "Baskı PDF"}
              </button>
              <button type="button" disabled={!cards.length || !!busy} onClick={() => run("png")} className={buttonClass("outline", "md")}>
                <Icon name="Image" className="size-4" />{busy === "png" ? "Hazırlanıyor…" : multi ? "İlk kart (PNG)" : "Görsel (PNG)"}
              </button>
            </div>
            {err && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}
            <p className="mt-3 text-xs text-muted">
              {product === "pano" ? "PDF 50 × 70 cm. Matbaada fotoblok veya afiş olarak bastırabilirsiniz." : "PDF A4 sayfaya dizilir; ev yazıcısında ya da matbaada basıp kesim çizgisinden kesin."} Ücretsizdir.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
