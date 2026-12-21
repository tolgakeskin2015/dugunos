"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import type { CardLayout } from "@/lib/invitation-card";
import { downloadCard } from "./card-export";

/** Misafirin davetiyeyi telefonuna görsel olarak kaydetmesi için. */
export function CardDownloadButton({ layout, names }: { layout: CardLayout; names: { name1: string; name2: string } }) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await downloadCard(layout, names, "png");
        } finally {
          setBusy(false);
        }
      }}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-(--w-accent,var(--color-brand)) hover:underline disabled:opacity-60"
    >
      <Icon name="Image" className="size-4" />
      {busy ? "Hazırlanıyor…" : "Davetiyeyi kaydet"}
    </button>
  );
}
