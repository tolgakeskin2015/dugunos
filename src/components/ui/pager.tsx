import Link from "next/link";

/** Uzun yönetim listeleri için sayfalama; diğer süzgeçler adreste korunur. */
export function Pager({ page, size, total, params = {} }: { page: number; size: number; total: number; params?: Record<string, string | undefined> }) {
  const pages = Math.ceil(total / size);
  if (pages <= 1) return null;
  const href = (n: number) => `?${new URLSearchParams([...Object.entries(params).filter((e): e is [string, string] => !!e[1]), ["sayfa", String(n)]])}`;
  const cls = "rounded-full bg-white px-4 py-2 font-semibold text-ink ring-1 ring-line hover:bg-powder-50";
  return (
    <nav aria-label="Sayfalar" className="flex items-center justify-between gap-3 text-sm">
      {page > 1 ? <Link href={href(page - 1)} className={cls}>Önceki</Link> : <span />}
      <span className="text-muted">Sayfa {page} / {pages} · {total.toLocaleString("tr-TR")} kayıt</span>
      {page < pages ? <Link href={href(page + 1)} className={cls}>Sonraki</Link> : <span />}
    </nav>
  );
}

export const pageOf = (v: string | undefined) => (/^[1-9]\d{0,4}$/.test(v ?? "") ? Number(v) : 1);
/** Arama metnindeki % ve _ joker sayılmaz */
export const likeOf = (q: string) => `%${q.trim().slice(0, 100).replace(/[\\%_]/g, "\\$&")}%`;
