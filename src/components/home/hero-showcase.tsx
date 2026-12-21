"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { responsiveImg } from "@/lib/responsive-image";

/** <picture> yedeği: eşleşmeyen ekran boyutunda hiçbir görsel indirilmez. */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/**
 * Ana sayfanın hareketli tanıtım alanı.
 * Üç sahne döner: Neden DüğünOS → Gelin & damat için → İşletmeler için.
 * Görsel yavaşça yakınlaşarak geçer, metinler sırayla belirir. Fare üstündeyken,
 * klavye odağı içerideyken veya sekme arka plandayken durur; "hareketi azalt"
 * tercihinde kendiliğinden dönmez. Tüm sahneler HTML'de bulunur (arama motorları
 * ve ekran okuyucular hepsini okur); yalnızca ilk sahnenin başlığı <h1>'dir.
 */

export type HeroIntro = { eyebrow: string; titleLine1: string; titleLine2: string; subtitle: string; imageUrl: string; badge: string };

type Slide = {
  key: string;
  tab: string;
  tabShort: string;
  tabIcon: string;
  eyebrow: string;
  title1: string;
  title2: string;
  text: ReactNode;
  image: string;
  imageAlt: string;
  points: { icon: string; label: string }[];
  ctas: { label: string; href: string; primary?: boolean }[];
};

const DURATION = 7000;

function buildSlides(intro: HeroIntro, subtitle: ReactNode): Slide[] {
  return [
    {
      key: "neden",
      tab: "Neden DüğünOS?",
      tabShort: "Neden DüğünOS?",
      tabIcon: "Sparkles",
      eyebrow: intro.eyebrow,
      title1: intro.titleLine1,
      title2: intro.titleLine2,
      text: subtitle,
      image: intro.imageUrl,
      imageAlt: "Gelin ve damat",
      points: [
        { icon: "LayoutGrid", label: "Planlama, alışveriş ve organizasyon tek yerde" },
        { icon: "ShieldCheck", label: "Belgeleri doğrulanmış işletmeler" },
        { icon: "Star", label: "Yalnızca gerçek çiftlerden yorumlar" },
      ],
      ctas: [
        { label: "Düğününü Planla", href: "/dugun-planla", primary: true },
        { label: "Ücretsiz Kayıt Ol", href: "/kayit" },
      ],
    },
    {
      key: "cift",
      tab: "Gelin & Damat İçin",
      tabShort: "Gelin & Damat",
      tabIcon: "Heart",
      eyebrow: "Gelin & damat için",
      title1: "Düğününüzü Planlayın,",
      title2: "Stresi Bize Bırakın",
      text: "Teklif alın, karşılaştırın, bütçenizi ve misafirlerinizi tek panelden yönetin. Çiftler için üyelik her zaman ücretsiz.",
      image: "/images/panel-cift.webp",
      imageAlt: "Bahçede sarılan gelin ve damat",
      points: [
        { icon: "Gavel", label: "Tek talep, birden çok teklif" },
        { icon: "Wallet", label: "Bütçe, ajanda ve yapılacaklar" },
        { icon: "Mail", label: "Online davetiye ve LCV takibi" },
      ],
      ctas: [
        { label: "Düğününü Planla", href: "/dugun-planla", primary: true },
        { label: "Ücretsiz Çift Hesabı Aç", href: "/kayit/cift" },
      ],
    },
    {
      key: "isletme",
      tab: "İşletmeler İçin",
      tabShort: "İşletmeler",
      tabIcon: "Store",
      eyebrow: "İşletmeler için",
      title1: "İşletmenizi Evlenecek",
      title2: "Çiftlerle Buluşturun",
      text: "Salon, gelinlik, fotoğraf ya da organizasyon: talepleri, teklifleri, takviminizi ve rezervasyonlarınızı tek panelden yönetin. Kayıt ücretsiz.",
      image: "/images/panel-salon.webp",
      imageAlt: "Düğüne hazırlanmış şık bir salon",
      points: [
        { icon: "Inbox", label: "Bölgenizdeki çiftlerden doğrudan talep" },
        { icon: "CalendarCheck", label: "Takvim ve rezervasyon yönetimi" },
        { icon: "CheckCircle2", label: "Doğrulanmış profil ve gerçek yorumlar" },
      ],
      ctas: [
        { label: "İşletmenizi Ücretsiz Kaydedin", href: "/kayit/isletme", primary: true },
        { label: "İşletmeler İçin", href: "/isletmeler-icin" },
      ],
    },
  ];
}

export function HeroShowcase({ intro, subtitle }: { intro: HeroIntro; subtitle: ReactNode }) {
  const slides = buildSlides(intro, subtitle);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [cycle, setCycle] = useState(0); // ilerleme çubuğunu yeniden başlatmak için
  const hovering = useRef(false);
  const focused = useRef(false);
  const tablist = useRef<HTMLDivElement>(null);
  // Yalnızca ilk sahnenin görseli hemen yüklenir; diğerleri sayfa yüklendikten sonra boşta ya da sahne değişince gelir.
  const [loaded, setLoaded] = useState<boolean[]>(() => slides.map((_, i) => i === 0));
  const loadAll = useCallback(() => setLoaded((l) => (l.every(Boolean) ? l : l.map(() => true))), []);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      timer = setTimeout(loadAll, 3000);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (timer) clearTimeout(timer);
    };
  }, [loadAll]);

  // Mobilde sekmeler yatay kayar: etkin sekmeyi sayfayı dikey kaydırmadan görünür alana getir.
  useEffect(() => {
    const list = tablist.current;
    const tab = list?.children[active] as HTMLElement | undefined;
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - list.clientWidth / 2 + tab.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  const go = useCallback(
    (i: number) => {
      loadAll();
      setActive(((i % slides.length) + slides.length) % slides.length);
      setCycle((c) => c + 1);
    },
    [slides.length, loadAll],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    const vis = () => setPaused(document.hidden || hovering.current || focused.current);
    document.addEventListener("visibilitychange", vis);
    return () => {
      mq.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const running = !paused && !reduced;

  const syncPause = () => setPaused(document.hidden || hovering.current || focused.current);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="tanıtım"
      aria-label="DüğünOS tanıtımı"
      onMouseEnter={() => {
        hovering.current = true;
        syncPause();
      }}
      onMouseLeave={() => {
        hovering.current = false;
        syncPause();
      }}
      onFocus={(e) => {
        if (!(e.target as HTMLElement).matches?.(":focus-visible")) return;
        focused.current = true;
        syncPause();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          focused.current = false;
          syncPause();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(active + 1);
        if (e.key === "ArrowLeft") go(active - 1);
      }}
    >
      {/* Masaüstü görsel katmanı (sağ yarı) */}
      <div aria-hidden className="pointer-events-none absolute top-0 right-0 hidden h-[560px] w-[56%] overflow-hidden md:block">
        {slides.map((s, i) => {
          const r = responsiveImg(s.image, "56vw");
          return (
            <div key={s.key} className={cn("hero-slide-img absolute inset-0", i === active && "is-active")}>
              {loaded[i] && (
                <picture>
                  <source media="(min-width: 768px)" srcSet={r.srcSet ?? r.src} sizes={r.sizes} />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={BLANK} alt="" className="h-full w-full object-cover object-center" fetchPriority={i === 0 ? "high" : "low"} decoding={i === 0 ? "sync" : "async"} />
                </picture>
              )}
            </div>
          );
        })}
        <div className="hero-fade absolute inset-0" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-4 pt-8 sm:px-6 lg:px-10 lg:pt-10">
        {/* Mobil görsel */}
        <div className="relative mb-5 aspect-[16/9] w-full overflow-hidden rounded-3xl md:hidden">
          {slides.map((s, i) => {
            const r = responsiveImg(s.image, "calc(100vw - 32px)");
            return (
              <div key={s.key} className={cn("hero-slide-img absolute inset-0", i === active && "is-active")}>
                {loaded[i] && (
                  <picture>
                    <source media="(max-width: 767px)" srcSet={r.srcSet ?? r.src} sizes={r.sizes} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={BLANK} alt={i === active ? s.imageAlt : ""} className="h-full w-full object-cover" fetchPriority={i === 0 ? "high" : "low"} decoding={i === 0 ? "sync" : "async"} />
                  </picture>
                )}
              </div>
            );
          })}
          <div className="absolute right-3 bottom-3 flex gap-1.5">
            {slides.map((s, i) => (
              <span key={s.key} aria-hidden className={cn("h-1.5 rounded-full bg-white transition-all", i === active ? "w-6" : "w-1.5 opacity-60")} />
            ))}
          </div>
        </div>

        {/* Sahne sekmeleri + ilerleme çubuğu */}
        <div ref={tablist} role="tablist" aria-label="Tanıtım sahneleri" className="relative -mx-4 flex gap-1.5 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:gap-2 sm:overflow-visible sm:px-0">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              id={`hero-tab-${s.key}`}
              aria-selected={i === active}
              aria-controls={`hero-panel-${s.key}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => go(i)}
              className={cn(
                "relative flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full border px-3 py-1.5 text-[12px] whitespace-nowrap sm:px-3.5 sm:text-[13px] font-semibold transition-colors",
                i === active ? "border-plum bg-plum text-white" : "border-line bg-white/80 text-ink backdrop-blur hover:border-brand/40 hover:text-brand",
              )}
            >
              <Icon name={s.tabIcon} className="size-3.5 shrink-0" />
              <span className="sm:hidden">{s.tabShort}</span>
              <span className="hidden sm:inline">{s.tab}</span>
              {i === active && (
                <span
                  key={cycle}
                  aria-hidden
                  className="hero-progress absolute inset-x-0 bottom-0 h-[3px] origin-left bg-brand"
                  style={{ animationDuration: `${DURATION}ms`, animationPlayState: running ? "running" : "paused" }}
                  onAnimationEnd={() => go(active + 1)}
                />
              )}
            </button>
          ))}
        </div>

        {/* Metin sahneleri: hepsi aynı ızgara hücresinde üst üste, en uzunu yüksekliği belirler (zıplama olmaz) */}
        <div className="mt-5 grid max-w-[720px]">
          {slides.map((s, i) => {
            const on = i === active;
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.key}
                id={`hero-panel-${s.key}`}
                role="tabpanel"
                aria-labelledby={`hero-tab-${s.key}`}
                aria-hidden={!on}
                inert={!on}
                className={cn("hero-slide-text col-start-1 row-start-1", on && "is-active")}
              >
                <p className="hero-line flex items-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-brand uppercase sm:text-xs sm:tracking-[0.35em]" style={{ ["--d" as string]: "0ms" }}>
                  <span className="h-px w-8 bg-brand/50" /> {s.eyebrow} <span className="h-px w-8 bg-brand/50" />
                </p>
                <Title className="hero-line mt-4 font-display text-[38px] leading-[1.08] font-semibold text-plum sm:text-[50px] lg:text-[58px]" style={{ ["--d" as string]: "90ms" }}>
                  {s.title1}
                  <br />
                  <em className="font-semibold text-brand [font-family:var(--font-poppins-italic),var(--font-poppins),sans-serif]">{s.title2}</em>
                </Title>
                <p className="hero-line mt-4 max-w-[540px] text-lg text-ink/90 sm:text-xl" style={{ ["--d" as string]: "180ms" }}>
                  {s.text}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.points.map((p, j) => (
                    <li
                      key={p.label}
                      className="hero-line flex items-center gap-1.5 rounded-full border border-line bg-white/85 px-3 py-1.5 text-[13px] font-medium text-ink shadow-[var(--shadow-soft)] backdrop-blur"
                      style={{ ["--d" as string]: `${260 + j * 70}ms` }}
                    >
                      <Icon name={p.icon} className="size-4 shrink-0 text-brand" />
                      {p.label}
                    </li>
                  ))}
                </ul>
                <div className="hero-line mt-6 flex flex-wrap gap-3" style={{ ["--d" as string]: "480ms" }}>
                  {s.ctas.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className={cn(
                        "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors",
                        c.primary ? "bg-brand text-white shadow-[0_8px_20px_-8px_rgb(220_0_82/0.6)] hover:bg-brand-600" : "border border-plum/25 bg-white/90 text-plum hover:border-brand hover:text-brand",
                      )}
                    >
                      {c.label}
                      {c.primary && <Icon name="ArrowRight" className="size-4" />}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Önceki / sonraki */}
        <div className="absolute top-[470px] right-6 hidden gap-2 md:flex lg:right-10">
          <button type="button" onClick={() => go(active - 1)} aria-label="Önceki sahne" className="grid size-10 place-items-center rounded-full border border-white/70 bg-white/80 text-plum shadow-[var(--shadow-soft)] backdrop-blur hover:text-brand">
            <Icon name="ChevronLeft" className="size-5" />
          </button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Sonraki sahne" className="grid size-10 place-items-center rounded-full border border-white/70 bg-white/80 text-plum shadow-[var(--shadow-soft)] backdrop-blur hover:text-brand">
            <Icon name="ChevronRight" className="size-5" />
          </button>
        </div>

        <div className="pointer-events-none absolute top-28 left-[60%] hidden size-32 place-items-center rounded-full border-2 border-amber-300/80 bg-plum/85 p-4 text-center 2xl:grid">
          <div>
            <Icon name="Crown" className="mx-auto size-6 text-amber-300" />
            <p className="mt-1 font-display text-lg leading-tight font-semibold text-white">{intro.badge}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
