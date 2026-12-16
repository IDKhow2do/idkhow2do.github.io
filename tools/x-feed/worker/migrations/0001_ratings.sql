-- 五星打分：一条收藏一行，key 与页面 canonical() 一致（X 帖子为 x:<id>，其余为规范化 URL）
CREATE TABLE IF NOT EXISTS ratings (
  item_key   TEXT PRIMARY KEY,
  url        TEXT NOT NULL,
  title      TEXT NOT NULL DEFAULT '',
  category   TEXT NOT NULL DEFAULT '',
  author     TEXT NOT NULL DEFAULT '',
  stars      INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5),
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ratings_updated ON ratings(updated_at);
