/**
 * [INPUT]: 无外部依赖；app.js 传入统一文档 {key,title,body,tags,category,author,date,prior} 与信号 Map(key → {stars,liked,saved,notInterested,verdict})
 * [OUTPUT]: window.PortalRecs = { index(docs), rank(ix, signals, opts), weightOf(signal) }
 * [POS]: topic-portal 的浏览器内推荐引擎。纯函数，不碰 DOM；app.js 的「为你推荐」面板调用它
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
(() => {
  "use strict";

  // ---------------------------------------------------------------- 权重
  // 五星 → 画像权重：4–5 星拉近，1–2 星推远，3 星只算轻微兴趣
  const STAR_WEIGHT = { 5: 2, 4: 1, 3: 0.3, 2: -0.7, 1: -1.5 };
  // 「多推这类 / Slop」是最明确的表态，权重高于五星；画像按相似度扩散到同作者、同标签的内容
  const VERDICT_WEIGHT = { more: 3, less: -3 };
  const STOP = new Set(["the", "and", "for", "with", "that", "this", "from", "you", "your", "are", "was", "https", "http", "com", "www", "html"]);
  const POOL = 300;        // 参与多样性重排的候选数
  const DIVERSITY = 0.35;  // 与已选条目越像，扣分越多
  const NEG = 0.5;         // 负向画像的扣分系数

  function weightOf(sig) {
    if (!sig) return 0;
    let w = STAR_WEIGHT[sig.stars] || 0;
    if (sig.liked) w += 1;
    if (sig.saved) w += 1.5;
    if (sig.notInterested) w -= 1.5;
    w += VERDICT_WEIGHT[sig.verdict] || 0;
    return w;
  }

  // ---------------------------------------------------------------- 分词
  // 中文用字二元组，英文用词，标签、分类、作者各自成词，避免和正文混淆
  function bagOf(doc) {
    const bag = new Map();
    const add = (t, w) => bag.set(t, (bag.get(t) || 0) + w);
    const text = (s, w) => {
      if (!s) return;
      const str = String(s).toLowerCase();
      for (const m of str.matchAll(/[a-z][a-z0-9+#.-]+/g)) {
        const t = m[0].replace(/[.-]+$/, "");
        if (t.length > 1 && !STOP.has(t)) add("w:" + t, w);
      }
      for (const run of str.match(/[\u3400-\u9fff]+/g) || []) {
        if (run.length === 1) add("c:" + run, w * 0.5);
        for (let i = 0; i < run.length - 1; i++) add("b:" + run.slice(i, i + 2), w);
      }
    };
    text(doc.title, 2);
    text(doc.body, 1);
    for (const t of doc.tags || []) if (t) add("t:" + String(t).toLowerCase(), 3);
    if (doc.category) add("k:" + doc.category, 1.5);
    if (doc.author) add("a:" + String(doc.author).toLowerCase().replace(/^@/, ""), 2);
    return bag;
  }

  // ---------------------------------------------------------------- 索引
  function index(docs) {
    const bags = docs.map(bagOf), df = new Map(), n = docs.length;
    for (const b of bags) for (const t of b.keys()) df.set(t, (df.get(t) || 0) + 1);
    const vecs = bags.map((b) => {
      const v = new Map();
      for (const [t, c] of b) {
        const d = df.get(t);
        // 只出现一次的词无法连接两条内容；过半条目都有的词没有区分度
        if (d < 2 || d > n * 0.4) continue;
        v.set(t, (c < 1 ? c : 1 + Math.log(c)) * Math.log(1 + n / d));
      }
      return normalize(v);
    });
    return { docs, vecs, byKey: new Map(docs.map((d, i) => [d.key, i])) };
  }

  function normalize(v) {
    let s = 0;
    for (const w of v.values()) s += w * w;
    s = Math.sqrt(s) || 1;
    for (const [t, w] of v) v.set(t, w / s);
    return v;
  }
  function dot(a, b) {
    if (a.size > b.size) [a, b] = [b, a];
    let s = 0;
    for (const [t, w] of a) { const x = b.get(t); if (x) s += w * x; }
    return s;
  }
  function addInto(target, v, w) {
    for (const [t, x] of v) target.set(t, (target.get(t) || 0) + w * x);
  }

  // ---------------------------------------------------------------- 排序
  // 返回 [{key, score, reason: {key, stars?, sim} | null, tag, cold}]
  function rank(ix, signals, opts = {}) {
    const limit = opts.limit || 60, now = opts.now || Date.now();
    const pos = new Map(), neg = new Map(), seeds = [];
    for (const [key, sig] of signals) {
      const i = ix.byKey.get(key), w = weightOf(sig);
      if (i === undefined || !w) continue;
      addInto(w > 0 ? pos : neg, ix.vecs[i], Math.abs(w));
      if (w > 0) seeds.push({ i, w, sig });
    }
    normalize(pos); normalize(neg);
    const cold = !pos.size;

    const scored = [];
    ix.docs.forEach((d, i) => {
      if (signals.has(d.key) || (opts.filter && !opts.filter(d))) return;
      const v = ix.vecs[i];
      const age = d.date ? Math.max(0, (now - d.date) / 864e5) : 365;
      const fresh = Math.exp(-age / 90), prior = d.prior || 0;
      const score = cold
        ? 0.6 * prior + 0.4 * fresh
        : dot(v, pos) - NEG * dot(v, neg) + 0.06 * fresh + 0.04 * prior;
      scored.push({ i, score });
    });
    scored.sort((a, b) => b.score - a.score);

    // 多样性重排：在前 POOL 条里贪心挑，越像已选的越往后
    const pool = scored.slice(0, POOL), picked = [], maxSim = new Float64Array(pool.length), used = new Uint8Array(pool.length);
    while (picked.length < Math.min(limit, pool.length)) {
      let best = -1, bestVal = -Infinity;
      for (let j = 0; j < pool.length; j++) {
        if (used[j]) continue;
        const val = pool[j].score - DIVERSITY * maxSim[j];
        if (val > bestVal) { bestVal = val; best = j; }
      }
      used[best] = 1;
      picked.push(pool[best]);
      const v = ix.vecs[pool[best].i];
      for (let j = 0; j < pool.length; j++) if (!used[j]) maxSim[j] = Math.max(maxSim[j], dot(v, ix.vecs[pool[j].i]));
    }

    return picked.map(({ i, score }) => {
      const v = ix.vecs[i];
      let reason = null, best = 0.04;
      for (const s of seeds) {
        const sim = dot(v, ix.vecs[s.i]);
        if (sim * s.w > best) { best = sim * s.w; reason = { key: ix.docs[s.i].key, stars: s.sig.stars || 0, verdict: s.sig.verdict || "", sim }; }
      }
      return { key: ix.docs[i].key, score, reason, tag: cold ? "" : sharedTag(v, pos), cold };
    });
  }

  // 候选与画像共同权重最高的标签，用来写「因为你喜欢 #xx」
  function sharedTag(v, pos) {
    let best = "", top = 0;
    for (const [t, w] of v) {
      if (!t.startsWith("t:")) continue;
      const s = w * (pos.get(t) || 0);
      if (s > top) { top = s; best = t.slice(2); }
    }
    return best;
  }

  window.PortalRecs = { index, rank, weightOf };
})();
