import "server-only";
import { env } from "@/lib/env";

type Mail = { to: string; subject: string; text: string; html?: string };

/** SMTP tanımlıysa e-posta gönderir; değilse sunucu günlüğüne yazar (geliştirme/demo). */
export async function sendMail(mail: Mail) {
  if (!env.SMTP_URL) {
    console.info(`[mail:dev] to=${mail.to} subject="${mail.subject}"\n${mail.text}`);
    return { delivered: false as const };
  }
  const nodemailer = await import("nodemailer");
  const transport = nodemailer.createTransport(env.SMTP_URL);
  await transport.sendMail({ from: env.MAIL_FROM, ...mail });
  return { delivered: true as const };
}
