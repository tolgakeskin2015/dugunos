/** Worker'ın kendi uygulamasına yaptığı zamanlanmış çağrıyı imzalar (doğrulama: src/app/api/v1/sosyal/cron/route.ts). */
export async function signedCronRequest(origin: string, secret: string, now = Date.now()): Promise<Request> {
  return new Request(new URL("/api/v1/sosyal/cron", origin).toString(), { method: "POST", headers: { "x-cron-at": String(now), "x-cron-signature": await sign(`sosyal-cron:${now}`, secret) } });
}

/** Süre sınırına takılan sayfanın imzalı hata bildirimi (doğrulama: src/app/api/v1/hata/route.ts). */
export async function signedErrorRequest(origin: string, secret: string, path: string, now = Date.now()): Promise<Request> {
  return new Request(new URL("/api/v1/hata", origin).toString(), {
    method: "POST",
    headers: { "content-type": "application/json", "x-hata-at": String(now), "x-hata-signature": await sign(`hata:${now}`, secret) },
    body: JSON.stringify({ path, message: "Sayfa süre sınırı içinde cevap vermedi" }),
  });
}

export async function sign(text: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(text)));
  return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}
