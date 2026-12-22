import "server-only";
import { type AccountToken, ApiError, type PublishInput, type StepResult, apiJson } from "./types";

/**
 * Meta (Facebook Sayfası + Instagram profesyonel hesabı) bağlantısı ve paylaşımı.
 * Tek bir Facebook girişi ikisini de bağlar; Sayfa erişim anahtarı kullanıldığı için süre sonu yoktur.
 */
const V = "v26.0";
const GRAPH = `https://graph.facebook.com/${V}`;

export const META_SCOPES = ["pages_show_list", "pages_read_engagement", "pages_manage_posts", "publish_video", "instagram_basic", "instagram_content_publish", "business_management"];

export type MetaPage = { id: string; name: string; token: string; ig: { id: string; username: string } | null };

export function metaAuthUrl(clientId: string, redirectUri: string, state: string) {
  return `https://www.facebook.com/${V}/dialog/oauth?${new URLSearchParams({ client_id: clientId, redirect_uri: redirectUri, state, response_type: "code", scope: META_SCOPES.join(",") })}`;
}

/** Yetki kodunu uzun ömürlü anahtara çevirir ve kullanıcının Sayfalarını (bağlı Instagram hesaplarıyla) listeler. */
export async function metaExchange(clientId: string, secret: string, redirectUri: string, code: string): Promise<MetaPage[]> {
  const short = await apiJson<{ access_token: string }>(`${GRAPH}/oauth/access_token?${new URLSearchParams({ client_id: clientId, client_secret: secret, redirect_uri: redirectUri, code })}`);
  const long = await apiJson<{ access_token: string }>(`${GRAPH}/oauth/access_token?${new URLSearchParams({ grant_type: "fb_exchange_token", client_id: clientId, client_secret: secret, fb_exchange_token: short.access_token })}`);
  const pages: MetaPage[] = [];
  let after = "";
  for (let i = 0; i < 5; i++) {
    const r = await apiJson<{ data: { id: string; name: string; access_token?: string; instagram_business_account?: { id: string; username: string } }[]; paging?: { cursors?: { after?: string }; next?: string } }>(
      `${GRAPH}/me/accounts?${new URLSearchParams({ fields: "id,name,access_token,instagram_business_account{id,username}", limit: "50", access_token: long.access_token, ...(after ? { after } : {}) })}`,
    );
    for (const p of r.data) if (p.access_token) pages.push({ id: p.id, name: p.name, token: p.access_token, ig: p.instagram_business_account ? { id: p.instagram_business_account.id, username: p.instagram_business_account.username } : null });
    after = r.paging?.next ? (r.paging.cursors?.after ?? "") : "";
    if (!after) break;
  }
  return pages;
}

const post = <T>(path: string, token: string, body: Record<string, string>) =>
  apiJson<T>(`${GRAPH}/${path}`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ ...body, access_token: token }) });
const get = <T>(path: string, token: string, fields: string) => apiJson<T>(`${GRAPH}/${path}?${new URLSearchParams({ fields, access_token: token })}`);

// ───────────── Instagram ─────────────

/** 1. adım: içerik kapsayıcısı hazırlanır (henüz hiçbir şey yayınlanmaz, tekrar denenebilir). */
export async function igPrepare(a: AccountToken, input: PublishInput): Promise<string> {
  const ai: Record<string, string> = input.aiMedia ? { is_ai_generated: "true" } : {};
  const alt = (t?: string): Record<string, string> => (t ? { alt_text: t.slice(0, 1000) } : {});
  if (input.kind === "video") {
    const v = input.media[0];
    const r = await post<{ id: string }>(`${a.externalId}/media`, a.token, { media_type: "REELS", video_url: v.url, caption: input.caption, share_to_feed: "true", ...(v.coverUrl ? { cover_url: v.coverUrl } : {}), ...ai });
    return r.id;
  }
  if (input.media.length === 1) return (await post<{ id: string }>(`${a.externalId}/media`, a.token, { image_url: input.media[0].url, caption: input.caption, ...alt(input.media[0].alt), ...ai })).id;
  const children: string[] = [];
  for (const m of input.media) children.push((await post<{ id: string }>(`${a.externalId}/media`, a.token, { image_url: m.url, is_carousel_item: "true", ...alt(m.alt) })).id);
  return (await post<{ id: string }>(`${a.externalId}/media`, a.token, { media_type: "CAROUSEL", children: children.join(","), caption: input.caption, ...ai })).id;
}

export async function igContainerStatus(a: AccountToken, containerId: string) {
  return (await get<{ status_code: string; status?: string }>(containerId, a.token, "status_code,status")) ?? { status_code: "ERROR" };
}

/** 2. adım: yayınla (geri alınamaz çağrı). */
export async function igPublish(a: AccountToken, containerId: string): Promise<StepResult> {
  const r = await post<{ id: string }>(`${a.externalId}/media_publish`, a.token, { creation_id: containerId });
  const link = await get<{ permalink?: string }>(r.id, a.token, "permalink").catch(() => null);
  return { externalId: r.id, permalink: link?.permalink ?? null };
}

// ───────────── Facebook Sayfası ─────────────

/** Çoklu fotoğraf önce yayınlanmadan yüklenir; kimlikleri döner. */
export async function fbPrepare(a: AccountToken, input: PublishInput): Promise<string | null> {
  if (input.kind === "video" || input.media.length === 1) return null;
  const ids: string[] = [];
  for (const m of input.media) ids.push((await post<{ id: string }>(`${a.externalId}/photos`, a.token, { url: m.url, published: "false", ...(m.alt ? { alt_text_custom: m.alt } : {}) })).id);
  return ids.join(",");
}

export async function fbPublish(a: AccountToken, input: PublishInput, prepared: string | null): Promise<StepResult> {
  let id: string;
  if (input.kind === "video") id = (await post<{ id: string }>(`${a.externalId}/videos`, a.token, { file_url: input.media[0].url, description: input.caption })).id;
  else if (prepared) {
    const media = Object.fromEntries(prepared.split(",").map((x, i) => [`attached_media[${i}]`, JSON.stringify({ media_fbid: x })]));
    id = (await post<{ id: string }>(`${a.externalId}/feed`, a.token, { message: input.caption, ...media })).id;
  } else {
    const r = await post<{ id: string; post_id?: string }>(`${a.externalId}/photos`, a.token, { url: input.media[0].url, message: input.caption, ...(input.media[0].alt ? { alt_text_custom: input.media[0].alt } : {}) });
    id = r.post_id ?? r.id;
  }
  const link = await get<{ permalink_url?: string }>(id, a.token, "permalink_url").catch(() => null);
  const url = link?.permalink_url;
  return { externalId: id, permalink: url ? (url.startsWith("http") ? url : `https://www.facebook.com${url}`) : `https://www.facebook.com/${id}` };
}

// ───────────── Durum ve sonuçlar ─────────────

export async function metaCheck(a: AccountToken) {
  await get(a.externalId, a.token, "id");
}
export async function igMetrics(a: AccountToken, id: string) {
  const r = await get<{ like_count?: number; comments_count?: number }>(id, a.token, "like_count,comments_count");
  return { likes: r.like_count, comments: r.comments_count };
}
export async function fbMetrics(a: AccountToken, id: string) {
  const r = await get<{ likes?: { summary?: { total_count?: number } }; comments?: { summary?: { total_count?: number } } }>(id, a.token, "likes.limit(0).summary(true),comments.limit(0).summary(true)");
  return { likes: r.likes?.summary?.total_count, comments: r.comments?.summary?.total_count };
}
export { ApiError };
