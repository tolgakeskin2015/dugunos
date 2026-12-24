import { ActionForm, FormAlert, SubmitButton, Textarea } from "@/components/ui/form";
import { formatDate, formatTime } from "@/lib/dates";
import { sendMessage } from "@/server/actions/quotes";
import { ConversationSafety } from "@/components/quotes/conversation-safety";
import { TemplatePicker, type FilledTemplate } from "@/components/quotes/template-picker";

type Msg = { id: string; body: string; masked: boolean; automated?: boolean; createdAt: Date; senderId: string; accountType: string; first: string | null };

export function MessageThread({ messages, viewerId, viewerSide, requestId, businessId, businessName, canSend, contactOpen, templates, block = null }: { messages: Msg[]; viewerId: string; viewerSide: "couple" | "business"; requestId: string; businessId: string; businessName: string; canSend: boolean; contactOpen: boolean; templates?: FilledTemplate[]; block?: "couple" | "business" | null }) {
  return (
    <section id="mesajlar" className="space-y-3">
      <div className="max-h-[420px] space-y-2 overflow-y-auto rounded-2xl bg-ivory p-3">
        {messages.length === 0 && <p className="py-6 text-center text-sm text-muted">Henüz mesaj yok. Sorularınızı buradan sorabilirsiniz.</p>}
        {messages.map((m) => {
          const mine = m.senderId === viewerId;
          return (
            <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ${mine ? "bg-brand text-white" : "bg-white ring-1 ring-line"}`}>
                <p className={`mb-0.5 text-[11px] ${mine ? "text-white/75" : "text-muted"}`}>
                  {m.accountType === "business" ? businessName : (m.first ?? "Çift")} · {formatDate(m.createdAt, { day: "numeric", month: "short" })} {formatTime(m.createdAt)}{m.automated ? " · otomatik yanıt" : ""}
                </p>
                <p className="whitespace-pre-line break-words">{m.body}</p>
              </div>
            </div>
          );
        })}
      </div>
      {block && <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">Bu yazışma kapatıldı, yeni mesaj gönderilemez.</p>}
      {canSend && !block && (
        <ActionForm action={sendMessage} resetOnSuccess className="space-y-2">
          <input type="hidden" name="requestId" value={requestId} />
          <input type="hidden" name="businessId" value={businessId} />
          {templates && <TemplatePicker templates={templates} target="body" />}
          <Textarea name="body" rows={2} maxLength={4000} required placeholder="Mesajınızı yazın…" aria-label="Mesaj" />
          <div className="flex flex-wrap items-center gap-3">
            <SubmitButton size="sm" pendingText="Gönderiliyor…">Gönder</SubmitButton>
            <FormAlert />
            {!contactOpen && <span className="text-xs text-muted">Telefon, e-posta ve bağlantılar teklif kabul edilene kadar otomatik gizlenir.</span>}
          </div>
        </ActionForm>
      )}
      {messages.length > 0 && <ConversationSafety requestId={requestId} businessId={businessId} viewerSide={viewerSide} block={block} />}
    </section>
  );
}
