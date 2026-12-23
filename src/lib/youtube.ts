import { q } from "@/lib/db";

export type Video = { id: string; title: string; channel: string; thumb: string };

export const youtubeEnabled = () => !!process.env.YOUTUBE_API_KEY;

const API = "https://www.googleapis.com/youtube/v3";

function decode(s: string) {
  return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

type Snippet = { title: string; channelTitle: string; thumbnails?: { medium?: { url: string }; default?: { url: string } } };
const toVideo = (id: string, s: Snippet): Video => ({
  id,
  title: decode(s.title).slice(0, 200),
  channel: decode(s.channelTitle ?? "").slice(0, 100),
  thumb: s.thumbnails?.medium?.url ?? s.thumbnails?.default?.url ?? `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
});

/**
 * Searches YouTube, reusing saved results so the daily search allowance (100 by default) lasts.
 * Saved results are deleted after 30 days, as YouTube's developer policies require.
 */
export async function searchVideos(query: string): Promise<Video[]> {
  const key = process.env.YOUTUBE_API_KEY;
  const norm = query.trim().toLowerCase().replace(/\s+/g, " ").slice(0, 120);
  if (!key || !norm) return [];
  await q("DELETE FROM youtube_cache WHERE fetched_at < now() - interval '30 days'");
  const [hit] = await q<{ results: Video[] }>("SELECT results FROM youtube_cache WHERE query = $1", [norm]);
  if (hit) return hit.results;

  const url = new URL(`${API}/search`);
  url.search = new URLSearchParams({
    part: "snippet", type: "video", maxResults: "12", q: norm, safeSearch: "strict",
    videoEmbeddable: "true", videoDuration: "medium", relevanceLanguage: "en", key,
  }).toString();
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(res.status === 403 ? "quota" : `youtube ${res.status}`);
  const data = (await res.json()) as { items?: { id?: { videoId?: string }; snippet: Snippet }[] };
  const videos = (data.items ?? []).filter((i) => i.id?.videoId && /^[\w-]{11}$/.test(i.id.videoId)).map((i) => toVideo(i.id!.videoId!, i.snippet));
  await q(
    "INSERT INTO youtube_cache (query, results) VALUES ($1, $2::jsonb) ON CONFLICT (query) DO UPDATE SET results = EXCLUDED.results, fetched_at = now()",
    [norm, JSON.stringify(videos)],
  );
  return videos;
}

/** Re-reads saved videos from YouTube (cheap: up to 50 per call). Returns the ones that still exist. */
export async function lookupVideos(ids: string[]): Promise<Video[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key || ids.length === 0) return [];
  const url = new URL(`${API}/videos`);
  url.search = new URLSearchParams({ part: "snippet", id: ids.slice(0, 50).join(","), key }).toString();
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`youtube ${res.status}`);
  const data = (await res.json()) as { items?: { id: string; snippet: Snippet }[] };
  return (data.items ?? []).map((i) => toVideo(i.id, i.snippet));
}
