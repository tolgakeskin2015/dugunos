import { z } from "zod";
import { FIRM_LINK_KINDS } from "@/lib/firm-links";
import { recordLinkClick } from "@/server/link-clicks";

const schema = z.object({ b: z.uuid(), k: z.enum(FIRM_LINK_KINDS) });

/** Firma profilindeki bağlantı tıklamaları: yalnızca günlük toplam artar. Yanıt her durumda aynıdır. */
export async function POST(req: Request) {
  const done = () => new Response(null, { status: 204 });
  // Başka sitelerden sayı şişirilmesin
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return done();
  const body = await req.text();
  if (body.length > 200) return done();
  try {
    const parsed = schema.safeParse(JSON.parse(body));
    if (parsed.success) await recordLinkClick(parsed.data.b, parsed.data.k);
  } catch (e) {
    if (!(e instanceof SyntaxError)) console.error("[firma-baglanti] sayılamadı", e instanceof Error ? e.message : e);
  }
  return done();
}
