"use client";
import { useEffect, useMemo, useState, useTransition } from "react";
import { buttonClass } from "@/components/ui/button";
import { inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { DEFAULT_REMINDER, fillReminder } from "@/lib/couple-tools";
import { whatsappShareUrl } from "@/lib/wedding-site";
import { markGuestsReminded } from "@/server/actions/couple-tools";

export type QueueGuest = { id: string; fullName: string; phone: string | null; link: string; rsvpStatus: string; viewed: boolean; remindedAt: string | null; reminderCount: number };

const KEY = "dos_lcv_hatirlatma_metni";

/**
 * Yanıt vermeyen misafirlere sırayla WhatsApp hatırlatması. Mesaj çiftin kendi telefonundan gider;
 * DüğünOS mesaj göndermez, yalnızca kime hatırlatıldığını işaretler.
 */
export function ReminderQueue({ guests, coupleTitle, deadlineText, canEdit }: { guests: QueueGuest[]; coupleTitle: string; deadlineText: string | null; canEdit: boolean }) {
  const [tpl, setTpl] = useState(DEFAULT_REMINDER);
  const [sent, setSent] = useState<Record<string, true>>({});
  const [, start] = useTransition();
  useEffect(() => {
    // Kayıtlı metin tarayıcıdan okunur (sunucu çiziminde varsayılan metin gösterilir)
    const id = requestAnimationFrame(() => {
      const saved = localStorage.getItem(KEY);
      if (saved) setTpl(saved);
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const next = useMemo(() => guests.find((g) => !sent[g.id]) ?? null, [guests, sent]);

  const open = (g: QueueGuest) => {
    const text = fillReminder(tpl, { guestName: g.fullName, coupleTitle, link: g.link, deadlineText });
    window.open(whatsappShareUrl(text, g.phone), "_blank", "noopener,noreferrer");
    setSent((x) => ({ ...x, [g.id]: true }));
    if (canEdit) start(async () => void (await markGuestsReminded([g.id])));
  };

  const sample = guests[0] ? fillReminder(tpl, { guestName: guests[0].fullName, coupleTitle, link: guests[0].link, deadlineText }) : "";
  const sentCount = Object.keys(sent).length;

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="min-w-0 rounded-2xl border border-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <h2 className="font-semibold text-ink">Hatırlatılacak misafirler ({guests.length})</h2>
            <p className="text-xs text-muted">Telefonu kayıtlı olanlar önce, daha önce hatırlatılmamış olanlar üstte.{sentCount > 0 && ` Bu oturumda ${sentCount} kişiye açıldı.`}</p>
          </div>
          {next && (
            <button type="button" onClick={() => open(next)} className={`${buttonClass("primary", "md")} max-w-full`}>
              <Icon name="Send" className="size-4 shrink-0" /><span className="truncate">Sıradaki: {next.fullName}</span>
            </button>
          )}
          {!next && guests.length > 0 && <span className="text-sm font-semibold text-success">Hepsine açıldı</span>}
        </div>
        <ul className="divide-y divide-line">
          {guests.map((g) => (
            <li key={g.id} className={`flex flex-wrap items-center gap-3 px-5 py-3 ${next?.id === g.id ? "bg-powder-50/60" : ""}`}>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-ink">{g.fullName}</p>
                <p className="text-xs text-muted">
                  {g.rsvpStatus === "maybe" ? "\"Belki\" dedi" : g.viewed ? "Davetiyeyi açtı, yanıt vermedi" : "Davetiyeyi henüz açmadı"}
                  {g.reminderCount > 0 && ` · ${g.reminderCount} kez hatırlatıldı${g.remindedAt ? ` (son: ${new Date(g.remindedAt).toLocaleDateString("tr-TR")})` : ""}`}
                  {!g.phone && " · Telefon yok: WhatsApp'ta kişiyi kendiniz seçersiniz"}
                </p>
              </div>
              <button type="button" onClick={() => open(g)} className={buttonClass(sent[g.id] ? "ghost" : "soft", "sm")}>
                <Icon name={sent[g.id] ? "Check" : "Send"} className="size-4" />{sent[g.id] ? "Açıldı" : "WhatsApp"}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="min-w-0 space-y-4">
        <div className="rounded-2xl border border-line bg-white p-5">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-ink">Hatırlatma mesajı</span>
            <textarea
              className={inputClass}
              rows={6}
              maxLength={600}
              value={tpl}
              onChange={(e) => {
                setTpl(e.target.value);
                localStorage.setItem(KEY, e.target.value);
              }}
            />
          </label>
          <p className="mt-1 text-xs text-muted">{"{isim}"} misafirin adı, {"{cift}"} düğün sitenizin başlığı, {"{tarih}"} son yanıt tarihi, {"{baglanti}"} kişiye özel bağlantı olur.</p>
          <button type="button" onClick={() => { setTpl(DEFAULT_REMINDER); localStorage.removeItem(KEY); }} className="mt-2 text-xs font-medium text-brand hover:underline">Varsayılan metne dön</button>
          {sample && (
            <div className="mt-4 rounded-xl bg-[#E7F7E9] p-3 text-sm text-ink">
              <p className="mb-1 text-xs font-semibold text-success">Önizleme ({guests[0].fullName})</p>
              <p className="whitespace-pre-line [overflow-wrap:anywhere]">{sample}</p>
            </div>
          )}
        </div>
        <p className="rounded-xl bg-ivory p-4 text-xs text-ink/75">Mesajlar sizin telefonunuzdan, sizin WhatsApp hesabınızla gönderilir; WhatsApp her mesajı göndermeden önce size gösterir. DüğünOS toplu mesaj göndermez ve ücret almaz. Çok sayıda kişiye art arda mesaj atarken WhatsApp&apos;ın kullanım kurallarına dikkat edin.</p>
      </div>
    </div>
  );
}
