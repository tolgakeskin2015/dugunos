import { cookies } from "next/headers";
import { z } from "zod";
import { isProd } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { MAX_QUESTION } from "@/lib/support";
import { getViewer } from "@/server/authz";
import { EMPTY_STATE, askFree, askReady, chatState, findChat, handOff, openChat, rateReply } from "@/server/support/chat";
import { readSupportSettings } from "@/server/support/settings";

export const dynamic = "force-dynamic";

/** Yalnızca bu uca gönderilir; sayfa isteklerine eklenmediği için kenar önbelleğini etkilemez. */
const COOKIE = "dos_destek";
const PATH = "/api/v1/destek";
const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

const input = z.discriminatedUnion("islem", [
  z.object({ islem: z.literal("hazir"), id: z.string().max(40), sayfa: z.string().max(300).optional() }),
  z.object({ islem: z.literal("yaz"), metin: z.string().trim().min(1).max(MAX_QUESTION), sayfa: z.string().max(300).optional() }),
  z.object({ islem: z.literal("aktar"), ad: z.string().trim().max(120).optional(), eposta: z.string().trim().max(320).optional(), sayfa: z.string().max(300).optional() }),
  z.object({ islem: z.literal("oy"), id: z.string().uuid(), iyi: z.boolean() }),
  z.object({ islem: z.literal("yeni") }),
]);

export async function GET(req: Request) {
  const viewer = await getViewer();
  const chat = await findChat((await cookies()).get(COOKIE)?.value, viewer);
  return json(chat ? await chatState(chat.id, viewer, new URL(req.url).searchParams.has("acik")) : { ...EMPTY_STATE, known: !!viewer });
}

export async function POST(req: Request) {
  // JSON gövdesi ve aynı kaynak şartı: başka bir site ziyaretçi adına mesaj gönderemez
  const origin = req.headers.get("origin");
  if (!req.headers.get("content-type")?.startsWith("application/json") || (origin && new URL(origin).host !== (req.headers.get("host") ?? new URL(req.url).host))) return json({ hata: "Geçersiz istek." }, 400);
  if (!(await readSupportSettings()).chat) return json({ hata: "Destek hattı şu anda kapalı. info@dugunos.com adresine yazabilirsiniz." }, 503);
  const p = input.safeParse(await req.json().catch(() => null));
  if (!p.success) return json({ hata: "Mesaj gönderilemedi. Metni kısaltıp yeniden deneyin." }, 400);
  const d = p.data;
  const jar = await cookies();
  const viewer = await getViewer();
  if (d.islem === "yeni") {
    jar.delete({ name: COOKIE, path: PATH });
    return json({ ...EMPTY_STATE, known: !!viewer });
  }

  const { ip } = await requestMeta();
  if (!(await rateLimit(`destek:${ip}`, 20, 600)) || !(await rateLimit(`destek-gun:${ip}`, 120, 86_400))) return json({ hata: "Kısa sürede çok fazla mesaj gönderdiniz. Biraz sonra yeniden deneyin ya da info@dugunos.com adresine yazın." }, 429);

  let chat = await findChat(jar.get(COOKIE)?.value, viewer);
  if (d.islem === "oy") {
    if (!chat) return json({ hata: "Sohbet bulunamadı." }, 404);
    await rateReply(chat, d.id, d.iyi);
    return json(await chatState(chat.id, viewer));
  }
  let contact: { name: string; email: string } | null = null;
  if (d.islem === "aktar") {
    const c = z.object({ name: z.string().min(2, "Adınızı yazın."), email: z.string().email("Geçerli bir e-posta adresi yazın.") }).safeParse(viewer ? { name: `${viewer.firstName} ${viewer.lastName}`.trim() || "Üye", email: viewer.email } : { name: d.ad ?? "", email: (d.eposta ?? "").toLowerCase() });
    if (!c.success) return json({ hata: c.error.issues[0].message }, 400);
    contact = c.data;
  }
  if (!chat) {
    const o = await openChat(viewer, d.sayfa?.startsWith("/") ? d.sayfa : null);
    chat = o.chat;
    jar.set(COOKIE, o.token, { httpOnly: true, secure: isProd, sameSite: "lax", path: PATH, maxAge: 60 * 60 * 24 * 30 });
  }
  if (d.islem === "hazir") await askReady(chat, d.id);
  else if (d.islem === "yaz") await askFree(chat, d.metin);
  else if (contact) await handOff(chat, contact);
  return json(await chatState(chat.id, viewer));
}
