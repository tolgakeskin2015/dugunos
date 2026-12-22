import "server-only";
import { env } from "@/lib/env";
import { readPublicAsset } from "@/server/public-asset";
import { type AccountToken, ApiError, type PublishInput, type StepResult, apiJson } from "./types";

/** YouTube kanalı bağlantısı ve video yükleme (dikey kısa videolar otomatik olarak Shorts sayılır). */
const SCOPES = "https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly";

export function googleAuthUrl(clientId: string, redirectUri: string, state: string) {
  return `https://accounts.google.com/o/oauth2/v2/auth?${new URLSearchParams({ client_id: clientId, redirect_uri: redirectUri, state, response_type: "code", scope: SCOPES, access_type: "offline", prompt: "consent select_account" })}`;
}
const tokenCall = (body: Record<string, string>) =>
  apiJson<{ access_token: string; refresh_token?: string }>("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams(body) });

export async function googleExchange(clientId: string, secret: string, redirectUri: string, code: string) {
  const t = await tokenCall({ client_id: clientId, client_secret: secret, redirect_uri: redirectUri, code, grant_type: "authorization_code" });
  if (!t.refresh_token) throw new ApiError("Google kalıcı erişim izni vermedi. Yeniden bağlanın ve tüm izinleri onaylayın.");
  const ch = await apiJson<{ items?: { id: string; snippet: { title: string } }[] }>("https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true", { headers: { Authorization: `Bearer ${t.access_token}` } });
  const channel = ch.items?.[0];
  if (!channel) throw new ApiError("Bu Google hesabında YouTube kanalı bulunamadı. Önce YouTube'da kanal oluşturun.");
  return { channelId: channel.id, title: channel.snippet.title, refreshToken: t.refresh_token };
}

/** Kısa ömürlü erişim anahtarı (her işlemden önce yenilenir). */
export async function googleAccess(clientId: string, secret: string, refreshToken: string) {
  return (await tokenCall({ client_id: clientId, client_secret: secret, refresh_token: refreshToken, grant_type: "refresh_token" })).access_token;
}

/** 1. adım: yükleme oturumu açılır (tekrar denenebilir; video henüz yoktur). */
export async function ytPrepare(a: AccountToken, input: PublishInput): Promise<string> {
  const tags = Array.from(input.caption.matchAll(/#([\p{L}\p{N}_]+)/gu), (m) => m[1]).slice(0, 15);
  let res: Response;
  try {
    res = await fetch("https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status", {
      method: "POST",
      headers: { Authorization: `Bearer ${a.token}`, "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4" },
      // YouTube başlık ve açıklamada < > kabul etmez
      body: JSON.stringify({
        snippet: { title: Array.from(input.title.replace(/[<>]/g, "")).slice(0, 100).join(""), description: input.caption.replace(/[<>]/g, ""), tags, categoryId: "26", defaultLanguage: "tr" },
        status: { privacyStatus: "public", selfDeclaredMadeForKids: false, containsSyntheticMedia: input.aiMedia },
      }),
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new ApiError("YouTube'a ulaşılamadı.", { transient: true });
  }
  const location = res.headers.get("location");
  if (res.ok && location?.startsWith("https://www.googleapis.com/")) return location;
  const msg = ((await res.json().catch(() => null)) as { error?: { message?: string } } | null)?.error?.message ?? `YouTube hatası (${res.status}).`;
  throw new ApiError(msg.replace(/<[^>]+>/g, "").slice(0, 500), { auth: res.status === 401, transient: res.status >= 500, rejected: true });
}

/** Hazır içerikler sitenin kendi dosyalarıdır (Worker kendi adresini çağıramaz); yüklenenler imzalı depolama adresinden alınır. */
async function readVideo(url: string): Promise<ArrayBuffer | null> {
  try {
    const own = `${env.APP_URL.replace(/\/$/, "")}/sosyal/`;
    if (url.startsWith(own)) return await readPublicAsset(`/sosyal/${url.slice(own.length)}`);
    const res = await fetch(url, { signal: AbortSignal.timeout(120_000) });
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** 2. adım: video gönderilir ve yayınlanır. */
export async function ytUpload(session: string, input: PublishInput): Promise<StepResult & { private: boolean }> {
  const body = await readVideo(input.media[0].url);
  if (!body) throw new ApiError("Video dosyası okunamadı.", { transient: true, rejected: true });
  const r = await apiJson<{ id: string; status?: { privacyStatus?: string } }>(session, { method: "PUT", headers: { "Content-Type": "video/mp4" }, body, signal: AbortSignal.timeout(240_000) });
  return { externalId: r.id, permalink: `https://www.youtube.com/watch?v=${r.id}`, private: r.status?.privacyStatus === "private" };
}

export async function ytMetrics(a: AccountToken, id: string) {
  const r = await apiJson<{ items?: { statistics?: { viewCount?: string; likeCount?: string; commentCount?: string } }[] }>(`https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${a.token}` } });
  const s = r.items?.[0]?.statistics;
  const n = (v?: string) => (v === undefined ? undefined : Number(v));
  return { views: n(s?.viewCount), likes: n(s?.likeCount), comments: n(s?.commentCount) };
}
