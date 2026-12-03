/**
 * 选题 · 视觉合并入口 — 只读静态预览
 * 数据来自 portal/data/*.json（handoff 复制）；不写回、不请求凭据。
 */
(() => {
  "use strict";

  const DATA = {
    topics: "data/news_topics.json",
    feedback: "data/news_feedback.json",
    visuals: "data/visual_items.json",
    manifest: "data/manifest.json",
    fable52: "data/fable52_videos.json",
  };

  const CATEGORIES = ["全部", "AI", "半导体", "科技产品", "社会生活", "其他"];

  const state = {
    tab: "topics",
    topics: [],
    feedback: {},
    visuals: null,
    manifest: null,
    category: "全部",
    likedOnly: false,
    query: "",
    topicDate: "",
    topicVisible: 36,
    topicView: "masonry",
    topicsUpdatedAt: null,
    topicDatesExpanded: false,
    visualFamily: "全部",
    visualCategory: "",
    visualQuery: "",
    modelFamily: "全部",
    modelQuery: "",
    aigenFilter: "全部",
    aigenQuery: "",
    fable52: null,
    fable52Filter: "全部",
    fable52Query: "",
    visualOverrides: {}, // persisted to localStorage
    topicOverrides: {},
  };

  /** Fable 5.2 kind chips, fixed order after 全部 and 教程. */
  const FABLE_KIND_ORDER = [
    ["short", "短片动画"],
    ["explainer", "科普讲解"],
    ["motion", "动态设计"],
    ["game_capture", "游戏成片"],
    ["tutorial_roundup", "合集导览"],
  ];
  const PROMPT_PROVENANCE_LABEL = {
    original_public: "作者原文",
    adapted: "作者转述",
  };

  /* —— Feedback persistence (localStorage, schema v1; forward-compatible with /api/feedback) —— */
  const FB_STORE = "topicPortal.feedback.v1";
  function loadStoredFeedback() {
    try {
      const raw = JSON.parse(localStorage.getItem(FB_STORE) || "{}");
      for (const [id, r] of Object.entries(raw.signals || {})) {
        if (r.kind === "news") state.topicOverrides[r.key] = { liked: r.liked, saved: r.favorite, notInterested: r.notInterested, ts: r.ts };
        else if (r.kind === "visual") state.visualOverrides[r.key] = { liked: r.liked, favorite: r.favorite, notInterested: r.notInterested, ts: r.ts };
      }
    } catch (e) { console.warn("feedback load failed", e); }
  }
  function collectSignals() {
    const signals = [];
    for (const [key, o] of Object.entries(state.topicOverrides))
      signals.push({ key, kind: "news", liked: !!o.liked, favorite: !!o.saved, notInterested: !!o.notInterested, ts: o.ts || new Date().toISOString() });
    for (const [key, o] of Object.entries(state.visualOverrides))
      signals.push({ key, kind: "visual", liked: !!o.liked, favorite: !!o.favorite, notInterested: !!o.notInterested, ts: o.ts || new Date().toISOString() });
    return signals;
  }
  function saveStoredFeedback() {
    try {
      const map = {};
      for (const sg of collectSignals()) map[sg.kind + "|" + sg.key] = sg;
      localStorage.setItem(FB_STORE, JSON.stringify({ version: 1, signals: map }));
    } catch (e) { console.warn("feedback save failed", e); }
    updateExportCount();
  }
  function updateExportCount() {
    const b = document.getElementById("exportFeedback");
    if (b) b.textContent = `导出反馈 JSON（${collectSignals().length}）`;
  }
  function exportFeedback() {
    const payload = { version: 1, exportedAt: new Date().toISOString(), source: location.href, signals: collectSignals() };
    const d = new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10).replace(/-/g, "");
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `feedback-${d}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  async function loadJSON(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`加载失败 ${url}: ${res.status}`);
    return res.json();
  }

  function mergeFeedback(topics, feedbackMap) {
    return topics.map((t) => {
      const fb = feedbackMap[t.url] || {};
      return {
        ...t,
        liked: !!fb.liked,
        saved: !!fb.saved,
        notInterested: !!fb.notInterested,
      };
    });
  }

  function formatShanghai(iso) {
    if (!iso) return "—";
    try {
      const d = new Date(iso);
      // Asia/Shanghai display
      const parts = new Intl.DateTimeFormat("zh-CN", {
        timeZone: "Asia/Shanghai",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(d);
      const get = (t) => parts.find((p) => p.type === t)?.value || "";
      return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")} CST`;
    } catch {
      return iso;
    }
  }

  const CAT_MARK = {
    AI: "智",
    半导体: "芯",
    科技产品: "品",
    社会生活: "生",
    其他: "·",
    video: "视",
    image: "图",
    motion: "动",
    frontend: "端",
    "3d": "3",
    industrial: "工",
    审美参考: "审",
  };

  const VISUAL_CAT_LABEL = {
    video: "视频",
    image: "图片",
    motion: "动态",
    frontend: "前端",
    "3d": "3D",
    industrial: "工业",
    审美参考: "审美参考",
  };

  /** Extra visual chips keyed by item.category (not styleFamily). */
  const VISUAL_CATEGORY_CHIPS = ["审美参考"];

  /**
   * styleFamily chip keys → Chinese labels (视觉素材 filters).
   * Former "code" (代码) is split into code_video (代码视频：用代码做成的视频/动效成片)
   * and uiux (UI/UX：界面、组件、网页交互). New ingests should set those values directly.
   */
  const VISUAL_FAMILY_ORDER = ["全部", "code_video", "uiux", "draw", "video_model", "model_3d", "other"];
  const VISUAL_FAMILY_LABEL = {
    code_video: "代码视频",
    uiux: "UI/UX",
    draw: "绘图",
    video_model: "视频",
    model_3d: "3D",
    other: "其它",
  };

  function categoryMark(category) {
    const c = category || "其他";
    return CAT_MARK[c] || (c.charAt(0) || "·");
  }

  function visualCategoryLabel(category) {
    const c = category || "未分类";
    return VISUAL_CAT_LABEL[c] || c;
  }

  /** Prefer styleFamily Chinese label when set; fall back to raw category. */
  function visualBadgeLabel(item) {
    const fam = (item && item.styleFamily) || "";
    if (fam && VISUAL_FAMILY_LABEL[fam]) return VISUAL_FAMILY_LABEL[fam];
    return visualCategoryLabel(item && item.category);
  }

  /** List cards: no loud status chip. Drawer: chip only for exceptional absence of caveat. */
  function cardEvidenceHint(topic) {
    // Demoted: almost every topic has caveat — do not chip the grid.
    return null;
  }

  function drawerEvidenceBadge(topic) {
    const hasCaveat = !!(topic.caveat && String(topic.caveat).trim());
    // Special/exceptional: missing boundary note is rarer signal than "has caveat"
    if (!hasCaveat) {
      return { text: "边界待补", cls: "badge-warn" };
    }
    return null;
  }

  function hashHue(str) {
    let h = 0;
    const s = String(str || "");
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h % 360;
  }

  function makeCategoryPlaceholder(category, opts = {}) {
    const el = document.createElement("div");
    el.className = "card-preview-placeholder" + (opts.mutedLabel ? " is-muted-label" : "");
    el.dataset.cat = category || "其他";
    if (opts.seed) {
      const hue = hashHue(opts.seed);
      el.style.setProperty("--tint", `hsla(${hue}, 28%, 42%, 0.12)`);
      el.style.setProperty("--tint2", `hsla(${(hue + 48) % 360}, 22%, 50%, 0.06)`);
    }
    if (opts.mutedLabel) {
      el.textContent = opts.mutedLabel;
    } else if (opts.mark) {
      el.textContent = opts.mark;
      el.setAttribute("aria-hidden", "true");
    } else {
      el.textContent = categoryMark(category);
      el.setAttribute("aria-hidden", "true");
    }
    return el;
  }

  function visualMark(item) {
    const title = displayVisualTitle(item);
    const m = title.match(/@[\w]+/);
    if (m) return m[0].slice(1, 2).toUpperCase();
    const c = (item.category || "").trim();
    if (c === "video" || c === "视频") return "视";
    return categoryMark(c || "其他");
  }

  function displayVisualTitle(item) {
    const raw = (item.title || "").trim();
    // Strip trailing long numeric status IDs if any remain
    let cleaned = raw.replace(/\s*[·•]\s*\d{8,}\s*$/u, "").trim();
    // Drop legacy placeholder titles like「待核实 · @handle」
    if (/^待核实/.test(cleaned)) cleaned = "";
    if (cleaned) return cleaned;
    const desc = (item.description || "").trim().split(/\n/)[0];
    if (desc && desc.length > 8 && !desc.includes("暂未取得") && !desc.includes("待核实")) {
      return desc.length > 72 ? desc.slice(0, 70) + "…" : desc;
    }
    const handle = (item.attribution || "").match(/@[\w]+/);
    if (handle) return handle[0];
    return "未命名素材";
  }
  function effectiveTopicFb(topic) {
    const o = state.topicOverrides[topic.url];
    if (!o) return { liked: topic.liked, saved: topic.saved, notInterested: topic.notInterested };
    return {
      liked: o.liked ?? topic.liked,
      saved: o.saved ?? topic.saved,
      notInterested: o.notInterested ?? topic.notInterested,
    };
  }

  function effectiveVisualFb(item) {
    const key = item.source || item.title;
    const base = item.userFeedback || {};
    const o = state.visualOverrides[key] || {};
    return {
      liked: o.liked ?? !!base.liked,
      favorite: o.favorite ?? !!base.favorite,
      notInterested: o.notInterested ?? !!base.notInterested,
    };
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const phoneMotion = window.matchMedia("(max-width: 560px)");
  const settle = "cubic-bezier(.32,.72,0,1)";
  const canMove = typeof Element.prototype.animate === "function";
  const timing = (phone, desktop) => phoneMotion.matches ? phone : desktop;

  /* —— Tabs —— */
  function setupTabs() {
    const nav = $(".tabs");
    const tabs = $$(".tabs .tab");
    const indicator = $("#tabIndicator");
    if (!canMove || !indicator) return setupBasicTabs(tabs);
    const panels = $$(".panel");
    let running, content;
    let settledTab = tabs.find((button) => button.classList.contains("is-active"));
    const geometry = (tab) => {
      const r = tab.getBoundingClientRect(), n = nav.getBoundingClientRect();
      return { x: r.left - n.left - nav.clientLeft, y: r.top - n.top - nav.clientTop, w: r.width, h: r.height };
    };
    const pose = (r) => `translate(${r.x}px,${r.y}px) scale(${r.w / 100},${r.h / 36})`;
    const align = () => {
      indicator.style.transform = pose(geometry(settledTab));
      nav.classList.add("has-tab-indicator");
    };
    const reset = () => {
      running?.cancel();
      content?.cancel();
      align();
    };
    align();
    const ro = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
      // A breakpoint or a late count can change resting geometry, not trigger a transition.
      const next = pose(geometry(settledTab));
      if (next !== indicator.style.transform) reset();
    }) : null;
    [nav, ...tabs].forEach((el) => ro?.observe(el));
    window.addEventListener("resize", reset, {passive:true});
    reduceMotion.addEventListener?.("change", reset);

    function activate(button, keyboard, animate) {
      if (button === settledTab) return;
      const old = indicator.getBoundingClientRect();
      const n = nav.getBoundingClientRect();
      const start = { x: old.left - n.left - nav.clientLeft, y: old.top - n.top - nav.clientTop, w: old.width, h: old.height };
      running?.cancel();
      content?.cancel();
      const oldIndex = tabs.indexOf(settledTab);
      settledTab = button;
      changeTab(button, tabs, panels);
      align();
      if (!animate) return;
      const end = geometry(button);
      const dir = tabs.indexOf(button) > oldIndex ? 1 : -1;
      const panel = document.getElementById(`panel-${button.dataset.tab}`);
      if (reduceMotion.matches) {
        content = panel.animate([{opacity: .55}, {opacity: 1}], {duration: 150});
        return;
      }
      const dx=end.x-start.x,dy=end.y-start.y;
      const vertical=Math.abs(dy)>8;
      const travel=vertical?dy:dx,stretch=Math.min(42,Math.abs(travel)*.28);
      const mid={x:start.x+dx*.65,y:start.y+dy*.65,w:Math.max(start.w,end.w),h:end.h};
      if(vertical){mid.y-=travel<0?stretch:0;mid.h+=stretch;mid.w*=.97;}
      else{mid.x-=travel<0?stretch:0;mid.w+=stretch;mid.h*=.85;}
      const shift=vertical?"translateY":"translateX";
      const duration = keyboard ? 215 : timing(420, 280);
      running = indicator.animate([
        {transform:pose(start), easing:"cubic-bezier(.24,.62,.35,1)"},
        {transform:pose(mid), offset:.48, easing:settle},
        {transform:pose(end)},
      ], {duration});
      content = panel.animate([
        {opacity:.45, transform:`${shift}(${10 * dir}px)`},
        {opacity:1, transform:`${shift}(0)`},
      ], {duration:Math.round(duration*.6), easing:settle});
    }
    tabs.forEach((button, i) => {
      button.addEventListener("click", (event) => activate(button, !event.detail, event.isTrusted));
      button.addEventListener("keydown", (event) => {
        const keys = {ArrowLeft:(i+tabs.length-1)%tabs.length, ArrowRight:(i+1)%tabs.length, Home:0, End:tabs.length-1};
        if (!(event.key in keys)) return;
        event.preventDefault();
        const next = tabs[keys[event.key]];
        activate(next, true, true);
        next.focus();
      });
    });
  }

  function changeTab(button, tabs, panels) {
    const tab = button.dataset.tab;
    state.tab = tab;
    tabs.forEach((b) => {
      const on = b === button;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
    panels.forEach((p) => {
      const on = p.id === `panel-${tab}`;
      p.classList.toggle("is-active", on);
      p.hidden = !on;
    });
  }

  function setupBasicTabs(tabs) {
    tabs.forEach((button) => button.addEventListener("click", () => changeTab(button, tabs, $$(".panel"))));
  }

  const gridMotion = new WeakMap();
  const inFrame = (r) => r.bottom > -60 && r.top < innerHeight + 60 && r.width > 0;
  const feedbackClasses = ["like", "fav", "nope"];
  function syncIndicators(host, fb, visual = false) {
    [fb.liked, visual ? fb.favorite : fb.saved, fb.notInterested].forEach((on, i) => {
      const button = host.querySelector(`.ind.${feedbackClasses[i]}`);
      button?.classList.toggle("is-on", !!on);
      button?.setAttribute("aria-pressed", String(!!on));
    });
  }

  function reconcileCards(grid, rows, duration = timing(250, 170), layout) {
    const initial = !grid.dataset.motionRendered;
    grid.dataset.motionRendered = "1";
    const moving = !initial && canMove && grid.getClientRects().length > 0;
    const reduced = reduceMotion.matches;
    const wanted = new Set(rows.map((r) => r.key));
    const existing = new Map();
    const old = new Map();
    const focus = document.activeElement;
    const hostBounds = moving ? grid.getBoundingClientRect() : null;
    let removedFocus = false;
    const before = [...grid.children].map(card => ({
      card, key:card.dataset.cardKey,
      rect:moving ? card.getBoundingClientRect() : null,
      opacity:card.classList.contains("is-motion-exit") ? getComputedStyle(card).opacity : "1",
    }));
    for (const {card, key, rect:r, opacity} of before) {
      if (r && key && inFrame(r)) old.set(key, r);
      gridMotion.get(card)?.cancel();
      card.classList.remove("is-motion-exit");
      card.style.removeProperty("--exit-x");
      card.style.removeProperty("--exit-y");
      card.style.removeProperty("--exit-w");
      card.style.removeProperty("--exit-h");
      card.inert = false;
      if (wanted.has(key)) {
        existing.set(key, card);
      } else {
        if (card.contains(focus)) removedFocus = true;
        if (!moving || !old.has(key)) { card.remove(); continue; }
        card.classList.add("is-motion-exit");
        card.inert = true;
        card.style.setProperty("--exit-x", `${r.left - hostBounds.left}px`);
        card.style.setProperty("--exit-y", `${r.top - hostBounds.top}px`);
        card.style.setProperty("--exit-w", `${r.width}px`);
        card.style.setProperty("--exit-h", `${r.height}px`);
        const anim = card.animate([{opacity:Number(opacity)}, {opacity:0}], {duration:reduced?150:Math.round(duration*.32), fill:"forwards", easing:"ease-in"});
        gridMotion.set(card, anim);
        anim.onfinish = () => { if (gridMotion.get(card) === anim && card.classList.contains("is-motion-exit")) card.remove(); };
      }
    }
    let cursor = grid.firstElementChild;
    const active = [];
    for (const row of rows) {
      let card = existing.get(row.key);
      if (!card) {
        card = row.build();
        card.dataset.cardKey = row.key;
      }
      row.update?.(card);
      while (cursor?.classList.contains("is-motion-exit")) cursor = cursor.nextElementSibling;
      if (card !== cursor) {
        // No fragments: surviving cards remain connected with their focus and media state.
        grid.insertBefore(card, cursor);
      }
      cursor = card.nextElementSibling;
      active.push(card);
    }
    layout?.(active);
    if (removedFocus) {
      // A liked-only removal may remove the focused button with its card.
      const nearest = active.find((c) => c.matches(".card") && inFrame(c.getBoundingClientRect()));
      (nearest || grid.closest(".panel")?.querySelector(".toolbar button, .toolbar input")
        || $(".tab.is-active"))?.focus({preventScroll:true});
    } else if (focus instanceof HTMLElement && focus.isConnected && focus !== document.activeElement && grid.contains(focus)) {
      focus.focus({preventScroll:true});
    }
    if (!moving) return;
    const tiles = active.map((card) => [card, card.getBoundingClientRect()]);
    tiles.forEach(([card, last]) => {
      const first = old.get(card.dataset.cardKey);
      let frames;
      if (!inFrame(last) && !first) return;
      if (!first) {
        frames = [{opacity:0, offset:0}, {opacity:0, offset:.48}, {opacity:1}];
      } else if (!reduced) {
        const x = first.left-last.left, y = first.top-last.top;
        if (Math.abs(x)<.5 && Math.abs(y)<.5) return;
        // Crossing rows takes an orthogonal corner, not a diagonal through tiles.
        frames = Math.abs(y)>12 && Math.abs(x)>6
          ? [{transform:`translate(${x}px,${y}px)`}, {transform:`translate(${x}px,0)`,offset:.5}, {transform:"none"}]
          : [{transform:`translate(${x}px,${y}px)`}, {transform:"none"}];
      }
      if (frames) gridMotion.set(card, card.animate(frames, {duration:reduced?150:duration,easing:"ease-in-out"}));
    });
  }

  function topicRow(topic, editorial = false) {
    return {key:`topic:${topic.url || topic.title}`, build:() => buildTopicCard(topic, editorial),
      update:(card) => syncIndicators(card, effectiveTopicFb(topic))};
  }
  function visualRow(item, opts = {}) {
    return {key:`visual:${itemFeedbackKey(item)}`, build:() => buildVisualCard(item, false, opts),
      update:(card) => syncIndicators(card, effectiveVisualFb(item), true)};
  }
  function distinctRows(rows) {
    const counts = new Map();
    return rows.map((row) => {
      const count = counts.get(row.key) || 0;
      counts.set(row.key, count + 1);
      return count ? {...row, key:`${row.key}::${count}`} : row;
    });
  }

  /* —— Editorial topic workbench —— */
  const dateFmt = new Intl.DateTimeFormat("zh-CN", {month:"long", day:"numeric", timeZone:"Asia/Shanghai"});
  const dateKeyFmt = new Intl.DateTimeFormat("en-CA", {year:"numeric", month:"2-digit", day:"2-digit", timeZone:"Asia/Shanghai"});
  function topicDate(topic) {
    if (topic.collectedAt) {
      const d = new Date(topic.collectedAt);
      if (!Number.isNaN(d.valueOf())) return dateKeyFmt.format(d);
    }
    return topic.publishedAt || "";
  }
  function shortDay(key) {
    const day = new Date(`${key}T00:00:00+08:00`);
    return Number.isNaN(day.valueOf()) ? "" : dateFmt.format(day);
  }
  function topicDates() {
    const counts = new Map();
    for (const topic of state.topics) {
      const key = topicDate(topic);
      if (key) counts.set(key, (counts.get(key) || 0) + 1);
    }
    return [...counts].sort(([a], [b]) => b.localeCompare(a));
  }
  function renderTopicDateNav() {
    const host = $("#topicDateNav");
    const hadFocus = host.contains(document.activeElement);
    const previousDate = document.activeElement?.dataset?.day;
    const dates = topicDates();
    const shown = dates.slice(0, state.topicDatesExpanded ? dates.length : 7);
    const blocks = [["", state.topics.length], ...shown];
    const root = document.createDocumentFragment();
    for (const [key,count] of blocks) {
      const button=document.createElement("button");
      button.type="button"; button.dataset.day=key; button.className="editorial-date";
      button.setAttribute("aria-pressed",String(state.topicDate===key));
      const label=document.createElement("span"), total=document.createElement("span");
      label.textContent=key?shortDay(key):"全部收录";
      total.textContent=String(count);
      button.append(label,total);
      button.addEventListener("click",()=>{
        state.topicDate=key; state.topicVisible=36; renderTopicDateNav(); renderTopics();
      });
      root.append(button);
    }
    if (dates.length>7) {
      const more=document.createElement("button");
      more.type="button";more.id="topicDatesMore";more.className="editorial-date-more";
      more.textContent=state.topicDatesExpanded ? "收起" : "更多日期";
      more.setAttribute("aria-expanded",String(state.topicDatesExpanded));
      more.addEventListener("click",()=>{state.topicDatesExpanded=!state.topicDatesExpanded;renderTopicDateNav();});
      root.append(more);
    }
    host.replaceChildren(root);
    if (hadFocus) ([...host.querySelectorAll("[data-day]")].find(b=>b.dataset.day===previousDate)
      || $("#topicDatesMore") || host.querySelector("[aria-pressed=true]"))?.focus({preventScroll:true});
  }
  function layoutEditorial(grid, cards) {
    grid.dataset.view=state.topicView;
    if (state.topicView!=="masonry" || !grid.getClientRects().length) return;
    const spans=cards.map(c=>Math.max(1,Math.ceil((c.offsetHeight+14)/4)));
    cards.forEach((card,i)=>{
      const span=spans[i];
      const v=card.classList.contains("editorial-spotlight") ? `1 / span ${span}` : `span ${span}`;
      if (card.style.gridRow!==v) card.style.gridRow=v;
    });
  }
  function editorialTabMarker(buttons, category=false) {
    if (!canMove || !buttons.length) return () => {};
    const nav=buttons[0].parentElement;
    const marker=document.createElement("span");
    marker.className=category?"editorial-category-marker":"editorial-subtab-marker";
    marker.setAttribute("aria-hidden","true");
    nav.prepend(marker);
    nav.classList.add(category?"has-category-marker":"has-subtab-marker");
    let active=buttons.find(button=>button.getAttribute(category?"aria-pressed":"aria-selected")==="true")||buttons[0];
    let motion=null;
    const geometry=element=>{
      const r=element.getBoundingClientRect(), n=nav.getBoundingClientRect();
      return {x:r.left-n.left-nav.clientLeft+nav.scrollLeft,y:r.top-n.top-nav.clientTop+nav.scrollTop,w:r.width,h:r.height};
    };
    const pose=r=>`translate(${r.x}px,${r.y}px) scale(${r.w/100},${r.h/36})`;
    const align=()=>{
      const to=geometry(active);
      if (!to.w || !to.h) return;
      const end=pose(to);
      if (marker.style.transform===end) return;
      motion?.cancel();motion=null;
      marker.style.transform=end;
    };
    align();
    if (typeof ResizeObserver==="function") {
      const ro=new ResizeObserver(align);
      [nav,...buttons].forEach(el=>ro.observe(el));
    }
    reduceMotion.addEventListener?.("change",()=>{motion?.cancel();motion=null;align();});
    return (button,keyboard)=>{
      if (button===active) return;
      const from=geometry(marker);
      const to=geometry(button);
      active=button;
      motion?.cancel();motion=null;
      marker.style.transform=pose(to);
      if (reduceMotion.matches || !from.w || !to.w) return;
      const dx=to.x-from.x,dy=to.y-from.y;
      const axis=Math.abs(dx)>=Math.abs(dy)?"x":"y";
      const travel=axis==="x"?dx:dy, stretch=Math.min(26,Math.abs(travel)*.25);
      const middle={x:from.x+dx*.65,y:from.y+dy*.65,w:Math.max(to.w,from.w),h:Math.max(to.h,from.h)};
      if(travel<0) middle[axis]-=stretch;
      middle.w=axis==="x"?middle.w+stretch:middle.w*.97;
      middle.h=axis==="x"?middle.h*.85:middle.h+stretch;
      motion=marker.animate([
        {transform:pose(from),easing:"cubic-bezier(.24,.62,.35,1)"},
        {transform:pose(middle),offset:.55,easing:settle},
        {transform:pose(to)}
      ],{duration:keyboard?205:timing(415,275)});
    };
  }

  function setupEditorial() {
    $(".editorial-wordmark").addEventListener("click",event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
      event.preventDefault();
      window.scrollTo({top:0,behavior:"instant"});
    });
    const tabButtons=$$("[data-topic-zone]");
    const moveTabMarker=editorialTabMarker(tabButtons);
    const frame=$("#bookmarkWorkbench");
    const dates=$("#editorialDates"), views=$("#editorialViews");
    const rail=$("#editorialRail"), tabs=$(".editorial-subtabs"), shell=$(".editorial-shell");
    function updateBookmarkFrame() {
      if (!shell.classList.contains("is-private") || !frame.contentWindow) return;
      const box=frame.getBoundingClientRect(), railBox=rail.getBoundingClientRect();
      frame.contentWindow.postMessage({
        type:"topic-bookmarks-layout",
        rail:Math.round(railBox.width), offset:Math.round(tabs.getBoundingClientRect().bottom-box.top+18),
        compact:matchMedia("(max-width:740px)").matches,
        theme:document.body.classList.contains("editorial-dark")?"dark":"light"
      },"*");
    }
    frame.addEventListener("load",updateBookmarkFrame);
    if(typeof ResizeObserver==="function"){
      const bookmarkSize=new ResizeObserver(updateBookmarkFrame);
      [frame,tabs,rail].forEach(node=>bookmarkSize.observe(node));
    }
    window.addEventListener("message",event=>{
      if(event.source!==frame.contentWindow||event.origin!=="null"||!shell.classList.contains("is-private"))return;
      if(event.data?.type!=="topic-bookmarks-theme"||!["dark","light"].includes(event.data.theme))return;
      setTopicTheme(event.data.theme==="dark");
    });
    function setTopicTheme(on) {
      document.body.classList.toggle("editorial-dark",on);
      const theme=$("#topicTheme");
      theme.setAttribute("aria-pressed",String(on));
      theme.setAttribute("aria-label",on?"切换浅色模式":"切换深色模式");
      updateBookmarkFrame();
    }
    function select(btn,keyboard=false) {
      moveTabMarker(btn,keyboard);
      const id=btn.dataset.topicZone;
      const privateOn=id==="editorialPrivate";
      for (const button of tabButtons) {
        const active=button===btn;
        button.setAttribute("aria-selected",String(active));
        button.tabIndex=active?0:-1;
        document.getElementById(button.dataset.topicZone).hidden=!active;
      }
      dates.inert=privateOn;views.inert=privateOn;
      $(".editorial-shell").classList.toggle("is-private",privateOn);
      if (privateOn && !frame.hasAttribute("src")) frame.src="x-bookmarks/index.html?v=x-card-depth-20261203";
      if (privateOn) updateBookmarkFrame();
      if (!privateOn) {
        const host=$("#topicsGrid");
        layoutEditorial(host,[...host.children].filter(el=>!el.classList.contains("is-motion-exit")));
      }
    }
    for (const button of tabButtons) {
      button.addEventListener("click",()=>select(button));
      button.addEventListener("keydown",event=>{
        if (!["ArrowRight","ArrowLeft","Home","End"].includes(event.key)) return;
        event.preventDefault();
        const next=event.key==="Home" ? tabButtons[0] : event.key==="End" ? tabButtons.at(-1) : tabButtons.find(b=>b!==button);
        select(next,true);next.focus();
      });
    }
    const viewButtons=$$("[data-topic-view]");
    viewButtons.forEach(button=>button.addEventListener("click",()=>{
      if (state.topicView===button.dataset.topicView) return;
      state.topicView=button.dataset.topicView;
      viewButtons.forEach(b=>b.setAttribute("aria-pressed", String(b===button)));
      renderTopics();
    }));
    $("#topicTheme").addEventListener("click",()=>setTopicTheme(!document.body.classList.contains("editorial-dark")));
    $("#topicLoadMore").addEventListener("click",()=>{
      state.topicVisible+=36;renderTopics();
    });
    const grid=$("#topicsGrid");
    if (typeof ResizeObserver==="function") {
      let lastWidth=-1;
      new ResizeObserver(entries=>{
        const width=entries[0].contentRect.width;
        if (width===lastWidth || width===0) return;
        lastWidth=width;
        layoutEditorial(grid,[...grid.children].filter(el=>!el.classList.contains("is-motion-exit")));
      }).observe(grid);
    }
  }

  function editorialTitle(topic) {
    return (topic.title || "").split(/[？?]/,1)[0].trim() + (/[？?]/.test(topic.title || "") ? "？" : "");
  }
  function editorialCopy(topic) {
    return (topic.description||"").trim().replace(/^(事实(?:（[^）]{1,30}）)?[：:]\s*)/,"");
  }
  function sourceDomain(topic) {
    try { return new URL(topic.url).hostname.replace(/^www\./,""); } catch { return "原始出处"; }
  }
  function cardImageUrl(value) {
    if (!value) return "";
    try {
      const image=new URL(value,location.href);
      // Existing repository covers are the same images and resolve correctly in preview too.
      if (image.origin==="https://blog.maequeen.top" && image.pathname.startsWith("/topic-portal/covers/")) return `covers/${image.pathname.split("/").at(-1)}`;
    } catch { return ""; }
    return value;
  }
  function spotlightRow(topics) {
    const latest=state.topicDate || topicDate(topics[0]||{});
    const picks=topics.filter(topic=>topicDate(topic)===latest).slice(0,4);
    return {
      key:"topic:editorial-spotlight",
      build:()=>{
        const el=document.createElement("aside");
        el.className="editorial-spotlight";
        el.setAttribute("aria-label","编辑导读");
        return el;
      },
      update:(el)=>{
        const key=picks.map(topic=>topic.url).join("|");
        if (el.dataset.content===key && el.childElementCount) return;
        el.dataset.content=key;
        const head=document.createElement("div"), heading=document.createElement("h2"), time=document.createElement("time");
        head.className="editorial-spotlight-head";
        heading.textContent=state.topicDate && state.topicDate!==topicDates()[0]?.[0]?"当日看点":"今日看点";
        time.dateTime=latest;time.textContent=shortDay(latest);
        head.append(heading,time);
        const copy=document.createElement("p"), topicsBox=document.createElement("div");
        copy.className="editorial-spotlight-copy";
        copy.textContent=picks.slice(0,2).map(editorialTitle).join(" ");
        topicsBox.className="editorial-keywords";
        const usedTags=new Set();
        for (const topic of picks) {
          const label=[...(topic.tags||[]),topic.category,"选题"].find(tag=>typeof tag==="string" && tag.trim() && tag.trim().length<=8 && !usedTags.has(tag.trim()))?.trim();
          if (!label) continue;
          usedTags.add(label);
          const button=document.createElement("button");
          button.type="button";
          button.textContent=label;
          button.title=topic.title||"";
          button.addEventListener("click",()=>openTopicDrawer(topic,button));
          topicsBox.append(button);
        }
        el.replaceChildren(head,copy,topicsBox);
      },
    };
  }

  /* —— Topics —— */
  function renderCategoryChips() {
    const host = $("#categoryChips");
    const existing=[...host.querySelectorAll("button[data-category]")];
    if (!existing.length) {
      const buttons=["全部","半导体","AI","科技产品","社会生活","其他"].filter(cat=>CATEGORIES.includes(cat)).map(cat=>{
        const btn=document.createElement("button");
        btn.type="button";
        btn.className="chip";
        btn.dataset.category=cat;
        btn.setAttribute("aria-pressed",String(state.category===cat));
        const name=document.createElement("span"),total=document.createElement("span");
        name.textContent=cat==="全部"?"全部选题":cat;
        btn.append(name,total);
        return btn;
      });
      host.append(...buttons);
      const moveCategory=editorialTabMarker(buttons,true);
      for (const btn of buttons) btn.addEventListener("click",event=>{
        if (state.category===btn.dataset.category) return;
        moveCategory(btn,event.detail===0);
        state.category=btn.dataset.category;
        state.topicVisible=36;
        renderCategoryChips();
        renderTopics();
      });
    }
    const counts=new Map([["全部",state.topics.length]]);
    for(const topic of state.topics) {
      if(topic.category!=="全部") counts.set(topic.category,(counts.get(topic.category)||0)+1);
    }
    for(const btn of host.querySelectorAll("button[data-category]")) {
      const cat=btn.dataset.category,current=state.category===cat;
      btn.classList.toggle("is-active",current);
      btn.setAttribute("aria-pressed",String(current));
      const n=String(counts.get(cat)||0),total=btn.lastElementChild;
      if(total.textContent!==n) total.textContent=n;
    }
  }

  function filteredTopics() {
    const q = state.query.trim().toLowerCase();
    return state.topics.filter((t) => {
      if (state.topicDate && topicDate(t)!==state.topicDate) return false;
      if (state.category !== "全部" && t.category !== state.category) return false;
      const fb = effectiveTopicFb(t);
      if (state.likedOnly && !fb.liked) return false;
      if (!q) return true;
      const hay = `${t.title || ""} ${t.description || ""} ${t.source || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderTopics() {
    const grid = $("#topicsGrid");
    const empty = $("#topicsEmpty");
    const hint = $("#topicsHint");
    const list = filteredTopics();

    $("#topicsCount").textContent = String(state.topics.length);
    $("#editorialSectionTitle").textContent=(state.category==="全部"?"全部选题":state.category) + (state.topicDate?` · ${shortDay(state.topicDate)}`:"");
    hint.textContent =
      list.length === state.topics.length
        ? `共 ${list.length} 条选题`
        : `显示 ${list.length} / ${state.topics.length} 条`;

    empty.classList.toggle("hidden", !!list.length);
    const visible=list.slice(0,state.topicVisible);
    const rows=visible.map(topic=>topicRow(topic,true));
    if (visible.length && !state.query.trim() && !state.likedOnly && state.category==="全部") {
      rows.splice(state.topicView==="list"?0:Math.min(4,rows.length),0,spotlightRow(visible));
    }
    reconcileCards(grid, distinctRows(rows), state.feedbackMotionDuration, (cards)=>layoutEditorial(grid,cards));
    const more=$("#topicLoadMore");
    more.hidden=visible.length>=list.length;
    more.textContent=`显示更多 · 还有 ${list.length-visible.length} 条`;

  }

  function buildTopicCard(topic, editorial = false) {
    const fb = effectiveTopicFb(topic);
    const btn = document.createElement(editorial ? "article" : "button");
    if (!editorial) btn.type = "button";
    btn.className = "card" + (editorial ? " editorial-card" : "");
    if (editorial) {
      btn.tabIndex=0;
      btn.setAttribute("role","button");
      btn.addEventListener("keydown",event=>{
        if (event.target===btn && (event.key==="Enter" || event.key===" ")) {
          event.preventDefault();openTopicDrawer(topic,btn);
        }
      });
    }
    btn.setAttribute("aria-label", topic.title);

    const preview = document.createElement("div");
    preview.className = "card-preview";
    const catName = topic.category || "其他";
    if (topic.imageUrl) {
      const img = document.createElement("img");
      img.src = editorial ? cardImageUrl(topic.imageUrl) : topic.imageUrl;
      img.alt = topic.imageAlt || "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => {
        preview.innerHTML = "";
        preview.appendChild(makeCategoryPlaceholder(catName));
      });
      preview.appendChild(img);
    } else {
      preview.appendChild(makeCategoryPlaceholder(catName));
    }

    const body = document.createElement("div");
    body.className = "card-body";
    body.innerHTML = `
      <h3 class="card-title"></h3>
      <div class="card-meta">
        <span class="badge"></span>
        <div class="indicators"></div>
      </div>
    `;
    const title=body.querySelector(".card-title");
    title.textContent=editorial?editorialTitle(topic):topic.title;
    if (editorial) {
      const source=document.createElement("p"),copy=document.createElement("p");
      const domain=document.createElement("span"),stamp=document.createElement("time"),date=topicDate(topic);
      source.className="editorial-source";
      domain.textContent=sourceDomain(topic);
      if (date) {stamp.dateTime=date;stamp.textContent=shortDay(date);}
      source.append(domain,stamp);
      copy.className="editorial-copy";copy.textContent=editorialCopy(topic);
      title.before(source);title.after(copy);
      if (!topic.imageUrl) btn.classList.add("editorial-card-no-media");
    }
    const meta = body.querySelector(".card-meta");
    const oldBadge = body.querySelector(".badge");
    const left = document.createElement("div");
    left.style.display = "flex";
    left.style.gap = "8px";
    left.style.flexWrap = "wrap";
    left.style.alignItems = "center";
    const cat = document.createElement("span");
    cat.className = "badge";
    cat.textContent = catName;
    left.appendChild(cat);
    if (editorial && Number.isFinite(topic.curation?.finalScore)) {
      const score=document.createElement("span");
      score.className="editorial-score";
      score.textContent=String(Math.round(topic.curation.finalScore));
      score.title="选题编辑分";
      left.append(score);
    }
    oldBadge.replaceWith(left);

    const inds = body.querySelector(".indicators");
    inds.appendChild(makeInd("♥", "like", fb.liked, (e) => {
      e.stopPropagation();
      toggleTopic(topic.url, "liked");
    }));
    inds.appendChild(makeInd("★", "fav", fb.saved, (e) => {
      e.stopPropagation();
      toggleTopic(topic.url, "saved");
    }));
    inds.appendChild(makeInd("✕", "nope", fb.notInterested, (e) => {
      e.stopPropagation();
      toggleTopic(topic.url, "notInterested");
    }));

    const surface=document.createElement("div");
    surface.className="card-paper";
    surface.append(preview,body);
    btn.appendChild(surface);
    btn.addEventListener("click", () => openTopicDrawer(topic, btn));
    return btn;
  }

  function makeInd(symbol, kind, on, onClick) {
    const el = document.createElement("button");
    el.type = "button";
    el.className = `ind interactive ${kind}` + (on ? " is-on" : "");
    el.textContent = symbol;
    el.setAttribute("aria-pressed", String(!!on));
    el.title = kind === "like" ? "赞（保存在本机浏览器）" : kind === "fav" ? "收藏（保存在本机浏览器）" : "不感兴趣（保存在本机浏览器）";
    el.addEventListener("click", onClick);
    return el;
  }

  function toggleTopic(url, field) {
    const base = state.topics.find((t) => t.url === url);
    const cur = state.topicOverrides[url] || {
      liked: base?.liked,
      saved: base?.saved,
      notInterested: base?.notInterested,
    };
    const next = { ...cur, [field]: !cur[field], ts: new Date().toISOString() };
    state.topicOverrides[url] = next;
    saveStoredFeedback();
    state.feedbackMotionDuration = timing(200, 135);
    renderTopics();
    renderAigen();
    state.feedbackMotionDuration = undefined;
    // refresh drawer if open for this topic
    const drawer = $("#drawer");
    if (drawer.classList.contains("is-open") && drawer.dataset.key === url) {
      if (base) syncIndicators(drawer, effectiveTopicFb(base));
    }
  }

  function openTopicDrawer(topic, trigger) {
    const fb = effectiveTopicFb(topic);
    const drawer = $("#drawer");
    drawer.dataset.key = topic.url;
    drawer.dataset.kind = "topic";

    const media = $("#drawerMedia");
    media.innerHTML = "";
    if (topic.imageUrl) {
      const img = document.createElement("img");
      img.src = cardImageUrl(topic.imageUrl);
      img.alt = topic.imageAlt || "";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => {
        media.innerHTML = "";
        media.appendChild(makeCategoryPlaceholder(topic.category || "其他"));
      });
      media.appendChild(img);
    } else {
      media.innerHTML = "";
      const ph = makeCategoryPlaceholder(topic.category || "其他");
      ph.style.height = "100%";
      media.appendChild(ph);
    }

    $("#drawerCategory").textContent = topic.category || "其他";
    $("#drawerTitle").textContent = topic.title || "";
    const status = $("#drawerStatus");
    status.innerHTML = "";
    const special = drawerEvidenceBadge(topic);
    if (special) {
      const b1 = document.createElement("span");
      b1.className = `badge ${special.cls}`.trim();
      b1.textContent = special.text;
      status.appendChild(b1);
    }
    if (topic.source) {
      const b2 = document.createElement("span");
      b2.className = "badge";
      b2.textContent = topic.source;
      status.appendChild(b2);
    }

    $("#drawerDesc").textContent = topic.description || "暂无说明。";
    resetFableDrawerExtras();
    const caveat = (topic.caveat || "").trim();
    $("#drawerCaveatWrap").hidden = !caveat;
    $("#drawerCaveat").textContent = caveat;
    $("#drawerAttrWrap").hidden = true;

    const link = $("#drawerLink");
    link.href = topic.url || "#";
    link.textContent = "打开原文";
    link.style.display = topic.url ? "" : "none";

    const fbHost = $("#drawerFeedback");
    fbHost.innerHTML = "";
    fbHost.appendChild(makeInd("♥", "like", fb.liked, (e) => {
      e.stopPropagation();
      toggleTopic(topic.url, "liked");
    }));
    fbHost.appendChild(makeInd("★", "fav", fb.saved, (e) => {
      e.stopPropagation();
      toggleTopic(topic.url, "saved");
    }));
    fbHost.appendChild(makeInd("✕", "nope", fb.notInterested, (e) => {
      e.stopPropagation();
      toggleTopic(topic.url, "notInterested");
    }));

    showDrawer(trigger);
  }

  /* —— Visuals —— */
  function renderVisualFamilyChips() {
    const host = $("#visualCategoryChips");
    if (!host) return;
    const items = state.visuals?.items || [];
    const restore = host.contains(document.activeElement);
    host.innerHTML = "";
    VISUAL_FAMILY_ORDER.forEach((key) => {
      const count =
        key === "全部"
          ? items.length
          : items.filter((i) => (i.styleFamily || "other") === key).length;
      const label = key === "全部" ? "全部" : VISUAL_FAMILY_LABEL[key] || key;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.visualFamily === key ? " is-active" : "");
      btn.textContent = `${label} ${count}`;
      btn.addEventListener("click", () => {
        state.visualFamily = key;
        state.visualCategory = "";
        renderVisualFamilyChips();
        renderVisuals();
      });
      host.appendChild(btn);
    });
    VISUAL_CATEGORY_CHIPS.forEach((cat) => {
      const count = items.filter((i) => i.category === cat).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.visualCategory === cat ? " is-active" : "");
      btn.textContent = `${visualCategoryLabel(cat)} ${count}`;
      btn.addEventListener("click", () => {
        state.visualCategory = cat;
        state.visualFamily = "";
        renderVisualFamilyChips();
        renderVisuals();
      });
      host.appendChild(btn);
    });
    if (restore) host.querySelector(".chip.is-active")?.focus({preventScroll:true});
  }

  function filteredVisuals() {
    const items = state.visuals?.items || [];
    const q = state.visualQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (state.visualCategory) {
        if (item.category !== state.visualCategory) return false;
      } else if (state.visualFamily && state.visualFamily !== "全部") {
        const fam = item.styleFamily || "other";
        if (fam !== state.visualFamily) return false;
      }
      if (!q) return true;
      const hay = `${item.title || ""} ${item.description || ""} ${item.tool || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  /**
   * 「3D建模」只读数据里写死的 is3d。判定见 visual_items.json 的 is3dRule：
   * styleFamily model_3d，或标题/标签/描述/工具明确是建模、Blender、Tripo、
   * three.js 场景、GLB、mesh、SDF、体素、程序化 3D、Unity、游戏资产。
   * 这些条目仍留在视觉素材里。
   */
  function is3dItem(item) {
    return !!(item && item.is3d === true);
  }

  function modelPool() {
    return (state.visuals?.items || []).filter(is3dItem);
  }

  function renderModelFamilyChips() {
    const host = $("#modelCategoryChips");
    if (!host) return;
    const items = modelPool();
    const restore = host.contains(document.activeElement);
    host.innerHTML = "";
    VISUAL_FAMILY_ORDER.forEach((key) => {
      const count =
        key === "全部"
          ? items.length
          : items.filter((i) => (i.styleFamily || "other") === key).length;
      const label = key === "全部" ? "全部" : VISUAL_FAMILY_LABEL[key] || key;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.modelFamily === key ? " is-active" : "");
      btn.textContent = `${label} ${count}`;
      btn.addEventListener("click", () => {
        state.modelFamily = key;
        renderModelFamilyChips();
        renderModels();
      });
      host.appendChild(btn);
    });
    if (restore) host.querySelector(".chip.is-active")?.focus({preventScroll:true});
  }

  function filteredModels() {
    const items = modelPool();
    const q = state.modelQuery.trim().toLowerCase();
    return items.filter((item) => {
      const fam = item.styleFamily || "other";
      if (state.modelFamily !== "全部" && fam !== state.modelFamily) return false;
      if (!q) return true;
      const hay = `${item.title || ""} ${item.description || ""} ${item.tool || ""} ${(item.tags || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderModels() {
    const grid = $("#modelsGrid");
    const empty = $("#modelsEmpty");
    const hint = $("#modelsHint");
    const countEl = $("#modelsCount");
    if (!grid) return;
    const pool = modelPool();
    if (countEl) countEl.textContent = String(pool.length);
    const items = filteredModels();
    if (hint) {
      hint.textContent =
        items.length === pool.length
          ? `共 ${items.length} 条 3D 建模`
          : `显示 ${items.length} / ${pool.length} 条`;
    }
    if (empty) empty.classList.toggle("hidden", !!items.length);
    reconcileCards(grid, distinctRows(items.map((item) => visualRow(item))), state.feedbackMotionDuration);
  }

  /* —— AI 生图/视频 ——
   * 读数据里的 aiGen===true 与 aiGenKinds（image / video / prompt / news），规则见 visual_items.json 的 aiGenRule。
   * 未写 aiGen 字段时兜底：视觉 styleFamily draw→image、video_model→video；选题标题含主流生图/生视频模型名→news。
   * aiGen:false 显式排除。条目仍留在原来的「视觉素材」「选题」里。
   */
  const AIGEN_FILTERS = [
    ["全部", "全部"],
    ["image", "生图"],
    ["video", "生视频"],
    ["prompt", "提示词教程"],
    ["news", "资讯"],
  ];
  const AIGEN_NEWS_RE = /sora|veo\s?\d|kling|可灵|seedance|seedream|即梦|midjourney|nano\s?banana|flux\s?\d|runway|海螺|hailuo|万相|文生图|文生视频|图生视频/i;
  const AIGEN_VIDEO_RE = /sora|veo|kling|可灵|seedance|runway|海螺|hailuo|万相|视频/i;

  function aigenKinds(entry, kind) {
    if (!entry || entry.aiGen === false) return null;
    if (entry.aiGen === true) {
      const ks = Array.isArray(entry.aiGenKinds) && entry.aiGenKinds.length ? entry.aiGenKinds.slice() : [];
      if (kind === "news" && !ks.includes("news")) ks.unshift("news");
      return ks;
    }
    if (kind === "visual") {
      if (entry.styleFamily === "draw") return ["image"];
      if (entry.styleFamily === "video_model") return ["video"];
      return null;
    }
    const t = entry.title || "";
    if (!AIGEN_NEWS_RE.test(t)) return null;
    return ["news", AIGEN_VIDEO_RE.test(t) ? "video" : "image"];
  }

  function aigenPool() {
    const out = [];
    (state.visuals?.items || []).forEach((item) => {
      const kinds = aigenKinds(item, "visual");
      if (kinds) out.push({ kind: "visual", item, kinds, ts: item.collectedAt || item.publishedAt || "" });
    });
    (state.topics || []).forEach((item) => {
      const kinds = aigenKinds(item, "news");
      if (kinds) out.push({ kind: "news", item, kinds, ts: item.collectedAt || item.publishedAt || "" });
    });
    out.sort((a, b) => String(b.ts).localeCompare(String(a.ts)));
    return out;
  }

  function renderAigenChips() {
    const host = $("#aigenChips");
    if (!host) return;
    const pool = aigenPool();
    const restore = host.contains(document.activeElement);
    host.innerHTML = "";
    AIGEN_FILTERS.forEach(([key, label]) => {
      const count = key === "全部" ? pool.length : pool.filter((e) => e.kinds.includes(key)).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (state.aigenFilter === key ? " is-active" : "");
      btn.textContent = `${label} ${count}`;
      btn.addEventListener("click", () => {
        state.aigenFilter = key;
        renderAigenChips();
        renderAigen();
      });
      host.appendChild(btn);
    });
    if (restore) host.querySelector(".chip.is-active")?.focus({preventScroll:true});
  }

  function filteredAigen() {
    const q = state.aigenQuery.trim().toLowerCase();
    return aigenPool().filter((e) => {
      if (state.aigenFilter !== "全部" && !e.kinds.includes(state.aigenFilter)) return false;
      if (!q) return true;
      const it = e.item;
      const hay = `${it.title || ""} ${it.description || ""} ${it.tool || ""} ${it.source || ""} ${(it.tags || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderAigen() {
    const grid = $("#aigenGrid");
    const empty = $("#aigenEmpty");
    const hint = $("#aigenHint");
    const countEl = $("#aigenCount");
    if (!grid) return;
    const pool = aigenPool();
    if (countEl) countEl.textContent = String(pool.length);
    const list = filteredAigen();
    if (hint) {
      hint.textContent =
        list.length === pool.length
          ? `共 ${list.length} 条 AI 生图/视频（含提示词教程与资讯）`
          : `显示 ${list.length} / ${pool.length} 条`;
    }
    if (empty) empty.classList.toggle("hidden", !!list.length);
    reconcileCards(grid, distinctRows(list.map((e) => e.kind === "news" ? topicRow(e.item) : visualRow(e.item))), state.feedbackMotionDuration);
  }

  function renderVisuals() {
    const data = state.visuals;
    const grid = $("#visualsGrid");
    const empty = $("#visualsEmpty");
    const banner = $("#visualGapBanner");
    const hint = $("#visualsHint");

    if (!data) {
      $("#visualsCount").textContent = "0";
      empty.classList.remove("hidden");
      banner.hidden = true;
      grid.innerHTML = "";
      if (hint) hint.textContent = "";
      return;
    }

    const siteTotal = data.siteTotalVerified ?? 113;
    const exported = data.exportedCount ?? (data.items || []).length;
    $("#visualSiteTotal").textContent = String(siteTotal);
    $("#visualExported").textContent = String(exported);
    $("#visualsCount").textContent = `${exported}/${siteTotal}`;

    const incomplete = data.exportStatus === "partial" || exported < siteTotal;
    banner.hidden = !incomplete;
    banner.style.display = incomplete ? "" : "none";

    const allItems = data.items || [];
    const items = filteredVisuals();

    if (hint) {
      hint.textContent =
        items.length === allItems.length
          ? `共 ${items.length} 条视觉素材`
          : `显示 ${items.length} / ${allItems.length} 条`;
    }

    empty.classList.toggle("hidden", !!items.length);

    // Always show structure: real cards + ghost placeholders for gap (only when unfiltered)
    const rows = items.map((item) => visualRow(item));

    const showGhost =
      items.length && incomplete &&
      !state.visualCategory &&
      (state.visualFamily === "全部" || state.visualFamily === "") &&
      !state.visualQuery.trim();
    if (showGhost) {
      const ghost = document.createElement("div");
      ghost.className = "card is-ghost";
      const gPrev = document.createElement("div");
      gPrev.className = "card-preview";
      gPrev.appendChild(makeCategoryPlaceholder("其他", { mutedLabel: `其余 ${siteTotal - exported} 条未导出` }));
      const gBody = document.createElement("div");
      gBody.className = "card-body";
      gBody.innerHTML = `
        <h3 class="card-title">等待完整视觉库</h3>
        <div class="card-meta"><span class="badge badge-quiet">导出后刷新</span></div>
      `;
      ghost.appendChild(gPrev);
      ghost.appendChild(gBody);
      rows.push({key:"visual:export-gap", build:() => ghost});
    }

    reconcileCards(grid, distinctRows(rows), state.feedbackMotionDuration);
  }

  function buildVisualCard(item, isGhost, opts) {
    opts = opts || {};
    const fb = effectiveVisualFb(item);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "card" + (isGhost ? " is-ghost" : "");

    const preview = document.createElement("div");
    preview.className = "card-preview";
    const vCat = item.category || "其他";
    const seed = displayVisualTitle(item) + (item.source || "");
    const phOpts = { seed, mark: visualMark(item) };
    if (item.previewUrl) {
      const img = document.createElement("img");
      img.src = item.previewUrl;
      img.alt = "";
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => {
        preview.innerHTML = "";
        preview.appendChild(makeCategoryPlaceholder(vCat, phOpts));
      });
      preview.appendChild(img);
    } else {
      preview.appendChild(makeCategoryPlaceholder(vCat, phOpts));
    }

    const body = document.createElement("div");
    body.className = "card-body";
    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = displayVisualTitle(item);
    if (item.hook) title.title = item.hook;
    body.appendChild(title);

    const meta = document.createElement("div");
    meta.className = "card-meta";
    const left = document.createElement("div");
    left.style.display = "flex";
    left.style.gap = "6px";
    left.style.flexWrap = "wrap";
    const cat = document.createElement("span");
    cat.className = "badge";
    cat.textContent = visualBadgeLabel(item);
    left.appendChild(cat);
    if (item.category === "审美参考") {
      const topic = document.createElement("span");
      topic.className = "badge";
      topic.textContent = visualCategoryLabel(item.category);
      left.appendChild(topic);
    }
    if (opts.showTutorialBadge && item.hasTutorial === true) {
      const tut = document.createElement("span");
      tut.className = "badge badge-tutorial";
      tut.textContent = "教程";
      left.appendChild(tut);
    }
    meta.appendChild(left);

    const inds = document.createElement("div");
    inds.className = "indicators";
    const key = item.source || item.title;
    inds.appendChild(makeInd("♥", "like", fb.liked, (e) => {
      e.stopPropagation();
      toggleVisual(key, "liked");
    }));
    inds.appendChild(makeInd("★", "fav", fb.favorite, (e) => {
      e.stopPropagation();
      toggleVisual(key, "favorite");
    }));
    inds.appendChild(makeInd("✕", "nope", fb.notInterested, (e) => {
      e.stopPropagation();
      toggleVisual(key, "notInterested");
    }));
    meta.appendChild(inds);
    body.appendChild(meta);

    const surface=document.createElement("div");
    surface.className="card-paper";
    surface.append(preview,body);
    btn.appendChild(surface);
    btn.addEventListener("click", () => openVisualDrawer(item, opts.drawerKind, btn));
    return btn;
  }

  function itemFeedbackKey(item) {
    return (item && (item.source || item.title)) || "";
  }

  function findItemByKey(list, key) {
    return (list || []).find((i) => itemFeedbackKey(i) === key);
  }

  function toggleVisual(key, field) {
    const drawer = $("#drawer");
    const open = drawer.classList.contains("is-open") && drawer.dataset.key === key;
    const openKind = open ? drawer.dataset.kind : "";
    const visualItem = findItemByKey(state.visuals?.items, key);
    const fableItem = findItemByKey(state.fable52?.items, key);
    const item = (openKind === "fable52" ? fableItem : visualItem) || visualItem || fableItem;
    const base = item
      ? effectiveVisualFb(item)
      : {
          liked: !!state.visualOverrides[key]?.liked,
          favorite: !!state.visualOverrides[key]?.favorite,
          notInterested: !!state.visualOverrides[key]?.notInterested,
        };
    state.visualOverrides[key] = {
      ...base,
      [field]: !base[field],
      ts: new Date().toISOString(),
    };
    saveStoredFeedback();
    state.feedbackMotionDuration = timing(200, 135);
    renderVisuals();
    renderModels();
    renderAigen();
    renderFable52();
    state.feedbackMotionDuration = undefined;
    if (open) {
      const again = (openKind === "fable52" ? fableItem : visualItem) || visualItem || fableItem;
      if (again) syncIndicators(drawer, effectiveVisualFb(again), true);
    }
  }

  function resetFableDrawerExtras() {
    const hook = $("#drawerHook");
    if (hook) {
      hook.hidden = true;
      hook.textContent = "";
    }
    const pipeWrap = $("#drawerPipelineWrap");
    if (pipeWrap) pipeWrap.hidden = true;
    const pipe = $("#drawerPipeline");
    if (pipe) pipe.textContent = "";
    const tutWrap = $("#drawerTutorialWrap");
    if (tutWrap) tutWrap.hidden = true;
    const summary = $("#drawerTutorialSummary");
    if (summary) {
      summary.hidden = true;
      summary.textContent = "";
    }
    const pre = $("#drawerPrompt");
    if (pre) {
      pre.hidden = true;
      pre.textContent = "";
    }
    const prov = $("#drawerPromptProvenance");
    if (prov) {
      prov.hidden = true;
      prov.textContent = "";
    }
    const tutLink = $("#drawerTutorialLink");
    if (tutLink) {
      tutLink.hidden = true;
      tutLink.removeAttribute("href");
    }
    const demoLink = $("#drawerDemoLink");
    if (demoLink) {
      demoLink.hidden = true;
      demoLink.removeAttribute("href");
    }
  }

  function isFableDrawerItem(item, drawerKind) {
    if (drawerKind === "fable52") return true;
    if (!item || drawerKind === "visual") return false;
    return typeof item.hasTutorial === "boolean" &&
      (typeof item.pipeline === "string" || typeof item.kind === "string");
  }

  function fillFableDrawerExtras(item) {
    const hookBits = [];
    if ((item.hook || "").trim()) hookBits.push(item.hook.trim());
    if ((item.whatWasMade || "").trim()) hookBits.push(item.whatWasMade.trim());
    const hook = $("#drawerHook");
    if (hook) {
      hook.hidden = hookBits.length === 0;
      hook.textContent = hookBits.join("\n");
    }

    const tool = (item.tool || "").trim();
    const pipeline = (item.pipeline || "").trim();
    const pipeBits = [];
    if (tool) pipeBits.push(tool);
    if (pipeline && pipeline !== tool) pipeBits.push(pipeline);
    const pipeWrap = $("#drawerPipelineWrap");
    const pipe = $("#drawerPipeline");
    if (pipeWrap && pipe) {
      pipeWrap.hidden = pipeBits.length === 0;
      pipe.textContent = pipeBits.join("\n\n");
    }

    const prompt = typeof item.prompt === "string" ? item.prompt : "";
    const promptShown = prompt.trim().length > 0;
    const summaryText = (item.tutorialSummary || "").trim();
    const showTutorial = item.hasTutorial === true || promptShown;
    const tutWrap = $("#drawerTutorialWrap");
    if (tutWrap) tutWrap.hidden = !showTutorial;
    const summary = $("#drawerTutorialSummary");
    if (summary) {
      summary.hidden = !summaryText;
      summary.textContent = summaryText;
    }
    const pre = $("#drawerPrompt");
    if (pre) {
      pre.hidden = !promptShown;
      pre.textContent = promptShown ? prompt : "";
    }
    const prov = $("#drawerPromptProvenance");
    const provLabel = promptShown ? PROMPT_PROVENANCE_LABEL[item.promptProvenance] : "";
    if (prov) {
      prov.hidden = !provLabel;
      prov.textContent = provLabel || "";
    }

    const source = (item.source || "").trim();
    const tutorialUrl = (item.tutorialUrl || "").trim();
    const tutLink = $("#drawerTutorialLink");
    if (tutLink) {
      const showTut = tutorialUrl && tutorialUrl !== source;
      tutLink.hidden = !showTut;
      if (showTut) tutLink.href = tutorialUrl;
      else tutLink.removeAttribute("href");
    }
    const demoUrl = (item.demoUrl || "").trim();
    const demoLink = $("#drawerDemoLink");
    if (demoLink) {
      demoLink.hidden = !demoUrl;
      if (demoUrl) demoLink.href = demoUrl;
      else demoLink.removeAttribute("href");
    }
  }

  function openVisualDrawer(item, drawerKind, trigger) {
    const fb = effectiveVisualFb(item);
    const drawer = $("#drawer");
    const key = item.source || item.title;
    const fableDrawer = isFableDrawerItem(item, drawerKind);
    drawer.dataset.key = key;
    drawer.dataset.kind = fableDrawer ? "fable52" : "visual";

    const media = $("#drawerMedia");
    media.innerHTML = "";
    if (item.previewUrl) {
      const img = document.createElement("img");
      img.src = item.previewUrl;
      img.alt = "";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => {
        media.innerHTML = `<div class="ph">预览不可用</div>`;
      });
      media.appendChild(img);
    } else {
      media.innerHTML = "";
      media.appendChild(makeCategoryPlaceholder(item.category || "其他"));
    }

    $("#drawerCategory").textContent =
      item.category === "审美参考"
        ? visualCategoryLabel(item.category)
        : visualBadgeLabel(item);
    $("#drawerTitle").textContent = displayVisualTitle(item);
    const status = $("#drawerStatus");
    status.innerHTML = "";
    if (item.category === "审美参考") {
      const fam = document.createElement("span");
      fam.className = "badge";
      fam.textContent = visualBadgeLabel(item);
      status.appendChild(fam);
    }
    const lic = document.createElement("span");
    lic.className = "badge badge-warn";
    lic.textContent = "许可待核";
    status.appendChild(lic);

    $("#drawerDesc").textContent = item.description || "暂无说明。";
    resetFableDrawerExtras();
    if (fableDrawer) fillFableDrawerExtras(item);
    $("#drawerCaveatWrap").hidden = !(item.provenanceNote || "").trim();
    $("#drawerCaveat").textContent = item.provenanceNote || "";

    $("#drawerAttrWrap").hidden = false;
    $("#drawerAttr").textContent =
      item.attribution || "来源署名待核实。本预览不提供下载。";

    const link = $("#drawerLink");
    if (item.source) {
      link.href = item.source;
      link.textContent = fableDrawer ? "打开原帖" : "查看来源";
      link.style.display = "";
    } else {
      link.style.display = "none";
    }

    // Explicitly NO download button

    const fbHost = $("#drawerFeedback");
    fbHost.innerHTML = "";
    fbHost.appendChild(makeInd("♥", "like", fb.liked, (e) => {
      e.stopPropagation();
      toggleVisual(key, "liked");
    }));
    fbHost.appendChild(makeInd("★", "fav", fb.favorite, (e) => {
      e.stopPropagation();
      toggleVisual(key, "favorite");
    }));
    fbHost.appendChild(makeInd("✕", "nope", fb.notInterested, (e) => {
      e.stopPropagation();
      toggleVisual(key, "notInterested");
    }));

    showDrawer(trigger);
  }

  let drawerSource = null;
  let drawerMotions = [];
  let drawerFocusTarget = null;
  let drawerGeneration = 0;
  let drawerDrag = null;
  const drawerPartPairs = [["#drawerMedia", ".card-preview"], ["#drawerTitle", ".card-title"]];
  const drawerBoxes = () => {
    const shell = $("#drawer");
    return [shell, ...drawerPartPairs.map(([part]) => $(part))].map((el) => el.getBoundingClientRect());
  };
  function cardBoxes(card) {
    if (!card?.isConnected || card.classList.contains("is-motion-exit") || !inFrame(card.getBoundingClientRect())) return null;
    const nodes = [card.querySelector(".card-paper") || card, ...drawerPartPairs.map(([,part]) => card.querySelector(part))];
    if (nodes.some((el) => !el)) return null;
    return nodes.map((el) => el.getBoundingClientRect());
  }
  function cancelDrawerMovement() {
    drawerGeneration++;
    drawerMotions.forEach((anim) => anim.cancel());
    drawerMotions = [];
    drawerSource?.classList.remove("is-drawer-sharing");
    $("#drawer").style.removeProperty("transform");
  }
  const drawerDuration = () => timing(540, 360);
  function animateDrawer(from, to, resting, closing, done, fromOpacity = 1) {
    const drawer = $("#drawer");
    const bodyDetails = [$(".drawer-head"), $("#drawerCategory"),
      ...Array.from($(".drawer-body").children).filter((el) => !["drawerTitle", "drawerCategory"].includes(el.id))];
    const elements = [drawer, ...drawerPartPairs.map(([part]) => $(part))];
    const epoch = drawerGeneration;
    const duration = drawerDuration();
    // Drawing children in shell-local coordinates keeps the cover and title continuous
    // while the shell itself translates and scales. No layout property animates.
    function transforms(boxes) {
      const sx = boxes[0].width / resting[0].width || 1;
      const sy = boxes[0].height / resting[0].height || 1;
      return [
        `translate(${boxes[0].left - resting[0].left}px,${boxes[0].top - resting[0].top}px) scale(${sx},${sy})`,
        ...boxes.slice(1).map((rect, i) => {
          const final = resting[i+1];
          const x = (rect.left-boxes[0].left)/sx - (final.left-resting[0].left);
          const y = (rect.top-boxes[0].top)/sy - (final.top-resting[0].top);
          return `translate(${x}px,${y}px) scale(${rect.width/(final.width*sx)||1},${rect.height/(final.height*sy)||1})`;
        }),
      ];
    }
    const start = transforms(from), end = transforms(to);
    const shared = !!drawerSource && cardBoxes(drawerSource) !== null;
    if (shared) drawerSource.classList.add("is-drawer-sharing");
    const shell = elements[0].animate([
      {transform:start[0], borderRadius:closing?"0px":"16px", opacity:fromOpacity},
      {transform:end[0], borderRadius:closing?"16px":"0px", opacity:1},
    ], {duration, easing:settle, fill:"both"});
    drawerMotions.push(shell);
    if (shared) elements.slice(1).forEach((node,i) => {
      drawerMotions.push(node.animate([{transform:start[i+1]}, {transform:end[i+1]}],
        {duration,easing:settle,fill:"both"}));
    });
    bodyDetails.forEach((node)=>{
      drawerMotions.push(node.animate(closing
        ? [{opacity:1},{opacity:0,offset:.28},{opacity:0}]
        : [{opacity:0},{opacity:0,offset:.49},{opacity:1}],
        {duration,fill:"both"}));
    });
    shell.onfinish = () => {
      if (epoch !== drawerGeneration) return;
      done?.();
      cancelDrawerMovement();
    };
  }

  function showDrawer(trigger) {
    const drawer = $("#drawer");
    const backdrop = $("#drawerBackdrop");
    const takingOver = drawerMotions.length > 0 && (drawer.classList.contains("is-open") || drawer.classList.contains("is-closing"));
    const previous = takingOver ? drawerBoxes() : null;
    const sourceBoxes = cardBoxes(trigger);
    cancelDrawerMovement();
    drawerDrag = null;
    drawerSource?.classList.remove("is-detail-selected");
    drawerSource = trigger || null;
    drawerSource?.classList.add("is-detail-selected");
    drawerFocusTarget = trigger || document.activeElement;
    drawer.scrollTop = 0;
    drawer.inert = false;
    drawer.classList.remove("is-closing");
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    backdrop.hidden = false;
    const resting = drawerBoxes();
    if (canMove && reduceMotion.matches) {
      drawerMotions.push(drawer.animate([{opacity:0},{opacity:1}],{duration:150}));
    } else if (canMove && (previous || sourceBoxes)) {
      animateDrawer(previous || sourceBoxes, resting, resting, false);
    } else if (canMove) {
      drawerMotions.push(drawer.animate([{opacity:0},{opacity:1}], {duration:150}));
    }
    $("#drawerTitle").focus({preventScroll:true});
  }

  function closeDrawer() {
    const drawer = $("#drawer");
    if (!drawer.classList.contains("is-open")) return;
    const backdrop = $("#drawerBackdrop");
    const previous = drawerBoxes();
    const oldOpacity = Number(getComputedStyle(drawer).opacity) || 1;
    cancelDrawerMovement();
    const source = cardBoxes(drawerSource);
    const resting = drawerBoxes();
    drawerDrag = null;
    const focus = drawerFocusTarget;
    (focus?.isConnected && !focus.closest("[inert], [hidden]") ? focus : $(".tab.is-active"))?.focus({preventScroll:true});
    drawer.inert = true;
    drawer.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;

    function finish() {
      drawerSource?.classList.remove("is-detail-selected");
      drawer.classList.remove("is-closing");
      backdrop.hidden = true;
    }
    if (canMove) drawer.classList.add("is-closing");
    drawer.classList.remove("is-open");
    if (!canMove) return finish();
    if (source && !reduceMotion.matches) {
      animateDrawer(previous, source, resting, true, finish, oldOpacity);
    } else {
      const epoch = drawerGeneration;
      const fade = drawer.animate([{opacity:oldOpacity},{opacity:0}],{duration:150,fill:"both"});
      drawerMotions.push(fade);
      fade.onfinish = () => {
        if (epoch !== drawerGeneration) return;
        finish();
        cancelDrawerMovement();
      };
    }
  }

  function setupDrawer() {
    const drawer = $("#drawer");
    const head = $(".drawer-head");
    $("#drawerClose").addEventListener("click", closeDrawer);
    $("#drawerBackdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (event) => {
      if (!drawer.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
      } else if (event.key === "Tab") {
        const controls = [...drawer.querySelectorAll("a[href],button")].filter((el) => el.getClientRects().length && !el.closest("[hidden]"));
        const first = controls[0], last = controls[controls.length-1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === $("#drawerTitle"))) {
          event.preventDefault(); last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first?.focus();
        }
      }
    });
    const reset = () => {
      cancelDrawerMovement();
      drawerDrag = null;
      if (!drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-closing");
        $("#drawerBackdrop").hidden = true;
      }
    };
    reduceMotion.addEventListener?.("change", reset);
    window.addEventListener("resize", reset, {passive:true});
    if (!canMove) return;
    head.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch" || !phoneMotion.matches || reduceMotion.matches ||
        !drawer.classList.contains("is-open") || event.target.closest("button")) return;
      cancelDrawerMovement();
      drawerDrag = { id:event.pointerId, startX:event.clientX,startY:event.clientY,
        x:0,y:0,lastX:0,lastY:0,time:event.timeStamp,speed:0 };
      head.setPointerCapture(event.pointerId);
    });
    head.addEventListener("pointermove", (event)=>{
      const drag=drawerDrag;
      if (!drag || drag.id!==event.pointerId) return;
      const dx=Math.max(0,event.clientX-drag.startX),dy=Math.max(0,event.clientY-drag.startY);
      if (!drag.axis && Math.max(dx,dy)>5) drag.axis=dx>dy?"x":"y";
      drag.x=drag.axis==="x"?dx:0;
      drag.y=drag.axis==="y"?dy:0;
      drag.speed=(Math.hypot(drag.x,drag.y)-Math.hypot(drag.lastX,drag.lastY))/Math.max(1,event.timeStamp-drag.time);
      Object.assign(drag,{lastX:drag.x,lastY:drag.y,time:event.timeStamp});
      const scale=1-Math.min(1,Math.hypot(drag.x,drag.y)/140)*.18;
      drawer.style.transform=`translate(${drag.x}px,${drag.y}px) scale(${scale})`;
    });
    function release(event, canceled) {
      const drag=drawerDrag;
      if (!drag || drag.id!==event.pointerId) return;
      const distance=Math.hypot(drag.x,drag.y);
      if (!canceled && (distance>100 || (distance>35 && drag.speed>.7 && event.timeStamp-drag.time<100))) {
        closeDrawer();
        return;
      }
      const from=drawer.style.transform || "none";
      cancelDrawerMovement();
      drawerDrag=null;
      drawer.animate([{transform:from},{transform:"none"}],{duration:220,easing:settle});
    }
    head.addEventListener("pointerup", (event)=>release(event,false));
    head.addEventListener("pointercancel", (event)=>release(event,true));
    head.addEventListener("lostpointercapture", (event)=>release(event,true));
  }

  function setupFilters() {
    function bindSearch(selector, stateKey, render) {
      const input = $(selector);
      if (!input) return;
      const changed = (event) => {
        if (event.isComposing || state[stateKey] === input.value) return;
        state[stateKey] = input.value;
        if (stateKey==="query") state.topicVisible=36;
        render();
      };
      input.addEventListener("input", changed);
      input.addEventListener("compositionend", changed);
    }
    bindSearch("#topicSearch", "query", renderTopics);
    bindSearch("#visualSearch", "visualQuery", renderVisuals);
    bindSearch("#modelSearch", "modelQuery", renderModels);
    bindSearch("#aigenSearch", "aigenQuery", renderAigen);
    bindSearch("#fable52Search", "fable52Query", renderFable52);
    $("#likedOnly").addEventListener("click", () => {
      state.likedOnly = !state.likedOnly;
      state.topicVisible = 36;
      $("#likedOnly").classList.toggle("is-active", state.likedOnly);
      $("#likedOnly").setAttribute("aria-pressed", String(state.likedOnly));
      renderTopics();
    });
  }

  function fablePool() {
    return state.fable52?.items || [];
  }

  function renderFable52Intro() {
    const el = $("#fable52Intro");
    const data = state.fable52;
    if (!el) return;
    el.replaceChildren();
    if (!data) return;
    el.append(document.createTextNode(data.subtitle || data.title || ""));
    const bits = [];
    const pushText = (text) => bits.push(document.createTextNode(text));
    const pushLink = (href, label, title) => {
      if (!href) return;
      if (bits.length) pushText(" · ");
      const a = document.createElement("a");
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = label;
      if (title) a.title = title;
      bits.push(a);
    };
    if (data.releaseDate) pushText(`发布 ${data.releaseDate}`);
    pushLink(data.releaseAnnouncementUrl, "官方公告");
    pushLink(data.releasePostUrl, "发布帖");
    const news = Array.isArray(data.relatedNews) ? data.relatedNews : [];
    news.forEach((n, i) => {
      if (!n || !n.url) return;
      if (bits.length) pushText(i === 0 ? " · 相关 " : "、");
      const a = document.createElement("a");
      a.href = n.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = n.title || n.url;
      if (n.note) a.title = n.note;
      bits.push(a);
    });
    if (!bits.length) return;
    const meta = document.createElement("span");
    meta.className = "fable52-meta";
    meta.append(...bits);
    el.append(meta);
  }

  function renderFable52Chips() {
    const host = $("#fable52Chips");
    if (!host) return;
    const items = fablePool();
    const restore = host.contains(document.activeElement);
    host.innerHTML = "";
    const tutorialCount = items.filter((i) => i.hasTutorial === true).length;
    const chips = [
      ["全部", "全部", items.length, ""],
      ["教程", "教程", tutorialCount, "chip-emphasis"],
    ];
    FABLE_KIND_ORDER.forEach(([key, label]) => {
      chips.push([key, label, items.filter((i) => i.kind === key).length, ""]);
    });
    chips.forEach(([key, label, count, extra]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip" + (extra ? " " + extra : "") + (state.fable52Filter === key ? " is-active" : "");
      btn.textContent = `${label} ${count}`;
      btn.addEventListener("click", () => {
        state.fable52Filter = key;
        renderFable52Chips();
        renderFable52();
      });
      host.appendChild(btn);
    });
    if (restore) host.querySelector(".chip.is-active")?.focus({preventScroll:true});
  }

  function filteredFable52() {
    const q = state.fable52Query.trim().toLowerCase();
    return fablePool().filter((item) => {
      const f = state.fable52Filter;
      if (f === "教程") {
        if (item.hasTutorial !== true) return false;
      } else if (f !== "全部") {
        if (item.kind !== f) return false;
      }
      if (!q) return true;
      const tags = Array.isArray(item.tags) ? item.tags.join(" ") : "";
      const hay = `${item.title || ""} ${item.hook || ""} ${item.description || ""} ${item.tool || ""} ${item.prompt || ""} ${item.sourceAuthor || ""} ${tags}`.toLowerCase();
      return hay.includes(q);
    });
  }

  function renderFable52() {
    const grid = $("#fable52Grid");
    if (!grid) return;
    const data = state.fable52;
    const all = fablePool();
    const total = data ? (data.itemCount ?? all.length) : 0;
    const countEl = $("#fable52Count");
    if (countEl) countEl.textContent = data ? String(total) : "";
    const items = data ? filteredFable52() : [];
    const hint = $("#fable52Hint");
    if (hint) hint.textContent = data ? `显示 ${items.length} / ${total} 条` : "";
    const empty = $("#fable52Empty");
    if (empty) empty.classList.toggle("hidden", !!items.length);
    reconcileCards(grid, distinctRows(items.map((item) => visualRow(item, {showTutorialBadge:true, drawerKind:"fable52"}))), state.feedbackMotionDuration);
  }

  function renderMeta() {
    const m = state.manifest;
    if (!m && !state.topicsUpdatedAt) {
      $("#snapshotMeta").textContent = "快照未加载";
      return;
    }
    const created = formatShanghai(state.topicsUpdatedAt || m?.createdAtUTC);
    $("#snapshotMeta").textContent = `${created} · ${state.topics.length} 条选题`;
  }

  async function init() {
    loadStoredFeedback();
    const exp = document.getElementById("exportFeedback");
    if (exp) exp.addEventListener("click", exportFeedback);
    updateExportCount();
    setupTabs();
    setupEditorial();
    setupDrawer();
    setupFilters();

    try {
      const [topicsPack, feedbackPack, visuals, manifest, fable52] = await Promise.all([
        loadJSON(DATA.topics),
        loadJSON(DATA.feedback),
        loadJSON(DATA.visuals),
        loadJSON(DATA.manifest),
        loadJSON(DATA.fable52),
      ]);

      state.feedback = feedbackPack.feedback || {};
      state.topics = mergeFeedback(topicsPack.topics || [], state.feedback);
      state.topicsUpdatedAt = topicsPack.updatedAt;
      state.visuals = visuals;
      state.manifest = manifest;
      state.fable52 = fable52;

      renderMeta();
      renderCategoryChips();
      renderTopicDateNav();
      renderTopics();
      renderVisualFamilyChips();
      renderVisuals();
      renderModelFamilyChips();
      renderModels();
      renderAigenChips();
      renderAigen();
      renderFable52Intro();
      renderFable52Chips();
      renderFable52();
      if (location.hash === "#visuals") $("#tab-visuals")?.click();
      else if (location.hash === "#3d" || location.hash === "#models") $("#tab-models")?.click();
      else if (location.hash === "#aigen" || location.hash === "#ai") $("#tab-aigen")?.click();
      else if (location.hash === "#fable52" || location.hash === "#fable") $("#tab-fable52")?.click();
    } catch (err) {
      console.error(err);
      $("#snapshotMeta").textContent = "数据加载失败";
      $("#topicsEmpty").classList.remove("hidden");
      $("#topicsEmpty").querySelector("h2").textContent = "无法加载快照数据";
      $("#topicsEmpty").querySelector("p").textContent =
        "请用本地 HTTP 服务打开本页（见 README），并确认 data/ 下 JSON 存在。";
    }
  }

  init();
})();
