-- 赞 / 收藏 / 不感兴趣：一条内容一行，key 与 canonical() 一致；url 存页面里的原始地址，回填本机状态时按它对应
-- 取消标记时写 0 而不删行：数据快照里自带的旧赞需要被明确覆盖
CREATE TABLE IF NOT EXISTS marks (
  item_key   TEXT PRIMARY KEY,
  url        TEXT NOT NULL,
  kind       TEXT NOT NULL CHECK (kind IN ('news', 'visual')),
  title      TEXT NOT NULL DEFAULT '',
  category   TEXT NOT NULL DEFAULT '',
  author     TEXT NOT NULL DEFAULT '',
  liked      INTEGER NOT NULL DEFAULT 0,
  saved      INTEGER NOT NULL DEFAULT 0,
  nope       INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS marks_updated ON marks(updated_at);
