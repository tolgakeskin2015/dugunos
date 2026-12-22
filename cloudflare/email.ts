/**
 * Cloudflare Email Routing'in Worker'a teslim ettiği e-posta (kural: info@dugunos.com → Send to a Worker → dugunos).
 * İleti imzalı bir istekle uygulamaya verilir (src/app/api/v1/eposta/gelen) ve panele kaydedilir.
 * Kaydedilemezse hata fırlatılır: Cloudflare geçici hata döner, gönderen sunucu daha sonra yeniden dener; ileti kaybolmaz.
 */
export type IncomingEmail = { from: string; to: string; raw: ReadableStream<Uint8Array>; forward(to: string): Promise<unknown> };

const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b), (x) => x.toString(16).padStart(2, "0")).join("");

export async function signedMailRequest(origin: string, secret: string, mail: { from: string; to: string; raw: ArrayBuffer }, now = Date.now()): Promise<Request> {
  const enc = new TextEncoder();
  const from = encodeURIComponent(mail.from);
  const to = encodeURIComponent(mail.to);
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const digest = hex(await crypto.subtle.digest("SHA-256", mail.raw));
  const sig = hex(await crypto.subtle.sign("HMAC", key, enc.encode(`eposta:${now}:${from}:${to}:${digest}`)));
  return new Request(new URL("/api/v1/eposta/gelen", origin).toString(), {
    method: "POST",
    headers: { "content-type": "message/rfc822", "x-mail-at": String(now), "x-mail-from": from, "x-mail-to": to, "x-mail-signature": sig },
    body: mail.raw,
  });
}

export async function receiveEmail(msg: IncomingEmail, o: { origin: string; secret: string; fetch(req: Request): Promise<Response> }) {
  const raw = await new Response(msg.raw).arrayBuffer();
  const res = await o.fetch(await signedMailRequest(o.origin, o.secret, { from: msg.from, to: msg.to, raw }));
  if (!res.ok) throw new Error(`E-posta panele kaydedilemedi (${res.status})`);
  const { backupTo } = (await res.json()) as { backupTo?: string };
  // Yedek kopya isteğe bağlıdır; iletilemese de ileti panelde kayıtlıdır
  if (backupTo) await msg.forward(backupTo).catch(() => console.error("[eposta] yedek kopya iletilemedi"));
}
