"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { MailFolder } from "@/lib/mail-center";
import { updateMailThreads } from "@/server/actions/mailbox";

/** Okuma görünümündeki işlemler. Yazışma başka klasöre taşınınca listeye dönülür. */
export function ThreadActions({ id, folder, starred, listHref }: { id: string; folder: MailFolder; starred: boolean; listHref: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const run = (op: string, leave: boolean) =>
    start(async () => {
      const fd = new FormData();
      fd.set("op", op);
      fd.append("id", id);
      await updateMailThreads(fd);
      if (leave) router.push(listHref, { scroll: false });
    });
  const btn = (op: string, label: string, icon: string, leave = true) => (
    <button key={op} type="button" disabled={pending} title={label} aria-label={label} onClick={() => (op === "kalici-sil" ? setConfirming(true) : run(op, leave))} className="grid size-9 place-items-center rounded-full text-ink hover:bg-powder-50 disabled:opacity-50">
      <Icon name={icon} className={cn("size-[18px]", op === "yildiz-kaldir" && "fill-warning text-warning")} />
    </button>
  );
  if (confirming)
    return (
      <div className="flex items-center gap-2 text-[13px]">
        <span className="font-medium text-red-700">Geri alınamaz. Silinsin mi?</span>
        <button type="button" disabled={pending} onClick={() => run("kalici-sil", true)} className="rounded-full bg-red-600 px-3 py-1 font-semibold text-white">Evet, sil</button>
        <button type="button" onClick={() => setConfirming(false)} className="rounded-full px-2 py-1 font-semibold text-muted hover:bg-stone-100">Vazgeç</button>
      </div>
    );
  return (
    <div className="flex items-center">
      {starred ? btn("yildiz-kaldir", "Yıldızı kaldır", "Star", false) : btn("yildizla", "Yıldızla", "Star", false)}
      {folder === "inbox" && btn("okunmadi", "Okunmadı olarak işaretle", "Mail")}
      {folder === "inbox" ? btn("arsivle", "Arşivle", "Archive") : btn("gelen-kutusu", folder === "spam" ? "İstenmeyen değil" : "Gelen kutusuna taşı", "Inbox")}
      {(folder === "inbox" || folder === "archive") && btn("istenmeyen", "İstenmeyen olarak işaretle", "Ban")}
      {folder === "trash" ? btn("kalici-sil", "Kalıcı sil", "Trash2") : btn("cop", "Çöp kutusuna taşı", "Trash2")}
    </div>
  );
}
