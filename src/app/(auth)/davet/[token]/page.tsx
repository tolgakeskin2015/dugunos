import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { coupleInvitations, couples } from "@/db/schema";
import { ButtonLink } from "@/components/ui/button";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { sha256 } from "@/lib/crypto";
import { COUPLE_SCOPES } from "@/lib/permissions";
import { acceptInvitation } from "@/server/actions/couple";
import { getViewer, loadCoupleContext } from "@/server/authz";

export const metadata = { title: "Davet", robots: { index: false } };

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [row] = await db
    .select({ inv: coupleInvitations, coupleName: couples.displayName })
    .from(coupleInvitations)
    .innerJoin(couples, eq(couples.id, coupleInvitations.coupleId))
    .where(eq(coupleInvitations.tokenHash, sha256(token)))
    .limit(1);
  const valid = row && !row.inv.acceptedAt && !row.inv.revokedAt && row.inv.expiresAt > new Date();
  if (!valid)
    return (
      <>
        <h1 className="font-display text-3xl font-semibold text-plum">Davet geçersiz</h1>
        <p className="mt-2 text-muted">Bu davet bağlantısı kullanılmış, iptal edilmiş veya süresi dolmuş olabilir. Davet eden kişiden yeni bir bağlantı isteyin.</p>
      </>
    );
  const viewer = await getViewer();
  const next = `/davet/${token}`;
  const { inv, coupleName } = row;
  const current = viewer?.accountType === "couple" && inv.role === "partner" ? await loadCoupleContext(viewer) : null;
  const ownPlan = current?.role === "partner" && current.coupleId !== inv.coupleId ? current.coupleName : null;
  return (
    <>
      <p className="text-sm font-semibold text-brand">Davet</p>
      <h1 className="mt-1 font-display text-3xl font-semibold text-plum">{coupleName} sizi DüğünOS&apos;a davet etti</h1>
      <p className="mt-2 text-muted">
        {inv.role === "partner"
          ? "Eş olarak davet edildiniz: ortak düğün tarihi, bütçe, teklifler, takvim ve misafir listesine kendi hesabınızla erişeceksiniz. Kişisel notlarınız ve kişisel harcamalarınız size özel kalır."
          : `Sınırlı erişimle davet edildiniz. Görebileceğiniz bölümler: ${inv.scopes.map((s) => (s in COUPLE_SCOPES ? COUPLE_SCOPES[s as keyof typeof COUPLE_SCOPES] : "Belirli bütçe kalemi")).join(", ")}.`}
      </p>
      {!viewer ? (
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={`/kayit/cift?next=${encodeURIComponent(next)}`}>Hesap Oluştur ve Katıl</ButtonLink>
          <ButtonLink href={`/giris?next=${encodeURIComponent(next)}`} variant="outline">Giriş Yap</ButtonLink>
        </div>
      ) : (
        <ActionForm action={acceptInvitation} className="mt-6 space-y-3">
          <input type="hidden" name="token" value={token} />
          <FormAlert />
          {ownPlan && (
            <label className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              <input type="checkbox" name="leave" className="mt-0.5 size-4 accent-brand" />
              <span>Şu an <strong>{ownPlan}</strong> adlı kendi planınız var. Bu daveti kabul edince ondan ayrılırsınız ve ortak plana geçersiniz; eski planınıza girdiğiniz misafir, bütçe ve notlar ortak plana taşınmaz.</span>
            </label>
          )}
          <p className="text-sm text-muted">{viewer.email} hesabıyla katılıyorsunuz.</p>
          <SubmitButton size="lg">Daveti Kabul Et</SubmitButton>
        </ActionForm>
      )}
      <p className="mt-6 text-xs text-muted">
        Davet <strong>{inv.email.replace(/^(.{2}).*@/, "$1***@")}</strong> adresine gönderildi ve yalnızca bu e-postayla kabul edilebilir. <Link href="/yasal/kvkk-aydinlatma-metni" className="underline">KVKK Aydınlatma Metni</Link>
      </p>
    </>
  );
}
