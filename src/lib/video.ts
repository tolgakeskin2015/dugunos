/** İşletme profilindeki video bağlantıları: yalnızca YouTube ve Vimeo kabul edilir (dosya yüklemesi yok, depolama maliyeti yok). */
export type VideoLink = { provider: "youtube" | "vimeo"; id: string; title: string };

export const MAX_VIDEOS = 6;

export function parseVideoUrl(raw: string): Omit<VideoLink, "title"> | null {
  let u: URL;
  try {
    u = new URL(raw.trim().startsWith("http") ? raw.trim() : `https://${raw.trim()}`);
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^(www|m)\./, "");
  const yt = /^[A-Za-z0-9_-]{11}$/;
  if (host === "youtu.be") {
    const id = u.pathname.slice(1).split("/")[0];
    return yt.test(id) ? { provider: "youtube", id } : null;
  }
  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const v = u.searchParams.get("v");
    if (v && yt.test(v)) return { provider: "youtube", id: v };
    const m = /^\/(?:shorts|embed|live)\/([A-Za-z0-9_-]{11})/.exec(u.pathname);
    return m ? { provider: "youtube", id: m[1] } : null;
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const m = /\/(?:video\/)?(\d{6,12})(?:\/|$)/.exec(u.pathname);
    return m ? { provider: "vimeo", id: m[1] } : null;
  }
  return null;
}

export function videoEmbedUrl(v: Pick<VideoLink, "provider" | "id">): string {
  return v.provider === "youtube" ? `https://www.youtube-nocookie.com/embed/${v.id}` : `https://player.vimeo.com/video/${v.id}?dnt=1`;
}

export function videoWatchUrl(v: Pick<VideoLink, "provider" | "id">): string {
  return v.provider === "youtube" ? `https://www.youtube.com/watch?v=${v.id}` : `https://vimeo.com/${v.id}`;
}

/** settings.videos içeriğini güvenle okur (elle bozulmuş kayıtları atlar). */
export function readVideos(settings: Record<string, unknown> | null | undefined): VideoLink[] {
  const list = (settings?.videos ?? []) as unknown;
  if (!Array.isArray(list)) return [];
  return list
    .filter((v): v is VideoLink => !!v && typeof v === "object" && (v.provider === "youtube" || v.provider === "vimeo") && typeof v.id === "string" && /^[A-Za-z0-9_-]{6,12}$/.test(v.id))
    .map((v) => ({ provider: v.provider, id: v.id, title: typeof v.title === "string" ? v.title.slice(0, 120) : "" }))
    .slice(0, MAX_VIDEOS);
}
