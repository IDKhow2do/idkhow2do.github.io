/**
 * [INPUT]: 依赖 R2 绑定 COVERS 存取封面，D1 绑定 DB 存打分和赞 / 收藏 / 评价，secret RATING_TOKEN 校验打分与标记，secret AGENT_TOKEN 校验只读口味，secret UPLOAD_TOKEN 校验封面上传
 * [OUTPUT]: 提供 GET/HEAD /covers/<source>/<id>.webp 读封面、PUT 同路径上传 webp（仅中转用）；GET/PUT /ratings 五星打分读写；GET/PUT /marks 赞 / 收藏 / 不感兴趣 / 我的评价（多推、少推、评语）读写；GET /taste 给选题 agent 的只读口味清单
 * [POS]: 在 tools/x-feed 中负责对外服务：relay.py（GitHub Action）经 PUT 上传封面，页面读封面、读写打分，推荐脚本读打分，Muse / Dots 用只读口令读 /taste
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

// 只放行 sync.py 生成的键格式，其余一律 404，避免桶被当成任意文件服务
const KEY_PATTERN = /^covers\/[a-z0-9-]+\/[A-Za-z0-9_-]+\.webp$/;
const ONE_YEAR_SECONDS = 31536000;
const MAX_COVER_BYTES = 3 * 1024 * 1024; // relay 压缩后单张通常 < 200KB

// ---------------------------------------------------------------- 打分约束
const MAX_BODY_BYTES = 4096;
const LIMITS = { key: 300, url: 600, title: 240, category: 40, author: 100, note: 500 };
// 页面跑在 GitHub Pages、本地预览和门户的沙箱 iframe（Origin: null）里，统一用 * 放行；
// 不带 cookie，安全只靠 Bearer 口令
const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, PUT, OPTIONS",
  "access-control-allow-headers": "authorization, content-type",
  "access-control-max-age": "86400",
};

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === "/ratings") return handleRatings(request, env);
    if (path === "/marks") return handleMarks(request, env);
    if (path === "/taste") return handleTaste(request, env);
    return handleCover(request, env, path);
  },
};

// ---------------------------------------------------------------- 封面
async function handleCover(request, env, path) {
  const key = decodeURIComponent(path.slice(1));
  if (request.method === "PUT") return putCover(request, env, key);
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", { status: 405, headers: { allow: "GET, HEAD, PUT" } });
  }
  if (!KEY_PATTERN.test(key)) return new Response("Not Found", { status: 404 });

  const object = await env.COVERS.get(key);
  if (!object) return new Response("Not Found", { status: 404 });

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("content-type", "image/webp");
  // 封面键按帖子 ID 命名、内容不再变，可长期缓存
  headers.set("cache-control", `public, max-age=${ONE_YEAR_SECONDS}, immutable`);
  headers.set("access-control-allow-origin", "*");
  headers.set("x-content-type-options", "nosniff");
  return new Response(request.method === "HEAD" ? null : object.body, { headers });
}

// 上传口令只给 GitHub Action 的中转用：只能写 covers/ 下的 webp，写不了别的键
async function putCover(request, env, key) {
  if (!env.UPLOAD_TOKEN) return json({ error: "upload token not configured" }, 503);
  if (!(await authorized(request, env.UPLOAD_TOKEN))) return json({ error: "unauthorized" }, 401);
  if (!KEY_PATTERN.test(key)) return json({ error: "invalid key" }, 400);
  const body = new Uint8Array(await request.arrayBuffer());
  if (body.byteLength === 0 || body.byteLength > MAX_COVER_BYTES) return json({ error: "invalid size" }, 413);
  // RIFF....WEBP 文件头，防止把别的格式塞进 .webp
  const tag = (a, b) => String.fromCharCode(...body.subarray(a, b));
  if (tag(0, 4) !== "RIFF" || tag(8, 12) !== "WEBP") return json({ error: "not webp" }, 415);
  await env.COVERS.put(key, body, {
    httpMetadata: { contentType: "image/webp", cacheControl: `public, max-age=${ONE_YEAR_SECONDS}, immutable` },
  });
  return json({ key, bytes: body.byteLength }, 201);
}

// ---------------------------------------------------------------- 打分
async function handleRatings(request, env) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (!env.RATING_TOKEN) return json({ error: "rating token not configured" }, 503);
  if (!(await authorized(request, env.RATING_TOKEN))) return json({ error: "unauthorized" }, 401);

  if (request.method === "GET") {
    const { results } = await env.DB.prepare(
      "SELECT item_key AS key, url, title, category, author, stars, updated_at AS updatedAt FROM ratings ORDER BY updated_at DESC",
    ).all();
    return json({ items: results });
  }
  if (request.method === "PUT") return putRating(request, env);
  return json({ error: "method not allowed" }, 405, { allow: "GET, PUT, OPTIONS" });
}

async function putRating(request, env) {
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "body too large" }, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: "invalid json" }, 400); }

  const key = text(body?.key, LIMITS.key);
  const stars = body?.stars;
  if (!key || !Number.isInteger(stars) || stars < 0 || stars > 5) return json({ error: "invalid rating" }, 400);

  // 0 星 = 取消打分
  if (stars === 0) {
    await env.DB.prepare("DELETE FROM ratings WHERE item_key = ?").bind(key).run();
    return json({ key, stars: 0 });
  }
  const url = text(body.url, LIMITS.url);
  if (!/^https?:\/\//.test(url)) return json({ error: "invalid url" }, 400);
  const updatedAt = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO ratings (item_key, url, title, category, author, stars, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(item_key) DO UPDATE SET url = excluded.url, title = excluded.title, category = excluded.category,
       author = excluded.author, stars = excluded.stars, updated_at = excluded.updated_at`,
  ).bind(key, url, text(body.title, LIMITS.title), text(body.category, LIMITS.category),
    text(body.author, LIMITS.author), stars, updatedAt).run();
  return json({ key, stars, updatedAt });
}

// ---------------------------------------------------------------- 赞 / 收藏 / 不感兴趣
// 与打分同一口令；取消时写 0 不删行，好覆盖数据快照里自带的旧赞
async function handleMarks(request, env) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (!env.RATING_TOKEN) return json({ error: "rating token not configured" }, 503);
  if (!(await authorized(request, env.RATING_TOKEN))) return json({ error: "unauthorized" }, 401);
  if (request.method === "GET") {
    const { results } = await env.DB.prepare(
      "SELECT item_key AS key, url, kind, title, category, author, liked, saved, nope AS notInterested, verdict, note, updated_at AS updatedAt FROM marks ORDER BY updated_at DESC",
    ).all();
    return json({ items: results.map((r) => ({ ...r, liked: !!r.liked, saved: !!r.saved, notInterested: !!r.notInterested })) });
  }
  if (request.method !== "PUT") return json({ error: "method not allowed" }, 405, { allow: "GET, PUT, OPTIONS" });

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "body too large" }, 413);
  let body;
  try { body = JSON.parse(raw); } catch { return json({ error: "invalid json" }, 400); }
  const key = text(body?.key, LIMITS.key), url = text(body?.url, LIMITS.url), kind = body?.kind;
  if (!key || !/^https?:\/\//.test(url) || !["news", "visual"].includes(kind)) return json({ error: "invalid mark" }, 400);
  const flag = (v) => (v === true ? 1 : 0);
  const verdict = ["more", "less"].includes(body.verdict) ? body.verdict : "";
  const updatedAt = new Date().toISOString();
  await env.DB.prepare(
    `INSERT INTO marks (item_key, url, kind, title, category, author, liked, saved, nope, verdict, note, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(item_key) DO UPDATE SET url = excluded.url, kind = excluded.kind, title = excluded.title, category = excluded.category,
       author = excluded.author, liked = excluded.liked, saved = excluded.saved, nope = excluded.nope,
       verdict = excluded.verdict, note = excluded.note, updated_at = excluded.updated_at`,
  ).bind(key, url, kind, text(body.title, LIMITS.title), text(body.category, LIMITS.category), text(body.author, LIMITS.author),
    flag(body.liked), flag(body.saved), flag(body.notInterested), verdict, text(body.note, LIMITS.note), updatedAt).run();
  return json({ key, updatedAt });
}

// ---------------------------------------------------------------- 口味（只读）
// 给 Muse / Dots 找选题时参考：合并打分和标记，只列有信号的条目，新的在前。
// AGENT_TOKEN 只能读这里，写不了任何东西；RATING_TOKEN 也能读，方便本机调试
async function handleTaste(request, env) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "GET") return json({ error: "method not allowed" }, 405, { allow: "GET, OPTIONS" });
  const tokens = [env.AGENT_TOKEN, env.RATING_TOKEN].filter(Boolean);
  if (!tokens.length) return json({ error: "agent token not configured" }, 503);
  const ok = await Promise.all(tokens.map((t) => authorized(request, t)));
  if (!ok.some(Boolean)) return json({ error: "unauthorized" }, 401);

  const [ratings, marks] = await Promise.all([
    env.DB.prepare("SELECT item_key, url, title, category, author, stars, updated_at FROM ratings").all(),
    env.DB.prepare(
      `SELECT item_key, url, kind, title, category, author, liked, saved, nope, verdict, note, updated_at FROM marks
       WHERE liked = 1 OR saved = 1 OR nope = 1 OR verdict != '' OR note != ''`,
    ).all(),
  ]);
  const items = new Map();
  const base = (r) => ({ key: r.item_key, url: r.url, kind: r.kind || "x", title: r.title, category: r.category, author: r.author });
  for (const r of marks.results) {
    items.set(r.item_key, {
      ...base(r), verdict: r.verdict || undefined, note: r.note || undefined,
      liked: !!r.liked || undefined, saved: !!r.saved || undefined, notInterested: !!r.nope || undefined, updatedAt: r.updated_at,
    });
  }
  for (const r of ratings.results) {
    const prev = items.get(r.item_key);
    items.set(r.item_key, prev
      ? { ...prev, stars: r.stars, updatedAt: prev.updatedAt > r.updated_at ? prev.updatedAt : r.updated_at }
      : { ...base(r), stars: r.stars, updatedAt: r.updated_at });
  }
  const list = [...items.values()].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
  const count = (f) => list.filter(f).length;
  return json({
    generatedAt: new Date().toISOString(),
    legend: "verdict more=多推这类 less=Slop少推；stars 1–5；note 是用户私人评语，只作参考，不要写进公开仓库",
    counts: {
      total: list.length, more: count((i) => i.verdict === "more"), less: count((i) => i.verdict === "less"),
      notes: count((i) => i.note), rated: count((i) => i.stars), notInterested: count((i) => i.notInterested),
    },
    items: list,
  });
}

// 摘要后比较，长度不同也不提前返回，避免计时侧信道
async function authorized(request, token) {
  const given = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(given)),
    crypto.subtle.digest("SHA-256", enc.encode(token)),
  ]);
  return crypto.subtle.timingSafeEqual(a, b);
}

const text = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra },
  });
}
