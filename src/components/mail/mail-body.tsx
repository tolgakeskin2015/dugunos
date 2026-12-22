"use client";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { hasRemoteImages, mailFrameHtml } from "@/lib/mail-center";

const noop = () => () => {};
const URL_RE = /(https?:\/\/[^\s<>"]+)/g;

function PlainText({ text }: { text: string }) {
  return (
    <div className="text-[15px] leading-relaxed break-words whitespace-pre-wrap text-ink">
      {text.split(URL_RE).map((part, i) => (i % 2 ? <a key={i} href={part} target="_blank" rel="noopener noreferrer nofollow" className="text-brand hover:underline">{part}</a> : part))}
    </div>
  );
}

/** Gelen e-postanın gövdesi. HTML ileti betik çalıştıramayan yalıtılmış çerçevede açılır; uzak görseller istenince yüklenir. */
export function MailBody({ text, html, cids }: { text: string; html: string | null; cids: Record<string, string> }) {
  const origin = useSyncExternalStore(noop, () => window.location.origin, () => "");
  const [images, setImages] = useState(false);
  const [height, setHeight] = useState(160);
  const frame = useRef<HTMLIFrameElement>(null);
  const doc = useMemo(() => (html && origin ? mailFrameHtml(html, { origin, images, cids }) : ""), [html, origin, images, cids]);
  const measure = useCallback(() => {
    const d = frame.current?.contentDocument;
    if (d?.body && frame.current?.clientWidth) setHeight(Math.min(20_000, Math.max(60, d.body.scrollHeight + 4)));
  }, []);
  // Kapalı ileti açılınca ya da genişlik değişince yükseklik yeniden ölçülür (kapalıyken ölçülemez)
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [doc, measure]);
  if (!html) return <PlainText text={text || "(Boş e-posta)"} />;
  return (
    <div>
      {!images && hasRemoteImages(html) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2 text-[13px] text-muted">
          <span>Gizliliğiniz için uzaktaki görseller yüklenmedi.</span>
          <button type="button" onClick={() => setImages(true)} className="font-semibold text-brand hover:underline">Görselleri göster</button>
        </div>
      )}
      {doc && (
        <iframe
          ref={frame}
          key={images ? "g" : "m"}
          title="E-posta içeriği"
          srcDoc={doc}
          // allow-scripts bilerek yok: allow-same-origin yalnızca yükseklik ölçümü ve gövde içi görseller içindir
          sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          referrerPolicy="no-referrer"
          onLoad={() => {
            measure();
            const d = frame.current?.contentDocument;
            d?.querySelectorAll("img").forEach((i) => i.addEventListener("load", measure));
          }}
          style={{ height }}
          className="block w-full border-0 bg-white"
        />
      )}
    </div>
  );
}
