-- My Life HQ database schema (Postgres / Neon)
CREATE TABLE goals (id serial PRIMARY KEY, title text NOT NULL, description text, pillar text NOT NULL, horizon text NOT NULL DEFAULT 'monthly', target_date date, status text NOT NULL DEFAULT 'active', vision text, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE tasks (id serial PRIMARY KEY, title text NOT NULL, notes text, pillar text, goal_id int REFERENCES goals(id) ON DELETE SET NULL, parent_id int REFERENCES tasks(id) ON DELETE SET NULL, due_date date, start_time text, duration_min int, next_action text, priority text NOT NULL DEFAULT 'secondary', status text NOT NULL DEFAULT 'open', postpone_count int NOT NULL DEFAULT 0, completed_at timestamptz, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE task_reviews (id serial PRIMARY KEY, task_id int NOT NULL REFERENCES tasks(id) ON DELETE CASCADE, obstacle text NOT NULL, avoidable boolean NOT NULL DEFAULT false, outcome text NOT NULL, new_due date, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE habits (id serial PRIMARY KEY, name text NOT NULL, pillar text, active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE habit_logs (habit_id int NOT NULL REFERENCES habits(id) ON DELETE CASCADE, day date NOT NULL, PRIMARY KEY (habit_id, day));
CREATE TABLE thoughts (id serial PRIMARY KEY, content text NOT NULL, category text NOT NULL DEFAULT 'unsorted', tags text[] NOT NULL DEFAULT '{}', favourite boolean NOT NULL DEFAULT false, archived boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE daily_reviews (day date PRIMARY KEY, morning_intention text, wins text, lesson text, missed_notes text, tomorrow text, updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE settings (key text PRIMARY KEY, value jsonb NOT NULL);
CREATE INDEX tasks_status_due ON tasks(status, due_date);
CREATE INDEX thoughts_search ON thoughts USING gin (to_tsvector('english', content));

-- 2026-12-18: "where I want to be" for each goal (run on existing databases)
ALTER TABLE goals ADD COLUMN IF NOT EXISTS vision text;
-- 2026-12-18: learning studio quiz scores
CREATE TABLE IF NOT EXISTS quiz_results (id serial PRIMARY KEY, kind text NOT NULL, score int NOT NULL, total int NOT NULL, taken_at timestamptz NOT NULL DEFAULT now());
-- 2026-12-18: multi-user accounts, see db/migrations/2026-12-18-accounts.sql
-- 2026-12-22: goal guides and YouTube watchlists, see db/migrations/2026-12-22-goal-guides.sql
-- 2026-12-23: member reviews, see db/migrations/2026-12-23-feedback.sql
