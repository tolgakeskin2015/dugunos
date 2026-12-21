import "server-only";
import { env } from "@/lib/env";
import { brandedMailHtml } from "@/lib/mail-template";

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
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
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
