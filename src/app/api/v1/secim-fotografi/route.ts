import { AuthzError, assertBusiness } from "@/server/authz";
import { addProofItem } from "@/server/photo-proofs";
import { UploadError } from "@/server/storage";

/**
 * Fotoğrafçının seçim karelerini yükler. Sunucu işlemi yerine uç nokta kullanılır: yüzlerce kare aynı anda birkaç koldan
 * gönderilir (sunucu işlemleri sıraya girer). Oturum çerezi SameSite=Lax olduğundan başka siteden POST yapılamaz.
 */
export async function POST(req: Request) {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const fd = await req.formData().catch(() => null);
    if (!fd) return Response.json({ error: "Fotoğraf okunamadı." }, { status: 400 });
    const r = await addProofItem(ctx, fd);
    return Response.json(r, { status: "error" in r ? 400 : 200 });
  } catch (e) {
    if (e instanceof AuthzError) return Response.json({ error: e.message }, { status: 403 });
    if (e instanceof UploadError) return Response.json({ error: e.message }, { status: 400 });
    throw e;
  }
}
