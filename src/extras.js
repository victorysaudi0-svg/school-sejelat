/* السجلات المدرسية — extras
   1) رمز QR في ملفات PDF للسجلات      2) شجرة إنجاز المدرسة
   3) الإدخال بالصوت                    4) دمج نسختين احتياطيتين
   5) العرض التقديمي لملف الزيارة الإشرافية
   Reads the app's state through window.__SR.get(name) (added by tools/build-extras.py). */
(function () {
  "use strict";
  var SR = function (n) { try { return window.__SR && window.__SR.get(n); } catch (e) { return undefined; } };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var opt = function (k, d) { try { var v = localStorage.getItem("sr-x-" + k); return v == null ? d : v; } catch (e) { return d; } };
  var setOpt = function (k, v) { try { localStorage.setItem("sr-x-" + k, v); } catch (e) {} };
  var toast = function (m) { var z = SR("z"); if (typeof z === "function") z(m); };
  var pct = function (d, t) { return t ? Math.round(d / t * 100) : 0; };
  var short = function (s) { return String(s || "").replace(/^معيار\s+/, ""); };

  /* ---------- data ---------- */
  function stats() {
    var GA = SR("GA") || [], st = SR("st") || [], doneOf = SR("_t") || function () { return 0; };
    var B = SR("B") || { settings: {}, committees: {}, staff: [] };
    var stds = st.map(function (name) {
      var recs = GA.filter(function (r) { return r.std === name; }).map(function (r) {
        return { id: r.id, title: r.title, total: r.pages.length, done: doneOf(r) };
      });
      var total = recs.reduce(function (a, r) { return a + r.total; }, 0);
      var done = recs.reduce(function (a, r) { return a + r.done; }, 0);
      return { name: name, recs: recs, total: total, done: done };
    });
    var total = stds.reduce(function (a, s) { return a + s.total; }, 0);
    var done = stds.reduce(function (a, s) { return a + s.done; }, 0);
    var Ft = SR("Ft") || {};
    var committees = Object.keys(B.committees || {}).map(function (k) {
      var c = B.committees[k] || {}, members = (c.members || []).filter(function (m) { return m && m.name; });
      return { name: c.name || (Ft[k] && Ft[k].name) || k, members: members.length };
    }).filter(function (c) { return c.members; });
    var ev = 0; try { var I = SR("I"); ev = ((I && I("evidence", { items: [] }).items) || []).length; } catch (e) {}
    return {
      s: B.settings || {}, stds: stds, total: total, done: done,
      recsDone: stds.reduce(function (a, s) { return a + s.recs.filter(function (r) { return r.total && r.done >= r.total; }).length; }, 0),
      recs: stds.reduce(function (a, s) { return a + s.recs.length; }, 0),
      committees: committees, staff: (B.staff || []).filter(function (x) { return x && (x.name || x.n); }).length, evidence: ev
    };
  }

  /* ---------- shared UI ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".srx-ov{position:fixed;inset:0;z-index:9000;background:#0b1f1dcc;display:flex;align-items:center;justify-content:center;padding:16px}",
    ".srx-box{background:var(--sheet,#fff);color:var(--ink,#14211f);border-radius:18px;max-width:720px;width:100%;max-height:calc(100vh - 32px);overflow:auto;padding:22px;box-shadow:0 20px 60px #0006}",
    ".srx-box h2{margin:0 0 6px;font-size:20px}.srx-box p.srx-sub{margin:0 0 14px;opacity:.75;font-size:14px;line-height:1.7}",
    ".srx-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}",
    ".srx-btn{font:inherit;font-weight:700;border-radius:10px;padding:10px 16px;border:1px solid var(--rule,#d5ddd9);background:var(--sheet,#fff);color:inherit;cursor:pointer}",
    ".srx-btn.pri{background:#0e5c55;border-color:#0e5c55;color:#fff}.srx-btn:disabled{opacity:.5;cursor:default}",
    ".srx-file{display:block;border:1.5px dashed var(--rule,#c9d3cf);border-radius:12px;padding:12px;margin-top:10px;font-size:14px}",
    ".srx-file b{display:block;margin-bottom:6px}.srx-file small{display:block;margin-top:6px;opacity:.75}",
    ".srx-sum{margin-top:12px;font-size:14px;line-height:1.9;background:var(--auto-bg,#f2f6f4);border-radius:10px;padding:10px 14px}",
    ".srx-sw{display:flex!important;align-items:center;gap:6px;margin-top:6px;font-size:13px;font-weight:700;color:#0e5c55}",
    ".srx-tree svg{width:100%;height:auto;display:block}",
    /* voice */
    "#srxMic{position:fixed;z-index:8500;inset-inline-start:16px;bottom:84px;width:52px;height:52px;border-radius:50%;border:0;background:#0e5c55;color:#fff;font-size:22px;box-shadow:0 6px 18px #0004;cursor:pointer;display:none;align-items:center;justify-content:center}",
    "#srxMic.on{display:flex}#srxMic.rec{background:#c0392b;animation:srxp 1.2s infinite}",
    "@keyframes srxp{0%{box-shadow:0 0 0 0 #c0392b88}70%{box-shadow:0 0 0 14px #c0392b00}100%{box-shadow:0 0 0 0 #c0392b00}}",
    "@media (prefers-reduced-motion:reduce){#srxMic.rec{animation:none}}",
    /* presentation */
    ".srx-pres{position:fixed;inset:0;z-index:9500;background:#0e3b37;color:#fff;display:flex;flex-direction:column;font-family:inherit}",
    ".srx-slide{flex:1;display:none;flex-direction:column;align-items:center;justify-content:safe center;text-align:center;padding:32px 24px;overflow:auto}",
    ".srx-slide.on{display:flex}.srx-slide h1{font-size:clamp(26px,4.5vw,52px);margin:0 0 12px}.srx-slide h2{font-size:clamp(20px,3vw,34px);margin:0 0 18px;color:#f2b53a}",
    ".srx-slide .big{font-size:clamp(64px,14vw,160px);font-weight:700;line-height:1;color:#f2b53a}.srx-slide .lead{font-size:clamp(15px,2vw,22px);opacity:.9;line-height:1.8}",
    ".srx-slide img.logo{max-width:140px;max-height:140px;background:#fff;border-radius:16px;padding:10px;margin-bottom:18px}",
    ".srx-bars{width:min(900px,100%);display:grid;gap:10px;text-align:start}",
    ".srx-bars div{display:grid;grid-template-columns:minmax(120px,1.3fr) 3fr 56px;gap:10px;align-items:center;font-size:clamp(13px,1.6vw,18px)}",
    ".srx-bars i{display:block;height:14px;border-radius:8px;background:#ffffff26;overflow:hidden}.srx-bars i b{display:block;height:100%;background:#f2b53a;border-radius:8px}",
    ".srx-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;width:min(900px,100%)}",
    ".srx-kpis div{background:#ffffff14;border-radius:16px;padding:18px}.srx-kpis b{display:block;font-size:clamp(30px,5vw,54px);color:#f2b53a}",
    ".srx-clist{columns:2 220px;width:min(900px,100%);text-align:start;font-size:clamp(13px,1.6vw,18px);line-height:2}",
    ".srx-pres .srx-tree{width:auto;max-width:100%;background:#fff;border-radius:18px;padding:8px}",
    ".srx-pres .srx-tree svg{height:calc(100vh - 190px);max-height:660px;min-height:260px;width:auto;max-width:100%}",
    ".srx-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#0a2e2b}",
    ".srx-nav button{font:inherit;font-weight:700;background:#ffffff1f;color:#fff;border:0;border-radius:10px;padding:10px 16px;cursor:pointer;white-space:nowrap}",
    "@media (max-width:480px){.srx-nav{gap:6px;padding-inline:10px}.srx-nav button{padding:9px 10px;font-size:14px}.srx-dots i{width:6px;height:6px}}",
    ".srx-dots{display:flex;gap:6px}.srx-dots i{width:8px;height:8px;border-radius:50%;background:#ffffff40}.srx-dots i.on{background:#f2b53a}"
  ].join("\n");
  document.head.appendChild(css);

  function modal(html) {
    var ov = document.createElement("div");
    ov.className = "srx-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = '<div class="srx-box">' + html + "</div>";
    /* On phones, a page wider than the screen (e.g. the attendance table) widens the layout
       viewport and pushes a fixed overlay off-screen; clip sideways overflow while open. */
    var H = document.documentElement, oldX = [H.style.overflowX, document.body.style.overflowX];
    H.style.overflowX = document.body.style.overflowX = "hidden";
    var close = function () {
      ov.remove(); document.removeEventListener("keydown", onKey);
      H.style.overflowX = oldX[0]; document.body.style.overflowX = oldX[1];
    };
    var onKey = function (e) { if (e.key === "Escape") close(); };
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest("[data-close]")) close(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
    var f = ov.querySelector("button,input"); if (f) f.focus();
    return { el: ov, close: close };
  }
  function saveFile(name, blob, ext) {
    var Ht = SR("Ht");
    if (typeof Ht === "function") return Ht(name, blob, ext);
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name + "." + ext;
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- 1) QR code on PDFs ---------- */
  function pageUrl() {
    var h = location.hash || "";
    if (!/^#r-[\w-]+/.test(h)) return "";
    return location.origin + location.pathname + h.match(/^#r-[\w-]+/)[0];
  }
  function qrSrc(url) { var q = window.qrcode(0, "M"); q.addData(url); q.make(); return q.createDataURL(8, 0); }
  function qrBlock(url) {
    return '<div class="srx-qr" style="position:absolute;left:11.5mm;top:14.5mm;display:flex;align-items:center;gap:2mm;direction:ltr;z-index:5">' +
      '<img src="' + qrSrc(url) + '" alt="" style="display:block;width:13mm;height:13mm;image-rendering:pixelated">' +
      '<span dir="rtl" style="text-align:right;font:500 6.5pt/1.4 \'IBM Plex Sans Arabic\',sans-serif;color:#666">امسح الرمز<br>لفتح السجل</span></div>';
  }
  /* Ks(): called with the laid-out A4 page elements, before each is captured into the PDF. */
  window.__srPages = function (pages) {
    if (opt("qr", "1") !== "1") return;
    var url = pageUrl(); if (!url) return;
    var html = qrBlock(url);
    pages.forEach(function (pg) {
      if (getComputedStyle(pg).position === "static") pg.style.position = "relative";
      pg.insertAdjacentHTML("beforeend", html);
    });
  };
  /* Ht(…,"html"): full HTML documents (certificates, letters…) — only record pages get a QR. */
  window.__srPrint = function (name, data) {
    if (opt("qr", "1") !== "1" || typeof data !== "string") return data;
    var url = pageUrl(); if (!url) return data;
    var block = qrBlock(url);
    var withBlocks = data.replace(/(<(div|section)\b[^>]*\bclass="(?:pg|p|c)(?:\s[^"]*)?"[^>]*>)/g, "$1" + block);
    if (withBlocks === data) return data;
    var style = "<style>.pg,.p,.c{position:relative}</style>";
    return /<\/head>/i.test(withBlocks) ? withBlocks.replace(/<\/head>/i, style + "</head>") : style + withBlocks;
  };

  /* ---------- 2) Achievement tree ---------- */
  function treeSvg(S) {
    var W = 800, H = 690, cx = W / 2, base = 640, top = 175;
    var out = [], leaves = [], labels = [], canopy = [], branches = [];
    var halo = ' stroke="#f6faf7" stroke-width="5" stroke-linejoin="round" paint-order="stroke"';
    var stds = S.stds.filter(function (s) { return s.recs.length; }), n = stds.length;
    stds.forEach(function (sd, i) {
      var side = i % 2 ? 1 : -1;
      var y0 = base - 120 - (base - 120 - top - 10) * (i / Math.max(1, n - 1));
      var len = 175 + 80 * Math.sin(Math.PI * (i + 0.5) / n);
      var x1 = cx + side * len, y1 = y0 - 70;
      var mx = cx + side * len * 0.5, my = y0 - 8;
      branches.push('<path d="M' + cx + " " + y0 + " Q" + mx + " " + my + " " + x1 + " " + y1 + '" stroke="#7a5233" stroke-width="' + (10 - i * 0.5).toFixed(1) + '" fill="none" stroke-linecap="round"/>');
      canopy.push('<circle cx="' + (cx + side * len * 0.62).toFixed(0) + '" cy="' + (y0 - 46).toFixed(0) + '" r="62"/>', '<circle cx="' + x1.toFixed(0) + '" cy="' + (y1 + 4).toFixed(0) + '" r="48"/>');
      var m = sd.recs.length;
      sd.recs.forEach(function (r, k) {
        var t = 0.28 + 0.72 * (k + 0.5) / m;
        var bx = (1 - t) * (1 - t) * cx + 2 * (1 - t) * t * mx + t * t * x1;
        var by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
        var dx = 2 * (1 - t) * (mx - cx) + 2 * t * (x1 - mx), dy = 2 * (1 - t) * (my - y0) + 2 * t * (y1 - my);
        var L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
        var off = (k % 2 ? 1 : -1) * (11 + (k % 3) * 6);
        var lx = bx + nx * off, ly = by + ny * off;
        var ang = Math.atan2(dy, dx) * 180 / Math.PI + (k % 2 ? 40 : -40);
        var p = r.total ? r.done / r.total : 0;
        var fill = p >= 1 ? "#2e9e5b" : p > 0 ? "#a6d8b0" : "#ffffff";
        var stroke = p >= 1 ? "#1f7a43" : p > 0 ? "#4fae69" : "#b7c8bb";
        leaves.push('<ellipse cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="12" ry="6.5" transform="rotate(' + ang.toFixed(0) + " " + lx.toFixed(1) + " " + ly.toFixed(1) + ')" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"><title>' + esc(r.title) + " — " + AR(pct(r.done, r.total)) + "٪</title></ellipse>");
      });
      var tx = Math.max(150, Math.min(W - 150, x1 + side * 6)).toFixed(0);
      labels.push('<text x="' + tx + '" y="' + (y1 - 26).toFixed(0) + '" font-size="14" font-weight="700" fill="#16423c" text-anchor="middle"' + halo + ">" + esc(short(sd.name)) + "</text>");
      labels.push('<text x="' + tx + '" y="' + (y1 - 10).toFixed(0) + '" font-size="13" font-weight="700" fill="#2e9e5b" text-anchor="middle"' + halo + ">" + AR(pct(sd.done, sd.total)) + "٪</text>");
    });
    var P = pct(S.done, S.total);
    out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" font-family="IBM Plex Sans Arabic, Tahoma, sans-serif" direction="rtl">');
    out.push('<rect width="' + W + '" height="' + H + '" fill="#f6faf7"/>');
    out.push('<g fill="#e2f1e5">' + canopy.join("") + '<ellipse cx="' + cx + '" cy="' + (top + 40) + '" rx="120" ry="80"/></g>');
    out.push('<ellipse cx="' + cx + '" cy="' + (base + 10) + '" rx="320" ry="20" fill="#d9e8da"/>');
    out.push('<path d="M' + (cx - 30) + " " + (base + 8) + " C" + (cx - 14) + " " + (base - 130) + " " + (cx - 16) + " " + (top + 60) + " " + cx + " " + (top - 10) +
      " C" + (cx + 16) + " " + (top + 60) + " " + (cx + 14) + " " + (base - 130) + " " + (cx + 30) + " " + (base + 8) + 'Z" fill="#7a5233"/>');
    out.push(branches.join(""), leaves.join(""), labels.join(""));
    out.push('<text x="' + cx + '" y="44" font-size="27" font-weight="700" fill="#0e3b37" text-anchor="middle">شجرة إنجاز ' + esc(S.s.school || "المدرسة") + "</text>");
    out.push('<text x="' + cx + '" y="76" font-size="16" fill="#4f6f69" text-anchor="middle">' + AR(P) + "٪ من الصفحات منجزة · " + AR(S.recsDone) + " من " + AR(S.recs) + " سجلًا مكتمل</text>");
    var ly = H - 14;
    out.push('<g font-size="13" fill="#4f6f69" text-anchor="start">' +
      '<ellipse cx="' + (cx + 170) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#2e9e5b"/><text x="' + (cx + 154) + '" y="' + ly + '">سجل مكتمل</text>' +
      '<ellipse cx="' + (cx + 40) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#a6d8b0" stroke="#4fae69"/><text x="' + (cx + 24) + '" y="' + ly + '">قيد الإنجاز</text>' +
      '<ellipse cx="' + (cx - 90) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#fff" stroke="#b7c8bb"/><text x="' + (cx - 106) + '" y="' + ly + '">لم يبدأ</text></g>');
    out.push("</svg>");
    return out.join("");
  }
  function svgToPng(svg, w, cb) {
    var img = new Image(), url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    img.onload = function () {
      var c = document.createElement("canvas"), r = img.height / img.width;
      c.width = w; c.height = Math.round(w * r);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); c.toBlob(cb, "image/png");
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb(null); };
    img.src = url;
  }
  function openTree() {
    var S = stats(), svg = treeSvg(S);
    var m = modal('<h2>🌳 شجرة إنجاز المدرسة</h2><p class="srx-sub">كل ورقة سجل، وكل غصن معيار. تخضرّ الورقة كلما أنجزت صفحات سجلها، فاملأ شجرتك قبل زيارة المشرف.</p>' +
      '<div class="srx-tree">' + svg + '</div><div class="srx-row"><button class="srx-btn pri" id="srxTreeDl">⬇ تنزيل صورة للمشاركة</button><button class="srx-btn" data-close>إغلاق</button></div>');
    m.el.querySelector("#srxTreeDl").onclick = function () {
      svgToPng(svg, 1600, function (b) { if (b) saveFile("شجرة إنجاز " + (S.s.school || "المدرسة"), b, "png"); else toast("تعذّر تجهيز الصورة"); });
    };
  }

  /* ---------- 3) Voice input ---------- */
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Rec) {
    var mic = document.createElement("button");
    mic.id = "srxMic"; mic.type = "button"; mic.textContent = "🎤";
    mic.setAttribute("aria-label", "اكتب بالصوت"); mic.title = "اكتب بالصوت";
    document.body.appendChild(mic);
    var target = null, rec = null;
    var editable = function (el) {
      if (!el || el === mic) return false;
      if (el.isContentEditable) return true;
      if (el.tagName === "TEXTAREA") return !el.readOnly && !el.disabled;
      return el.tagName === "INPUT" && /^(text|search|)$/i.test(el.getAttribute("type") || "") && !el.readOnly && !el.disabled;
    };
    var stop = function () { try { rec && rec.stop(); } catch (e) {} };
    document.addEventListener("focusin", function (e) {
      if (opt("voice", "1") !== "1") return;
      if (editable(e.target)) { target = e.target; mic.classList.add("on"); }
    });
    document.addEventListener("focusout", function () {
      setTimeout(function () { if (!rec && !editable(document.activeElement)) mic.classList.remove("on"); }, 200);
    });
    mic.addEventListener("mousedown", function (e) { e.preventDefault(); });   // keep the caret in the field
    mic.addEventListener("click", function () {
      if (rec) { stop(); return; }
      if (!target || !document.contains(target)) return;
      rec = new Rec(); rec.lang = "ar-SA"; rec.interimResults = false; rec.continuous = true;
      rec.onresult = function (ev) {
        var txt = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal) txt += ev.results[i][0].transcript;
        if (!txt) return;
        target.focus();
        var cur = target.isContentEditable ? "" : (target.value || "");
        var pre = target.isContentEditable ? "" : cur.slice(0, target.selectionStart || 0);
        txt = (pre && !/\s$/.test(pre) ? " " : "") + txt.trim();
        if (!document.execCommand("insertText", false, txt) && !target.isContentEditable) {
          target.value = cur + txt; target.dispatchEvent(new Event("input", { bubbles: true }));
        }
      };
      rec.onerror = function (ev) {
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") toast("اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح");
        else if (ev.error !== "no-speech" && ev.error !== "aborted") toast("تعذّر التعرّف على الصوت، حاول مرة أخرى");
      };
      rec.onend = function () { rec = null; mic.classList.remove("rec"); mic.textContent = "🎤"; mic.title = "اكتب بالصوت"; };
      try { rec.start(); mic.classList.add("rec"); mic.textContent = "■"; mic.title = "إيقاف التسجيل"; toast("🎤 تكلّم الآن… اضغط مرة أخرى للإيقاف"); }
      catch (e) { rec = null; }
    });
    addEventListener("hashchange", stop);
  }

  /* ---------- 4) Merge two backups ---------- */
  var isObj = function (v) { return v && typeof v === "object" && !Array.isArray(v); };
  var empty = function (v) { return v == null || v === "" || (Array.isArray(v) && !v.length) || (isObj(v) && !Object.keys(v).length); };
  /* Lists are merged item by item only when every item has its own id (or name) and no
     two items share one; positional lists (scores, survey answers, member ids…) are taken
     whole from the newer copy, so nothing is reordered, deduplicated or lost. */
  function itemKey(x) {
    if (!isObj(x)) return null;
    return x.id != null && x.id !== "" ? "id:" + x.id : x.name ? "name:" + x.name : null;
  }
  function keyed(arr) {
    var seen = {};
    return arr.every(function (x) { var k = itemKey(x); if (!k || seen[k]) return false; seen[k] = 1; return true; });
  }
  function mergeVal(older, newer) {
    if (empty(newer)) return older === undefined ? newer : older;
    if (empty(older)) return newer;
    if (Array.isArray(older) && Array.isArray(newer)) {
      if (!keyed(older) || !keyed(newer)) return newer;
      var map = new Map(), order = [];
      older.concat(newer).forEach(function (x) {
        var k = itemKey(x);
        if (!map.has(k)) order.push(k);
        map.set(k, map.has(k) ? mergeVal(map.get(k), x) : x);
      });
      return order.map(function (k) { return map.get(k); });
    }
    if (isObj(older) && isObj(newer)) {
      var o = {};
      Object.keys(older).concat(Object.keys(newer)).forEach(function (k) { if (!(k in o)) o[k] = mergeVal(older[k], newer[k]); });
      return o;
    }
    return newer;
  }
  function count(b) {
    var n = function (o) { return o ? Object.keys(o).length : 0; };
    return { staff: (b.staff || []).length, comm: n(b.committees), pages: n(b.pages), done: Object.keys(b.done || {}).filter(function (k) { return b.done[k]; }).length, extra: n(b.extra) };
  }
  function openMerge() {
    var m = modal('<h2>🔀 دمج نسختين احتياطيتين</h2><p class="srx-sub">لو عمل أكثر من شخص على أجهزة مختلفة (القائد والوكيل مثلًا): نزّل نسخة احتياطية من كل جهاز، ثم اخترهما هنا لتحصل على ملف واحد يجمع عمل الجميع. بياناتك الحالية لا تتغير؛ استرجع الملف المدموج من صفحة «النسخة الاحتياطية» عندما تكون جاهزًا.</p>' +
      '<label class="srx-file"><b>النسخة الأولى</b><input type="file" accept=".json,application/json" id="srxF1"><small id="srxI1"></small></label>' +
      '<label class="srx-file"><b>النسخة الثانية</b><input type="file" accept=".json,application/json" id="srxF2"><small id="srxI2"></small></label>' +
      '<div class="srx-sum" id="srxSum" hidden></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxGo" disabled>⬇ تنزيل النسخة المدموجة</button><button class="srx-btn" data-close>إغلاق</button></div>');
    var files = [null, null];
    var read = function (i) {
      var inp = m.el.querySelector("#srxF" + (i + 1)), info = m.el.querySelector("#srxI" + (i + 1));
      inp.onchange = function () {
        files[i] = null; info.textContent = ""; update();
        var f = inp.files[0]; if (!f) return;
        f.text().then(function (t) {
          var d; try { d = JSON.parse(t); } catch (e) {}
          if (!d || d.app !== "school-records") { info.textContent = "⚠️ هذا الملف ليس نسخة احتياطية من السجلات المدرسية"; return; }
          files[i] = d; var c = count(d);
          info.textContent = "✓ " + (d.settings && d.settings.school || "") + " · " + (d.at ? new Date(d.at).toLocaleDateString("ar-SA") : "") +
            " · " + AR(c.staff) + " منسوبًا · " + AR(c.comm) + " لجنة · " + AR(c.done) + " صفحة منجزة";
          if (d.at) { var O = SR("O"); try { info.textContent = info.textContent.replace(new Date(d.at).toLocaleDateString("ar-SA"), O(d.at.slice(0, 10))); } catch (e) {} }
          update();
        });
      };
    };
    var merged = null;
    var update = function () {
      var go = m.el.querySelector("#srxGo"), sum = m.el.querySelector("#srxSum");
      merged = null; go.disabled = true; sum.hidden = true;
      if (!files[0] || !files[1]) return;
      var a = files[0], b = files[1];
      if ((a.at || "") > (b.at || "")) { var t = a; a = b; b = t; }      // b = the newer copy wins conflicts
      var keep = { app: "school-records", v: Math.max(+a.v || 1, +b.v || 1), at: new Date().toISOString() };
      merged = Object.assign({}, mergeVal(a, b), keep);
      merged.done = Object.assign({}, a.done || {}, b.done || {});
      Object.keys(merged.done).forEach(function (k) { merged.done[k] = !!((a.done || {})[k] || (b.done || {})[k]); });
      var c = count(merged);
      sum.innerHTML = "<b>النتيجة بعد الدمج:</b><br>" + AR(c.staff) + " منسوبًا · " + AR(c.comm) + " لجنة وفريقًا · " + AR(c.done) + " صفحة منجزة · " + AR(c.pages) + " صفحة معدّلة<br><small>عند اختلاف القيمة نفسها في النسختين تُعتمد النسخة الأحدث.</small>";
      sum.hidden = false; go.disabled = false;
    };
    read(0); read(1);
    m.el.querySelector("#srxGo").onclick = function () {
      if (!merged) return;
      var name = "نسخة مدموجة - " + ((merged.settings && merged.settings.school) || "السجلات المدرسية") + " - " + new Date().toISOString().slice(0, 10);
      saveFile(name, new Blob([JSON.stringify(merged)], { type: "application/json" }), "json");
    };
  }

  /* ---------- 5) Visit-file presentation ---------- */
  function openPresentation() {
    var S = stats(), P = pct(S.done, S.total), s = S.s;
    var slides = [];
    slides.push('<div id="srxLogo"></div><h1>' + esc(s.school || "المدرسة") + '</h1><p class="lead">' + esc([s.admin, s.stage ? "المرحلة " + s.stage : "", s.year ? "العام الدراسي " + s.year + "هـ" : ""].filter(Boolean).join(" · ")) + "</p>" +
      (s.principal ? '<p class="lead">قائد المدرسة: ' + esc(s.principal) + "</p>" : ""));
    slides.push('<h2>جاهزية السجلات</h2><div class="big">' + AR(P) + '٪</div><p class="lead">' + AR(S.done) + " من " + AR(S.total) + " صفحة منجزة · " + AR(S.recsDone) + " من " + AR(S.recs) + " سجلًا مكتمل</p>");
    slides.push('<h2>الإنجاز حسب المعايير</h2><div class="srx-bars">' + S.stds.map(function (sd) {
      var p = pct(sd.done, sd.total);
      return "<div><span>" + esc(short(sd.name)) + '</span><i><b style="width:' + p + '%"></b></i><span>' + AR(p) + "٪</span></div>";
    }).join("") + "</div>");
    slides.push('<h2>شجرة إنجاز المدرسة</h2><div class="srx-tree">' + treeSvg(S) + "</div>");
    slides.push('<h2>فريق المدرسة</h2><div class="srx-kpis"><div><b>' + AR(S.staff) + "</b>منسوبًا</div><div><b>" + AR(S.committees.length) + "</b>لجنة وفريقًا</div><div><b>" + AR(S.evidence) + "</b>شاهدًا موثّقًا</div></div>" +
      (S.committees.length ? '<div class="srx-clist" style="margin-top:20px">' + S.committees.map(function (c) { return "• " + esc(c.name) + " (" + AR(c.members) + ")"; }).join("<br>") + "</div>" : ""));
    slides.push("<h1>شكرًا لزيارتكم</h1><p class=\"lead\">" + esc(s.school || "") + "</p>");

    var el = document.createElement("div");
    el.className = "srx-pres"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "عرض ملف الزيارة");
    el.innerHTML = slides.map(function (h, i) { return '<section class="srx-slide' + (i ? "" : " on") + '">' + h + "</section>"; }).join("") +
      '<div class="srx-nav"><button id="srxNext">التالي ←</button><div class="srx-dots">' + slides.map(function (_, i) { return '<i class="' + (i ? "" : "on") + '"></i>'; }).join("") +
      '</div><span style="display:flex;gap:8px"><button id="srxPrev">→ السابق</button><button id="srxX">✕ إنهاء</button></span></div>';
    document.body.appendChild(el);
    var i = 0, secs = el.querySelectorAll(".srx-slide"), dots = el.querySelectorAll(".srx-dots i");
    var go = function (n) {
      i = Math.max(0, Math.min(secs.length - 1, n));
      secs.forEach(function (x, k) { x.classList.toggle("on", k === i); });
      dots.forEach(function (x, k) { x.classList.toggle("on", k === i); });
    };
    var end = function () {
      document.removeEventListener("keydown", key);
      if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
      el.remove();
    };
    var key = function (e) {
      if (e.key === "Escape") end();
      else if (e.key === "ArrowLeft" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(i + 1); }   // RTL: left = next
      else if (e.key === "ArrowRight" || e.key === "PageUp") { e.preventDefault(); go(i - 1); }
    };
    document.addEventListener("keydown", key);
    el.querySelector("#srxNext").onclick = function () { go(i + 1); };
    el.querySelector("#srxPrev").onclick = function () { go(i - 1); };
    el.querySelector("#srxX").onclick = end;
    var x0 = null;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) go(dx > 0 ? i + 1 : i - 1);   // RTL: swipe right = next
    });
    if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
    var qn = SR("qn");
    if (typeof qn === "function") qn().then(function (src) {
      var box = el.querySelector("#srxLogo"); if (src && box) box.innerHTML = '<img class="logo" src="' + esc(src) + '" alt="شعار المدرسة">';
    }).catch(function () {});
  }

  /* ---------- 6) Student QR cards + camera scanner for late arrivals ---------- */
  var JSQR_SRC = "__JSQR__";                      // filled in by tools/build-extras.py
  var CODE_PREFIX = "SRS:";                       // card QR = "SRS:" + student id (no names inside)
  var students = function () { try { return (SR("lA") || function () { return []; })() || []; } catch (e) { return []; } };
  var classes = function () { try { return (SR("fA") || function () { return []; })() || []; } catch (e) { return []; } };
  var hhmm = function () { var d = new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); };

  function cardHtml(s, S) {
    var q = window.qrcode(0, "M"); q.addData(CODE_PREFIX + s.id); q.make();
    return '<div style="width:85mm;height:54mm;box-sizing:border-box;border:.3mm solid #0e5c55;border-radius:3mm;overflow:hidden;display:flex;flex-direction:column;background:#fff;direction:rtl;font-family:\'IBM Plex Sans Arabic\',sans-serif">' +
      '<div style="background:#0e5c55;color:#fff;padding:2mm 3mm;font:700 8.5pt/1.3 \'IBM Plex Sans Arabic\',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(S.school || "المدرسة") + "</div>" +
      '<div style="flex:1;display:flex;align-items:center;gap:3mm;padding:2.5mm 3mm">' +
      '<div style="flex:1;min-width:0"><div style="font:700 12pt/1.35 \'IBM Plex Sans Arabic\',sans-serif;color:#14211f">' + esc(s.name) + '</div>' +
      '<div style="font:500 9pt/1.6 \'IBM Plex Sans Arabic\',sans-serif;color:#4f6f69">الفصل: ' + esc(s.cls || "—") + "</div>" +
      '<div style="font:400 7pt/1.5 \'IBM Plex Sans Arabic\',sans-serif;color:#7a8f8a;margin-top:1mm">بطاقة الطالب' + (S.year ? " · " + esc(S.year) + "هـ" : "") + "</div></div>" +
      '<img src="' + q.createDataURL(6, 0) + '" alt="" style="width:30mm;height:30mm;image-rendering:pixelated;flex:none"></div></div>';
  }
  function printCards(cls) {
    var Ks = SR("Ks"), S = (SR("B") || {}).settings || {};
    var list = students().filter(function (s) { return s && s.id && s.name && (!cls || s.cls === cls); });
    if (!list.length) { toast("لا يوجد طلاب في هذا الفصل. أضفهم من «الطلاب والفصول»."); return; }
    list.sort(function (a, b) { return String(a.cls || "").localeCompare(String(b.cls || ""), "ar") || String(a.name).localeCompare(String(b.name), "ar"); });
    var rows = [];
    for (var i = 0; i < list.length; i += 2)
      rows.push('<div class="srx-cardrow" style="display:flex;gap:6mm;justify-content:center;margin:0 0 5mm">' + cardHtml(list[i], S) + (list[i + 1] ? cardHtml(list[i + 1], S) : '<div style="width:85mm"></div>') + "</div>");
    var title = "بطاقات الطلاب" + (cls ? " - " + cls : "");
    if (typeof Ks === "function") Ks(title, [{ title: title, html: '<p style="text-align:center;font-size:10pt;color:#555;margin:0 0 4mm">قصّ البطاقات على الحواف، ويمكن تغليفها لتدوم طوال العام. الرمز لا يحتوي اسم الطالب.</p>' + rows.join("") }]);
  }

  var saving = Promise.resolve();
  function markLate(stu, undo) {
    var job = saving.then(function () {
      var X = SR("X"), W = SR("W"), I = SR("I");
      var day = X(), month = day.slice(0, 7).replace("-", "_");
      var key = "att_" + month, rec = JSON.parse(JSON.stringify(I(key, { days: {} }) || { days: {} }));
      rec.days = rec.days || {};
      var d = rec.days[day] || { abs: [], late: [] }; d.abs = d.abs || []; d.late = d.late || [];
      var had = d.late.indexOf(stu.id) >= 0;
      if (!undo && had) return "dup";
      if (undo) d.late = d.late.filter(function (x) { return x !== stu.id; });
      else { d.late.push(stu.id); d.abs = d.abs.filter(function (x) { return x !== stu.id; }); }   // came late, so not absent
      rec.days[day] = d;
      var tk = "xlate_" + month, times = JSON.parse(JSON.stringify(I(tk, {}) || {}));
      times[day] = times[day] || {};
      if (undo) delete times[day][stu.id]; else times[day][stu.id] = hhmm();
      return Promise.resolve(W(key, rec)).then(function () { return W(tk, times); }).then(function () { return undo ? "undone" : "ok"; });
    });
    saving = job.catch(function () {});
    return job;
  }
  function todayLate() {
    var X = SR("X"), I = SR("I"); if (!X || !I) return [];
    var day = X(), month = day.slice(0, 7).replace("-", "_");
    var d = ((I("att_" + month, { days: {} }) || {}).days || {})[day] || {};
    var times = ((I("xlate_" + month, {}) || {})[day]) || {};
    var byId = {}; students().forEach(function (s) { byId[s.id] = s; });
    return (d.late || []).map(function (id) { return { s: byId[id] || { id: id, name: "طالب غير معروف" }, t: times[id] || "" }; }).reverse();
  }
  function beep(ok) {
    try {
      var A = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
      var o = A.createOscillator(), g = A.createGain(); o.connect(g); g.connect(A.destination);
      o.frequency.value = ok ? 880 : 300; g.gain.value = 0.15; o.start(); o.stop(A.currentTime + (ok ? 0.12 : 0.3));
    } catch (e) {}
    try { var ua = navigator.userActivation; if (navigator.vibrate && (!ua || ua.hasBeenActive)) navigator.vibrate(ok ? 60 : [80, 60, 80]); } catch (e) {}
  }
  function loadJsQR() {
    if (window.jsQR) return Promise.resolve(window.jsQR);
    return new Promise(function (res, rej) {
      var s = document.createElement("script"); s.src = JSQR_SRC; s.onload = function () { window.jsQR ? res(window.jsQR) : rej(); }; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function openScanner() {
    var m = modal('<h2>📷 مسح بطاقات المتأخرين</h2><p class="srx-sub">وجّه الكاميرا إلى رمز بطاقة الطالب؛ يُسجَّل متأخرًا اليوم في «الحضور والغياب» فورًا.</p>' +
      '<div class="srx-cam"><video playsinline muted></video><i></i></div>' +
      '<div class="srx-scanmsg" id="srxMsg" aria-live="assertive">جارٍ تشغيل الكاميرا…</div>' +
      '<div class="srx-row" style="margin-top:8px"><input class="srx-in" id="srxManual" list="srxStuDL" placeholder="نسي بطاقته؟ اكتب اسمه…" autocomplete="off"><button class="srx-btn" id="srxAdd">تسجيل</button></div>' +
      '<datalist id="srxStuDL">' + students().map(function (s) { return '<option value="' + esc(s.name) + '">' + esc(s.cls || "") + "</option>"; }).join("") + "</datalist>" +
      '<h3 class="srx-h3">متأخرو اليوم <span id="srxCount"></span></h3><ul class="srx-late" id="srxList"></ul>' +
      '<div class="srx-row"><button class="srx-btn" data-close>إنهاء</button></div>');
    var video = m.el.querySelector("video"), msg = m.el.querySelector("#srxMsg"), stream = null, stopped = false, last = {}, timer = null;
    var byId = {}; students().forEach(function (s) { byId[s.id] = s; });
    var render = function () {
      var L = todayLate();
      m.el.querySelector("#srxCount").textContent = "(" + AR(L.length) + ")";
      m.el.querySelector("#srxList").innerHTML = L.map(function (x) {
        return "<li><b>" + esc(x.s.name) + "</b><span>" + esc(x.s.cls || "") + "</span><span class=\"num\">" + AR(x.t) + '</span><button type="button" data-undo="' + esc(x.s.id) + '" title="إلغاء التسجيل">✕</button></li>';
      }).join("") || '<li class="empty">لم يُسجَّل أحد بعد.</li>';
    };
    var show = function (text, kind) { msg.textContent = text; msg.className = "srx-scanmsg " + (kind || ""); };
    var handle = function (stu) {
      if (!stu) { beep(false); show("⚠️ بطاقة غير معروفة — ليست لطالب في هذه المدرسة", "bad"); return; }
      markLate(stu).then(function (r) {
        if (r === "dup") { beep(false); show("ℹ️ " + stu.name + " مسجّل متأخرًا من قبل", "warn"); }
        else { beep(true); show("✓ " + stu.name + " · " + (stu.cls || "") + " · " + AR(hhmm()), "ok"); }
        render();
      }).catch(function () { beep(false); show("تعذّر الحفظ، حاول مرة أخرى", "bad"); });
    };
    var onCode = function (raw) {
      var now = Date.now(); if (last[raw] && now - last[raw] < 4000) return; last[raw] = now;
      if (raw.indexOf(CODE_PREFIX) !== 0) { beep(false); show("⚠️ هذا ليس رمز بطاقة طالب", "bad"); return; }
      handle(byId[raw.slice(CODE_PREFIX.length)]);
    };
    m.el.querySelector("#srxAdd").onclick = function () {
      var inp = m.el.querySelector("#srxManual"), v = inp.value.trim(); if (!v) return;
      var hit = students().filter(function (s) { return s.name === v; });
      if (hit.length === 1) { handle(hit[0]); inp.value = ""; } else show(hit.length ? "أكثر من طالب بهذا الاسم؛ استخدم البطاقة" : "لم أجد طالبًا بهذا الاسم", "bad");
    };
    m.el.querySelector("#srxManual").addEventListener("keydown", function (e) { if (e.key === "Enter") m.el.querySelector("#srxAdd").click(); });
    m.el.querySelector("#srxList").addEventListener("click", function (e) {
      var b = e.target.closest("[data-undo]"); if (!b) return;
      var stu = byId[b.getAttribute("data-undo")] || { id: b.getAttribute("data-undo") };
      markLate(stu, true).then(function () { show("أُلغي تسجيل " + (stu.name || "الطالب"), ""); render(); });
    });
    var cleanup = function () {
      stopped = true; clearTimeout(timer);
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      var re = SR("Cs"); if (/^#attendance$/.test(location.hash) && typeof re === "function") try { re(); } catch (e) {}
    };
    var origClose = m.close; m.close = function () { cleanup(); origClose(); };
    new MutationObserver(function (_, ob) { if (!document.contains(m.el)) { cleanup(); ob.disconnect(); } }).observe(document.body, { childList: true });
    render();
    if (!students().length) { show("أضف قائمة الطلاب أولًا من «الطلاب والفصول».", "bad"); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { show("المتصفح لا يسمح بالكاميرا هنا؛ استخدم خانة الاسم بالأسفل.", "bad"); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } }, audio: false }).then(function (s) {
      if (stopped) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      stream = s; video.srcObject = s; return video.play();
    }).then(function () {
      if (stopped || !stream) return;
      var useNative = "BarcodeDetector" in window;
      var detector = null;
      var ready = useNative
        ? window.BarcodeDetector.getSupportedFormats().then(function (f) { if (f.indexOf("qr_code") < 0) throw 0; detector = new window.BarcodeDetector({ formats: ["qr_code"] }); })
        : Promise.reject();
      var canvas = document.createElement("canvas"), ctx = canvas.getContext("2d", { willReadFrequently: true });
      ready.catch(function () { detector = null; return loadJsQR(); }).then(function () {
        show("جاهز — وجّه الكاميرا إلى البطاقة", "");
        var tick = function () {
          if (stopped) return;
          var p;
          if (detector) p = detector.detect(video).then(function (r) { return r[0] && r[0].rawValue; });
          else {
            var w = Math.min(640, video.videoWidth || 640), h = Math.round(w * (video.videoHeight || 480) / (video.videoWidth || 640));
            canvas.width = w; canvas.height = h; ctx.drawImage(video, 0, 0, w, h);
            var r = window.jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "dontInvert" });
            p = Promise.resolve(r && r.data);
          }
          p.then(function (code) { if (code) onCode(code); }).catch(function () {}).then(function () { timer = setTimeout(tick, 250); });
        };
        tick();
      }).catch(function () { show("تعذّر تشغيل قارئ الرموز؛ استخدم خانة الاسم بالأسفل.", "bad"); });
    }).catch(function (err) {
      show(err && err.name === "NotAllowedError" ? "اسمح للموقع باستخدام الكاميرا من إعدادات المتصفح، أو استخدم خانة الاسم." : "لم أجد كاميرا؛ استخدم خانة الاسم بالأسفل.", "bad");
    });
  }
  function openCards() {
    var cl = classes();
    var m = modal('<h2>🪪 بطاقات الطلاب وماسح التأخر</h2><p class="srx-sub">اطبع لكل طالب بطاقة عليها رمز، ثم امسح بطاقات المتأخرين بكاميرا الجوال عند البوابة؛ يُسجَّلون في «الحضور والغياب» فورًا مع وقت الوصول.</p>' +
      '<div class="srx-row" style="align-items:center"><label style="font-weight:700">الفصل <select class="srx-in" id="srxCls" style="width:auto"><option value="">كل الفصول</option>' +
      cl.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("") + '</select></label><button class="srx-btn" id="srxPrintCards">🖨️ طباعة البطاقات (PDF)</button></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxOpenScan">📷 فتح ماسح المتأخرين</button><button class="srx-btn" data-close>إغلاق</button></div>');
    m.el.querySelector("#srxPrintCards").onclick = function () { var c = m.el.querySelector("#srxCls").value; m.close(); printCards(c); };
    m.el.querySelector("#srxOpenScan").onclick = function () { m.close(); openScanner(); };
  }
  css.textContent += [
    ".srx-cam{position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:4/3;max-height:52vh;margin:0 auto}",
    ".srx-cam video{width:100%;height:100%;object-fit:cover;display:block}",
    ".srx-cam i{position:absolute;inset:18% 22%;border:3px solid #f2b53a;border-radius:14px;box-shadow:0 0 0 999px #0005}",
    ".srx-scanmsg{margin-top:10px;padding:10px 14px;border-radius:10px;font-weight:700;background:var(--auto-bg,#f2f6f4);font-size:16px;min-height:24px}",
    ".srx-scanmsg.ok{background:#e3f5e9;color:#1f7a43}.srx-scanmsg.warn{background:#fff6dd;color:#8a6500}.srx-scanmsg.bad{background:#fde8e6;color:#a23a2e}",
    ".srx-in{font:inherit;flex:1;min-width:0;border:1px solid var(--rule,#c9d3cf);border-radius:10px;padding:9px 12px;background:var(--sheet,#fff);color:inherit}",
    ".srx-h3{margin:16px 0 6px;font-size:16px}",
    ".srx-late{list-style:none;margin:0;padding:0;max-height:30vh;overflow:auto;border:1px solid var(--rule,#e1e8e4);border-radius:10px}",
    ".srx-late li{display:grid;grid-template-columns:1fr auto auto auto;gap:10px;align-items:center;padding:8px 12px;border-top:1px solid var(--rule,#eef2f0)}",
    ".srx-late li:first-child{border-top:0}.srx-late li.empty{display:block;opacity:.7}",
    ".srx-late li span{opacity:.75;font-size:14px}.srx-late button{border:0;background:none;color:#a23a2e;font-size:16px;cursor:pointer;padding:2px 6px}"
  ].join("\n");

  /* ---------- injection into the app's pages ---------- */
  var ICON = { tree: "🌳", merge: "🔀", qr: "▦", voice: "🎤", cards: "🪪" };
  function toolCard(id, color, title, desc, extra) {
    return '<a class="tcard2" href="#tools" data-srx="' + id + '" style="--c:#0E5C55;--tc:' + color + '"><span class="ti" style="font-size:24px">' + ICON[id] +
      '</span><span class="tx"><b>' + title + "</b><span>" + desc + "</span>" + (extra || "") + "</span></a>";
  }
  function inject() {
    var first = document.querySelector(".panel-page .tsec");
    if (first && /^#tools$/.test(location.hash) && !document.getElementById("srxTools")) {
      var qrOn = opt("qr", "1") === "1", vOn = opt("voice", "1") === "1";
      first.insertAdjacentHTML("beforebegin", '<section class="tsec" id="srxTools" style="--c:#0E5C55"><h2 class="tsh"><span class="tse">✨</span>أدوات جديدة</h2><div class="tgrid2">' +
        toolCard("cards", "#0e5c55", "بطاقات الطلاب وماسح التأخر", "اطبع بطاقة برمز لكل طالب، وامسح بطاقات المتأخرين بكاميرا الجوال فيُسجَّلون فورًا.") +
        toolCard("tree", "#2e9e5b", "شجرة الإنجاز", "صورة لإنجاز مدرستك: ورقة لكل سجل تخضرّ مع إنجازه، جاهزة للمشاركة.") +
        toolCard("merge", "#3d7eb9", "دمج نسختين احتياطيتين", "اجمع عمل أكثر من جهاز (القائد والوكيل مثلًا) في ملف واحد.") +
        toolCard("qr", "#15445a", "رمز QR في ملفات PDF", "رمز صغير أعلى كل صفحة في ملفات PDF للسجلات، يفتح السجل نفسه على الموقع عند مسحه بالجوال.", '<span class="srx-sw">' + (qrOn ? "● مفعّل — اضغط للإيقاف" : "○ متوقف — اضغط للتفعيل") + "</span>") +
        (Rec ? toolCard("voice", "#c1873a", "الكتابة بالصوت", "زر ميكروفون يظهر عند الكتابة في أي خانة، فيكتب ما تقوله بالعربية.", '<span class="srx-sw">' + (vOn ? "● مفعّل — اضغط للإيقاف" : "○ متوقف — اضغط للتفعيل") + "</span>") : "") + "</div></section>");
    }
    var tabs = document.querySelector(".panel-page .tabs2");
    if (tabs && /^#attendance$/.test(location.hash) && !document.getElementById("srxScanBtn")) {
      tabs.insertAdjacentHTML("beforebegin", '<div class="row-actions" style="margin-bottom:10px"><button type="button" class="btn primary" id="srxScanBtn">📷 مسح بطاقات المتأخرين</button><button type="button" class="btn" data-srx="cards">🪪 طباعة بطاقات الطلاب</button></div>');
    }
    var acts = document.querySelector(".panel-page .row-actions");
    if (acts && /^#visitfile$/.test(location.hash) && !acts.querySelector("#srxPres")) {
      acts.insertAdjacentHTML("afterbegin", '<button type="button" class="btn primary" id="srxPres">🖥️ عرض تقديمي للمشرف</button>');
    }
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-srx]");
    if (c) {
      e.preventDefault();
      var id = c.getAttribute("data-srx");
      if (id === "cards") openCards();
      else if (id === "tree") openTree();
      else if (id === "merge") openMerge();
      else if (id === "qr" || id === "voice") {
        var on = opt(id, "1") === "1"; setOpt(id, on ? "0" : "1");
        c.querySelector(".srx-sw").textContent = on ? "○ متوقف — اضغط للتفعيل" : "● مفعّل — اضغط للإيقاف";
        if (id === "voice" && on) { var mc = document.getElementById("srxMic"); if (mc) mc.classList.remove("on"); }
        toast(id === "qr" ? (on ? "أُوقف رمز QR في ملفات PDF" : "فُعّل رمز QR في ملفات PDF") : (on ? "أُوقفت الكتابة بالصوت" : "فُعّلت الكتابة بالصوت"));
      }
      return;
    }
    if (e.target.closest("#srxPres")) openPresentation();
    if (e.target.closest("#srxScanBtn")) openScanner();
  });
  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  addEventListener("hashchange", function () { setTimeout(inject, 50); });
  inject();
})();
