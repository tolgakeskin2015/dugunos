import "server-only";
import { z } from "zod";

const schema = z.object({
  DATABASE_URL: z.string().min(1),
  /** production | staging | demo | development | test */
  APP_ENV: z.enum(["production", "staging", "demo", "development", "test"]).default("development"),
  APP_URL: z.string().url().default("http://localhost:3000"),
  /** 32 bayt, base64. Hassas alanların (TOTP anahtarı vb.) şifrelenmesi için. */
  DATA_ENCRYPTION_KEY: z.string().min(40),
  STORAGE_DIR: z.string().default("./storage"),
  AI_PROVIDER: z.enum(["none", "anthropic", "openai"]).default("none"),
  AI_API_KEY: z.string().optional(),
  AI_MODEL: z.string().optional(),
  SMTP_URL: z.string().optional(),
  MAIL_FROM: z.string().default("DüğünOS <bildirim@dugunos.com>"),
});

export const env = schema.parse(process.env);
export const isDemoEnv = env.APP_ENV === "demo" || env.APP_ENV === "development" || env.APP_ENV === "test";
export const isProd = env.APP_ENV === "production";
