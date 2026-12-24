import { inviteFileName, isInviteCode, isInviteSize } from "@/lib/vendor-invite";
import { inviteLogo, renderCustomerInviteImage } from "@/server/customer-invite-image";
import { loadCustomerInvite, markCustomerInviteOpened } from "@/server/customer-invites";
import { categoryPhoto } from "@/server/vendor-invite-image";

/** Müşteri daveti görseli (PNG). ?boyut=kare|dikey · ?indir=1 dosya olarak indirir · ?e=1 e-postadaki görsel (açıldı sayılır) */
export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const sp = new URL(req.url).searchParams;
  const size = isInviteSize(sp.get("boyut")) ? (sp.get("boyut") as "kare" | "dikey") : "kare";
  const loaded = isInviteCode(code) ? await loadCustomerInvite(code) : null;
  if (!loaded) return new Response("Bulunamadı", { status: 404 });
  const inMail = sp.get("e") === "1";
  if (inMail) await markCustomerInviteOpened(loaded.invite.id).catch(() => undefined);
  const headers: Record<string, string> = { "Cache-Control": inMail ? "private, no-store" : "private, max-age=300", "X-Robots-Tag": "noindex" };
  if (sp.get("indir") === "1") headers["Content-Disposition"] = `attachment; filename="${inviteFileName(loaded.view.firmName, size)}"`;
  try {
    return await renderCustomerInviteImage(loaded.view, size, { photoPath: categoryPhoto(loaded.categoryImage), logo: await inviteLogo(loaded.firm.logoAssetId), headers });
  } catch (e) {
    console.error("[musteri-davet-gorsel]", e instanceof Error ? e.message : e);
    return new Response("Görsel oluşturulamadı", { status: 500 });
  }
}
