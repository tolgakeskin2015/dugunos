import { SAMPLE_CODE, SAMPLE_INVITE, inviteFileName, isInviteCode, isInviteDesign, isInviteSize, type InviteView } from "@/lib/vendor-invite";
import { renderInviteImage } from "@/server/vendor-invite-image";
import { loadInvite, markInviteOpened } from "@/server/vendor-invites";

/**
 * Görsel davetiye PNG'si.
 * ?boyut=kare|dikey  ?tasarim=murdum|pudra|foto (yalnızca önizleme; yoksa davetin kayıtlı tasarımı)
 * ?indir=1 dosya olarak indirir · ?e=1 e-postadaki görsel (açıldı sayılır)
 * /d/ornek/gorsel örnek veriyle tasarım önizlemesidir.
 */
export async function GET(req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const sp = new URL(req.url).searchParams;
  const size = isInviteSize(sp.get("boyut")) ? (sp.get("boyut") as "kare" | "dikey") : "kare";
  const design = sp.get("tasarim");
  let view: InviteView;
  let photoPath: string | undefined;
  if (code === SAMPLE_CODE) {
    view = { ...SAMPLE_INVITE, ...(isInviteDesign(design) ? { design } : {}) };
  } else {
    if (!isInviteCode(code)) return new Response("Bulunamadı", { status: 404 });
    const loaded = await loadInvite(code);
    if (!loaded) return new Response("Bulunamadı", { status: 404 });
    view = { ...loaded.view, ...(isInviteDesign(design) ? { design } : {}) };
    photoPath = loaded.photoPath;
    if (sp.get("e") === "1") await markInviteOpened(loaded.invite.id).catch(() => undefined);
  }
  const headers: Record<string, string> = {
    "Cache-Control": sp.get("e") === "1" ? "private, no-store" : "public, max-age=300",
    "X-Robots-Tag": "noindex",
  };
  if (sp.get("indir") === "1") headers["Content-Disposition"] = `attachment; filename="${inviteFileName(view.businessName, size)}"`;
  try {
    return await renderInviteImage(view, size, { photoPath, headers });
  } catch (e) {
    console.error("[davet-gorsel]", e instanceof Error ? e.message : e);
    return new Response("Görsel oluşturulamadı", { status: 500 });
  }
}
