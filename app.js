(async () => {
  "use strict";
  /* ===== data-driven content (data.json, admin draft preview, inline fallback) ===== */
  const FALLBACK_DATA = {"sections": {"bio": true, "socialCards": true, "topics": true, "collabsTimeline": true, "githubCalendar": true, "topPosts": true, "projects": true, "collabFormats": true, "analytics": true, "audience": true, "connect": true, "footer": true, "bgDots": true}, "titles": {"topics": "What I Post About", "collabs": "Collabs & Partnerships", "topPosts": "Top Posts", "projects": "My Projects", "collabFormats": "/collabs", "analytics": "/analytics"}, "profile": {"name": "Devameer", "handle": "@devameer0", "verified": true, "statusText": "Open for paid collabs", "sinceText": "On X since 2019", "avatarUrl": "assets/avatar.jpg", "qrUrl": "assets/qr-x.png", "dmUrl": "https://x.com/devameer0", "dmLabel": "DM on X"}, "bioBullets": ["Hi, I am an **AI & Tech Creator** and **Developer**", "I post **free AI tools**, new model releases and hands-on tech finds on X, where **10,786** people follow along.", "I also **build** the tools I talk about, and I've done paid partnerships with **Google Labs** and **MotionSites**."], "socialCards": [{"platform": "x", "title": "Devameer", "subtitle": "@devameer0", "buttonText": "Follow", "url": "https://x.com/devameer0", "verified": true}, {"platform": "telegram", "title": "Telegram", "subtitle": "t.me/devameer0", "buttonText": "Message", "url": "https://t.me/devameer0"}], "actionLinks": [{"label": "Telegram", "icon": "telegram", "url": "https://t.me/devameer0"}, {"label": "Unfair", "icon": "star", "url": "https://unfair.so/@devameer0"}, {"label": "Phones Tech TV", "icon": "youtube", "url": "https://www.youtube.com/channel/UCxwjV5FvxOz_znj2ooNQcGA"}, {"label": "GitHub", "icon": "github", "url": "https://github.com/devameer0"}], "topicsRow1": ["Free AI tools", "AI models & releases", "AI video & image tools", "Coding agents & APIs", "Design resources", "Creator campaigns"], "topicsRow2": ["Sponsored X Posts", "Product Walkthroughs", "AI Tool Launch Threads", "Creator Campaigns", "Web Tools", "Android Apps", "YouTube Shorts"], "partnerships": [{"name": "@devameer0 on X", "role": "AI & Tech Creator · Developer", "badge": "Active", "period": "2019 - Now", "url": "https://x.com/devameer0", "logo": "assets/avatar.jpg", "active": true, "details": ["281,747 posts on X, sharing free AI tools, model news and tech finds", "10,786 followers, with a top December post at 144,129 views", "4.5% engagement rate and 1.7K median impressions per post (unfair.so)"]}, {"name": "Google Labs · Pillowfort", "role": "Paid partnership", "badge": "Paid", "period": "Listed on unfair.so", "url": "", "logo": "", "active": false, "details": ["Past paid partnership listed on my unfair.so creator page"]}, {"name": "MotionSites", "role": "Paid partnership", "badge": "Paid", "period": "Listed on unfair.so", "url": "", "logo": "", "active": false, "details": ["Past paid partnership listed on my unfair.so creator page"]}], "github": {"username": "devameer0", "contributionsText": "100 contributions in the last year", "startDate": "2025-12-21", "levels": "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000004000004000020000000000000004040000000000000000000000000041"}, "topPosts": [{"id": "2131633529704362298", "date": "Dec 12", "text": "free uncensored ai tools\n\n1. shannon ai\n2. piwi ai\n3. ponki\n\nsave this and thank me later", "views": 144129, "likes": 1055, "reposts": 124, "bookmarks": 1543, "replies": 78, "url": "https://x.com/devameer0/status/2131633529704362298", "pinned": true}, {"id": "2128353541316075949", "date": "Dec 3", "text": "10 UNCENSORED AI MODELS YOU CAN ACCESS VIA API\nNo local setup needed. Some are free.\n\nCompare API providers, pricing, and find the cheapest option. save this rn. you will need it", "views": 107576, "likes": 1190, "reposts": 206, "bookmarks": 1340, "replies": 87, "url": "https://x.com/devameer0/status/2128353541316075949", "pinned": false}, {"id": "2129546394956693620", "date": "Dec 6", "text": "FREE ACCESS TO MULTIPLE POWERFUL AI MODELS\nInfinall AI gives you access to:\n- Claude Opus 5.5\n- Claude Sonnet 5.5\n- Fable 5.2\n- GPT-6.2 Astra\n- GPT-6.2 Sol\nUnlimited usage shown on the free plan thank me later!", "views": 32481, "likes": 418, "reposts": 39, "bookmarks": 367, "replies": 61, "url": "https://x.com/devameer0/status/2129546394956693620", "pinned": false}, {"id": "2130906898866098339", "date": "Dec 10", "text": "uncensored AI with 300+ models is crazy\n\nsave this for later", "views": 27508, "likes": 238, "reposts": 26, "bookmarks": 208, "replies": 70, "url": "https://x.com/devameer0/status/2130906898866098339", "pinned": false}, {"id": "2128025364098162814", "date": "Dec 2", "text": "fu*cking free ai video generator with sound\n\nno account. no watermark. save it", "views": 17711, "likes": 210, "reposts": 20, "bookmarks": 159, "replies": 66, "url": "https://x.com/devameer0/status/2128025364098162814", "pinned": false}, {"id": "2133453884248948786", "date": "Dec 17", "text": "3 FREE UNCENSORED AI CHAT TOOLS\n\nNo email, No login,\nJust open and start chatting\nSave it rn", "views": 15779, "likes": 194, "reposts": 24, "bookmarks": 138, "replies": 71, "url": "https://x.com/devameer0/status/2133453884248948786", "pinned": false}], "projects": [{"name": "Freeline", "description": "A free AI tools finder with 80 tools, sorted by what they make.", "image": "assets/projects/freeline.webp", "badge": "80 free AI tools", "liveUrl": "https://freeline-ai.github.io/", "liveLabel": "Live", "githubUrl": "https://github.com/freeline-ai/freeline-ai.github.io", "tags": ["Free AI tools", "Web app", "GitHub Pages"]}, {"name": "StackLeak", "description": "A real-time website tech-stack and leak scanner.", "image": "assets/projects/stackleak.webp", "badge": "Tech-stack & leak scanner", "liveUrl": "https://screen-walkthrough.onrender.com", "liveLabel": "Live", "githubUrl": "https://github.com/devameer0/screen-walkthrough-web", "tags": ["Website scanner", "Real-time", "Render"]}, {"name": "VoiceForce", "description": "A hands-free Android voice controller that works in English and Hausa.", "image": "assets/projects/voiceforce.webp", "badge": "Android · v1.0.0 APK", "liveUrl": "https://github.com/devameer0/voiceforce-android/releases/tag/v1.0.0", "liveLabel": "APK", "githubUrl": "https://github.com/devameer0/voiceforce-android", "tags": ["Android", "Voice control", "English & Hausa"]}, {"name": "X Reputation", "description": "Type an X username and get a reputation report with score, trend and follower quality.", "image": "assets/projects/xreputation.webp", "badge": "Account reputation report", "liveUrl": "https://devameer0.github.io/x-reputation/", "liveLabel": "Live", "githubUrl": "https://github.com/devameer0/x-reputation", "tags": ["X accounts", "Reputation score", "GitHub Pages"]}], "projectsMoreText": "More on GitHub", "projectsMoreUrl": "https://github.com/devameer0", "collabIntro": "Want to work together? These are the collaboration formats brands and projects can book with me.", "collabFormats": [{"title": "Sponsored X Posts", "description": "A post about your product, written in my own voice so it reads like the posts my audience already saves and shares."}, {"title": "Product Demo & Walkthrough Videos", "description": "Screen-recorded walkthroughs that show your tool working, step by step, so people can see it before they try it."}, {"title": "AI Tool Launch Threads", "description": "List-style posts and threads that put a new AI tool in front of people looking for their next tool to try."}, {"title": "Creator Campaigns", "description": "Longer pushes across several posts, quotes or reposts for launches, campaigns and community growth."}], "collabCtaText": "Ask for rates on X", "collabCtaUrl": "https://x.com/devameer0", "analyticsStats": [{"label": "X Followers", "value": "10,786", "sublabel": "public X profile"}, {"label": "Total Posts on X", "value": "281,747", "sublabel": "7,467 posts with media"}, {"label": "Top Post Views", "value": "144,129", "sublabel": "pinned post · Dec 12"}, {"label": "Top 6 Reach", "value": "345,184", "sublabel": "combined views · December"}, {"label": "Median Impressions / Post", "value": "1.7K", "sublabel": "unfair.so · Dec 13–19"}, {"label": "Engagement Rate", "value": "4.5%", "sublabel": "unfair.so creator page"}], "audienceCountries": [{"name": "Nigeria", "percent": 28}, {"name": "United States", "percent": 25}, {"name": "Indonesia", "percent": 10}, {"name": "India", "percent": 9}, {"name": "Japan", "percent": 4}, {"name": "Other", "percent": 24}], "audienceAges": [{"label": "25–34", "percent": 48}, {"label": "18–24", "percent": 27.6}, {"label": "35–44", "percent": 14.3}, {"label": "45–54", "percent": 4.1}, {"label": "13–17", "percent": 2}, {"label": "55+", "percent": 4}], "connectTitle": "Let's Connect", "connectDescription": "DM me on X or Telegram with your project and timeline", "connectLinks": [{"label": "Twitter", "icon": "x", "url": "https://x.com/devameer0"}, {"label": "Telegram", "icon": "telegram", "url": "https://t.me/devameer0"}, {"label": "Unfair", "icon": "star", "url": "https://unfair.so/@devameer0"}, {"label": "YouTube", "icon": "youtube", "url": "https://www.youtube.com/channel/UCxwjV5FvxOz_znj2ooNQcGA"}, {"label": "GitHub", "icon": "github", "url": "https://github.com/devameer0"}], "footer": {"quote": "\"Save this and thank me later.\"", "creditText": "@devameer0", "creditUrl": "https://x.com/devameer0", "copyright": "2026. All rights reserved"}};
  const API = "https://qfwtrkljxmotpfecbvro.supabase.co/functions/v1/portfolio-api";
  const withTimeout = (url, opts, ms) => {
    const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const t = setTimeout(() => { if (ctl) ctl.abort(); }, ms);
    return fetch(url, Object.assign({}, opts, ctl ? { signal: ctl.signal } : {})).finally(() => clearTimeout(t));
  };
  let REMOTE_VISITS = null;
  async function loadData() {
    const preview = new URLSearchParams(location.search).get("preview") === "1";
    if (preview) {
      try { const d = localStorage.getItem("devameer_portfolio_draft"); if (d) { const j = JSON.parse(d); j.__preview = true; return j; } } catch (e) {}
    }
    // Live content from Supabase (admin publishes here instantly), then data.json, then inline fallback.
    try {
      const res = await withTimeout(API + "?action=state&t=" + Date.now(), { cache: "no-store" }, 6000);
      if (res.ok) {
        const j = await res.json();
        if (j && j.visits) REMOTE_VISITS = j.visits;
        if (j && j.data && typeof j.data === "object" && !Array.isArray(j.data) && j.data.profile) return j.data;
      }
    } catch (e) {}
    try {
      const res = await fetch("./data.json?t=" + Date.now(), { cache: "no-store" });
      if (res.ok) return await res.json();
    } catch (e) {}
    return JSON.parse(JSON.stringify(FALLBACK_DATA));
  }
  const DATA = await loadData();
  const arr = v => Array.isArray(v) ? v : [];
  const sectionFlags = Object.assign({}, FALLBACK_DATA.sections, DATA.sections || {});
  const profile = Object.assign({}, FALLBACK_DATA.profile, DATA.profile || {});
  const titles = Object.assign({}, FALLBACK_DATA.titles, DATA.titles || {});
  if (DATA.__preview) {
    const bar = document.createElement("div");
    bar.className = "preview-banner";
    bar.innerHTML = 'Previewing your admin draft (not published yet) · <a href="./admin.html">Back to admin</a> · <a href="./">View live site</a>';
    document.body.prepend(bar);
  }

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, "0");
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const TOP = arr(DATA.topPosts).map(p => ({
    id: p.id || "", date: p.date || "", text: String(p.text || ""), views: +p.views || 0, likes: +p.likes || 0,
    rp: +(p.reposts != null ? p.reposts : p.rp) || 0, bm: +(p.bookmarks != null ? p.bookmarks : p.bm) || 0, re: +(p.replies != null ? p.replies : p.re) || 0,
    pinned: !!p.pinned, url: p.url || ""
  }));
  TOP.forEach(p => { p.eng = p.likes + p.rp + p.bm + p.re; });

  const COUNTRIES = arr(DATA.audienceCountries).map(c => [c.name, +c.percent || 0]);
  const AGES = arr(DATA.audienceAges).map(c => [c.label, +c.percent || 0]);

  const PROJECTS = arr(DATA.projects).map(p => ({ name: p.name || "", img: p.image || "", badge: p.badge || "", desc: p.description || "",
    live: p.liveUrl || "", liveLabel: p.liveLabel || "Live", gh: p.githubUrl || "", tags: arr(p.tags) }));

  const FORMATS = arr(DATA.collabFormats).map((f, i) => [String(i + 1).padStart(2, "0"), f.title || "", f.description || ""]);

  const PALETTE = ["#22c55e", "#60a5fa", "#f472b6", "#f59e0b", "#a78bfa", "#2dd4bf"];
  const TOPICS_A = arr(DATA.topicsRow1).map((t, i) => [typeof t === "string" ? t : (t.name || ""), PALETTE[i % PALETTE.length]]);
  const TOPICS_B = arr(DATA.topicsRow2).map(t => [typeof t === "string" ? t : (t.name || ""), "#e5e5e5"]);

  const GH = Object.assign({}, FALLBACK_DATA.github, DATA.github || {});
  const GH_LEVELS = String(GH.levels || "");
  const GH_START = GH.startDate || "2025-12-21";
  const GH_TEXT = GH.contributionsText || "";


  /* ===== render static content from DATA ===== */
  const ICON = {
    x: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M4 4l7.2 9.3L4.4 20h2.1l5.6-5.6L16.4 20H20l-7.5-9.7L18.9 4h-2.1l-5.1 5.2L8 4z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M4 4l7.2 9.3L4.4 20h2.1l5.6-5.6L16.4 20H20l-7.5-9.7L18.9 4h-2.1l-5.1 5.2L8 4z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M21.5 4.3 18.4 19c-.2 1-.9 1.3-1.8.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.1 12.8l-4.7-1.5c-1-.3-1-1 .2-1.5L20.2 3c.9-.3 1.6.2 1.3 1.3z"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.5 12 4.5 12 4.5s-7 0-8.9.6A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.6 8.9.6 8.9.6s7 0 8.9-.6a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.3V8.7l6 3.3z"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5A3.9 3.9 0 0 1 6.7 9c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1.1a9.6 9.6 0 0 1 5 0c1.9-1.4 2.8-1.1 2.8-1.1.6 1 .6 2.4.6 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M6.5 8.5H3.5V20h3V8.5zM5 3.8a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6zM20.5 13.3c0-3-1.6-4.9-4.2-4.9-1.5 0-2.5.8-3 1.6V8.5h-3V20h3v-6c0-1.6.8-2.6 2.1-2.6 1.2 0 2.1.9 2.1 2.6v6h3v-6.7z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M16 3c.3 2.2 1.7 3.8 4 4v3c-1.5 0-2.9-.5-4-1.3V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V3h3z"/></svg>',
    discord: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M19 5.5A16 16 0 0 0 15 4l-.3.6a12 12 0 0 1 3.4 1.3 12 12 0 0 0-12.2 0A12 12 0 0 1 9.3 4.6L9 4a16 16 0 0 0-4 1.5C3 9 2.5 12.5 2.8 16a16 16 0 0 0 4.8 2.4l.8-1.3a9 9 0 0 1-1.6-.8l.4-.3a11 11 0 0 0 9.6 0l.4.3a9 9 0 0 1-1.6.8l.8 1.3a16 16 0 0 0 4.8-2.4c.4-4-.6-7.5-2.2-10.5zM9 14.2c-.9 0-1.6-.8-1.6-1.8S8.1 10.6 9 10.6s1.6.8 1.6 1.8-.7 1.8-1.6 1.8zm6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8z"/></svg>',
    email: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    website: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>'
  };
  const VERIFIED = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 1.8l2.4 2 3.1-.4 1 3 2.8 1.5-1 3 1 3-2.8 1.5-1 3-3.1-.4-2.4 2-2.4-2-3.1.4-1-3L2.7 14l1-3-1-3 2.8-1.5 1-3 3.1.4z" fill="#1d9bf0"/><path d="m8.2 12.2 2.5 2.5 5-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const EXT = ' target="_blank" rel="noopener noreferrer"';
  const iconFor = (l) => ICON[String(l.icon || "").toLowerCase()] || ICON[String(l.label || "").toLowerCase()] || ICON.link;
  const safeUrl = u => { u = String(u || "").trim(); if (/^\s*javascript:/i.test(u)) return "#"; if (/^[^\s@:]+@[^\s@:]+\.[^\s@:]+$/.test(u)) return "mailto:" + u; return u; };
  const boldify = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<span class="bio-highlight">$1</span>');
  const setText = (sel, v) => { const el = $(sel); if (el && v != null) el.textContent = v; };
  const hide = (sel, hidden) => { const el = $(sel); if (el) el.style.display = hidden ? "none" : ""; };

  (function applyStatic() {
    // profile
    const nameEl = $(".hero-section-profile-name");
    if (nameEl) {
      const v = $(".verified", nameEl);
      nameEl.firstChild && nameEl.firstChild.nodeType === 3 ? (nameEl.firstChild.nodeValue = (profile.name || "") + " ") : nameEl.insertBefore(document.createTextNode((profile.name || "") + " "), nameEl.firstChild);
      if (v) v.style.display = profile.verified === false ? "none" : "";
    }
    const userA = $(".hero-section-profile-username a");
    if (userA) { userA.textContent = profile.handle || ""; if (profile.dmUrl) userA.href = safeUrl(profile.dmUrl); }
    const st = $(".availability-text");
    if (st) { st.innerHTML = '<span class="status-dot"></span>' + esc(profile.statusText || ""); st.style.display = profile.statusText ? "" : "none"; }
    const metas = $$(".hero-section-profile-meta");
    if (metas[0]) { const svg = $("svg", metas[0]); metas[0].innerHTML = (svg ? svg.outerHTML : "") + " " + esc(profile.sinceText || ""); metas[0].style.display = profile.sinceText ? "" : "none"; const dot = $(".hero-section-profile-dot"); if (dot) dot.style.display = profile.sinceText ? "" : "none"; }
    const av = $("#avatarImg"); if (av && profile.avatarUrl) { av.src = profile.avatarUrl; av.alt = (profile.name || "") + "'s profile photo"; }
    const dm = $(".contact-btn");
    if (dm) { dm.href = safeUrl(profile.dmUrl || "#"); const svg = $("svg", dm); dm.innerHTML = (svg ? svg.outerHTML : "") + esc(profile.dmLabel || "DM on X"); }
    const cp = $("#copyHandle"); if (cp) { cp.setAttribute("aria-label", "Copy " + (profile.handle || "")); const tb = cp.parentElement && $(".tooltip-bubble", cp.parentElement); if (tb) tb.textContent = "Copy " + (profile.handle || ""); }
    const tt = $("#toast"); if (tt) tt.textContent = "Copied " + (profile.handle || "");

    // bio
    const bio = $(".about-bio");
    if (bio && Array.isArray(DATA.bioBullets)) bio.innerHTML = DATA.bioBullets.map(b => '<li class="about-bio-item"><span class="about-bio-marker"></span><span>' + boldify(typeof b === "string" ? b : (b.text || "")) + '</span></li>').join("");

    // social cards
    const cl = $(".community-links");
    if (cl && Array.isArray(DATA.socialCards)) cl.innerHTML = DATA.socialCards.map(c => {
      const plat = String(c.platform || "").toLowerCase();
      const isTg = plat === "telegram";
      const logo = c.logo ? '<img src="' + esc(c.logo) + '" alt="" loading="lazy">' : (isTg ? '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="#fff" d="M21.5 4.3 18.4 19c-.2 1-.9 1.3-1.8.8l-4.8-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.1 12.8l-4.7-1.5c-1-.3-1-1 .2-1.5L20.2 3c.9-.3 1.6.2 1.3 1.3z"/></svg>' : (plat === "x" || plat === "twitter" ? '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="#fff" d="M4 4l7.2 9.3L4.4 20h2.1l5.6-5.6L16.4 20H20l-7.5-9.7L18.9 4h-2.1l-5.1 5.2L8 4z"/></svg>' : '<span class="card-logo-icon">' + (ICON[plat] || ICON.link) + '</span>'));
      if (isTg || (plat !== "x" && plat !== "twitter")) {
        return '<a href="' + esc(safeUrl(c.url)) + '"' + EXT + ' class="discord-invite">' +
          '<div class="discord-invite-left' + (isTg ? ' tg' : '') + '">' + logo + '</div>' +
          '<div class="discord-invite-middle"><span class="discord-server-name">' + esc(c.title || "") + '</span>' +
          '<span class="discord-server-stats"><span class="discord-online-dot"></span><span>' + esc(c.subtitle || "") + '</span></span></div>' +
          '<div class="discord-invite-right"><span class="discord-join-btn' + (isTg ? '' : ' alt') + '">' + esc(c.buttonText || "Open") + '</span></div></a>';
      }
      return '<a href="' + esc(safeUrl(c.url)) + '"' + EXT + ' class="twitter-card">' +
        '<div class="twitter-card-left">' + logo + '</div>' +
        '<div class="twitter-card-middle"><span class="twitter-name">' + esc(c.title || "") + ' ' + (c.verified === false ? '' : VERIFIED) + '</span>' +
        '<span class="twitter-handle">' + esc(c.subtitle || "") + '</span></div>' +
        '<div class="twitter-card-right"><span class="twitter-follow-btn">' + esc(c.buttonText || "Follow") + '</span></div></a>';
    }).join("");

    // action links (icon row)
    const al = $(".contact-me .contact-links");
    if (al && Array.isArray(DATA.actionLinks)) {
      const copy = $("#copyHandle"); const copyWrap = copy ? copy.parentElement.outerHTML : "";
      al.innerHTML = DATA.actionLinks.map(l => '<div class="tooltip-wrapper"><a href="' + esc(safeUrl(l.url)) + '"' + EXT + ' class="contact-link-btn" aria-label="' + esc(l.label || "") + '"><span class="contact-link-icon">' + iconFor(l) + '</span></a><span class="tooltip-bubble tooltip-top">' + esc(l.label || "") + '</span></div>').join("") + copyWrap;
    }

    // titles
    const titleFor = { "#topics": titles.topics, "#collabs": titles.collabs, "#posts": titles.topPosts, "#projects": titles.projects, "#formats": titles.collabFormats, "#analytics": titles.analytics };
    Object.entries(titleFor).forEach(([sec, t]) => { const h = $(sec + " .card-title"); if (h && t != null) { const corners = $$(".corner", h).map(c => c.outerHTML).join(""); h.innerHTML = corners + esc(t); } });

    // partnerships timeline
    const tl = $(".exp-timeline-container");
    if (tl && Array.isArray(DATA.partnerships)) {
      tl.innerHTML = '<div class="exp-timeline-line"></div>' + DATA.partnerships.map(p => {
        const active = !!p.active;
        const logo = p.logo ? '<img class="exp-logo-img" src="' + esc(p.logo) + '" alt="" loading="lazy">' : esc(String(p.name || "?").trim().charAt(0).toUpperCase());
        const details = arr(p.details).filter(Boolean);
        return '<div class="exp-timeline-item"><div class="exp-timeline-dot ' + (active ? 'present' : 'past') + '"></div><div class="exp-card"><div class="exp-header"><div class="exp-header-left">' +
          '<div class="exp-logo' + (p.logo ? '' : ' logo-letter') + '">' + logo + '</div><div class="exp-company-info"><div class="exp-company-row"><span class="exp-company-name">' + esc(p.name || "") + '</span><div class="exp-company-icons">' +
          (p.url ? '<a href="' + esc(safeUrl(p.url)) + '"' + EXT + ' class="exp-company-link" aria-label="Open ' + esc(p.name || "") + '"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></a>' : '') +
          (p.badge ? '<span class="exp-status-badge ' + (active ? 'present' : 'past') + '"><span class="exp-status-dot ' + (active ? 'present' : 'past') + '">●</span> ' + esc(p.badge) + '</span>' : '') +
          '</div></div><div class="exp-role-text">' + esc(p.role || "") + '</div></div></div>' +
          '<div class="exp-header-right"><div class="exp-meta"><span>' + esc(p.period || "") + '</span></div>' +
          (details.length ? '<button class="exp-expand-btn" aria-label="Toggle details" aria-expanded="false"><svg class="exp-expand-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>' : '') +
          '</div></div>' + (details.length ? '<div class="exp-details"><ul class="exp-bullets">' + details.map(d => '<li>' + esc(d) + '</li>').join("") + '</ul></div>' : '') + '</div></div>';
      }).join("");
    }

    // projects more link
    const more = $(".view-all-btn");
    if (more) { if (DATA.projectsMoreUrl) more.href = safeUrl(DATA.projectsMoreUrl); const sp = $("span", more); if (sp && DATA.projectsMoreText != null) sp.textContent = DATA.projectsMoreText; if (!DATA.projectsMoreUrl) more.parentElement.style.display = "none"; }

    // collab formats intro + cta
    const intro = $(".uses-section-content > span"); if (intro && DATA.collabIntro != null) intro.textContent = DATA.collabIntro;
    const cta = $(".uses-section-link"); if (cta) { if (DATA.collabCtaUrl) cta.href = safeUrl(DATA.collabCtaUrl); const sp = $("span", cta); if (sp && DATA.collabCtaText != null) sp.textContent = DATA.collabCtaText; if (!DATA.collabCtaText) cta.style.display = "none"; }

    // analytics stats
    const as = $(".analytics-stats");
    if (as && Array.isArray(DATA.analyticsStats)) as.innerHTML = DATA.analyticsStats.map(s => {
      const raw = String(s.value == null ? "" : s.value); const num = raw.replace(/,/g, "");
      const countable = /^\d+$/.test(num);
      return '<div class="analytics-stat-card"><span class="analytics-stat-label">' + esc(s.label || "") + '</span><span class="analytics-stat-value"' + (countable ? ' data-count="' + num + '"' : '') + '>' + esc(raw) + '</span><span class="analytics-stat-change analytics-stat-change-neutral">' + esc(s.sublabel || "") + '</span></div>';
    }).join("");

    // connect
    setText(".contact-me-title", DATA.connectTitle);
    setText(".contact-me-description", DATA.connectDescription);
    const cn = $("#connect .contact-links");
    if (cn && Array.isArray(DATA.connectLinks)) cn.innerHTML = DATA.connectLinks.map(l => '<a href="' + esc(safeUrl(l.url)) + '"' + EXT + ' class="contact-link-btn"><span class="contact-link-icon">' + iconFor(l) + '</span>' + esc(l.label || "") + '</a>').join("");

    // footer
    const f = Object.assign({}, FALLBACK_DATA.footer, DATA.footer || {});
    setText(".footer-quote", f.quote);
    const fm = $(".footer-made"); if (fm) fm.innerHTML = 'Made by <a href="' + esc(safeUrl(f.creditUrl || "#")) + '"' + EXT + '>' + esc(f.creditText || "") + '</a>';
    setText(".footer-copyright", f.copyright);

    // top bar: nav labels + GitHub button
    const NB = DATA.navbar || {};
    $$(".navbar-link").forEach(a => { const v = NB[a.dataset.nav]; if (v != null && String(v).trim() !== "") a.textContent = v; });
    const ghBtn = $(".navbar-star");
    if (ghBtn) {
      if (NB.githubUrl) ghBtn.href = safeUrl(NB.githubUrl);
      const gs = $("span", ghBtn); if (gs && NB.githubText != null && String(NB.githubText).trim() !== "") gs.textContent = NB.githubText;
      const gtb = ghBtn.parentElement && $(".tooltip-bubble", ghBtn.parentElement);
      if (gtb && NB.githubTooltip != null) { gtb.textContent = NB.githubTooltip; gtb.style.display = NB.githubTooltip ? "" : "none"; }
    }
    // DM button tooltip
    if (dm && profile.dmTooltip != null) { const dtb = dm.parentElement && $(".tooltip-bubble", dm.parentElement); if (dtb) { dtb.textContent = profile.dmTooltip; dtb.style.display = profile.dmTooltip ? "" : "none"; } }
    // audience card headings + source label
    const AU = DATA.audience || {};
    const aheads = $$(".audience-head");
    [[aheads[0], AU.countriesTitle], [aheads[1], AU.agesTitle]].forEach(([h, t]) => { if (!h) return; const sp = $("span", h); if (sp && t != null) sp.textContent = t; const src = $(".src", h); if (src && AU.source != null) { src.textContent = AU.source; src.style.display = AU.source ? "" : "none"; } });
    // chart code label
    const CH = DATA.chart || {};
    if (CH.label != null) setText(".analytics-chart-codelabel", CH.label);
    // browser tab title + meta description
    const SEO = DATA.seo || {};
    if (SEO.title) document.title = SEO.title;
    if (SEO.description != null && SEO.description !== "") { const md = $('meta[name="description"]'); if (md) md.setAttribute("content", SEO.description); }

    // section visibility
    hide(".about-me-content", sectionFlags.bio === false);
    hide(".community-links", sectionFlags.socialCards === false);
    hide("#topics", sectionFlags.topics === false);
    hide(".exp-timeline-container", sectionFlags.collabsTimeline === false);
    hide("#calendar", sectionFlags.githubCalendar === false);
    hide("#collabs", sectionFlags.collabsTimeline === false && sectionFlags.githubCalendar === false);
    hide("#posts", sectionFlags.topPosts === false);
    hide("#projects", sectionFlags.projects === false);
    hide("#formats", sectionFlags.collabFormats === false);
    hide(".analytics-stats", sectionFlags.analytics === false);
    hide("#liveVisits", sectionFlags.analytics === false || sectionFlags.traffic === false);
    hide(".analytics-chart-card", sectionFlags.analytics === false);
    hide(".audience-grid", sectionFlags.audience === false);
    hide("#analytics", sectionFlags.analytics === false && sectionFlags.audience === false);
    hide("#connect", sectionFlags.connect === false);
    hide(".footer", sectionFlags.footer === false);
    hide("#bg-dots", sectionFlags.bgDots === false);
    // nav links pointing at hidden sections
    $$(".navbar-link").forEach(a => { const t = document.getElementById(a.dataset.nav); if (t && t.style.display === "none") a.style.display = "none"; });
  })();

  /* clock (visitor's local time, like the reference) */
  function tickClock() {
    const d = new Date();
    let h = d.getHours(); const ampm = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
    $("#clockTime").textContent = pad(h) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
    $("#clockAmpm").textContent = ampm;
    $("#footerClock").textContent = pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }
  tickClock(); setInterval(tickClock, 1000);

  /* QR toggle on avatar */
  const qrBtn = $("#qrToggle"), avatarBox = $(".hero-section-avatar"), avatarImg = $("#avatarImg");
  qrBtn.addEventListener("click", e => {
    e.stopPropagation();
    const on = qrBtn.getAttribute("aria-pressed") !== "true";
    qrBtn.setAttribute("aria-pressed", String(on));
    qrBtn.setAttribute("aria-label", on ? "Show profile photo" : "Show QR code for " + (profile.handle || "") + " on X");
    avatarImg.style.opacity = "0";
    setTimeout(() => {
      avatarImg.src = on ? (profile.qrUrl || "assets/qr-x.png") : (profile.avatarUrl || "assets/avatar.jpg");
      avatarImg.alt = on ? "QR code linking to " + (profile.handle || "") + " on X" : (profile.name || "") + "'s profile photo";
      avatarBox.classList.toggle("qr", on);
      avatarImg.style.opacity = "1";
    }, 150);
  });

  /* copy handle */
  const toast = $("#toast"); let toastT;
  $("#copyHandle").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(profile.handle || ""); }
    catch { const ta = document.createElement("textarea"); ta.value = profile.handle || ""; ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch {} ta.remove(); }
    toast.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("show"), 1600);
  });

  /* marquees */
  const sparkle = c => '<svg viewBox="0 0 24 24" fill="' + c + '" aria-hidden="true"><path d="M12 2.5c.6 4.6 2.9 6.9 7.5 7.5-4.6.6-6.9 2.9-7.5 7.5-.6-4.6-2.9-6.9-7.5-7.5 4.6-.6 6.9-2.9 7.5-7.5z"/></svg>';
  function fillMarquee(sel, items, withIcon) {
    const one = items.map(([n, c]) => '<div class="skill-pill">' + (withIcon ? '<span class="skill-icon">' + sparkle(c) + '</span>' : '') + '<span class="skill-name">' + esc(n) + '</span></div>').join("");
    $(sel).innerHTML = one + one + one;
  }
  fillMarquee("#mq1", TOPICS_A, true);
  fillMarquee("#mq2", TOPICS_B, true);

  /* timeline expand */
  $$(".exp-expand-btn").forEach(btn => btn.addEventListener("click", () => {
    const card = btn.closest(".exp-card"), det = $(".exp-details", card), open = !det.classList.contains("expanded");
    det.classList.toggle("expanded", open);
    $(".exp-expand-icon", btn).classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  }));

  /* contribution calendar */
  (function calendar() {
    const start = new Date(GH_START + "T00:00:00Z");
    const cell = 12, gap = 3, step = cell + gap, top = 18, left = 0;
    const colors = ["#383838", "#606060", "#8c8c8c", "#bababa", "#ebebeb"];
    const n = GH_LEVELS.length;
    const weeks = Math.ceil((start.getUTCDay() + n) / 7);
    const W = left + weeks * step, H = top + 7 * step;
    let rects = "", months = "", lastMonth = -1;
    for (let i = 0; i < n; i++) {
      const d = new Date(start.getTime() + i * 86400000);
      const col = Math.floor((start.getUTCDay() + i) / 7), row = d.getUTCDay();
      const lvl = +GH_LEVELS[i] || 0;
      const iso = d.toISOString().slice(0, 10);
      rects += '<rect data-date="' + iso + '" x="' + (left + col * step) + '" y="' + (top + row * step) + '" width="' + cell + '" height="' + cell + '" rx="2" fill="' + colors[lvl] + '"' + (lvl > 0 ? ' class="active" style="--d:-' + ((i * 0.37) % 3.6).toFixed(2) + 's"' : '') + '><title>' + iso + ' · level ' + lvl + '</title></rect>';
      if (d.getUTCDate() <= 7 && d.getUTCMonth() !== lastMonth && row === start.getUTCDay() || (d.getUTCDate() === 1)) {
        if (d.getUTCMonth() !== lastMonth) { lastMonth = d.getUTCMonth(); months += '<text x="' + (left + col * step) + '" y="11">' + d.toLocaleString("en-US", { month: "short", timeZone: "UTC" }) + '</text>'; }
      }
    }
    const legend = colors.map(c => '<i style="background:' + c + '"></i>').join("");
    $("#calendar").innerHTML = '<div class="cal"><svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="GitHub contributions in the last year">' + months + rects + '</svg>' +
      '<div class="cal-footer"><div>' + esc(GH_TEXT) + '</div><div class="cal-legend"><span class="lbl">Less</span>' + legend + '<span class="lbl">More</span></div></div></div>';
  })();

  /* top posts */
  const X_LOGO = '<svg class="tweet-x" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M4 4l7.2 9.3L4.4 20h2.1l5.6-5.6L16.4 20H20l-7.5-9.7L18.9 4h-2.1l-5.1 5.2L8 4z"/></svg>';
  const VB = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M12 1.8l2.4 2 3.1-.4 1 3 2.8 1.5-1 3 1 3-2.8 1.5-1 3-3.1-.4-2.4 2-2.4-2-3.1.4-1-3L2.7 14l1-3-1-3 2.8-1.5 1-3 3.1.4z" fill="#1d9bf0"/><path d="m8.2 12.2 2.5 2.5 5-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const rankByViews = TOP.slice().sort((a, b) => b.views - a.views);
  const GH_ICON = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5A3.9 3.9 0 0 1 6.7 9c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1.1a9.6 9.6 0 0 1 5 0c1.9-1.4 2.8-1.1 2.8-1.1.6 1 .6 2.4.6 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"/></svg>';
  const LINK_ICON = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  let animatePosts = false;
  function renderPosts(sort) {
    const list = TOP.slice().sort((a, b) => sort === "bm" ? b.bm - a.bm : sort === "eng" ? b.eng - a.eng : b.views - a.views);
    $("#postList").innerHTML = list.map((p, i) => {
      const url = p.url || ("https://x.com/" + String(profile.handle || "").replace(/^@/, "") + "/status/" + p.id);
      return '<article class="project-card post-card' + (animatePosts ? ' swap' : '') + '" style="--i:' + (i * 0.06).toFixed(2) + 's">' +
        '<a class="banner" href="' + url + '" target="_blank" rel="noopener noreferrer" aria-label="Open post on X">' +
          '<div class="tweet"><div class="tweet-head"><img src="' + esc(profile.avatarUrl || "assets/avatar.jpg") + '" alt="" width="30" height="30" loading="lazy"><div class="tweet-who"><b>' + esc(profile.name || "") + ' ' + (profile.verified === false ? '' : VB) + '</b><span>' + esc(profile.handle || "") + '</span></div>' + X_LOGO + '</div>' +
          '<div class="tweet-text">' + esc(p.text) + '</div>' +
          '<div class="tweet-foot">' + p.date + ', 2026' + (p.pinned ? ' · Pinned' : '') + '</div></div>' +
          '<div class="stats-badge"><span class="stats-text">' + p.views.toLocaleString("en-US") + ' views</span></div>' +
          (p.pinned ? '<div class="sponsor-badge"><span class="sponsor-text">Pinned</span></div>' : '') +
        '</a>' +
        '<div class="project-details">' +
          '<div class="project-header-row"><div class="project-name"><span class="post-rank">#' + (i + 1) + '</span> <span class="post-views">' + p.views.toLocaleString("en-US") + '<small>views</small></span></div>' +
          '<div class="project-link-icons"><a class="project-pill" href="' + url + '" target="_blank" rel="noopener noreferrer">' + LINK_ICON + 'View on X</a></div></div>' +
          '<div class="project-desc">' + esc(p.text.split("\n")[0]) + '</div>' +
          '<span class="project-tech-label">Engagement:</span>' +
          '<div class="project-tech"><span>' + p.likes.toLocaleString("en-US") + ' likes</span><span>' + p.rp + ' reposts</span><span>' + p.bm.toLocaleString("en-US") + ' bookmarks</span><span>' + p.re + ' replies</span></div>' +
        '</div></article>';
    }).join("");
  }
  renderPosts("views");
  $$(".sort-tab").forEach(t => t.addEventListener("click", () => {
    $$(".sort-tab").forEach(x => { x.classList.toggle("active", x === t); x.setAttribute("aria-selected", String(x === t)); });
    animatePosts = !reduce;
    renderPosts(t.dataset.sort);
  }));

  /* projects */
  $("#projectList").innerHTML = PROJECTS.map(p =>
    '<article class="project-card">' +
      '<a class="banner" href="' + esc(p.live || p.gh || "#") + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + esc(p.name) + '">' + (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + ' screenshot" loading="lazy" width="1200" height="680">' : '<span class="banner-empty">' + esc(p.name) + '</span>') + (p.badge ? '<div class="stats-badge"><span class="stats-text">' + esc(p.badge) + '</span></div>' : '') + '</a>' +
      '<div class="project-details"><div class="project-header-row"><div class="project-name">' + esc(p.name) + '</div>' +
      '<div class="project-link-icons">' + (p.live ? '<a class="project-pill" href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer">' + LINK_ICON + esc(p.liveLabel) + '</a>' : '') + (p.gh ? '<a class="project-pill" href="' + esc(p.gh) + '" target="_blank" rel="noopener noreferrer">' + GH_ICON + 'GitHub</a>' : '') + '</div></div>' +
      '<div class="project-desc">' + esc(p.desc) + '</div>' +
      '<span class="project-tech-label">Highlights:</span><div class="project-tech">' + p.tags.map(t => '<span>' + esc(t) + '</span>').join("") + '</div></div>' +
    '</article>').join("");

  /* collab formats */
  $("#formatList").innerHTML = FORMATS.map(([n, t, d]) => '<div class="format"><div class="format-top"><span class="format-num">' + n + '</span><h3>' + esc(t) + '</h3></div><p>' + esc(d) + '</p></div>').join("");

  /* audience bars */
  function bars(sel, rows) {
    $(sel).innerHTML = rows.map(r => '<div class="bar-row"><span class="bl">' + r[0] + '</span><span class="bv">' + r[1] + '%</span><span class="bar-track"><i class="bar-fill" style="--w:' + r[1] + '%"></i></span></div>').join("");
  }
  bars("#countryBars", COUNTRIES);
  bars("#ageBars", AGES);

  /* count-up stats */
  const counters = $$("[data-count]");
  function countUp(el) {
    const target = +el.dataset.count; if (reduce) { el.textContent = target.toLocaleString("en-US"); return; }
    const t0 = performance.now(), dur = 1200;
    const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(target * e).toLocaleString("en-US"); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); } }), { threshold: .4 });
    counters.forEach(c => io.observe(c));
    const io2 = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { $$(".bar-fill", en.target).forEach(b => b.classList.add("on")); io2.unobserve(en.target); } }), { threshold: .3 });
    $$(".audience-card").forEach(c => io2.observe(c));
  } else { counters.forEach(countUp); $$(".bar-fill").forEach(b => b.classList.add("on")); }

  /* analytics chart: top 6 December posts by date */
  const chartEl = $("#chart");
  const byDate = TOP.slice().sort((a, b) => (+a.date.split(" ")[1]) - (+b.date.split(" ")[1]));
  let metric = "views", progress = reduce ? 1 : 0;
  const METRICS = { views: { label: "Views", color: "#14b8a6" }, eng: { label: "Engagement", color: "#f43f5e" }, bm: { label: "Bookmarks", color: "#f43f5e" } };
  function niceMax(v) { const p = Math.pow(10, Math.floor(Math.log10(v))); const n = v / p; const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 4 ? 4 : n <= 5 ? 5 : n <= 8 ? 8 : 10; return m * p; }
  const fmtAxis = v => v >= 1000 ? (v / 1000).toFixed(v % 1000 ? 1 : 0).replace(/\.0$/, "") + "K" : String(v);
  function drawChart() {
    const w = chartEl.clientWidth || 600, h = chartEl.clientHeight || 240;
    const padL = 38, padR = 12, padT = 10, padB = 26;
    const vals = byDate.map(p => p[metric]);
    const max = niceMax(Math.max(...vals) * 1.05);
    const X = i => padL + (w - padL - padR) * (i / (vals.length - 1));
    const Y = v => padT + (h - padT - padB) * (1 - (v / max) * progress);
    const col = METRICS[metric].color;
    let g = "";
    for (let k = 0; k <= 4; k++) {
      const v = max * k / 4, y = padT + (h - padT - padB) * (1 - k / 4);
      g += '<line x1="' + padL + '" x2="' + (w - padR) + '" y1="' + y + '" y2="' + y + '" stroke="#262626" stroke-dasharray="3 3"/>';
      g += '<text x="' + (padL - 8) + '" y="' + (y + 4) + '" text-anchor="end" fill="#777" font-size="11" font-family="Figtree, sans-serif">' + fmtAxis(v) + '</text>';
    }
    byDate.forEach((p, i) => { g += '<text x="' + X(i) + '" y="' + (h - 6) + '" text-anchor="middle" fill="#777" font-size="11" font-family="Figtree, sans-serif">' + p.date + '</text>'; });
    const pts = vals.map((v, i) => [X(i), Y(v)]);
    const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
    const base = padT + (h - padT - padB);
    const area = line + " L" + pts[pts.length - 1][0].toFixed(1) + " " + base + " L" + pts[0][0].toFixed(1) + " " + base + " Z";
    const gid = "grad_" + metric;
    g += '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".45"/><stop offset="1" stop-color="' + col + '" stop-opacity=".03"/></linearGradient></defs>';
    g += '<path d="' + area + '" fill="url(#' + gid + ')"/>';
    g += '<path d="' + line + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-dasharray="2 3" stroke-linecap="round"/>';
    pts.forEach((p, i) => { g += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" fill="#0b0d0e" stroke="' + col + '" stroke-width="2" data-i="' + i + '" class="chart-dot" style="--d:-' + (i * 0.35).toFixed(2) + 's;color:' + col + ';opacity:' + (progress >= 1 ? 1 : 0) + '"/>'; });
    chartEl.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' + g + '</svg><div class="chart-tip" id="chartTip"></div>';
    $$("circle", chartEl).forEach(c => {
      const show = () => { const i = +c.dataset.i, p = byDate[i], tip = $("#chartTip"); tip.textContent = p.date + " · " + p[metric].toLocaleString("en-US") + " " + METRICS[metric].label.toLowerCase(); tip.style.opacity = "1"; const r = chartEl.getBoundingClientRect(); tip.style.left = Math.min(r.width - 150, Math.max(0, +c.getAttribute("cx") - 40)) + "px"; tip.style.top = Math.max(0, +c.getAttribute("cy") - 34) + "px"; };
      c.addEventListener("mouseenter", show); c.addEventListener("click", show);
      c.addEventListener("mouseleave", () => { const t = $("#chartTip"); if (t) t.style.opacity = "0"; });
      c.style.cursor = "pointer";
    });
  }
  function legend() {
    $("#chartLegend").innerHTML = '<span class="analytics-legend-item"><i class="analytics-legend-dot" style="background:' + METRICS[metric].color + '"></i>' + esc(METRICS[metric].label) + ((DATA.chart && DATA.chart.legendText != null) ? (DATA.chart.legendText ? ' · ' + esc(DATA.chart.legendText) : '') : ' · top 6 posts, December') + '</span>';
  }
  function animateChart() {
    if (reduce) { progress = 1; drawChart(); return; }
    const t0 = performance.now();
    const step = now => { progress = Math.min(1, (now - t0) / 900); progress = 1 - Math.pow(1 - progress, 3); drawChart(); if (progress < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  legend(); drawChart();
  let chartSeen = false;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && !chartSeen) { chartSeen = true; animateChart(); } }), { threshold: .3 });
    io.observe(chartEl);
  } else animateChart();
  $$(".analytics-period-tab").forEach(t => t.addEventListener("click", () => {
    $$(".analytics-period-tab").forEach(x => { x.classList.toggle("analytics-period-tab-active", x === t); x.setAttribute("aria-selected", String(x === t)); });
    metric = t.dataset.metric; legend(); animateChart();
  }));
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(drawChart, 120); });

  /* nav active state on scroll */
  const navLinks = $$(".navbar-link");
  const sections = navLinks.map(a => document.getElementById(a.dataset.nav));
  function updateNav() {
    const y = scrollY + 120; let idx = 0;
    sections.forEach((s, i) => { if (s && s.offsetTop <= y) idx = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) idx = sections.length - 1;
    navLinks.forEach((a, i) => a.classList.toggle("navbar-link-active", i === idx));
  }
  addEventListener("scroll", updateNav, { passive: true }); updateNav();

  /* live visitors + page views (Supabase) */
  (function liveVisits() {
    const stats = $(".analytics-stats"); if (!stats) return;
    const box = document.createElement("div");
    box.className = "live-visits"; box.id = "liveVisits";
    const TR = DATA.traffic || {};
    const tv = (v, d) => esc(v != null && String(v).trim() !== "" ? v : d);
    box.innerHTML = '<div class="live-visits-head"><span class="live-badge"><i></i>' + tv(TR.badgeText, "LIVE") + '</span><span class="live-visits-title">' + tv(TR.title, "Website traffic") + '</span></div>' +
      '<div class="live-visits-grid"><div class="live-visit"><span class="live-visit-value" id="liveVisitors">–</span><span class="live-visit-label">' + tv(TR.visitorsLabel, "Live Visitors") + '</span></div>' +
      '<div class="live-visit"><span class="live-visit-value" id="liveViews">–</span><span class="live-visit-label">' + tv(TR.viewsLabel, "Live Page Views") + '</span></div></div>';
    stats.parentNode.insertBefore(box, stats);
    if (sectionFlags.analytics === false || sectionFlags.traffic === false) box.style.display = "none";
    const fmt = n => Number(n || 0).toLocaleString("en-US");
    const show = v => { if (!v) return; $("#liveVisitors").textContent = fmt(v.unique_visitors); $("#liveViews").textContent = fmt(v.total_views); };
    show(REMOTE_VISITS);
    if (DATA.__preview) return;
    let isNew = false;
    try { isNew = !localStorage.getItem("devameer_portfolio_visitor"); if (isNew) localStorage.setItem("devameer_portfolio_visitor", "1"); } catch (e) {}
    fetch(API + "?action=visit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ isNewVisitor: isNew }), cache: "no-store" })
      .then(r => r.ok ? r.json() : null).then(show).catch(() => {});
  })();

  /* live public GitHub info */
  (function liveGithub() {
    const cal = $("#calendar"); if (!cal || sectionFlags.githubCalendar === false) return;
    const user = encodeURIComponent((DATA.github && DATA.github.username) || "devameer0");
    const line = document.createElement("div");
    line.className = "gh-live"; line.id = "ghLive";
    line.innerHTML = '<span class="live-badge"><i></i>LIVE</span><span class="gh-live-text" id="ghLiveText">Checking GitHub…</span>';
    cal.appendChild(line);
    const ago = iso => {
      const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
      if (s < 3600) return Math.max(1, Math.round(s / 60)) + " min ago";
      if (s < 86400) return Math.round(s / 3600) + " h ago";
      const d = Math.round(s / 86400); return d + (d === 1 ? " day ago" : " days ago");
    };
    Promise.all([
      fetch("https://api.github.com/users/" + user, { cache: "no-store" }).then(r => r.ok ? r.json() : null).catch(() => null),
      fetch("https://api.github.com/users/" + user + "/events/public?per_page=10", { cache: "no-store" }).then(r => r.ok ? r.json() : null).catch(() => null)
    ]).then(([u, ev]) => {
      const parts = [];
      if (u && typeof u.public_repos === "number") parts.push(u.public_repos + " public repos");
      if (Array.isArray(ev) && ev.length) {
        const e = ev[0];
        parts.push("latest activity " + ago(e.created_at) + (e.repo && e.repo.name ? " · " + e.repo.name : ""));
      }
      $("#ghLiveText").textContent = parts.length ? parts.join(" · ") : "GitHub live data unavailable right now";
    });
  })();

  /* click spark burst (same behaviour as the reference: 12 sparks, radius 20, size 12, 500ms, ease-out, extra scale 1.2) */
  (function sparks() {
    const page = $("#page"), cv = $("#sparks"), ctx = cv.getContext("2d");
    const sparks = []; let running = false;
    const COUNT = 12, RADIUS = 20, SIZE = 12, DUR = 500, EXTRA = 1.2;
    function resize() { const r = page.getBoundingClientRect(); cv.width = Math.round(r.width); cv.height = Math.round(r.height); }
    resize(); new ResizeObserver(resize).observe(page);
    function frame(now) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i], t = (now - s.start) / DUR;
        if (t >= 1) { sparks.splice(i, 1); continue; }
        const e = t * (2 - t);
        const dist = e * RADIUS * EXTRA, len = SIZE * (1 - e);
        const x1 = s.x + dist * Math.cos(s.a), y1 = s.y + dist * Math.sin(s.a);
        const x2 = s.x + (dist + len) * Math.cos(s.a), y2 = s.y + (dist + len) * Math.sin(s.a);
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      if (sparks.length) requestAnimationFrame(frame); else { running = false; ctx.clearRect(0, 0, cv.width, cv.height); }
    }
    page.addEventListener("click", ev => {
      if (reduce) return;
      const r = cv.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, now = performance.now();
      for (let i = 0; i < COUNT; i++) sparks.push({ x, y, a: 2 * Math.PI * i / COUNT, start: now });
      if (!running) { running = true; requestAnimationFrame(frame); }
    });
  })();

  /* ===== v3: living background dots ===== */
  (function bgDots() {
    const cv = document.getElementById("bg-dots"); if (!cv) return;
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, dpr = 1, dots = [];
    const pointer = { x: -9999, y: -9999, active: false };
    const COLORS = [[236, 244, 255], [165, 225, 255], [96, 165, 250], [125, 211, 252]];
    function spawn(initial) {
      const mob = W < 700;
      const r = mob ? 1.1 + Math.random() * 1.5 : 0.8 + Math.random() * 1.4;
      const ang = Math.random() * Math.PI * 2;
      const sp = 0.12 + Math.random() * 0.28;
      return {
        x: Math.random() * W, y: Math.random() * H,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp,
        sp, head: ang, turn: (Math.random() - .5) * 0.01,
        turnT: 60 + Math.random() * 240,
        r, c: COLORS[Math.floor(Math.random() * COLORS.length * (Math.random() < .6 ? .5 : 1))],
        a: mob ? 0.55 + Math.random() * 0.45 : 0.3 + Math.random() * 0.6, tw: 0.6 + Math.random() * 1.2, ph: Math.random() * Math.PI * 2,
        depth: 0.4 + Math.random() * 0.6
      };
    }
    function resize() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = W < 700 ? 90 : 160;
      if (dots.length !== n) dots = Array.from({ length: n }, () => spawn(true));
      if (reduce) draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        const tw = 0.72 + 0.28 * Math.sin(t * d.tw + d.ph);
        const a = Math.min(W < 700 ? 1 : 0.9, d.a * tw);
        const [cr, cg, cb] = d.c;
        // soft glow halo for a firefly feel, kept tiny
        const g = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 3.2);
        g.addColorStop(0, "rgba(" + cr + "," + cg + "," + cb + "," + (a * (W < 700 ? 0.55 : 0.4)).toFixed(3) + ")");
        g.addColorStop(1, "rgba(" + cr + "," + cg + "," + cb + ",0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(" + cr + "," + cg + "," + cb + "," + a.toFixed(3) + ")";
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    let last = performance.now(); const t0 = last;
    function frame(now) {
      const dt = Math.min(3, (now - last) / 16.67); last = now;
      const t = (now - t0) / 1000;
      for (const d of dots) {
        // organic wander: slowly change heading with occasional new turns
        d.turnT -= dt;
        if (d.turnT <= 0) { d.turn = (Math.random() - .5) * 0.03; d.turnT = 60 + Math.random() * 240; }
        d.head += d.turn * dt + Math.sin(t * 0.7 + d.ph) * 0.004 * dt;
        const tx = Math.cos(d.head) * d.sp, ty = Math.sin(d.head) * d.sp;
        d.vx += (tx - d.vx) * 0.04 * dt; d.vy += (ty - d.vy) * 0.04 * dt;
        // gentle reaction to pointer / touch
        if (pointer.active) {
          const dx = d.x - pointer.x, dy = d.y - pointer.y, dist = Math.hypot(dx, dy);
          if (dist < 120 && dist > 0.1) { const f = (1 - dist / 120) * 0.35 * d.depth; d.vx += (dx / dist) * f * dt; d.vy += (dy / dist) * f * dt; }
        }
        const v = Math.hypot(d.vx, d.vy), maxV = 1.6;
        if (v > maxV) { d.vx *= maxV / v; d.vy *= maxV / v; }
        d.x += d.vx * dt; d.y += d.vy * dt;
        const m = 6;
        if (d.x < -m) d.x = W + m; else if (d.x > W + m) d.x = -m;
        if (d.y < -m) d.y = H + m; else if (d.y > H + m) d.y = -m;
      }
      draw(t);
      requestAnimationFrame(frame);
    }
    window.addEventListener("resize", resize);
    const setP = e => { const p = e.touches ? e.touches[0] : e; if (!p) return; pointer.x = p.clientX; pointer.y = p.clientY; pointer.active = true; };
    window.addEventListener("mousemove", setP, { passive: true });
    window.addEventListener("touchstart", setP, { passive: true });
    window.addEventListener("touchmove", setP, { passive: true });
    window.addEventListener("mouseleave", () => { pointer.active = false; });
    window.addEventListener("touchend", () => { pointer.active = false; }, { passive: true });
    resize();
    if (!reduce) requestAnimationFrame(frame);
    window.__bgDots = () => dots.length;
  })();

  /* ===== v3: scroll reveal (always ends visible) ===== */
  (function reveal() {
    const els = $$(".card-title, .project-card, .exp-timeline-container, .calendar-container, .uses-section-content, .analytics-stat-card, .analytics-chart-card, .audience-card, .contact-me-card, .community-links, .about-me-content, .marquee-container, .hero-section-profile, .footer-content");
    if (reduce || !("IntersectionObserver" in window)) return;
    els.forEach(el => el.classList.add("rv"));
    document.documentElement.classList.add("reveal-on");
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.05, rootMargin: "0px 0px -4% 0px" });
    els.forEach(el => io.observe(el));
    // safety nets: anything already scrolled past, and everything after a few seconds
    const sweep = () => els.forEach(el => { if (!el.classList.contains("in") && el.getBoundingClientRect().bottom < 0) el.classList.add("in"); });
    window.addEventListener("scroll", sweep, { passive: true });
    setTimeout(() => els.forEach(el => el.classList.add("in")), 6000);
  })();

  /* ===== v3: calendar wave ripple on hover/tap ===== */
  (function calWave() {
    const cal = $(".cal svg"); if (!cal || reduce) return;
    const ripple = target => {
      const rects = $$("rect[data-date]", cal);
      const cx = +target.getAttribute("x"), cy = +target.getAttribute("y");
      rects.forEach(r => {
        const d = Math.hypot(+r.getAttribute("x") - cx, +r.getAttribute("y") - cy);
        r.classList.remove("wave");
        setTimeout(() => { r.classList.add("wave"); setTimeout(() => r.classList.remove("wave"), 950); }, d * 4);
      });
    };
    let lastRipple = 0;
    cal.addEventListener("pointerover", e => { const t = e.target; if (t.matches && t.matches("rect[data-date]") && Date.now() - lastRipple > 900) { lastRipple = Date.now(); ripple(t); } });
    cal.addEventListener("click", e => { const t = e.target; if (t.matches && t.matches("rect[data-date]")) ripple(t); });
  })();

  /* ===== v3: tap toggles colour on project screenshots (touch devices) ===== */
  $$("#projectList .project-card").forEach(card => {
    const banner = $(".banner", card);
    if (!banner) return;
    banner.addEventListener("click", e => {
      if (matchMedia("(hover: none)").matches && !card.classList.contains("tapped")) { e.preventDefault(); card.classList.add("tapped"); }
    });
  });
})();
