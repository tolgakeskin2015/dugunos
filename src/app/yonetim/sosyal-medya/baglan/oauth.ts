import "server-only";
import { env } from "@/lib/env";

export const OAUTH_COOKIE = "dos_sosyal_state";
export const redirectUri = (provider: "meta" | "google") => `${env.APP_URL.replace(/\/$/, "")}/yonetim/sosyal-medya/baglan/${provider}/donus`;
