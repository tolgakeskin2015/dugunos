"use client";
import Link from "next/link";
import { useState, useTransition } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { MailView } from "@/lib/mail-center";
import { updateMailThreads } from "@/server/actions/mailbox";

export type ThreadRow = { id: string; who: string; subject: string; snippet: string; when: string; unread: boolean; starred: boolean; files: boolean; count: number; href: string };

const BULK: Record<Exclude<MailView, "taslaklar">, [op: string, label: string, icon: string][]> = {
  gelen: [["okundu", "Okundu", "MailOpen"], ["okunmadi", "Okunmadı", "Mail"], ["arsivle", "Arşivle", "Archive"], ["istenmeyen", "İstenmeyen", "Ban"], ["cop", "Sil", "Trash2"]],
  yildizli: [["yildiz-kaldir", "Yıldızı kaldır", "Star"], ["arsivle", "Arşivle", "Archive"], ["cop", "Sil", "Trash2"]],
  gonderilen: [["arsivle", "Arşivle", "Archive"], ["cop", "Sil", "Trash2"]],
  arsiv: [["gelen-kutusu", "Gelen kutusuna taşı", "Inbox"], ["cop", "Sil", "Trash2"]],
  istenmeyen: [["gelen-kutusu", "İstenmeyen değil", "Inbox"], ["cop", "Sil", "Trash2"]],
  cop: [["gelen-kutusu", "Geri al", "Inbox"], ["kalici-sil", "Kalıcı sil", "Trash2"]],
};

export function ThreadList({ rows, view, activeId, compact }: { rows: ThreadRow[]; view: Exclude<MailView, "taslaklar">; activeId?: string; compact: boolean }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [confirming, setConfirming] = useState(false);
  const [pending, start] = useTransition();
  const ids = picked.filter((id) => rows.some((r) => r.id === id));
  const run = (op: string, list: string[]) =>
    start(async () => {
      const fd = new FormData();
      fd.set("op", op);
      list.forEach((id) => fd.append("id", id));
      await updateMailThreads(fd);
      if (list === ids) setPicked([]);
      setConfirming(false);
    });
  return (
    <div className={cn(pending && "opacity-60")}>
      <div className="flex min-h-12 flex-wrap items-center gap-1 border-b border-line px-3 py-1.5">
        <label className="flex items-center gap-2 px-1 py-2 text-[13px] text-muted">
          <input type="checkbox" className="size-4 accent-brand" checked={ids.length > 0 && ids.length === rows.length} onChange={(e) => setPicked(e.target.checked ? rows.map((r) => r.id) : [])} aria-label="Bu sayfadakilerin tümünü seç" />
          {ids.length ? `${ids.length} seçili` : "Tümünü seç"}
        </label>
        {ids.length > 0 &&
          (confirming ? (
            <span className="flex items-center gap-2 text-[13px]">
              <span className="font-medium text-red-700">Geri alınamaz. Silinsin mi?</span>
              <button type="button" disabled={pending} onClick={() => run("kalici-sil", ids)} className="rounded-full bg-red-600 px-3 py-1 font-semibold text-white">Evet, sil</button>
              <button type="button" onClick={() => setConfirming(false)} className="rounded-full px-2 py-1 font-semibold text-muted hover:bg-stone-100">Vazgeç</button>
            </span>
          ) : (
            BULK[view].map(([op, label, icon]) => (
              <button key={op} type="button" disabled={pending} title={label} aria-label={label} onClick={() => (op === "kalici-sil" ? setConfirming(true) : run(op, ids))} className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[13px] font-semibold text-ink hover:bg-powder-50">
                <Icon name={icon} className="size-4" />
                <span className={compact ? "sr-only" : "hidden sm:inline"}>{label}</span>
              </button>
            ))
          ))}
      </div>
      <ul className="divide-y divide-line">
        {rows.map((r) => (
          <li key={r.id} className={cn("relative flex items-start gap-1 pr-3 pl-3 hover:bg-powder-50/60", r.id === activeId && "bg-powder-50", r.unread && "before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-r before:bg-brand")}>
            <input type="checkbox" className="mx-1 mt-4 size-4 shrink-0 accent-brand" checked={ids.includes(r.id)} onChange={(e) => setPicked(e.target.checked ? [...ids, r.id] : ids.filter((x) => x !== r.id))} aria-label={`Seç: ${r.subject}`} />
            <button type="button" disabled={pending} onClick={() => run(r.starred ? "yildiz-kaldir" : "yildizla", [r.id])} aria-pressed={r.starred} aria-label={r.starred ? "Yıldızı kaldır" : "Yıldızla"} className="mt-2.5 grid size-7 shrink-0 place-items-center rounded-full hover:bg-white">
              <Icon name="Star" className={cn("size-4", r.starred ? "fill-warning text-warning" : "text-stone-400")} />
            </button>
            <Link href={r.href} scroll={false} aria-current={r.id === activeId ? "true" : undefined} className="block min-w-0 flex-1 py-3 pl-1">
              <span className="flex items-baseline gap-2">
                <span className={cn("min-w-0 flex-1 truncate text-sm", r.unread ? "font-bold text-ink" : "font-medium text-ink")}>
                  {r.who}
                  {r.count > 1 && <span className="ml-1.5 text-xs font-normal text-muted">{r.count}</span>}
                </span>
                {r.unread && <span className="sr-only">Okunmadı</span>}
                <span className={cn("shrink-0 text-xs", r.unread ? "font-semibold text-brand" : "text-muted")}>{r.when}</span>
              </span>
              <span className={cn("mt-0.5 flex items-center gap-1.5 text-sm", r.unread ? "font-semibold text-ink" : "text-ink/85")}>
                <span className="truncate">{r.subject}</span>
                {r.files && <Icon name="Paperclip" className="size-3.5 shrink-0 text-muted" />}
              </span>
              <span className="mt-0.5 block truncate text-[13px] text-muted">{r.snippet || " "}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

