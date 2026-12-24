import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import type { Viewer } from "@/lib/auth/session";
import { updateProfile } from "@/server/actions/profile";

/** Ad, soyad ve telefonu düzeltme. E-posta giriş adresi olduğu için burada yalnızca gösterilir. */
export async function ProfileCard({ viewer }: { viewer: Viewer }) {
  const [account] = await db.select({ phone: users.phone }).from(users).where(eq(users.id, viewer.id));
  return (
    <Card id="bilgilerim">
      <CardHeader title="Kişisel bilgiler" icon="UserRound" />
      <ActionForm action={updateProfile} keepValues className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
        <Field label="Adınız" name="firstName"><Input name="firstName" autoComplete="given-name" defaultValue={viewer.firstName} required /></Field>
        <Field label="Soyadınız" name="lastName"><Input name="lastName" autoComplete="family-name" defaultValue={viewer.lastName} required /></Field>
        <Field label="Cep telefonu" name="phone" hint="(isteğe bağlı)"><Input name="phone" type="tel" autoComplete="tel" placeholder="05xx xxx xx xx" defaultValue={account?.phone ?? ""} /></Field>
        <div>
          <p className="mb-1.5 text-sm font-medium text-ink">E-posta</p>
          <p className="rounded-xl bg-ivory px-3.5 py-2.5 text-[15px] break-all text-muted">{viewer.email}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 sm:col-span-2"><SubmitButton>Bilgilerimi kaydet</SubmitButton><FormAlert /></div>
      </ActionForm>
    </Card>
  );
}
