"use client";
import { useDeferredValue, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { buttonClass } from "@/components/ui/button";
import { inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import type { ActionState } from "@/lib/action";
import { CARD_FONTS, CARD_TEMPLATES, COLOR_SETS, INVITE_TYPES, TEMPLATE_GROUPS, cardLayout, isPhotoTemplate, switchTemplate, type TemplateGroup, type CardDesign, type FontKey, type InviteType, type QrMatrix, type TemplateKey } from "@/lib/invitation-card";
import { saveInvitationCard } from "@/server/actions/wedding-site";
import { PhotoButton } from "./site-content-editor";
import { uploadPhoto } from "./upload-photos";
import { downloadCard } from "./card-export";
import { InvitationCardSvg } from "./invitation-card";

type TextKey = "heading" | "name1" | "name2" | "familyLeft" | "familyRight" | "message" | "dateText" | "timeText" | "venue" | "address" | "footer";

const TEXT_FIELDS: { key: TextKey; label: string; max: number; hint?: string; area?: boolean; half?: boolean }[] = [
  { key: "heading", label: "Üst başlık", max: 60, hint: "ör. Evleniyoruz" },
  { key: "name1", label: "Birinci isim", max: 40, half: true },
  { key: "name2", label: "İkinci isim", max: 40, half: true },
  { key: "familyLeft", label: "Kız tarafı ailesi (isteğe bağlı)", max: 80, half: true, hint: "ör. Ayşe – Mehmet Yılmaz" },
  { key: "familyRight", label: "Erkek tarafı ailesi (isteğe bağlı)", max: 80, half: true },
  { key: "message", label: "Davet metni", max: 300, area: true },
  { key: "dateText", label: "Tarih", max: 60, half: true },
  { key: "timeText", label: "Saat", max: 40, half: true },
  { key: "venue", label: "Mekân", max: 80 },
  { key: "address", label: "Adres", max: 120 },
  { key: "footer", label: "Alt not (isteğe bağlı)", max: 100, hint: "ör. Katılımınızı 1 Haziran'a kadar bildirmenizi rica ederiz." },
];

/** Şablon küçük resimlerinde çift henüz fotoğraf yüklemediyse gösterilen örnek (indirilen davetiyede yer almaz) */
const SAMPLE = { src: "/images/hero-cift.w1024.webp", w: 1600, h: 914, fx: 0.72, fy: 0.3 };

export function CardDesigner({ initial, qr, canSave, hasSite, saved }: { initial: CardDesign; qr: QrMatrix | null; canSave: boolean; hasSite: boolean; saved: boolean }) {
  const [d, setD] = useState<CardDesign>(initial);
  const [guestView, setGuestView] = useState(false);
  const [busy, setBusy] = useState<"png" | "pdf" | null>(null);
  const [state, setState] = useState<ActionState>(undefined);
  const [pending, start] = useTransition();
  const [dirty, setDirty] = useState(false);
  const [group, setGroup] = useState<TemplateGroup | "hepsi">("hepsi");
  const [uploading, setUploading] = useState(false);

  const set = (patch: Partial<CardDesign>) => {
    setD((x) => ({ ...x, ...patch }));
    setDirty(true);
    setState(undefined);
  };
  const photo = useMemo(() => (d.photo ? { ...d.photo, src: `/panel/gorsel/${d.photo.id}` } : null), [d.photo]);
  const layout = useMemo(() => cardLayout(d, { qr, photo, guestName: guestView ? "Misafirinizin Adı" : null }), [d, qr, photo, guestView]);
  const exportLayout = useMemo(() => cardLayout(d, { qr, photo }), [d, qr, photo]);
  // Küçük resimler yazarken önizlemeyi yavaşlatmasın diye gecikmeli güncellenir
  const slow = useDeferredValue(d);
  const thumbs = useMemo(
    () =>
      (Object.keys(CARD_TEMPLATES) as TemplateKey[])
        .filter((k) => group === "hepsi" || CARD_TEMPLATES[k].group === group)
        .map((k) => ({ k, layout: cardLayout(switchTemplate(slow, k), { photo: slow.photo ? { ...slow.photo, src: `/panel/gorsel/${slow.photo.id}` } : SAMPLE }) })),
    [slow, group],
  );
  const needsPhoto = isPhotoTemplate(d.template) && !d.photo;
  const pickPhoto = async (files: File[]) => {
    setUploading(true);
    setState(undefined);
    try {
      const p = await uploadPhoto(files[0], "card_photo");
      set({ photo: { id: p.id, w: p.w, h: p.h, fx: 0.5, fy: 0.4 } });
    } catch (e) {
      setState({ error: e instanceof Error ? e.message : "Fotoğraf yüklenemedi." });
    } finally {
      setUploading(false);
    }
  };
  const t = CARD_TEMPLATES[d.template];
  const colorsChanged = d.colors.bg !== t.colors.bg || d.colors.ink !== t.colors.ink || d.colors.accent !== t.colors.accent;

  const download = async (kind: "png" | "pdf") => {
    if (needsPhoto) return setState({ error: "Bu şablon fotoğraflı: önce fotoğrafınızı ekleyin ya da başka bir şablon seçin." });
    setBusy(kind);
    try {
      await downloadCard(exportLayout, d, kind);
    } catch {
      setState({ error: "İndirme başarısız oldu. Tarayıcınızı güncelleyip tekrar deneyin." });
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)]">
      <div className="min-w-0 space-y-5">
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="LayoutGrid" className="size-5 text-brand" />Şablon seçin <span className="text-sm font-normal text-muted">{Object.keys(CARD_TEMPLATES).length} tasarım</span></h2>
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Şablon türü">
            {(["hepsi", ...Object.keys(TEMPLATE_GROUPS)] as (TemplateGroup | "hepsi")[]).map((g) => (
              <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={`rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap ${group === g ? "bg-brand text-white" : "bg-ivory text-ink hover:bg-powder-50"}`}>{g === "hepsi" ? "Tümü" : TEMPLATE_GROUPS[g]}</button>
            ))}
          </div>
          <div className="mt-4 grid max-h-[640px] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-4">
            {thumbs.map(({ k, layout: l }) => (
              <button
                key={k}
                type="button"
                onClick={() => set(switchTemplate(d, k))}
                aria-pressed={d.template === k}
                className={`group rounded-xl p-1.5 text-center transition ${d.template === k ? "bg-powder-50 ring-2 ring-brand" : "hover:bg-ivory"}`}
              >
                <InvitationCardSvg layout={l} className="w-full rounded-lg shadow-soft" title={CARD_TEMPLATES[k].label} />
                <span className="mt-1.5 block text-xs font-medium text-ink">{CARD_TEMPLATES[k].label}</span>
              </button>
            ))}
          </div>
        </section>

        {isPhotoTemplate(d.template) && (
          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Camera" className="size-5 text-brand" />Fotoğrafınız</h2>
            <p className="mt-1 text-sm text-muted">{d.photo ? "Yüzler ortalanmadıysa kaydırarak ayarlayın." : "Bu şablon sizin fotoğrafınızla tamamlanır. Baskı için büyük boyutlu, net bir fotoğraf seçin."}</p>
            <div className="mt-4 flex flex-wrap items-center gap-5">
              <PhotoButton label={uploading ? "Yükleniyor…" : d.photo ? "Fotoğrafı değiştir" : "Fotoğraf yükle"} disabled={uploading} onFiles={pickPhoto} />
              {d.photo && ([["fx", "Sola – sağa"], ["fy", "Yukarı – aşağı"]] as const).map(([k, label]) => (
                <label key={k} className="text-sm text-ink">{label}
                  <input type="range" min={0} max={100} value={Math.round(d.photo![k] * 100)} onChange={(e) => set({ photo: { ...d.photo!, [k]: Number(e.target.value) / 100 } })} className="ml-3 w-36 align-middle accent-brand" />
                </label>
              ))}
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="PenLine" className="size-5 text-brand" />Yazılar</h2>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted">Davetiye türü:</span>
            {(Object.keys(INVITE_TYPES) as InviteType[]).map((k) => (
              <button key={k} type="button" onClick={() => set({ heading: INVITE_TYPES[k].heading, message: INVITE_TYPES[k].message })} className={`rounded-full px-3 py-1 text-sm ${d.heading === INVITE_TYPES[k].heading ? "bg-brand text-white" : "bg-ivory text-ink hover:bg-powder-50"}`}>
                {INVITE_TYPES[k].label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {TEXT_FIELDS.map((f) => (
              <label key={f.key} className={`block ${f.half ? "" : "sm:col-span-2"}`}>
                <span className="mb-1.5 block text-sm font-medium text-ink">{f.label}</span>
                {f.area ? (
                  <textarea className={inputClass} rows={3} maxLength={f.max} value={d[f.key]} onChange={(e) => set({ [f.key]: e.target.value } as Partial<CardDesign>)} />
                ) : (
                  <input className={inputClass} maxLength={f.max} value={d[f.key]} onChange={(e) => set({ [f.key]: e.target.value } as Partial<CardDesign>)} />
                )}
                {f.hint && <span className="mt-1 block text-xs text-muted">{f.hint}</span>}
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Brush" className="size-5 text-brand" />Renkler ve yazı tipleri</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {COLOR_SETS.map((x) => (
              <button key={x.label} type="button" onClick={() => set({ colors: { ...x.colors } })} className="flex items-center gap-2 rounded-full border border-line py-1.5 pr-3 pl-1.5 text-sm hover:border-brand/40">
                <span aria-hidden className="flex overflow-hidden rounded-full ring-1 ring-line">{[x.colors.bg, x.colors.accent, x.colors.ink].map((c) => <span key={c} className="h-6 w-3" style={{ background: c }} />)}</span>
                {x.label}
              </button>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {([
              ["bg", "Zemin"],
              ["ink", "Yazı"],
              ["accent", "Vurgu ve süsleme"],
            ] as const).map(([k, label]) => (
              <label key={k} className="flex items-center gap-3 rounded-xl border border-line p-3">
                <input type="color" value={d.colors[k]} onChange={(e) => set({ colors: { ...d.colors, [k]: e.target.value.toUpperCase() } })} className="size-10 cursor-pointer rounded-lg border-0 bg-transparent" />
                <span className="text-sm"><span className="block font-medium text-ink">{label}</span><span className="text-xs text-muted">{d.colors[k]}</span></span>
              </label>
            ))}
          </div>
          {colorsChanged && (
            <button type="button" onClick={() => set({ colors: { ...t.colors } })} className="mt-2 text-sm font-medium text-brand hover:underline">Şablonun renklerine dön</button>
          )}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {([
              ["nameFont", "İsimlerin yazı tipi"],
              ["bodyFont", "Metin yazı tipi"],
            ] as const).map(([k, label]) => (
              <label key={k} className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
                <select className={inputClass} value={d[k]} onChange={(e) => set({ [k]: e.target.value as FontKey } as Partial<CardDesign>)}>
                  {(Object.keys(CARD_FONTS) as FontKey[]).map((f) => <option key={f} value={f}>{CARD_FONTS[f].label}</option>)}
                </select>
              </label>
            ))}
          </div>
        </section>

        <section className="space-y-3 rounded-2xl border border-line bg-white p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Settings" className="size-5 text-brand" />Seçenekler</h2>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1 accent-brand" checked={d.attach} onChange={(e) => set({ attach: e.target.checked })} />
            <span>Bu davetiyeyi misafirlerin kişiye özel bağlantısında göster. <span className="text-muted">Misafir, bağlantıyı açınca önce davetiyenizi görür, altında katılım yanıtını verir.</span></span>
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1 accent-brand" checked={d.envelope} onChange={(e) => set({ envelope: e.target.checked })} />
            <span>Davetiyeyi mühürlü zarf içinde gönder. <span className="text-muted">Misafir mühre dokununca zarf açılır ve kart çıkar.</span></span>
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" className="mt-1 accent-brand" checked={d.greetGuest} onChange={(e) => set({ greetGuest: e.target.checked })} />
            <span>Kişiye özel bağlantıda davetiyeye &quot;Sayın [misafirin adı]&quot; satırını ekle.</span>
          </label>
          <label className={`flex items-start gap-2 text-sm ${qr ? "" : "opacity-60"}`}>
            <input type="checkbox" className="mt-1 accent-brand" disabled={!qr} checked={d.qr && !!qr} onChange={(e) => set({ qr: e.target.checked })} />
            <span>İndirilen davetiyeye düğün sitenize giden karekod ekle (basılı davetiye için). {!qr && <span className="text-muted">Karekod için önce düğün sitenizi oluşturun.</span>}</span>
          </label>
        </section>
      </div>

      <aside className="lg:sticky lg:top-4 lg:self-start">
        <div className="rounded-2xl border border-line bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-semibold text-ink">Önizleme</h2>
            <div className="inline-flex rounded-full bg-ivory p-1 text-xs font-medium">
              <button type="button" onClick={() => setGuestView(false)} className={`rounded-full px-3 py-1 ${!guestView ? "bg-white text-brand shadow-soft" : "text-muted"}`}>Genel</button>
              <button type="button" onClick={() => setGuestView(true)} className={`rounded-full px-3 py-1 ${guestView ? "bg-white text-brand shadow-soft" : "text-muted"}`}>Misafire özel</button>
            </div>
          </div>
          <div className="mt-4">
            <InvitationCardSvg layout={layout} className="w-full rounded-xl shadow-soft" title="Davetiye önizlemesi" />
          </div>
          <div className="mt-4 grid gap-2">
            {canSave && hasSite && (
              <button
                type="button"
                disabled={pending}
                onClick={() =>
                  start(async () => {
                    const r = await saveInvitationCard(d);
                    setState(r);
                    if (r?.ok) setDirty(false);
                  })
                }
                className={buttonClass("primary", "md")}
              >
                <Icon name="Check" className="size-4" />
                {pending ? "Kaydediliyor…" : d.attach ? "Kaydet ve davetiyeye ekle" : "Kaydet"}
              </button>
            )}
            <div className="grid grid-cols-2 gap-2">
              <button type="button" disabled={!!busy} onClick={() => download("png")} className={buttonClass("outline", "md")}>
                <Icon name="Image" className="size-4" />{busy === "png" ? "Hazırlanıyor…" : "Görsel (PNG)"}
              </button>
              <button type="button" disabled={!!busy} onClick={() => download("pdf")} className={buttonClass("outline", "md")}>
                <Icon name="FileText" className="size-4" />{busy === "pdf" ? "Hazırlanıyor…" : "PDF (baskı)"}
              </button>
            </div>
          </div>
          <div aria-live="polite" className="mt-3 text-sm">
            {state?.error && <p className="rounded-xl bg-red-50 px-3 py-2 text-red-700">{state.error}</p>}
            {state?.ok && <p className="rounded-xl bg-green-50 px-3 py-2 text-success">{state.message}</p>}
            {!state && dirty && saved && canSave && hasSite && <p className="text-xs text-muted">Kaydedilmemiş değişiklikler var.</p>}
          </div>
          {!hasSite && canSave && (
            <p className="mt-3 rounded-xl bg-ivory px-3 py-2 text-xs text-ink/80">
              Davetiyeyi indirebilirsiniz. Misafir bağlantılarına eklemek için önce <Link href="/panel/dugun-sitesi" className="font-semibold text-brand hover:underline">düğün sitenizi oluşturun</Link>.
            </p>
          )}
          <Link href="/panel/basili-urunler" className="mt-3 flex items-center gap-2 rounded-xl bg-powder-50 px-3 py-2 text-sm font-semibold text-brand hover:bg-powder"><Icon name="Tags" className="size-4" />Aynı tasarımla nikâh şekeri etiketi, masa kartı, menü…</Link>
          <p className="mt-3 text-xs text-muted">
            Görsel 2000×2800 piksel, PDF 13×18 cm. WhatsApp&apos;ta paylaşabilir veya matbaada bastırabilirsiniz. Tasarım aracı ücretsizdir.
          </p>
        </div>
      </aside>
    </div>
  );
}
