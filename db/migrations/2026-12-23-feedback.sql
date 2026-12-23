-- 2026-12-23: member reviews of the app, readable only by the admin (additive only)
CREATE TABLE IF NOT EXISTS feedback (
  id serial PRIMARY KEY,
  user_id int REFERENCES users(id) ON DELETE SET NULL,
  rating int CHECK (rating BETWEEN 1 AND 5),
  purpose text,
  confusing text,
  liked text,
  again text,
  other text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS feedback_created ON feedback(created_at DESC);
