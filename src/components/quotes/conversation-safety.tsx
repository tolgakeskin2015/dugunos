import { ActionForm, FormAlert, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { reportConversation, toggleConversationBlock } from "@/server/actions/trust";

/** Yazışmayı bildirme ve karşı tarafı engelleme. */
export function ConversationSafety({ requestId, businessId, viewerSide, block }: { requestId: string; businessId: string; viewerSide: "couple" | "business"; block: "couple" | "business" | null }) {
  const other = viewerSide === "couple" ? "firmayı" : "çifti";
  const ids = (
    <>
      <input type="hidden" name="requestId" value={requestId} />
      <input type="hidden" name="businessId" value={businessId} />
    </>
  );
  return (
    <details className="text-sm">
      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 py-2 text-xs font-semibold text-muted hover:text-ink">
        <Icon name="ShieldCheck" className="size-4" /> Bildir veya engelle
      </summary>
      <div className="mt-1 space-y-4 rounded-2xl border border-line p-4">
        <ActionForm action={reportConversation} resetOnSuccess className="space-y-2">
          {ids}
          <p className="font-semibold text-ink">Uygunsuz mesajı bildir</p>
          <p className="text-xs text-muted">Bildiriminiz ve karşı tarafın son mesajları DüğünOS ekibine iletilir. Karşı taraf bunu görmez.</p>
          <Textarea name="body" rows={2} required minLength={10} maxLength={3000} placeholder="Ne oldu?" aria-label="Bildirim açıklaması" />
          <FormAlert />
          <SubmitButton size="sm" variant="outline">Bildir</SubmitButton>
        </ActionForm>
        {block !== (viewerSide === "couple" ? "business" : "couple") && (
          <ActionForm action={toggleConversationBlock} className="space-y-2 border-t border-line pt-4">
            {ids}
            <input type="hidden" name="engelle" value={block ? "0" : "1"} />
            <p className="font-semibold text-ink">{block ? `Bu ${other} engellediniz` : `Bu ${other} engelle`}</p>
            {!block && <p className="text-xs text-muted">Birbirinize mesaj gönderemezsiniz. Engeli istediğiniz zaman kaldırabilirsiniz.</p>}
            <FormAlert />
            <SubmitButton size="sm" variant={block ? "outline" : "danger"}>{block ? "Engeli kaldır" : "Engelle"}</SubmitButton>
          </ActionForm>
        )}
      </div>
    </details>
  );
}
