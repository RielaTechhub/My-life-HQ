-- Multi-user accounts. Existing data becomes user 1 (the original owner, admin).
BEGIN;
CREATE TABLE IF NOT EXISTS users (
  id serial PRIMARY KEY,
  email text UNIQUE,
  name text,
  password_hash text,
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO users (id, name, is_admin, password_hash)
  VALUES (1, NULL, true, (SELECT value #>> '{}' FROM settings WHERE key = 'password_hash'))
  ON CONFLICT (id) DO NOTHING;
SELECT setval(pg_get_serial_sequence('users', 'id'), greatest((SELECT max(id) FROM users), 1));
CREATE UNIQUE INDEX IF NOT EXISTS users_email_lower ON users (lower(email));

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['goals','tasks','habits','thoughts','daily_reviews','quiz_results'] LOOP
    EXECUTE format('ALTER TABLE %I ADD COLUMN IF NOT EXISTS user_id int REFERENCES users(id) ON DELETE CASCADE', t);
    EXECUTE format('UPDATE %I SET user_id = 1 WHERE user_id IS NULL', t);
    EXECUTE format('ALTER TABLE %I ALTER COLUMN user_id SET NOT NULL', t);
    EXECUTE format('CREATE INDEX IF NOT EXISTS %I ON %I (user_id)', t || '_user', t);
  END LOOP;
END $$;

ALTER TABLE daily_reviews DROP CONSTRAINT IF EXISTS daily_reviews_pkey;
ALTER TABLE daily_reviews ADD PRIMARY KEY (user_id, day);

CREATE TABLE IF NOT EXISTS user_settings (
  user_id int NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key text NOT NULL,
  value jsonb NOT NULL,
  PRIMARY KEY (user_id, key)
);
INSERT INTO user_settings (user_id, key, value)
  SELECT 1, key, value FROM settings WHERE key IN ('ai_access', 'life_vision')
  ON CONFLICT DO NOTHING;
DELETE FROM settings WHERE key IN ('ai_access', 'life_vision', 'password_hash');
COMMIT;
