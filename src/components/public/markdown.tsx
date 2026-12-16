import Link from "next/link";
import type { ReactNode } from "react";

/** Güvenli, küçük bir Markdown alt kümesi: başlık, paragraf, liste, alıntı, **kalın**, [bağlantı](/adres). HTML çalıştırılmaz. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((\/[^\s)]*|https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<strong key={`${key}-${i++}`}>{m[1]}</strong>);
    else if (m[3].startsWith("/")) out.push(<Link key={`${key}-${i++}`} href={m[3]} className="text-brand underline">{m[2]}</Link>);
    else out.push(<a key={`${key}-${i++}`} href={m[3]} rel="nofollow noopener" className="text-brand underline">{m[2]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source }: { source: string }) {
  // Paragrafın hemen altındaki listeyi (boş satır olmadan) ayrı blok say
  const lines = source.replace(/\r/g, "").split("\n");
  const normalized = lines.map((l, i) => (i > 0 && /^[-*] /.test(l) && lines[i - 1].trim() && !/^[-*] /.test(lines[i - 1]) ? `\n${l}` : l)).join("\n");
  const blocks = normalized.split(/\n{2,}/);
  return (
    <div className="space-y-4 leading-relaxed text-ink">
      {blocks.map((b, i) => {
        const k = String(i);
        if (b.startsWith("### ")) return <h3 key={k} className="pt-2 text-lg font-semibold text-plum">{inline(b.slice(4), k)}</h3>;
        if (b.startsWith("## ")) return <h2 key={k} className="pt-3 font-serif text-2xl font-semibold text-plum">{inline(b.slice(3), k)}</h2>;
        if (b.startsWith("> ")) return <blockquote key={k} className="rounded-xl border-l-4 border-warning bg-amber-50 px-4 py-3 text-sm">{inline(b.replace(/^> ?/gm, ""), k)}</blockquote>;
        if (/^[-*] /.test(b)) return <ul key={k} className="list-disc space-y-1 pl-6">{b.split("\n").map((li, j) => <li key={j}>{inline(li.replace(/^[-*] /, ""), `${k}-${j}`)}</li>)}</ul>;
        return <p key={k}>{inline(b, k)}</p>;
      })}
    </div>
  );
}
