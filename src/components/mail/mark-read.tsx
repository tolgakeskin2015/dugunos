"use client";
import { useEffect } from "react";
import { markMailRead } from "@/server/actions/mailbox";

/** Yazışma ekranda açılınca okundu sayılır. */
export function MarkRead({ id, unread }: { id: string; unread: boolean }) {
  useEffect(() => {
    if (unread) void markMailRead(id).catch(() => undefined);
    // Açıkken "okunmadı" yapılırsa hemen geri alınmasın diye yalnızca yazışma değişince çalışır
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  return null;
}
