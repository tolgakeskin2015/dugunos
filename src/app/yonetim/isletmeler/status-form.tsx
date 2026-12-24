import { ActionForm, Field, FormAlert, SubmitButton, Textarea } from "@/components/ui/form";
import { setBusinessStatus } from "@/server/actions/admin";

/** Askıya alma gerekçesi firmaya aynen iletilir; yeniden yayına alma da bildirilir. */
export function BusinessStatusForm({ id, status }: { id: string; status: "approved" | "suspended" }) {
  return (
    <ActionForm action={setBusinessStatus} className="space-y-3">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status === "approved" ? "suspended" : "approved"} />
      {status === "approved" && (
        <Field label="Askıya alma gerekçesi" name="reason" hint="Firma görür"><Textarea name="reason" rows={3} maxLength={1000} placeholder="Örn. Profildeki fotoğrafların size ait olmadığı bildirildi. Lütfen kendi çalışmalarınızı yükleyin." /></Field>
      )}
      {status === "approved" && (
        <p className="text-xs text-muted">İşletme sözleşmesine göre, dolandırıcılık, veri ihlali ya da yasal zorunluluk yoksa önce gerekçeyi yazıp en az 3 iş günü açıklama süresi verin; askıya almayı sonra yapın.</p>
      )}
      <FormAlert />
      <SubmitButton variant={status === "approved" ? "danger" : "primary"} size="sm">{status === "approved" ? "Askıya al ve bildir" : "Yeniden yayınla"}</SubmitButton>
    </ActionForm>
  );
}
