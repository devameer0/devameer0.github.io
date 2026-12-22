(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, "0");
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  // Real public posts from @devameer0 (X API, Dec 2026), ranked by views.
  const TOP = [
    { id: "2131633529704362298", date: "Dec 12", views: 144129, likes: 1055, rp: 124, bm: 1543, re: 78, pinned: true,
      text: "free uncensored ai tools\n\n1. shannon ai\n2. piwi ai\n3. ponki\n\nsave this and thank me later" },
    { id: "2128353541316075949", date: "Dec 3", views: 107576, likes: 1190, rp: 206, bm: 1340, re: 87,
      text: "10 UNCENSORED AI MODELS YOU CAN ACCESS VIA API\nNo local setup needed. Some are free.\n\nCompare API providers, pricing, and find the cheapest option. save this rn. you will need it" },
    { id: "2129546394956693620", date: "Dec 6", views: 32481, likes: 418, rp: 39, bm: 367, re: 61,
      text: "FREE ACCESS TO MULTIPLE POWERFUL AI MODELS\nInfinall AI gives you access to:\n- Claude Opus 5.5\n- Claude Sonnet 5.5\n- Fable 5.2\n- GPT-6.2 Astra\n- GPT-6.2 Sol\nUnlimited usage shown on the free plan thank me later!" },
    { id: "2130906898866098339", date: "Dec 10", views: 27508, likes: 238, rp: 26, bm: 208, re: 70,
      text: "uncensored AI with 300+ models is crazy\n\nsave this for later" },
    { id: "2128025364098162814", date: "Dec 2", views: 17711, likes: 210, rp: 20, bm: 159, re: 66,
      text: "fu*cking free ai video generator with sound\n\nno account. no watermark. save it" },
    { id: "2133453884248948786", date: "Dec 17", views: 15779, likes: 194, rp: 24, bm: 138, re: 71,
      text: "3 FREE UNCENSORED AI CHAT TOOLS\n\nNo email, No login,\nJust open and start chatting\nSave it rn" }
  ];
  TOP.forEach(p => { p.eng = p.likes + p.rp + p.bm + p.re; });

  const COUNTRIES = [["Nigeria", 28], ["United States", 25], ["Indonesia", 10], ["India", 9], ["Japan", 4], ["Other", 24]];
  const AGES = [["25–34", 48], ["18–24", 27.6], ["35–44", 14.3], ["45–54", 4.1], ["13–17", 2], ["55+", 4]];

  const PROJECTS = [
    { name: "Freeline", img: "assets/projects/freeline.webp", badge: "80 free AI tools",
      desc: "A free AI tools finder with 80 tools, sorted by what they make.",
      live: "https://freeline-ai.github.io/", liveLabel: "Live", gh: "https://github.com/freeline-ai/freeline-ai.github.io",
      tags: ["Free AI tools", "Web app", "GitHub Pages"] },
    { name: "StackLeak", img: "assets/projects/stackleak.webp", badge: "Tech-stack & leak scanner",
      desc: "A real-time website tech-stack and leak scanner.",
      live: "https://screen-walkthrough.onrender.com", liveLabel: "Live", gh: "https://github.com/devameer0/screen-walkthrough-web",
      tags: ["Website scanner", "Real-time", "Render"] },
    { name: "VoiceForce", img: "assets/projects/voiceforce.webp", badge: "Android · v1.0.0 APK",
      desc: "A hands-free Android voice controller that works in English and Hausa.",
      live: "https://github.com/devameer0/voiceforce-android/releases/tag/v1.0.0", liveLabel: "APK", gh: "https://github.com/devameer0/voiceforce-android",
      tags: ["Android", "Voice control", "English & Hausa"] },
    { name: "X Reputation", img: "assets/projects/xreputation.webp", badge: "Account reputation report",
      desc: "Type an X username and get a reputation report with score, trend and follower quality.",
      live: "https://devameer0.github.io/x-reputation/", liveLabel: "Live", gh: "https://github.com/devameer0/x-reputation",
      tags: ["X accounts", "Reputation score", "GitHub Pages"] }
  ];

  const FORMATS = [
    ["01", "Sponsored X Posts", "A post about your product, written in my own voice so it reads like the posts my audience already saves and shares."],
    ["02", "Product Demo & Walkthrough Videos", "Screen-recorded walkthroughs that show your tool working, step by step, so people can see it before they try it."],
    ["03", "AI Tool Launch Threads", "List-style posts and threads that put a new AI tool in front of people looking for their next tool to try."],
    ["04", "Creator Campaigns", "Longer pushes across several posts, quotes or reposts for launches, campaigns and community growth."]
  ];

  const TOPICS_A = [["Free AI tools", "#22c55e"], ["AI models & releases", "#60a5fa"], ["AI video & image tools", "#f472b6"], ["Coding agents & APIs", "#f59e0b"], ["Design resources", "#a78bfa"], ["Creator campaigns", "#2dd4bf"]];
  const TOPICS_B = [["Sponsored X Posts", "#e5e5e5"], ["Product Walkthroughs", "#e5e5e5"], ["AI Tool Launch Threads", "#e5e5e5"], ["Creator Campaigns", "#e5e5e5"], ["Web Tools", "#e5e5e5"], ["Android Apps", "#e5e5e5"], ["YouTube Shorts", "#e5e5e5"]];

  // Public GitHub contribution levels for devameer0 (github.com/users/devameer0/contributions), Dec 21 2025 - Dec 22 2026.
  const GH_LEVELS = "0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001000004000004000020000000000000004040000000000000000000000000041";
  const GH_START = "2025-12-21";
  const GH_TOTAL = 100;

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
    qrBtn.setAttribute("aria-label", on ? "Show profile photo" : "Show QR code for @devameer0 on X");
    avatarImg.style.opacity = "0";
    setTimeout(() => {
      avatarImg.src = on ? "assets/qr-x.png" : "assets/avatar.jpg";
      avatarImg.alt = on ? "QR code linking to @devameer0 on X" : "Devameer's profile photo";
      avatarBox.classList.toggle("qr", on);
      avatarImg.style.opacity = "1";
    }, 150);
  });

  /* copy handle */
  const toast = $("#toast"); let toastT;
  $("#copyHandle").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("@devameer0"); }
    catch { const ta = document.createElement("textarea"); ta.value = "@devameer0"; ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch {} ta.remove(); }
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
      rects += '<rect data-date="' + iso + '" x="' + (left + col * step) + '" y="' + (top + row * step) + '" width="' + cell + '" height="' + cell + '" rx="2" fill="' + colors[lvl] + '"><title>' + iso + ' · level ' + lvl + '</title></rect>';
      if (d.getUTCDate() <= 7 && d.getUTCMonth() !== lastMonth && row === start.getUTCDay() || (d.getUTCDate() === 1)) {
        if (d.getUTCMonth() !== lastMonth) { lastMonth = d.getUTCMonth(); months += '<text x="' + (left + col * step) + '" y="11">' + d.toLocaleString("en-US", { month: "short", timeZone: "UTC" }) + '</text>'; }
      }
    }
    const legend = colors.map(c => '<i style="background:' + c + '"></i>').join("");
    $("#calendar").innerHTML = '<div class="cal"><svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="GitHub contributions in the last year">' + months + rects + '</svg>' +
      '<div class="cal-footer"><div>' + GH_TOTAL + ' contributions in the last year</div><div class="cal-legend"><span class="lbl">Less</span>' + legend + '<span class="lbl">More</span></div></div></div>';
  })();

  /* top posts */
  const X_LOGO = '<svg class="tweet-x" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="currentColor" d="M4 4l7.2 9.3L4.4 20h2.1l5.6-5.6L16.4 20H20l-7.5-9.7L18.9 4h-2.1l-5.1 5.2L8 4z"/></svg>';
  const VB = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M12 1.8l2.4 2 3.1-.4 1 3 2.8 1.5-1 3 1 3-2.8 1.5-1 3-3.1-.4-2.4 2-2.4-2-3.1.4-1-3L2.7 14l1-3-1-3 2.8-1.5 1-3 3.1.4z" fill="#1d9bf0"/><path d="m8.2 12.2 2.5 2.5 5-5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const rankByViews = TOP.slice().sort((a, b) => b.views - a.views);
  const GH_ICON = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5A3.9 3.9 0 0 1 6.7 9c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1.1a9.6 9.6 0 0 1 5 0c1.9-1.4 2.8-1.1 2.8-1.1.6 1 .6 2.4.6 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"/></svg>';
  const LINK_ICON = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
  function renderPosts(sort) {
    const list = TOP.slice().sort((a, b) => sort === "bm" ? b.bm - a.bm : sort === "eng" ? b.eng - a.eng : b.views - a.views);
    $("#postList").innerHTML = list.map((p, i) => {
      const url = "https://x.com/devameer0/status/" + p.id;
      return '<article class="project-card post-card">' +
        '<a class="banner" href="' + url + '" target="_blank" rel="noopener noreferrer" aria-label="Open post on X">' +
          '<div class="tweet"><div class="tweet-head"><img src="assets/avatar.jpg" alt="" width="30" height="30" loading="lazy"><div class="tweet-who"><b>Devameer ' + VB + '</b><span>@devameer0</span></div>' + X_LOGO + '</div>' +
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
    renderPosts(t.dataset.sort);
  }));

  /* projects */
  $("#projectList").innerHTML = PROJECTS.map(p =>
    '<article class="project-card">' +
      '<a class="banner" href="' + p.live + '" target="_blank" rel="noopener noreferrer" aria-label="Open ' + esc(p.name) + '"><img src="' + p.img + '" alt="' + esc(p.name) + ' screenshot" loading="lazy" width="1200" height="680"><div class="stats-badge"><span class="stats-text">' + esc(p.badge) + '</span></div></a>' +
      '<div class="project-details"><div class="project-header-row"><div class="project-name">' + esc(p.name) + '</div>' +
      '<div class="project-link-icons"><a class="project-pill" href="' + p.live + '" target="_blank" rel="noopener noreferrer">' + LINK_ICON + p.liveLabel + '</a><a class="project-pill" href="' + p.gh + '" target="_blank" rel="noopener noreferrer">' + GH_ICON + 'GitHub</a></div></div>' +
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
    pts.forEach((p, i) => { g += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.5" fill="#0b0d0e" stroke="' + col + '" stroke-width="2" data-i="' + i + '"/>'; });
    chartEl.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none">' + g + '</svg><div class="chart-tip" id="chartTip"></div>';
    $$("circle", chartEl).forEach(c => {
      const show = () => { const i = +c.dataset.i, p = byDate[i], tip = $("#chartTip"); tip.textContent = p.date + " · " + p[metric].toLocaleString("en-US") + " " + METRICS[metric].label.toLowerCase(); tip.style.opacity = "1"; const r = chartEl.getBoundingClientRect(); tip.style.left = Math.min(r.width - 150, Math.max(0, +c.getAttribute("cx") - 40)) + "px"; tip.style.top = Math.max(0, +c.getAttribute("cy") - 34) + "px"; };
      c.addEventListener("mouseenter", show); c.addEventListener("click", show);
      c.addEventListener("mouseleave", () => { const t = $("#chartTip"); if (t) t.style.opacity = "0"; });
      c.style.cursor = "pointer";
    });
  }
  function legend() {
    $("#chartLegend").innerHTML = '<span class="analytics-legend-item"><i class="analytics-legend-dot" style="background:' + METRICS[metric].color + '"></i>' + METRICS[metric].label + ' · top 6 posts, December</span>';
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
})();
