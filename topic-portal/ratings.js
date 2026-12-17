/**
 * [INPUT]: 依赖 Worker /ratings 与 /marks（Bearer 口令，D1 表 ratings、marks）与浏览器 localStorage
 * [OUTPUT]: window.PortalRatings = { canonical, get, all, set, starControl, paintAll, sync, hasKey, setKey, status, onChange, pushMark, pullMarks }
 * [POS]: 门户的云端个人数据：五星打分，以及赞 / 收藏 / 不感兴趣 / 私人评价（verdict、note）的云端副本。与 x-bookmarks 共用 D1 和 canonical 键；口令存 topicPortal.ratingKey.v1，app.js 再转交收藏 iframe
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
(() => {
  "use strict";

  const API = "https://topic-portal-covers.a1486266477.workers.dev/ratings";
  const STORE = "topicPortal.ratings.v1";
  const PENDING_STORE = "topicPortal.ratingsPending.v1";
  const KEY_STORE = "topicPortal.ratingKey.v1";
  const MARKS_API = API.replace(/\/ratings$/, "/marks");
  const MARK_PENDING_STORE = "topicPortal.marksPending.v1";

  const store = (() => {
    try { const t = "__r"; localStorage.setItem(t, t); localStorage.removeItem(t); return localStorage; } catch { return null; }
  })();
  const ratings = new Map(), pending = new Set(), info = new Map(), listeners = new Set();
  let statusText = "";

  // ---------------------------------------------------------------- 键
  // 与 x-bookmarks 的 canonical() 保持一致：X 帖子归一为 x:<id>，其他链接去掉 #hash
  function canonical(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    let u;
    try { u = new URL(value.trim()); } catch { return ""; }
    if (!/^https?:$/.test(u.protocol)) return "";
    if (/^(www\.)?(x|twitter)\.com$/i.test(u.hostname)) {
      const m = u.pathname.match(/^\/(?:[^/]+|i\/web)\/status\/(\d+)/);
      if (m) return "x:" + m[1];
    }
    u.hash = "";
    return u.href;
  }

  // ---------------------------------------------------------------- 口令
  // 打开 …/topic-portal/#ratingKey=<口令> 一次即可：存进本机后立刻从地址栏抹掉
  function consumeHashKey() {
    const m = location.hash.match(/^#(?:.*&)?ratingKey=([^&]+)/);
    if (!m) return;
    setKey(decodeURIComponent(m[1]));
    const rest = location.hash.slice(1).split("&").filter((p) => !p.startsWith("ratingKey=")).join("&");
    history.replaceState(null, "", location.pathname + location.search + (rest ? "#" + rest : ""));
  }
  function readKey() { try { return store?.getItem(KEY_STORE) || ""; } catch { return ""; } }
  function setKey(key) {
    try { key ? store?.setItem(KEY_STORE, key.slice(0, 200)) : store?.removeItem(KEY_STORE); } catch {}
  }

  // ---------------------------------------------------------------- 本机存储
  function load() {
    try {
      for (const [k, v] of Object.entries(JSON.parse(store?.getItem(STORE) || "{}")))
        if (Number.isInteger(v) && v >= 1 && v <= 5) ratings.set(k, v);
      for (const k of JSON.parse(store?.getItem(PENDING_STORE) || "[]")) if (typeof k === "string") pending.add(k);
    } catch {}
  }
  function save() {
    try {
      store?.setItem(STORE, JSON.stringify(Object.fromEntries(ratings)));
      store?.setItem(PENDING_STORE, JSON.stringify([...pending]));
    } catch {}
  }
  function setStatus(text) { statusText = text; emit(); }
  function emit() { paintAll(); for (const fn of listeners) fn(); }

  // ---------------------------------------------------------------- 云端
  async function push(key) {
    const token = readKey();
    if (!token) return;
    const stars = ratings.get(key) || 0, meta = info.get(key) || {};
    try {
      const res = await fetch(API, {
        method: "PUT",
        headers: { authorization: "Bearer " + token, "content-type": "application/json" },
        body: JSON.stringify({ key, stars, url: meta.url || "", title: meta.title || "", category: meta.category || "", author: meta.author || "" }),
      });
      if (res.status === 401) return setStatus("口令不对，分数先记在本机");
      if (!res.ok) throw Error(res.status);
      if ((ratings.get(key) || 0) === stars) { pending.delete(key); save(); }
      setStatus(`已同步 ${ratings.size} 条打分`);
    } catch { setStatus("同步失败，分数先记在本机"); }
  }
  // 以云端为准，再补上本机还没传上去的改动（收藏页 iframe 打的分也从这里汇总回来）
  async function sync() {
    if (!readKey()) return setStatus("只存在这个浏览器");
    try {
      const res = await fetch(API, { headers: { authorization: "Bearer " + readKey() }, cache: "no-store" });
      if (res.status === 401) return setStatus("口令不对，分数先记在本机");
      if (!res.ok) throw Error(res.status);
      const { items } = await res.json(), local = new Map(ratings);
      ratings.clear();
      for (const i of items || []) if (Number.isInteger(i?.stars) && i.stars >= 1 && i.stars <= 5 && typeof i.key === "string") ratings.set(i.key, i.stars);
      for (const k of pending) { const v = local.get(k); v ? ratings.set(k, v) : ratings.delete(k); push(k); }
      save();
      setStatus(`已同步 ${ratings.size} 条打分`);
    } catch { setStatus("同步失败，分数先记在本机"); }
  }

  // ---------------------------------------------------------------- 赞 / 收藏 / 不感兴趣
  // 本机状态由 app.js 管；这里只负责云端副本。没口令或失败时记进待传队列，下次同步补上
  function readMarkPending() { try { return JSON.parse(store?.getItem(MARK_PENDING_STORE) || "{}"); } catch { return {}; } }
  function writeMarkPending(map) { try { store?.setItem(MARK_PENDING_STORE, JSON.stringify(map)); } catch {} }
  async function sendMark(rec) {
    const res = await fetch(MARKS_API, {
      method: "PUT",
      headers: { authorization: "Bearer " + readKey(), "content-type": "application/json" },
      body: JSON.stringify(rec),
    });
    if (!res.ok) throw Error(res.status);
  }
  // rec: {key,url,kind:'news'|'visual',liked,saved,notInterested,title,category,author}
  async function pushMark(rec) {
    if (!rec?.key || !/^https?:\/\//.test(rec.url || "")) return;
    const pend = readMarkPending();
    pend[rec.key] = rec;
    writeMarkPending(pend);
    if (!readKey()) return;
    try {
      await sendMark(rec);
      const now = readMarkPending();
      if (JSON.stringify(now[rec.key]) === JSON.stringify(rec)) { delete now[rec.key]; writeMarkPending(now); }
    } catch {}
  }
  // 返回云端全部标记（不含本机还没传上去的键），并补传待传队列；没口令或失败返回 null
  async function pullMarks() {
    if (!readKey()) return null;
    try {
      const res = await fetch(MARKS_API, { headers: { authorization: "Bearer " + readKey() }, cache: "no-store" });
      if (!res.ok) throw Error(res.status);
      const { items } = await res.json(), pend = readMarkPending();
      for (const rec of Object.values(pend)) pushMark(rec);
      return (items || []).filter((i) => i && typeof i.key === "string" && !pend[i.key]);
    } catch { return null; }
  }

  // ---------------------------------------------------------------- 读写
  function set(key, stars, meta) {
    if (!key) return;
    if (meta) info.set(key, meta);
    stars ? ratings.set(key, stars) : ratings.delete(key);
    pending.add(key);
    save();
    emit();
    push(key);
  }

  // ---------------------------------------------------------------- 星星控件
  // meta: {url,title,category,author}，写进 D1 方便以后离线分析
  function starControl(url, meta, size) {
    const key = canonical(url);
    if (!key) return null;
    info.set(key, { url, ...meta });
    const box = document.createElement("div");
    box.className = "stars" + (size ? " " + size : "");
    box.dataset.key = key;
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "我的评分");
    for (let i = 1; i <= 5; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "star";
      b.dataset.v = String(i);
      b.title = `${i} 星`;
      b.setAttribute("aria-label", `${i} 星`);
      b.addEventListener("click", (e) => { e.stopPropagation(); set(key, ratings.get(key) === i ? 0 : i); });
      box.append(b);
    }
    paint(box);
    return box;
  }
  function paint(box) {
    const v = ratings.get(box.dataset.key) || 0;
    box.classList.toggle("is-rated", v > 0);
    for (const b of box.children) b.setAttribute("aria-pressed", String(Number(b.dataset.v) <= v));
  }
  function paintAll() { for (const box of document.querySelectorAll(".stars[data-key]")) paint(box); }

  load();
  consumeHashKey();

  window.PortalRatings = {
    canonical,
    get: (key) => ratings.get(key) || 0,
    all: () => new Map(ratings),
    set,
    starControl,
    paintAll,
    sync,
    hasKey: () => !!readKey(),
    setKey: (key) => { setKey(key); return sync(); },
    pushMark,
    pullMarks,
    status: () => statusText,
    onChange: (fn) => listeners.add(fn),
  };
})();
