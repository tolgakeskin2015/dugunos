"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { inviteFileName, whatsappLink } from "@/lib/vendor-invite";
import { INVITE_PATH } from "@/lib/customer-invite";
import { markCustomerInviteWhatsapp } from "@/server/actions/customer-invites";
import { markInviteWhatsapp } from "@/server/actions/vendor-invites";

/**
 * Davetiyeyi paylaşma düğmeleri (firma ve müşteri davetleri): WhatsApp (telefonda görsel + metin birlikte paylaşılır),
 * görseli indir (kare / dikey), bağlantıyı kopyala.
 */
export function InviteShare({ kind = "vendor", code, businessName, phone, message, url, compact = false }: { kind?: "vendor" | "customer"; code: string; businessName: string; phone?: string | null; message: string; url: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const image = `${kind === "customer" ? INVITE_PATH : "/d"}/${code}/gorsel`;
  const btn = cn("inline-flex items-center gap-1.5 rounded-full font-semibold transition", compact ? "px-3 py-1.5 text-xs" : "px-4 py-2.5 text-sm");

  async function whatsapp() {
    setBusy(true);
    void (kind === "customer" ? markCustomerInviteWhatsapp : markInviteWhatsapp)(code).catch(() => undefined);
    try {
      // Telefonda: görsel dosyasıyla birlikte paylaşım menüsü (WhatsApp'ı seçince görsel + metin gider)
      if (typeof navigator !== "undefined" && navigator.canShare && /Android|iPhone|iPad/i.test(navigator.userAgent)) {
        const blob = await fetch(`${image}?boyut=kare`).then((r) => r.blob());
        const file = new File([blob], inviteFileName(businessName, "kare"), { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text: message });
          return;
        }
      }
      window.open(whatsappLink(phone, message), "_blank", "noopener");
    } catch {
      /* kullanıcı paylaşımı kapattı */
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" onClick={whatsapp} disabled={busy} className={cn(btn, "bg-[#25D366] text-white hover:bg-[#1ebe5b] disabled:opacity-60")}>
        <Icon name="Send" className="size-4" /> WhatsApp
      </button>
      <a href={`${image}?boyut=kare&indir=1`} className={cn(btn, "bg-plum text-white hover:bg-plum/90")} download>
        <Icon name="Download" className="size-4" /> Kare
      </a>
      <a href={`${image}?boyut=dikey&indir=1`} className={cn(btn, "bg-plum text-white hover:bg-plum/90")} download>
        <Icon name="Download" className="size-4" /> Dikey
      </a>
      <button
        type="button"
        onClick={() => navigator.clipboard?.writeText(url).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); })}
        className={cn(btn, "border border-line bg-white text-ink hover:border-brand")}
      >
        <Icon name="Copy" className="size-4" /> {copied ? "Kopyalandı" : "Bağlantı"}
      </button>
    </div>
  );
}
