import "server-only";
import type { SocialMetrics, SocialPlatform } from "@/lib/social";
import { type AccountToken, ApiError, type PublishInput, apiJson } from "./types";

/**
 * Buffer üzerinden bağlantı ve paylaşım. Instagram, TikTok ve X, kendi hesabına paylaşım yapan küçük uygulamalara
 * kapalı ya da ücretli olduğu için onaylı bir aracı kullanılır; Facebook hesabı gerekmez.
 * Belgeler: https://developers.buffer.com
 */
const API = "https://api.buffer.com";
const UPLOAD = "https://uploads.buffer.com/uploads/url";
/** social_accounts.external_id bu önekle başlıyorsa hesap Buffer üzerinden bağlıdır. */
export const BUFFER_PREFIX = "buffer:";
export const viaBuffer = (externalId: string) => externalId.startsWith(BUFFER_PREFIX);
const channelId = (a: AccountToken) => a.externalId.slice(BUFFER_PREFIX.length);

const SERVICES: Record<string, SocialPlatform> = { instagram: "instagram", facebook: "facebook", youtube: "youtube", tiktok: "tiktok", twitter: "x" };
export type BufferChannel = { id: string; orgId: string; platform: SocialPlatform; name: string; url: string | null; problem: string | null };

type GqlError = { message?: string; extensions?: { code?: string } };

async function gql<T>(key: string, query: string, variables?: Record<string, unknown>): Promise<T> {
  const r = await apiJson<{ data?: T | null; errors?: GqlError[] }>(API, { method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` }, body: JSON.stringify({ query, variables }) });
  const err = r.errors?.[0];
  if (err || !r.data) {
    const code = err?.extensions?.code ?? "";
    // UNEXPECTED sunucu hatasıdır: işlemin yapılıp yapılmadığı bilinmez
    const unknown = !err || code === "UNEXPECTED";
    const auth = code === "UNAUTHORIZED";
    throw new ApiError(auth ? "Buffer anahtarı geçersiz ya da silinmiş." : (err?.message ?? "Buffer beklenen yanıtı vermedi.").slice(0, 500), { auth, transient: unknown || code === "RATE_LIMIT_EXCEEDED", rejected: !unknown });
  }
  return r.data;
}

/** Anahtarın eriştiği, panelde kullanılabilecek hesaplar. */
export async function bufferChannels(key: string): Promise<BufferChannel[]> {
  const { account } = await gql<{ account: { organizations: { id: string }[] } }>(key, "query { account { organizations { id } } }");
  const out: BufferChannel[] = [];
  for (const org of account.organizations) {
    const { channels } = await gql<{ channels: { id: string; name: string; displayName: string | null; service: string; type: string; externalLink: string | null; isDisconnected: boolean; isLocked: boolean }[] }>(
      key,
      "query($input: ChannelsInput!) { channels(input: $input) { id name displayName service type externalLink isDisconnected isLocked } }",
      { input: { organizationId: org.id } },
    );
    for (const c of channels) {
      const platform = SERVICES[c.service];
      if (!platform) continue;
      const problem = c.isDisconnected
        ? "Buffer'da bağlantısı kopmuş. Buffer'da yeniden bağlayın."
        : c.isLocked
          ? "Buffer'da kilitli. Ücretsiz planda en fazla 3 hesap kullanılabilir."
          : platform === "instagram" && c.type === "profile"
            ? "Kişisel hesap. Instagram'da işletme hesabına çevirip Buffer'da yeniden bağlayın."
            : null;
      const handle = platform === "instagram" || platform === "tiktok" || platform === "x" ? `@${c.name.replace(/^@/, "")}` : c.displayName || c.name;
      out.push({ id: c.id, orgId: org.id, platform, name: handle, url: c.externalLink?.startsWith("https://") ? c.externalLink : null, problem });
    }
  }
  return out;
}

export async function bufferCheck(a: AccountToken) {
  const c = (await bufferChannels(a.token)).find((x) => x.id === channelId(a));
  if (!c) throw new ApiError("Hesap Buffer'da bulunamadı.", { auth: true });
  if (c.problem) throw new ApiError(c.problem, { auth: true });
}

type Asset = { id: string; status: "ready" | "processing" | "failed" };

/** Dosyayı Buffer'a aktarır (henüz hiçbir şey yayınlanmaz). Hazır değilse "processing" döner. */
async function uploadAsset(a: AccountToken, url: string, filename: string): Promise<Asset> {
  return apiJson<Asset>(UPLOAD, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${a.token}`, Prefer: "wait=40" },
    body: JSON.stringify({ url, metadata: { filename, organizationId: a.orgId } }),
  });
}

/** 1. adım: gönderinin dosyalarını aktarır; dosya kimlikleri döner. */
export async function bufferPrepare(a: AccountToken, platform: SocialPlatform, input: PublishInput): Promise<string[]> {
  const ids: string[] = [];
  for (const [i, m] of bufferMedia(platform, input).entries()) ids.push((await uploadAsset(a, m.url, input.kind === "video" ? "video.mp4" : `${i + 1}.jpg`)).id);
  return ids;
}

/** X bir gönderide en fazla 4 görsel kabul eder. */
export const X_MAX_IMAGES = 4;
const bufferMedia = (platform: SocialPlatform, input: PublishInput) => (platform === "x" ? input.media.slice(0, X_MAX_IMAGES) : input.media);

export async function bufferAssetsReady(a: AccountToken, ids: string[]): Promise<boolean> {
  const { assets } = await gql<{ assets: { edges: { node: Asset }[] } }>(a.token, "query($input: AssetsInput!) { assets(input: $input) { edges { node { id status } } } }", { input: { organizationId: a.orgId, ids } });
  const found = new Map(assets.edges.map((e) => [e.node.id, e.node.status]));
  if (ids.some((id) => !found.has(id) || found.get(id) === "failed")) throw new ApiError("Buffer dosyayı işleyemedi.", { rejected: true });
  return ids.every((id) => found.get(id) === "ready");
}

/** Videonun kapağı olacak an: açılış yazısının tamamlandığı kare. */
const COVER_MS = 2000;

function metadata(platform: SocialPlatform, input: PublishInput) {
  const video = input.kind === "video";
  const ai = input.aiMedia;
  switch (platform) {
    case "instagram":
      return { instagram: { type: video ? "reel" : "post", shouldShareToFeed: true, isAiGenerated: ai } };
    case "facebook":
      return { facebook: { type: video ? "reel" : "post" } };
    case "youtube":
      return { youtube: { title: input.title.slice(0, 100), categoryId: "26", type: input.media[0]?.wide ? "regularVideo" : "short", privacy: "public", madeForKids: false, isAiGenerated: ai } };
    case "tiktok":
      // DüğünOS kendi işletmesini tanıtır; TikTok bunun belirtilmesini ister
      return { tiktok: { isAiGenerated: ai, isBrandOrganic: true } };
    default:
      return undefined;
  }
}

/** 2. adım: hemen yayınla (geri alınamaz çağrı). Buffer gönderi kimliği döner; sonuç bufferResult ile izlenir. */
export async function bufferPublish(a: AccountToken, platform: SocialPlatform, input: PublishInput, assetIds: string[]): Promise<string> {
  const media = bufferMedia(platform, input);
  const assets = assetIds.map((id, i) => {
    if (input.kind === "video") return { video: { id, ...(platform === "instagram" || platform === "tiktok" ? { metadata: { thumbnailOffset: COVER_MS } } : {}) } };
    const alt = media[i]?.alt?.slice(0, 1000);
    return { image: { id, ...(alt ? { metadata: { altText: alt } } : {}) } };
  });
  const r = await gql<{ createPost: { post?: { id: string }; message?: string } }>(
    a.token,
    "mutation($input: CreatePostInput!) { createPost(input: $input) { ... on PostActionSuccess { post { id } } ... on MutationError { message } } }",
    { input: { channelId: channelId(a), text: input.caption, schedulingType: "automatic", mode: "shareNow", needsApproval: false, assets, metadata: metadata(platform, input) } },
  );
  if (r.createPost.post?.id) return r.createPost.post.id;
  // Mesaj varsa istek reddedilmiştir; yoksa sonuç belirsizdir
  throw new ApiError((r.createPost.message ?? "Buffer beklenen yanıtı vermedi.").slice(0, 500), { rejected: Boolean(r.createPost.message) });
}

export type BufferResult = { state: "bekliyor" } | { state: "hata"; message: string } | { state: "yayinda"; permalink: string | null };

export async function bufferResult(a: AccountToken, postId: string): Promise<BufferResult> {
  const { post } = await gql<{ post: { status: string; externalLink: string | null; error: { message: string } | null } }>(a.token, "query($input: PostInput!) { post(input: $input) { status externalLink error { message } } }", { input: { id: postId } });
  if (post.status === "sent") return { state: "yayinda", permalink: post.externalLink?.startsWith("https://") ? post.externalLink.slice(0, 600) : null };
  if (post.status === "error") return { state: "hata", message: (post.error?.message ?? "Platform gönderiyi kabul etmedi.").slice(0, 500) };
  if (post.status === "draft" || post.status === "needs_approval") return { state: "hata", message: "Gönderi Buffer'da onay bekliyor. Buffer'dan yayınlayın." };
  return { state: "bekliyor" };
}

export async function bufferMetrics(a: AccountToken, postId: string): Promise<SocialMetrics> {
  const { post } = await gql<{ post: { metrics: { type: string; value: number }[] | null } }>(a.token, "query($input: PostInput!) { post(input: $input) { metrics { type value } } }", { input: { id: postId } });
  const pick = (...types: string[]) => types.map((t) => post.metrics?.find((m) => m.type === t)?.value).find((v) => v !== undefined);
  return { likes: pick("likes", "reactions"), comments: pick("comments"), views: pick("views", "impressions") };
}
