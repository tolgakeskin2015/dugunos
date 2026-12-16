import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { privateNotes } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { addNote, deleteNote } from "@/server/actions/couple";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Notlarım" };

export default async function NotesPage() {
  const ctx = await requireCouple();
  // Notlar her zaman yalnızca sahibine gösterilir
  const notes = await db.select().from(privateNotes).where(and(eq(privateNotes.coupleId, ctx.coupleId), eq(privateNotes.ownerUserId, ctx.viewer.id))).orderBy(desc(privateNotes.createdAt));
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-plum">Notlarım</h1>
        <p className="flex items-center gap-1.5 text-muted"><Icon name="Lock" className="size-4" /> Notlarınız yalnızca size özeldir; eşiniz ve aile üyeleri göremez.</p>
      </div>
      <Card className="p-5">
        <ActionForm action={addNote} resetOnSuccess className="space-y-3">
          <FormAlert />
          <Field label="Başlık" name="title"><Input name="title" required /></Field>
          <Field label="Not" name="body"><Textarea name="body" rows={3} /></Field>
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="surprise" className="size-4 accent-[#A82D60]" /> Sürpriz hediye notu</label>
            <SubmitButton>Not Ekle</SubmitButton>
          </div>
        </ActionForm>
      </Card>
      {notes.length === 0 ? (
        <EmptyState icon="StickyNote" title="Henüz notunuz yok" text="Fikirlerinizi, sürpriz hazırlıklarınızı ve kişisel hatırlatmalarınızı burada saklayın." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {notes.map((n) => (
            <Card key={n.id} className="p-5">
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold text-ink">{n.title} {n.isSurprise && <Badge>Sürpriz</Badge>}</p>
                <form action={deleteNote}><input type="hidden" name="id" value={n.id} /><button aria-label="Notu sil" className="text-muted hover:text-red-700"><Icon name="Trash2" className="size-4" /></button></form>
              </div>
              {n.body && <p className="mt-2 text-sm whitespace-pre-wrap text-ink/90">{n.body}</p>}
              <p className="mt-3 text-xs text-muted">{formatDate(n.createdAt)}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
