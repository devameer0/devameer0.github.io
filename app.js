(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const pad = n => String(n).padStart(2, "0");
  const ICONS = {
    search: '<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8.5 11h5M11 8.5v5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" opacity=".7"/></svg>',
    layers: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M12 3 21 7.5 12 12 3 7.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 12l9 4.5L21 12M3 16.5 12 21l9-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    mic: '<svg viewBox="0 0 24 24" width="24" height="24"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    film: '<svg viewBox="0 0 24 24" width="24" height="24"><rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4" stroke="currentColor" stroke-width="1.5"/><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor"/></svg>',
    ghost: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M5 20V11a7 7 0 0 1 14 0v9l-2.3-1.8L14.3 20l-2.3-1.8L9.7 20l-2.4-1.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="9.5" cy="11" r="1.1" fill="currentColor"/><circle cx="14.5" cy="11" r="1.1" fill="currentColor"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M4 20h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6.5 16v-4M11 16V7M15.5 16v-6M20 16V4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" transform="translate(-1.5 0)"/></svg>',
    poster: '<svg viewBox="0 0 24 24" width="24" height="24"><rect x="5" y="3" width="14" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 8h7M8.5 11.5h4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="14.5" cy="16" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  };

  const GH = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5A3.9 3.9 0 0 1 6.7 9c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1.1a9.6 9.6 0 0 1 5 0c1.9-1.4 2.8-1.1 2.8-1.1.6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.9c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"/></svg>';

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

  const BUILDS = [
    { name: "Freeline", icon: '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      desc: "A free AI tools finder with 80 tools, sorted by what they make.", live: "https://freeline-ai.github.io/", gh: "https://github.com/freeline-ai/freeline-ai.github.io" },
    { name: "StackLeak", icon: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3 21 7.5 12 12 3 7.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 12l9 4.5L21 12M3 16.5 12 21l9-4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
      desc: "A real-time website tech-stack and leak scanner.", live: "https://screen-walkthrough.onrender.com", gh: "https://github.com/devameer0/screen-walkthrough-web" },
    { name: "VoiceForce", icon: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="9" y="3" width="6" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
      desc: "A hands-free Android voice controller that works in English and Hausa.", live: "https://github.com/devameer0/voiceforce-android/releases/tag/v1.0.0", liveLabel: "APK", gh: "https://github.com/devameer0/voiceforce-android" },
    { name: "X Reputation", icon: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 20h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M5 16v-4M9.5 16V7M14 16v-6M18.5 16V4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      desc: "Type an X username and get a reputation report with score, trend and follower quality.", live: "https://devameer0.github.io/x-reputation/", gh: "https://github.com/devameer0/x-reputation" }
  ];

  /* live clock */
  const clock = $("#clock");
  function lagos() {
    try {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).formatToParts(new Date());
      const g = t => parts.find(p => p.type === t).value;
      return { h: +g("hour") % 24, m: g("minute"), s: g("second") };
    } catch (e) { const d = new Date(); return { h: d.getHours(), m: pad(d.getMinutes()), s: pad(d.getSeconds()) }; }
  }
  function tick() {
    const t = lagos();
    clock.textContent = pad(t.h) + ":" + t.m + ":" + t.s;
    const part = t.h < 5 ? "night" : t.h < 12 ? "morning" : t.h < 17 ? "afternoon" : "evening";
  }
  tick(); setInterval(tick, 1000);

  /* count up */
  document.querySelectorAll("[data-count]").forEach((el, i) => {
    const target = +el.dataset.count, f = el.dataset.fmt;
    const show = v => f === "k1" ? (v / 1000).toFixed(1) + "K" : f === "k0" ? Math.round(v / 1000) + "K" : v.toLocaleString("en-US");
    const done = () => { el.textContent = f === "k1" ? (target / 1000).toFixed(1) + "K" : f === "k0" ? (target / 1000).toFixed(target >= 100000 ? 0 : 1).replace(/\.0$/, "") + "K" : target.toLocaleString("en-US"); };
    if (reduce) { done(); return; }
    const dur = 1500, start = performance.now() + 300 + i * 140;
    (function step(now) {
      const p = Math.min(1, Math.max(0, (now - start) / dur));
      const v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) { el.textContent = f === "comma" ? v.toLocaleString("en-US") : show(v); requestAnimationFrame(step); }
      else done();
    })(performance.now());
  });

  /* copy */
  const toast = $("#toast"); let toastT;
  $("#copyHandle").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("@devameer0"); }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = "@devameer0"; ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (_) {} ta.remove();
    }
    toast.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("show"), 2200);
  });

  /* marquee */
  const names = ["AI & Tech Creator", "Sponsored X Posts", "Product Walkthroughs", "AI Tool Launch Threads", "Creator Campaigns", "Free AI Tools", "Model News"];
  const mq = names.map(n => "<span>" + n + "</span>").join("");
  $("#marquee").innerHTML = mq + mq + mq + mq;

  /* audience bars */
  function bars(sel, rows, suffix) {
    $(sel).innerHTML = rows.map(r => '<div class="bar-row"><span class="bl">' + r[0] + '</span><span class="bv">' + r[1] + suffix + '</span><span class="bar-track"><i class="bar-fill" style="--w:' + r[1] + '%"></i></span></div>').join("");
  }
  bars("#countryBars", COUNTRIES, "%");
  bars("#ageBars", AGES, "%");

  /* top posts */
  const fmtK = n => n >= 1000 ? (n / 1000).toFixed(n >= 100000 ? 1 : 1).replace(/\\.0$/, "") + "K" : String(n);
  const rankByViews = TOP.slice().sort((a, b) => b.views - a.views);
  function renderTop(sort) {
    const list = TOP.slice().sort((a, b) => sort === "bm" ? b.bm - a.bm : sort === "eng" ? b.eng - a.eng : b.views - a.views);
    $("#topPosts").innerHTML = list.map((p, i) => {
      const rank = rankByViews.indexOf(p) + 1;
      return '<a class="tp glow' + (i === 0 ? " feature" : "") + '" style="animation-delay:' + (i * 60) + 'ms" href="https://x.com/devameer0/status/' + p.id + '" target="_blank" rel="noopener">' +
        '<div class="tp-top"><span class="tp-rank">#' + rank + (p.pinned ? " · Pinned" : "") + '</span><span class="tp-date">' + p.date + "</span></div>" +
        '<div class="tp-views"><b>' + p.views.toLocaleString("en-US") + '</b><span>Views</span></div>' +
        '<p class="tp-text">' + p.text.replace(/</g, "&lt;") + "</p>" +
        '<div class="tp-stats"><div><b>' + p.likes.toLocaleString("en-US") + '</b><span>Likes</span></div><div><b>' + p.rp + '</b><span>Reposts</span></div><div><b>' + p.bm.toLocaleString("en-US") + '</b><span>Bookmarks</span></div><div><b>' + p.re + '</b><span>Replies</span></div></div>' +
        '<span class="tp-open">Open on X ↗</span></a>';
    }).join("");
  }
  renderTop("views");
  $("#sorts").addEventListener("click", e => {
    const b = e.target.closest(".pill"); if (!b) return;
    document.querySelectorAll("#sorts .pill").forEach(p => { const on = p === b; p.classList.toggle("on", on); p.setAttribute("aria-selected", on); });
    renderTop(b.dataset.s);
  });

  /* builds */
  $("#builds-grid").innerHTML = BUILDS.map(p => {
    const links = [];
    if (p.live) links.push('<a class="lp lp-live" href="' + p.live + '" target="_blank" rel="noopener">' + (p.liveLabel || "Live") + " ↗</a>");
    if (p.gh) links.push('<a class="lp lp-gh" href="' + p.gh + '" target="_blank" rel="noopener">' + GH + "GitHub</a>");
    return '<article class="build glow"><div class="c-ico">' + p.icon + "</div><h3>" + p.name + "</h3><p>" + p.desc + '</p><div class="c-links">' + links.join("") + "</div></article>";
  }).join("");

  /* pointer glow */
  document.addEventListener("pointermove", e => {
    const el = e.target.closest && e.target.closest(".glow");
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (e.clientX - r.left) + "px");
    el.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(s => io.observe(s));

  /* background dots */
  const cv = $("#bg"), ctx = cv.getContext("2d");
  let W = 0, H = 0, dots = [];
  const palette = [[56, 189, 248], [79, 140, 255], [34, 229, 197], [139, 92, 246], [170, 190, 255]];
  const pointer = { x: -9999, y: -9999 };
  function sprite(c) {
    const s = document.createElement("canvas"); s.width = s.height = 64; const g = s.getContext("2d");
    const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    const col = a => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";
    grd.addColorStop(0, col(0.95)); grd.addColorStop(0.22, col(0.5)); grd.addColorStop(1, col(0));
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64); return s;
  }
  const sprites = palette.map(sprite);
  function newTarget(d) { d.tx = Math.random() * W; d.ty = Math.random() * H; d.speed = (0.1 + Math.random() * 0.22) * (0.6 + d.depth * 0.6); }
  function resize() {
    const DPR = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + "px"; cv.style.height = H + "px";
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const count = Math.round(Math.min(200, Math.max(64, (W * H) / 8500)));
    dots = Array.from({ length: count }, () => {
      const r = Math.random();
      const d = { x: Math.random() * W, y: Math.random() * H, depth: Math.random(),
        size: r < 0.68 ? 0.8 + Math.random() * 1.0 : r < 0.92 ? 1.8 + Math.random() * 1.1 : 2.9 + Math.random() * 1.4,
        c: Math.floor(Math.random() * sprites.length), a: 0.35 + Math.random() * 0.6, ph: Math.random() * Math.PI * 2, tw: 0.6 + Math.random() * 1.4, vx: 0, vy: 0 };
      newTarget(d); return d;
    });
  }
  addEventListener("resize", resize);
  addEventListener("pointermove", e => { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
  document.addEventListener("pointerleave", () => { pointer.x = pointer.y = -9999; });
  resize();

  let last = performance.now(); const t0 = last;
  function frame(now) {
    const dt = Math.min(2.5, (now - last) / 16.67); last = now;
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, W, H);
    for (const d of dots) {
      const dx = d.tx - d.x, dy = d.ty - d.y, dist = Math.hypot(dx, dy);
      if (dist < 14) newTarget(d);
      const flow = Math.sin(d.y * 0.004 + t * 0.25) * 0.25 + Math.cos(d.x * 0.003 - t * 0.2) * 0.25;
      d.vx += ((dx / (dist || 1)) * d.speed + flow * 0.08) * 0.05 * dt;
      d.vy += ((dy / (dist || 1)) * d.speed + Math.sin(d.x * 0.005 + t * 0.3) * 0.06) * 0.05 * dt;
      const px = d.x - pointer.x, py = d.y - pointer.y, pd = Math.hypot(px, py);
      if (pd < 140 && pd > 0.1) { const f = (1 - pd / 140) * 0.4 * (0.5 + d.depth); d.vx += (px / pd) * f * dt; d.vy += (py / pd) * f * dt; }
      d.vx *= 0.94; d.vy *= 0.94;
      d.x += d.vx * dt * 1.6; d.y += d.vy * dt * 1.6;
      if (d.x < -10) d.x = W + 10; if (d.x > W + 10) d.x = -10;
      if (d.y < -10) d.y = H + 10; if (d.y > H + 10) d.y = -10;
    }
    ctx.lineWidth = 0.6;
    for (let i = 0; i < dots.length; i++) {
      const a = dots[i];
      for (let j = i + 1; j < dots.length; j++) {
        const b = dots[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
        if (d2 < 105 * 105) {
          const k = 1 - Math.sqrt(d2) / 105;
          const sh = 0.55 + 0.45 * Math.sin(t * 1.3 + (i + j) * 0.37);
          ctx.strokeStyle = "rgba(120,160,255," + (k * 0.15 * sh).toFixed(3) + ")";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    ctx.globalCompositeOperation = "lighter";
    for (const d of dots) {
      const tw = 0.7 + 0.3 * Math.sin(t * d.tw + d.ph);
      const s = d.size * 7;
      ctx.globalAlpha = d.a * tw * (0.55 + d.depth * 0.45);
      ctx.drawImage(sprites[d.c], d.x - s / 2, d.y - s / 2, s, s);
    }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over";
    if (!reduce) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
