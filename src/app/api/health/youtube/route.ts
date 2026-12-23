import { searchVideos, youtubeEnabled } from "@/lib/youtube";

export const dynamic = "force-dynamic";

/**
 * Public check that the YouTube watchlist works. It always runs the same search, which is saved
 * for 30 days, so it uses at most one search from the daily allowance a month. Returns no personal data.
 */
export async function GET() {
  if (!youtubeEnabled()) return Response.json({ enabled: false, ok: false });
  try {
    const videos = await searchVideos("how to set and achieve personal goals");
    return Response.json({ enabled: true, ok: videos.length > 0, videos: videos.length });
  } catch (e) {
    return Response.json({ enabled: true, ok: false, error: e instanceof Error ? e.message : "error" }, { status: 502 });
  }
}
