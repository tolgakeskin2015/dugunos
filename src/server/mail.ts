import "server-only";
import { env } from "@/lib/env";
import { brandedMailHtml } from "@/lib/mail-template";

/** Hız sınırı (429) ya da geçici kesintide bir saniye sonra bir kez daha dener. Günlük kota dolduysa beklemenin yararı yoktur. */
async function postOnceMore(init: RequestInit): Promise<Response> {
  const post = () => fetch("https://api.resend.com/emails", init);
  const first = await post().catch(() => null);
  if (first && first.status !== 429 && first.status < 500) return first;
  if (first?.status === 429 && /quota/i.test(await first.clone().text())) return first;
  await new Promise((r) => setTimeout(r, 1100));
  return post();
}

type Mail = { to: string; subject: string; text: string; html?: string; headers?: Record<string, string> };

/**
 * E-posta gönderimi:
 * - RESEND_API_KEY tanımlıysa Resend HTTP API'si (Cloudflare Workers'ta SMTP yerine bu kullanılır),
 * - değilse SMTP_URL tanımlıysa SMTP (nodemailer),
 * - ikisi de yoksa sunucu günlüğüne yazar (geliştirme/demo).
 */
export async function sendMail(input: Mail) {
  const mail = { ...input, html: input.html ?? brandedMailHtml(input.text, input.subject, env.APP_URL) };
  if (env.RESEND_API_KEY) {
    const res = await postOnceMore({
      method: "POST",
      // Aynı anahtarla yinelenen istek ikinci e-posta oluşturmaz
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": crypto.randomUUID() },
      body: JSON.stringify({ from: env.MAIL_FROM, to: [mail.to], subject: mail.subject, text: mail.text, html: mail.html, ...(mail.headers ? { headers: mail.headers } : {}) }),
    });
    if (!res.ok) throw new Error(`E-posta gönderilemedi (Resend ${res.status}): ${(await res.text()).slice(0, 300)}`);
    return { delivered: true as const };
  }
  if (!env.SMTP_URL) {
    console.info(`[mail:dev] to=${mail.to} subject="${mail.subject}"\n${mail.text}`);
    return { delivered: false as const };
  }
  const nodemailer = await import("nodemailer");
  const transport = nodemailer.createTransport(env.SMTP_URL);
  await transport.sendMail({ from: env.MAIL_FROM, ...mail });
  return { delivered: true as const };
}
