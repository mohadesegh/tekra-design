CREATE TABLE IF NOT EXISTS catalog (id integer PRIMARY KEY CHECK(id=1), data jsonb NOT NULL, revision integer NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS orders (id uuid PRIMARY KEY, customer jsonb NOT NULL, items jsonb NOT NULL, total bigint NOT NULL CHECK(total>=0), status text NOT NULL CHECK(status IN ('pending','confirmed','shipped','cancelled')), created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS login_attempts (key text PRIMARY KEY, count integer NOT NULL, expires timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS media (id uuid PRIMARY KEY, mime text NOT NULL, bytes bytea NOT NULL);
