import "server-only";
import { z } from "zod";
import "./zod-tr";

/**
 * `next build` sırasında (ör. Cloudflare Workers Builds) gizli değişkenler tanımlı olmayabilir;
 * derleme sırasında bu değerlerle hiçbir servise bağlanılmaz. Eksik ayar denetimleri çalışma anında uygulanır.
 */
const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";
const BUILD_PLACEHOLDERS = {
  DATABASE_URL: "postgres://build@127.0.0.1:1/build",
  DATA_ENCRYPTION_KEY: "ZGVybGVtZS1hc2FtYXNpLXllcnR1dHVjdS1kZWdlci0xMjM=",
};

const schema = z.object({
  DATABASE_URL: z.string().min(1),
  DB_POOL_MAX: z.coerce.number().int().min(1).max(50).optional(),
  /** production | staging | demo | development | test */
  APP_ENV: z.enum(["production", "staging", "demo", "development", "test"]).default("development"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  /** 32 bayt, base64. Hassas alanların (TOTP anahtarı vb.) şifrelenmesi için. */
  DATA_ENCRYPTION_KEY: z.string().min(40),
  STORAGE_DIR: z.string().default("./storage"),
  /** local: sunucu diski (geliştirme). s3: S3 uyumlu nesne depolama (Supabase Storage, Cloudflare R2, AWS S3 vb.) */
  STORAGE_DRIVER: z.enum(["local", "s3"]).default("local"),
  S3_ENDPOINT: z.string().url().optional(),
  S3_REGION: z.string().default("eu-central-1"),
  S3_BUCKET: z.string().optional(),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  /** Supabase ve MinIO gibi servisler yol tarzı adres ister */
  S3_FORCE_PATH_STYLE: z.enum(["true", "false"]).default("true"),
  AI_PROVIDER: z.enum(["none", "anthropic", "openai"]).default("none"),
  AI_API_KEY: z.string().optional(),
  AI_MODEL: z.string().optional(),
  SMTP_URL: z.string().optional(),
  /** Resend HTTP API anahtarı (Cloudflare Workers'ta SMTP yerine). Tanımlıysa SMTP_URL'ye tercih edilir. */
  RESEND_API_KEY: z.string().optional(),
  /** Telefon bildirimleri: Firebase hizmet hesabı anahtarının JSON içeriği. Boşsa telefona bildirim gönderilmez. */
  FCM_SERVICE_ACCOUNT: z.string().optional(),
  MAIL_FROM: z.string().default("DüğünOS <bildirim@dugunos.com>"),
}).superRefine((e, ctx) => {
  const need = (cond: boolean, path: string, message: string) => cond || isBuildPhase || ctx.addIssue({ code: "custom", path: [path], message });
  if (e.STORAGE_DRIVER === "s3") {
    for (const k of ["S3_ENDPOINT", "S3_BUCKET", "S3_ACCESS_KEY_ID", "S3_SECRET_ACCESS_KEY"] as const) need(!!e[k], k, "STORAGE_DRIVER=s3 için gerekli");
  }
  // Canlı ortam güvenlik ağı: eksik ayarla yayına çıkılmasın
  if (e.APP_ENV === "production") {
    need(e.APP_URL.startsWith("https://"), "APP_URL", "Canlı ortamda https olmalı");
    need(e.STORAGE_DRIVER === "s3", "STORAGE_DRIVER", "Canlı ortamda dosyalar nesne depolamada tutulmalı (s3)");
    need(!!e.SMTP_URL || !!e.RESEND_API_KEY, "SMTP_URL", "Canlı ortamda e-posta servisi gerekli (SMTP_URL ya da RESEND_API_KEY)");
  }
});

export const env = schema.parse(isBuildPhase ? { ...BUILD_PLACEHOLDERS, ...process.env } : process.env);
export const isDemoEnv = env.APP_ENV === "demo" || env.APP_ENV === "development" || env.APP_ENV === "test";
export const isProd = env.APP_ENV === "production";
