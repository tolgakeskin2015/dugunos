import Link from "next/link";
import type { ReactNode } from "react";
import { slugify } from "@/lib/slug";

/**
 * Güvenli, küçük bir Markdown alt kümesi: başlık (## / ###, otomatik çapa), paragraf, madde ve numaralı liste,
 * tablo (| a | b |), alıntı, **kalın**, [bağlantı](/adres). HTML çalıştırılmaz.
 */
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

/** Bağlantı ve kalın işaretlerini atarak düz metin verir (çapa ve içindekiler için). */
export function plainText(md: string) {
  return md.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\([^)]*\)/g, "$1");
}

export function headingId(text: string) {
  return slugify(plainText(text));
}

/** "## " başlıklarından içindekiler listesi üretir. */
export function tableOfContents(source: string) {
  return source
    .replace(/\r/g, "")
    .split("\n")
    .filter((l) => l.startsWith("## "))
    .map((l) => ({ id: headingId(l.slice(3)), label: plainText(l.slice(3)) }));
}

const isUl = (l: string) => /^[-*] /.test(l);
const isOl = (l: string) => /^\d+[.)] /.test(l);
const isRow = (l: string) => /^\|.*\|\s*$/.test(l.trim());
const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

export function Markdown({ source }: { source: string }) {
  // Paragrafın hemen altındaki listeyi/tabloyu (boş satır olmadan) ayrı blok say
  const lines = source.replace(/\r/g, "").split("\n");
  const startsBlock = (l: string) => isUl(l) || isOl(l) || isRow(l);
  const normalized = lines
    .map((l, i) => {
      // Başlık her zaman tek başına bir bloktur
      if (/^#{2,3} /.test(l)) return `\n${l}\n`;
      return i > 0 && startsBlock(l) && lines[i - 1].trim() && !startsBlock(lines[i - 1]) ? `\n${l}` : l;
    })
    .join("\n");
  const blocks = normalized.trim().split(/\n{2,}/).filter((b) => b.trim());
  return (
    <div className="space-y-4 leading-relaxed text-ink">
      {blocks.map((b, i) => {
        const k = String(i);
        if (b.startsWith("### ")) return <h3 key={k} id={headingId(b.slice(4))} className="scroll-mt-24 pt-2 text-lg font-semibold text-plum">{inline(b.slice(4), k)}</h3>;
        if (b.startsWith("## ")) return <h2 key={k} id={headingId(b.slice(3))} className="scroll-mt-24 pt-3 font-display text-2xl font-semibold text-plum">{inline(b.slice(3), k)}</h2>;
        if (b.startsWith("> ")) return <blockquote key={k} className="rounded-xl border-l-4 border-warning bg-amber-50 px-4 py-3 text-sm">{inline(b.replace(/^> ?/gm, ""), k)}</blockquote>;
        if (isUl(b)) return <ul key={k} className="list-disc space-y-1 pl-6">{b.split("\n").map((li, j) => <li key={j}>{inline(li.replace(/^[-*] /, ""), `${k}-${j}`)}</li>)}</ul>;
        if (isOl(b)) return <ol key={k} className="list-decimal space-y-1 pl-6">{b.split("\n").map((li, j) => <li key={j}>{inline(li.replace(/^\d+[.)] /, ""), `${k}-${j}`)}</li>)}</ol>;
        // Tablo bloğu çok satırlıdır; ilk satıra bakılır (tüm blok tek satır regex'ine uymaz)
        if (isRow(b.split("\n")[0])) {
          const rows = b.split("\n").filter((r) => isRow(r) && !/^\|?\s*:?-{2,}/.test(r.trim()));
          const [head, ...body] = rows.map(cells);
          return (
            <div key={k} className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead className="bg-powder/50 text-plum"><tr>{head.map((c, j) => <th key={j} scope="col" className="px-3 py-2 font-semibold">{inline(c, `${k}-h${j}`)}</th>)}</tr></thead>
                <tbody className="divide-y divide-line">{body.map((r, ri) => <tr key={ri}>{r.map((c, j) => <td key={j} className="px-3 py-2 align-top">{inline(c, `${k}-${ri}-${j}`)}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }
        return <p key={k}>{inline(b, k)}</p>;
      })}
    </div>
  );
}
