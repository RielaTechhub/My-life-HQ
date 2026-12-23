-- 2026-12-22: step-by-step goal guides and YouTube watchlists (additive only)
CREATE TABLE IF NOT EXISTS goal_guides (
  goal_id int PRIMARY KEY REFERENCES goals(id) ON DELETE CASCADE,
  user_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  steps jsonb NOT NULL,
  queries jsonb NOT NULL DEFAULT '[]',
  level text,
  created_at timestamptz NOT NULL DEFAULT now()
);
-- YouTube search results, shared between people with similar goals. Kept at most 30 days (YouTube API policy).
CREATE TABLE IF NOT EXISTS youtube_cache (
  query text PRIMARY KEY,
  results jsonb NOT NULL,
  fetched_at timestamptz NOT NULL DEFAULT now()
);
-- Videos on a person's watchlist. Refreshed or removed after 30 days (YouTube API policy).
CREATE TABLE IF NOT EXISTS goal_videos (
  goal_id int NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  user_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id text NOT NULL,
  title text NOT NULL,
  channel text,
  thumb text,
  watched boolean NOT NULL DEFAULT false,
  hidden boolean NOT NULL DEFAULT false,
  fetched_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (goal_id, video_id)
);
CREATE INDEX IF NOT EXISTS goal_videos_user ON goal_videos(user_id);
