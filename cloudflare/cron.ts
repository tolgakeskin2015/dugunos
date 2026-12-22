/** Worker'ın kendi uygulamasına yaptığı zamanlanmış çağrıyı imzalar (doğrulama: src/app/api/v1/sosyal/cron/route.ts). */
export async function signedCronRequest(origin: string, secret: string, now = Date.now()): Promise<Request> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(`sosyal-cron:${now}`)));
  const hex = Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
  return new Request(new URL("/api/v1/sosyal/cron", origin).toString(), { method: "POST", headers: { "x-cron-at": String(now), "x-cron-signature": hex } });
}
