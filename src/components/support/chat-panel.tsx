"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { SUPPORT_ENTRIES, SUPPORT_TOPICS, type SupportTopic } from "@/content/destek";
import { cn } from "@/lib/cn";
import { MAX_QUESTION, type SupportMessage, type SupportState } from "@/lib/support";

const URL_ = "/api/v1/destek";
const EMPTY: SupportState = { status: null, messages: [], offerHuman: false, known: false };
const time = (iso: string) => new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
const topicFor = (page: string): SupportTopic | null => (/^\/(isletme|isletmeler-icin|kayit\/isletme|akademi)/.test(page) ? "isletme" : /^\/(panel|ciftler-icin|kayit\/cift|dugun-planla)/.test(page) ? "cift" : /^\/(giris|sifre)/.test(page) ? "hesap" : null);

export function ChatPanel({ page, onClose, onState }: { page: string; onClose: () => void; onState: (s: SupportState) => void }) {
  const [state, setState] = useState<SupportState>(EMPTY);
  const [loaded, setLoaded] = useState(false);
  const [text, setText] = useState("");
  /** Gönderilen ama henüz yanıtı gelmeyen mesaj */
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [topic, setTopic] = useState<SupportTopic | null>(topicFor(page));
  const [menu, setMenu] = useState(false);
  const [human, setHuman] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const area = useRef<HTMLTextAreaElement>(null);
  const busy = useRef(false);

  const apply = useCallback((s: SupportState) => {
    setState(s);
    onState(s);
  }, [onState]);

  useEffect(() => {
    let live = true;
    const load = () => fetch(`${URL_}?acik=1`).then((r) => (r.ok ? (r.json() as Promise<SupportState>) : null)).catch(() => null);
    void load().then((s) => {
      if (!live) return;
      if (s && !busy.current) apply(s);
      setLoaded(true);
    });
    const t = setInterval(() => {
      if (document.hidden || busy.current) return;
      void load().then((s) => live && !busy.current && s && apply(s));
    }, state.status === "waiting" || state.status === "human" ? 8000 : 60_000);
    return () => {
      live = false;
      clearInterval(t);
    };
  }, [apply, state.status]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    // Telefonda klavye kendiliğinden açılmasın
    if (window.matchMedia("(min-width: 640px)").matches) area.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const count = state.messages.length;
  useEffect(() => {
    // İlk açılışta karşılama metni üstte görünür kalsın
    if (count > 0 || pending !== null || human) box.current?.scrollTo({ top: box.current.scrollHeight });
  }, [count, pending, state.offerHuman, human, menu, topic, loaded]);

  async function post(body: Record<string, unknown>, shown?: string) {
    if (busy.current) return false;
    busy.current = true;
    setError("");
    setPending(shown ?? "");
    setMenu(false);
    try {
      const r = await fetch(URL_, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...body, sayfa: page }) });
      const d = (await r.json().catch(() => ({}))) as SupportState & { hata?: string };
      if (!r.ok) {
        setError(d.hata ?? "Mesajınız gönderilemedi. Yeniden deneyin.");
        return false;
      }
      apply(d);
      return true;
    } catch {
      setError("Bağlantı kurulamadı. İnternetinizi kontrol edip yeniden deneyin.");
      return false;
    } finally {
      busy.current = false;
      setPending(null);
    }
  }

  async function send() {
    const t = text.trim();
    if (!t || busy.current) return;
    setText("");
    // Gönderilemeyen metin kaybolmasın
    if (!(await post({ islem: "yaz", metin: t }, t))) setText(t);
    area.current?.focus();
  }

  const withTeam = state.status === "waiting" || state.status === "human";
  const fresh = count === 0 && pending === null;
  const showForm = !withTeam && (human || state.offerHuman) && pending === null;
  const questions = topic ? SUPPORT_ENTRIES.filter((e) => e.konu === topic && e.hazir) : [];

  return (
    <section role="dialog" aria-label="DüğünOS destek sohbeti" className="fixed inset-0 z-[60] flex h-dvh flex-col bg-ivory sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(660px,calc(100dvh-48px))] sm:w-[400px] sm:overflow-hidden sm:rounded-3xl sm:shadow-[0_24px_70px_-16px_rgb(36_27_43/0.45)] sm:ring-1 sm:ring-line print:hidden">
      <header className="flex items-center gap-3 bg-plum px-4 py-3 text-white">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white"><LogoMark className="h-6 w-6" /></span>
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-semibold">{withTeam ? "DüğünOS Ekibi" : "DüğünOS Asistan"}</p>
          <p className="text-[13px] text-white/80">{state.status === "waiting" ? "Mesajınız ekibimize ulaştı" : state.status === "human" ? "Ekibimizle yazışıyorsunuz" : "Yapay zekâ destekli yardım"}</p>
        </div>
        {count > 0 && (
          <button type="button" onClick={() => { setHuman(false); setTopic(topicFor(page)); void post({ islem: "yeni" }); }} className="grid size-10 place-items-center rounded-full hover:bg-white/15" aria-label="Yeni sohbet başlat" title="Yeni sohbet"><Icon name="PenLine" className="size-5" /></button>
        )}
        <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-white/15" aria-label="Sohbeti kapat"><Icon name="X" className="size-5" /></button>
      </header>

      <div ref={box} className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite">
        <Bubble role="bot" body="Merhaba, ben DüğünOS Asistan. Düğün hazırlığı, işletme kaydı ya da hesabınızla ilgili sorunuzu yazın. Çözemezsem sizi ekibimize aktarırım." />
        {state.messages.map((m) => <Message key={m.id} m={m} rate={!withTeam} onRate={(iyi) => void post({ islem: "oy", id: m.id, iyi })} onNavigate={onClose} />)}
        {pending && <Bubble role="visitor" body={pending} />}
        {pending && !withTeam && (
          <div className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 ring-1 ring-line" role="status" aria-label="Asistan yazıyor">
            {[0, 150, 300].map((d) => <span key={d} className="size-2 animate-bounce rounded-full bg-brand-soft motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }} />)}
          </div>
        )}
        {loaded && (fresh || menu) && !withTeam && (
          <div className="space-y-2 pt-1">
            <div className="flex flex-wrap gap-2">
              {SUPPORT_TOPICS.map((t) => (
                <button key={t.key} type="button" onClick={() => setTopic(t.key)} aria-pressed={topic === t.key} className={cn("flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold", topic === t.key ? "bg-plum text-white" : "bg-white text-plum ring-1 ring-plum/25 hover:bg-powder-50")}>
                  <Icon name={t.icon} className="size-4" /> {t.label}
                </button>
              ))}
            </div>
            {questions.length > 0 && (
              <ul className="overflow-hidden rounded-2xl bg-white ring-1 ring-line">
                {questions.map((q) => (
                  <li key={q.id} className="border-b border-line last:border-0">
                    <button type="button" onClick={() => void post({ islem: "hazir", id: q.id }, q.soru)} className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm font-medium text-ink hover:bg-powder-50">
                      <span className="flex-1">{q.soru}</span>
                      <Icon name="ChevronRight" className="size-4 shrink-0 text-brand" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {showForm && <HandOff known={state.known} onSubmit={async (v) => { if (await post({ islem: "aktar", ...v })) setHuman(false); }} onCancel={human && !state.offerHuman ? () => setHuman(false) : undefined} />}
        {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-[13px] text-red-800">{error}</p>}
      </div>

      <footer className="border-t border-line bg-white px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {!withTeam && (
          <div className="mb-2 flex gap-2">
            {!fresh && <button type="button" onClick={() => setMenu((v) => !v)} aria-expanded={menu} className="flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-plum hover:bg-powder-50"><Icon name="ListChecks" className="size-4" /> Hazır sorular</button>}
            {!showForm && <button type="button" onClick={() => setHuman(true)} className="flex h-8 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-plum hover:bg-powder-50"><Icon name="UserRound" className="size-4" /> Ekibe aktar</button>}
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); void send(); }} className="flex items-end gap-2">
          <textarea
            ref={area}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                void send();
              }
            }}
            rows={Math.min(4, Math.max(1, text.split("\n").length, Math.ceil(text.length / 38)))}
            maxLength={MAX_QUESTION}
            placeholder={withTeam ? "Ekibimize yazın" : "Sorunuzu yazın"}
            aria-label={withTeam ? "Ekibimize mesaj" : "Sorunuz"}
            className={cn(inputClass, "resize-none text-base sm:text-[15px]")}
          />
          <button type="submit" disabled={!text.trim() || pending !== null} className="brand-gradient grid size-11 shrink-0 place-items-center rounded-full text-white disabled:opacity-40" aria-label="Gönder"><Icon name="Send" className="size-5" /></button>
        </form>
        <p className="mt-2 px-1 text-[11px] leading-snug text-muted">
          {withTeam ? "Mesajlarınız yalnızca talebinizi yanıtlamak için kullanılır." : "Yanıtları yapay zekâ hazırlar, hata yapabilir. Şifre, kart ya da kimlik bilgisi yazmayın."}{" "}
          <Link href="/yasal/kvkk-aydinlatma-metni" target="_blank" className="underline">KVKK</Link>
        </p>
      </footer>
    </section>
  );
}

function Bubble({ role, body }: { role: SupportMessage["role"]; body: string }) {
  return <p className={cn("w-fit max-w-[85%] rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed break-words whitespace-pre-line", role === "visitor" ? "ml-auto rounded-br-md bg-plum text-white" : role === "human" ? "rounded-bl-md bg-powder text-ink ring-1 ring-brand/20" : "rounded-bl-md bg-white text-ink ring-1 ring-line")}>{body}</p>;
}

function Message({ m, rate, onRate, onNavigate }: { m: SupportMessage; rate: boolean; onRate: (good: boolean) => void; onNavigate: () => void }) {
  return (
    <div>
      {m.role === "human" && <p className="mb-1 text-xs font-semibold text-plum">DüğünOS Ekibi</p>}
      <Bubble role={m.role} body={m.body} />
      {m.links.length > 0 && (
        <div className="mt-2 flex max-w-[85%] flex-wrap gap-2">
          {m.links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => window.matchMedia("(max-width: 639px)").matches && onNavigate()} className="flex min-h-9 items-center gap-1.5 rounded-2xl border border-brand/40 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-brand hover:bg-brand-50">
              {l.label} <Icon name="ArrowRight" className="size-3.5 shrink-0" />
            </Link>
          ))}
        </div>
      )}
      <div className={cn("mt-1 flex items-center gap-1 text-[11px] text-muted", m.role === "visitor" && "justify-end")}>
        <time dateTime={m.at}>{time(m.at)}</time>
        {m.role === "bot" && rate && (
          <>
            <button type="button" onClick={() => onRate(true)} aria-pressed={m.helpful === true} className={cn("ml-1 rounded-full px-2 py-1 font-semibold hover:bg-powder-50", m.helpful === true && "text-success")}>İşe yaradı</button>
            <button type="button" onClick={() => onRate(false)} aria-pressed={m.helpful === false} className={cn("rounded-full px-2 py-1 font-semibold hover:bg-powder-50", m.helpful === false && "text-red-700")}>Yaramadı</button>
          </>
        )}
      </div>
    </div>
  );
}

function HandOff({ known, onSubmit, onCancel }: { known: boolean; onSubmit: (v: { ad?: string; eposta?: string }) => Promise<void>; onCancel?: () => void }) {
  const [busy, setBusy] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        setBusy(true);
        await onSubmit(known ? {} : { ad: String(fd.get("ad") ?? ""), eposta: String(fd.get("eposta") ?? "") });
        setBusy(false);
      }}
      className="space-y-3 rounded-2xl bg-white p-4 ring-1 ring-brand/25"
    >
      <p className="text-sm font-semibold text-plum">Ekibimize aktaralım</p>
      <p className="text-[13px] text-muted">{known ? "Yanıt burada görünür; sitede değilseniz hesabınızdaki e-postaya da gelir." : "Yanıt burada görünür; sitede değilseniz e-postanıza da gelir."}</p>
      {!known && (
        <>
          <input name="ad" required minLength={2} maxLength={120} autoComplete="name" placeholder="Adınız" aria-label="Adınız" className={cn(inputClass, "text-base sm:text-[15px]")} />
          <input name="eposta" type="email" required maxLength={320} autoComplete="email" placeholder="E-posta adresiniz" aria-label="E-posta adresiniz" className={cn(inputClass, "text-base sm:text-[15px]")} />
        </>
      )}
      <div className="flex items-center gap-2">
        <button type="submit" disabled={busy} className={buttonClass("primary", "md")}>{busy ? "Aktarılıyor…" : "Ekibe aktar"}</button>
        {onCancel && <button type="button" onClick={onCancel} className={buttonClass("ghost", "md")}>Vazgeç</button>}
      </div>
    </form>
  );
}
