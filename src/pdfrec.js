  /* ---- 17) السجلات والنماذج: the school's original PDF files as fixed templates with a fill layer ----
     Routes: #pdf (domains, favourites, search) · #pdf/<file> (pages) · #pdf/<file>/<page> (viewer + fill + field editor).
     The PDFs in pdf/ are never changed; pdf/simple/ holds copies with the text redrawn in a simple font (shown, filled, exported). pdf/manifest.json (tools/pdf-analyze) gives each page's size and its
     detected fields as [x, y, w, h, type] in PDF points from the top-left corner.
     Everything entered is kept on this device only, in IndexedDB "sr-pdfrec":
       vals  "<year>|<copy>|<file>|<page>" → { v: { <field key>: value }, t }      field key = manifest index, or "a<n>" for added fields
       meta  "copies|<year>|<file>|<page>" → { x: [{ c, name }], t } · "st|<year>|<copy>|<file>|<page>" → { x: "draft"|"done"|"arch", t }
             "fav" → { x: ["<file>/<page>", …], t } · "lib" → { x: [{ id, kind, name, src }], t }   (signatures and stamps)
       tpl   "<file>|<page>" → { add: { a1: [x,y,w,h,type] }, mod: { "3": […] }, del: ["5"], seq, t }   (field corrections)
     Field types: t text in a cell · d text on a dotted line · m multi-line · dt date cell · c tick box · sig signature ·
                  img stamp or picture · num / att / date letterhead number, attachments, date. */
  var PDF_FILES = [
    ["admin", "مجال الإدارة المدرسية", 260, "lead"],
    ["environment", "مجال البيئة المدرسية", 75, "safety"],
    ["teaching", "مجال التعليم والتعلم", 72, "teach"],
    ["outcomes", "مجال نواتج التعلم", 12, "kpi"],
    ["support", "سجلات ونماذج مساندة", 44, "wand"],
    ["procedures", "سجلات ونماذج الدليل الإجرائي", 95, "guide"],
    ["distance", "مهام المدرسة في التعليم عن بعد", 11, "screen"]
  ];
  var PAGES = ["صفحة واحدة", "صفحتين", "صفحات", "صفحة"], COPIES = ["نسخة واحدة", "نسختان", "نسخ", "نسخة"];
  var PR_TYPES = [["t", "نص في خلية"], ["d", "نص على سطر"], ["m", "نص متعدد الأسطر"], ["dt", "تاريخ"], ["c", "مربع اختيار"], ["sig", "توقيع"], ["img", "ختم أو صورة"]];
  var PR_ST = { "": "لم تبدأ", fill: "قيد التعبئة", draft: "مسودة", done: "مكتمل", arch: "مؤرشف" };
  function prFile(id) { for (var i = 0; i < PDF_FILES.length; i++) if (PDF_FILES[i][0] === id) return PDF_FILES[i]; return null; }
  function prUrl(p) { return new URL(p, document.baseURI).href; }
  function prDigits(s) { return String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); }

  var prMan = null, prJs = null, prLib = null, prBytes = {}, prDocs = {};
  function prManifest() {
    if (!prMan) prMan = fetch(prUrl("pdf/manifest.json")).then(function (r) { if (!r.ok) throw new Error("manifest"); return r.json(); })
      .then(function (m) { var o = {}; m.files.forEach(function (f) { o[f.id] = f; }); return o; })
      .catch(function (e) { prMan = null; throw e; });
    return prMan;
  }
  function prPdfjs() {
    if (!prJs) prJs = import(prUrl("vendor/pdfjs-4.10.38/pdf.min.mjs")).then(function (m) {
      m.GlobalWorkerOptions.workerSrc = prUrl("vendor/pdfjs-4.10.38/pdf.worker.min.mjs"); return m;
    }).catch(function (e) { prJs = null; throw e; });
    return prJs;
  }
  function prPdfLib() {
    if (!prLib) prLib = window.PDFLib ? Promise.resolve(window.PDFLib) : new Promise(function (ok, no) {
      var s = document.createElement("script"); s.src = prUrl("vendor/pdf-lib-1.17.1/pdf-lib.min.js");
      s.onload = function () { ok(window.PDFLib); }; s.onerror = function () { prLib = null; no(new Error("pdf-lib")); };
      document.head.appendChild(s);
    });
    return prLib;
  }
  /* the file's pages in the simple font (pdf/simple/, same layout) when there is one; orig = the untouched original */
  function prGetBytes(id, orig) {
    var k = id + (orig ? "|o" : "");
    /* a simple copy is rebuilt when its text is corrected: ?v=<its hash> makes the offline cache take the new one */
    if (!prBytes[k]) prBytes[k] = prManifest().then(function (m) { var f = m[id];
      return fetch(prUrl(!orig && f.simple ? f.simple + "?v=" + String(f.simple_sha256 || "").slice(0, 10) : f.file)); })
      .then(function (r) { if (!r.ok) throw new Error("pdf"); return r.arrayBuffer(); })
      .catch(function (e) { delete prBytes[k]; throw e; });
    return prBytes[k];
  }
  function prDoc(id) {
    if (!prDocs[id]) prDocs[id] = Promise.all([prPdfjs(), prGetBytes(id)]).then(function (a) {
      return a[0].getDocument({ data: new Uint8Array(a[1].slice(0)), isEvalSupported: false }).promise;
    }).catch(function (e) { delete prDocs[id]; throw e; });
    return prDocs[id];
  }

  /* ---- storage ---- */
  var prDbP = null;
  function prDb() {
    if (!prDbP) prDbP = new Promise(function (ok, no) {
      var q = indexedDB.open("sr-pdfrec", 2);   /* v1 had "vals" only; v2 adds stores and keeps everything in "vals" */
      q.onupgradeneeded = function () { var d = q.result; ["vals", "meta", "tpl"].forEach(function (n) { if (!d.objectStoreNames.contains(n)) d.createObjectStore(n); }); };
      q.onsuccess = function () { ok(q.result); }; q.onerror = function () { prDbP = null; no(q.error); };
    });
    return prDbP;
  }
  function prTx(store, mode, fn) {
    return prDb().then(function (d) {
      return new Promise(function (ok, no) {
        var t = d.transaction(store, mode), s = t.objectStore(store), out = fn(s);
        t.oncomplete = function () { ok(out && "result" in out ? out.result : out); }; t.onerror = t.onabort = function () { no(t.error); };
      });
    });
  }
  function prGet(store, k) { return prTx(store, "readonly", function (s) { return s.get(k); }); }
  function prPut(store, k, val) { return prTx(store, "readwrite", function (s) { if (val == null) s.delete(k); else s.put(val, k); }); }
  function prMeta(k, d) { return prGet("meta", k).then(function (r) { return r && r.x != null ? r.x : d; }); }
  function prSetMeta(k, x) { return prPut("meta", k, x == null ? null : { x: x, t: Date.now() }); }
  function prAllOf(store) {   /* [{ k, r }] */
    return prTx(store, "readonly", function (s) {
      var out = []; s.openCursor().onsuccess = function (e) { var c = e.target.result; if (c) { out.push({ k: c.key, r: c.value }); c.continue(); } };
      return { get result() { return out; } };
    });
  }
  function prYear() { var y = prDigits(((SR("B") || {}).settings || {}).year || "").replace(/\D/g, ""); return y || "0"; }
  function prKey(id, n, c) { return prYear() + "|" + (c || "1") + "|" + id + "|" + n; }
  function prLoad(id, n, c) { return prGet("vals", prKey(id, n, c)).then(function (r) { return (r && r.v) || {}; }); }
  function prSave(id, n, c, v) { return prPut("vals", prKey(id, n, c), prFilled(v) ? { v: v, t: Date.now() } : null); }
  function prFilled(v) { var n = 0; for (var i in v) if (v[i] !== "" && v[i] !== false && v[i] != null) n++; return n; }
  function prCopies(id, n) { return prMeta("copies|" + prYear() + "|" + id + "|" + n, null).then(function (x) { return x && x.length ? x : [{ c: "1", name: "" }]; }); }
  function prCopyName(cp) { return cp.name || "النسخة " + AR(cp.c); }
  function prTpl(id, n) { return prGet("tpl", id + "|" + n).then(function (r) { return r || null; }); }
  /* the page's fields after the user's corrections: [{ k, r: [x,y,w,h,type] }] */
  function prFields(p, tpl) {
    var out = [], del = {};
    tpl = tpl || {};
    (tpl.del || []).forEach(function (k) { del[k] = 1; });
    p.fields.forEach(function (r, i) { var k = String(i); if (!del[k]) out.push({ k: k, r: (tpl.mod && tpl.mod[k]) || r }); });
    Object.keys(tpl.add || {}).forEach(function (k) { out.push({ k: k, r: tpl.add[k] }); });
    return out;
  }
  /* page summary for lists: { st, copies, data } over every copy of this year */
  function prSummary() {
    var y = prYear() + "|";
    return Promise.all([prAllOf("vals"), prAllOf("meta")]).then(function (a) {
      var S = {};
      var get = function (id, n) { var k = id + "/" + n; return S[k] || (S[k] = { st: "", copies: 1, data: 0, txt: [] }); };
      a[0].forEach(function (x) { if (x.k.indexOf(y) !== 0) return; var p = x.k.split("|"), s = get(p[2], p[3]); if (prFilled(x.r.v)) { s.data++; if (!s.st) s.st = "fill"; } });
      var rank = { "": 0, draft: 1, fill: 2, done: 3, arch: 4 };
      a[1].forEach(function (x) {
        var p = x.k.split("|"), v = x.r && x.r.x;
        if (p[0] === "copies" && p[1] + "|" === y) get(p[2], p[3]).copies = (v || []).length || 1;
        if (p[0] === "st" && p[1] + "|" === y) { var s = get(p[3], p[4]); if (rank[v] > rank[s.st]) s.st = v; }
      });
      return S;
    });
  }

  /* ---- letterhead: official, and never the school named in the original files. The school line reads «مدرسة ......» and
     the administration line «الإدارة العامة للتعليم بمنطقة ......»; both are filled in automatically from «بيانات المدرسة»
     when it is set (on screen, in the filled copy and in the blank copy with school data). The plain blank copy keeps the dots. */
  var PR_HEAD = { school: "مدرسة ......", region: "الإدارة العامة للتعليم بمنطقة ......" };
  function prHead(withSchool) {
    if (!withSchool) return PR_HEAD;
    var st = (SR("B") || {}).settings || {}, sc = schoolName(), ad = String(st.admin || "").trim();
    if (/\.{3,}|…|\(مثال\)/.test(ad)) ad = "";
    return { school: sc || PR_HEAD.school, region: ad || PR_HEAD.region };
  }

  /* ---- routing ---- */
  var prSt = { zoom: 0, show: true, filter: "all", copyOf: {} };
  function prRoute() { var m = /^#pdf(?:\/(\w+)(?:\/(\d+))?)?$/.exec(location.hash || ""); return m ? { id: m[1] || "", n: m[2] ? +m[2] : 0 } : null; }
  function pdfPage(force) {
    var r = prRoute(); if (!r) return;
    var v = document.querySelector("main#view"); if (!v) return;
    var key = r.id + "/" + r.n, cur = document.getElementById("srxPdf");
    if (cur && cur.getAttribute("data-r") === key && !force) return;
    if (r.id && !prFile(r.id)) { location.hash = "#pdf"; return; }
    var f = r.id && prFile(r.id);
    if (r.n && (r.n < 1 || r.n > f[2])) { location.hash = "#pdf/" + r.id; return; }
    if (PV) { prFlush(PV); PV = null; }
    v.innerHTML = '<div class="wrap srx-page srp" id="srxPdf" data-r="' + key + '"></div>';
    var box = document.getElementById("srxPdf");
    if (!r.id) prIndex(box); else if (!r.n) prPages(box, f); else prViewer(box, f, r.n);
    if (typeof paintShell === "function") paintShell();
    if (!force) scrollTo(0, 0);
  }
  function prThumbHTML(id, n, o, label) {
    return '<a class="srp-th" href="#pdf/' + id + "/" + n + '" data-pn="' + n + '"><span class="srp-thc' + (o === "L" ? " l" : "") + '"><canvas data-id="' + id + '" data-n="' + n + '"></canvas></span><span class="srp-thn">' + label + ' <i data-prs="' + id + "/" + n + '"></i></span></a>';
  }

  /* ---- temporary lock (site only): no print, copy or export of the records while design and development go on.
     To reopen everything set PR_LOCK to false and rebuild. Filling, saving, backup and restore of the user's own data stay open. ---- */
  var PR_LOCK = !window.__srDesktop && !window.__srApp;
  var PR_LOCK_MSG = "لا يمكن الطباعة أو النسخ أو التصدير حاليًا حتى ننتهي من التصميم والتطوير.";
  function prLockNote() { return PR_LOCK ? '<p class="srp-lock" role="note">' + UI.doc + " " + PR_LOCK_MSG + "</p>" : ""; }
  function prLocked() { if (!PR_LOCK) return false; toast(PR_LOCK_MSG); return true; }
  if (PR_LOCK) {
    document.documentElement.classList.add("srp-locked");
    var prInRec = function (t) { return t && t.closest && t.closest("#srxPdf"); };
    var prIsField = function (t) { return t && t.closest && t.closest("input,textarea,select,[contenteditable=true]"); };
    ["copy", "cut"].forEach(function (ev) {
      document.addEventListener(ev, function (e) { if (prInRec(e.target) && !prIsField(e.target)) { e.preventDefault(); toast(PR_LOCK_MSG); } }, true);
    });
    document.addEventListener("contextmenu", function (e) { if (prInRec(e.target) && !prIsField(e.target)) e.preventDefault(); }, true);
    document.addEventListener("dragstart", function (e) { if (prInRec(e.target) && /^(CANVAS|IMG)$/.test(e.target.tagName)) e.preventDefault(); }, true);
    document.addEventListener("keydown", function (e) {
      if (!(e.ctrlKey || e.metaKey) || !document.getElementById("srxPdf")) return;
      if (/^p$/i.test(e.key)) { e.preventDefault(); e.stopPropagation(); toast(PR_LOCK_MSG); }
    }, true);
  }

  /* ---- #pdf: domains, favourites, search in what was entered ---- */
  function prIndex(box) {
    document.title = "السجلات والنماذج · السجلات المدرسية";
    var tot = PDF_FILES.reduce(function (a, f) { return a + f[2]; }, 0);
    box.innerHTML = crumbs([["السجلات والنماذج"]]) +
      '<header class="srx-ph">' + schoolIcon("records", "lg", null, icon("folder")) + '<div><h1>السجلات والنماذج</h1><p>' +
      "ملفات السجلات الأصلية كما هي (" + AR(PDF_FILES.length) + " ملفات، " + AR(tot) + " صفحة)، تُعبّأ إلكترونيًا فوق الصفحة الأصلية وتُحفظ على جهازك، ثم تُصدَّر أو تُطبع معبأة أو فارغة للتعبئة اليدوية.</p></div></header>" + prLockNote() +
      '<div class="srp-bar"><span class="srp-note">' + UI.doc + " العام الدراسي للحفظ: <b>" + esc(prYear() === "0" ? "غير محدد" : AR(prYear()) + "هـ") + '</b> · من «بيانات المدرسة»</span>' +
      '<span class="srp-sp"></span><button class="srx-btn" type="button" data-prx="exm">تصدير من عدة مجالات</button><button class="srx-btn" type="button" data-prx="bk">تنزيل نسخة من التعبئة</button><button class="srx-btn" type="button" data-prx="rs">استرجاع نسخة</button></div>' +
      '<div class="srx-tools"><div class="srx-fieldw">' + UI.search + '<input class="srx-field" type="search" id="srpQ" placeholder="ابحث فيما عبّأته: اسم، رقم، عبارة…" autocomplete="off" aria-label="ابحث فيما عبّأته"></div><span class="srx-count" id="srpQN" role="status"></span></div>' +
      '<div id="srpRes"></div>' +
      '<div class="srp-files">' + PDF_FILES.map(function (f) {
        return '<a class="srp-file" href="#pdf/' + f[0] + '">' + schoolIcon({ kind: "record", id: f[0] }, 84, null, icon(f[3])) + '<span class="tx"><b>' + esc(f[1]) + "</b><small>" + AR(f[2]) + ' صفحة · <span data-prc="' + f[0] + '">…</span></small></span><span class="srp-go">' + (SI.arrow || "") + "</span></a>";
      }).join("") + "</div>" +
      '<section class="srp-favs" id="srpFavs" hidden><h2>المفضلة</h2><div class="srp-thumbs" id="srpFavT"></div></section>';
    Promise.all([prSummary(), prMeta("fav", []), prManifest()]).then(function (a) {
      var S = a[0], c = {}, arch = {};
      Object.keys(S).forEach(function (k) { var id = k.split("/")[0]; if (S[k].data || S[k].st) c[id] = (c[id] || 0) + 1; });
      [].forEach.call(box.querySelectorAll("[data-prc]"), function (s) { var n = c[s.getAttribute("data-prc")] || 0; s.textContent = n ? "بدأ العمل في " + cnt(n, PAGES) : "لم تبدأ التعبئة"; });
      var fav = a[1].filter(function (k) { var p = k.split("/"), f = prFile(p[0]); return f && +p[1] >= 1 && +p[1] <= f[2]; });
      if (fav.length) {
        document.getElementById("srpFavs").hidden = false;
        var th = document.getElementById("srpFavT");
        th.innerHTML = fav.map(function (k) { var p = k.split("/"), pg = a[2][p[0]].pages[+p[1] - 1]; return prThumbHTML(p[0], +p[1], pg.o, esc(prFile(p[0])[1]) + " · صفحة " + AR(p[1])); }).join("");
        prThumbs(th); prPaintStatus(th, S);
      }
    }).catch(function () { [].forEach.call(box.querySelectorAll("[data-prc]"), function (s) { s.textContent = ""; }); });
    var q = document.getElementById("srpQ"), qt = 0;
    q.addEventListener("input", function () { clearTimeout(qt); qt = setTimeout(function () { prSearch(q.value.trim()); }, 200); });
  }
  function prSearch(q) {
    var res = document.getElementById("srpRes"), n = document.getElementById("srpQN"); if (!res) return;
    if (!q) { res.innerHTML = ""; n.textContent = ""; return; }
    var nq = norm(q), y = prYear() + "|";
    prAllOf("vals").then(function (all) {
      var hits = [];
      all.forEach(function (x) {
        if (x.k.indexOf(y) !== 0) return;
        var p = x.k.split("|"), f = prFile(p[2]); if (!f) return;
        for (var i in x.r.v) { var t = x.r.v[i]; if (typeof t !== "string" || /^data:/.test(t)) continue; if (norm(t).indexOf(nq) >= 0) { hits.push({ f: f, n: +p[3], c: p[1], t: t }); break; } }
      });
      n.textContent = hits.length ? cnt(hits.length, PAGES) : "لا نتائج";
      res.innerHTML = hits.length ? '<ul class="srp-hits">' + hits.slice(0, 100).map(function (h) {
        return '<li><a href="#pdf/' + h.f[0] + "/" + h.n + '" data-cp="' + esc(h.c) + '"><b>' + esc(h.f[1]) + " · صفحة " + AR(h.n) + (h.c !== "1" ? " · النسخة " + AR(h.c) : "") + "</b><small>" + esc(h.t.slice(0, 120)) + "</small></a></li>";
      }).join("") + "</ul>" : "";
    });
  }

  /* ---- thumbnails ---- */
  var prThumbQ = [], prThumbBusy = 0, prThumbIO = null;
  function prThumbNext() {
    while (prThumbBusy < 2 && prThumbQ.length) {
      var j = prThumbQ.shift(); if (!j.cv.isConnected) continue;
      prThumbBusy++;
      (function (j) {
        prDoc(j.id).then(function (d) { return d.getPage(j.n); }).then(function (pg) {
          var vp1 = pg.getViewport({ scale: 1 }), s = (j.cv.clientWidth || 160) * Math.min(2, devicePixelRatio || 1) / vp1.width, vp = pg.getViewport({ scale: s });
          j.cv.width = Math.ceil(vp.width); j.cv.height = Math.ceil(vp.height);
          return pg.render({ canvasContext: j.cv.getContext("2d"), viewport: vp }).promise;
        }).catch(function () {}).then(function () { prThumbBusy--; j.cv.classList.add("on"); prThumbNext(); });
      })(j);
    }
  }
  function prThumbs(root) {
    if (!prThumbIO) prThumbIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { prThumbIO.unobserve(e.target); prThumbQ.push({ id: e.target.getAttribute("data-id"), n: +e.target.getAttribute("data-n"), cv: e.target }); prThumbNext(); } });
    }, { rootMargin: "300px" });
    [].forEach.call(root.querySelectorAll("canvas[data-n]"), function (c) { prThumbIO.observe(c); });
  }
  function prPaintStatus(root, S) {
    [].forEach.call(root.querySelectorAll("[data-prs]"), function (i) {
      var s = S[i.getAttribute("data-prs")]; if (!s || (!s.st && s.copies < 2)) { i.className = ""; i.textContent = ""; return; }
      i.className = "srp-st on s-" + (s.st || "none");
      i.textContent = (s.st ? PR_ST[s.st] : "") + (s.copies > 1 ? (s.st ? " · " : "") + cnt(s.copies, COPIES) : "");
    });
  }

  /* ---- #pdf/<file>: pages, filters ---- */
  function prPages(box, f) {
    document.title = f[1] + " · السجلات المدرسية";
    var FL = [["all", "الكل"], ["fav", "المفضلة"], ["fill", "قيد التعبئة"], ["draft", "مسودة"], ["done", "مكتمل"], ["arch", "مؤرشف"], ["none", "لم تبدأ"]];
    box.innerHTML = crumbs([["السجلات والنماذج", "#pdf"], [f[1]]]) +
      '<header class="srx-ph">' + schoolIcon({ kind: "record", id: f[0] }, 96, null, icon(f[3])) + '<div><h1>' + esc(f[1]) + "</h1><p>" + AR(f[2]) + " صفحة من الملف الأصلي. اختر الصفحة لتعبئتها أو تصديرها.</p></div></header>" + prLockNote() +
      '<div class="srp-bar"><div class="srp-chips" role="group" aria-label="تصفية الصفحات">' + FL.map(function (x) { return '<button type="button" class="srp-chip" data-srx-free data-prf="' + x[0] + '" aria-pressed="' + (prSt.filter === x[0]) + '">' + x[1] + "</button>"; }).join("") +
      '</div><span class="srp-sp"></span><span class="srp-note" id="srpLoad">جارٍ تحميل الملف…</span><button class="srx-btn" type="button" data-prx="ex">تصدير أو طباعة من هذا الملف</button></div>' +
      '<div class="srp-thumbs" id="srpThumbs"></div><p class="srp-note" id="srpNone" hidden>لا توجد صفحات بهذه الحالة.</p>';
    Promise.all([prManifest(), prSummary(), prMeta("fav", [])]).then(function (a) {
      var mf = a[0][f[0]], th = document.getElementById("srpThumbs"); if (!th) return;
      th.innerHTML = mf.pages.map(function (p) { return prThumbHTML(f[0], p.n, p.o, "صفحة " + AR(p.n) + (p.o === "L" ? " · أفقية" : "")); }).join("");
      prThumbs(th); prPaintStatus(th, a[1]);
      box._S = a[1]; box._fav = a[2]; prFilter(box, f);
    }).then(function () { var l = document.getElementById("srpLoad"); if (l) l.textContent = ""; })
      .catch(function () { var l = document.getElementById("srpLoad"); if (l) l.textContent = "تعذّر تحميل الملف. تحقق من الاتصال ثم أعد فتح الصفحة."; });
    prDoc(f[0]).catch(function () {});
  }
  function prFilter(box, f) {
    var S = box._S || {}, fav = box._fav || [], k = prSt.filter, shown = 0;
    [].forEach.call(box.querySelectorAll(".srp-th"), function (a) {
      var n = a.getAttribute("data-pn"), s = S[f[0] + "/" + n] || {}, st = s.st || "none";
      var on = k === "all" || (k === "fav" ? fav.indexOf(f[0] + "/" + n) >= 0 : st === k);
      a.hidden = !on; if (on) shown++;
    });
    [].forEach.call(box.querySelectorAll("[data-prf]"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-prf") === k); });
    var none = document.getElementById("srpNone"); if (none) none.hidden = !!shown;
  }

  /* ---- viewer + fill layer + field editor ---- */
  var PV = null;   /* { f, n, p, tpl, fl, c, copies, v, st, fav, undo, redo, timer, dirty, preview, edit, sel, tundo, tredo } */
  function prFs(fl) { return Math.max(5, Math.min(fl[4] === "m" ? 10.5 : 12, fl[3] * (fl[4] === "c" ? 0.8 : 0.68))); }
  function prPos(p, r) { return "left:" + (r[0] / p.w * 100).toFixed(3) + "%;top:" + (r[1] / p.h * 100).toFixed(3) + "%;width:" + (r[2] / p.w * 100).toFixed(3) + "%;height:" + (r[3] / p.h * 100).toFixed(3) + "%"; }
  var SVGI = null;   /* built on first use: SVG() is defined later in the shell */
  function prIcons() { return SVGI || (SVGI = {
    undo: SVG('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    redo: SVG('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>'),
    star: SVG('<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
    edit: SVG('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>')
  }); }
  function prViewer(box, f, n) {
    document.title = f[1] + " · صفحة " + AR(n) + " · السجلات المدرسية";
    box.classList.add("srp-v");
    var SVGI = prIcons();
    box.innerHTML = crumbs([["السجلات والنماذج", "#pdf"], [f[1], "#pdf/" + f[0]], ["صفحة " + AR(n)]]) +
      '<div class="srp-tb" role="toolbar" aria-label="أدوات الصفحة">' +
        '<a class="srx-btn ic" href="#pdf/' + f[0] + "/" + (n - 1) + '"' + (n > 1 ? "" : ' aria-disabled="true" tabindex="-1"') + ' aria-label="الصفحة السابقة">›</a>' +
        '<label class="srp-pn">صفحة <input type="number" min="1" max="' + f[2] + '" value="' + n + '" id="srpN" aria-label="رقم الصفحة"> من ' + AR(f[2]) + "</label>" +
        '<a class="srx-btn ic" href="#pdf/' + f[0] + "/" + (n + 1) + '"' + (n < f[2] ? "" : ' aria-disabled="true" tabindex="-1"') + ' aria-label="الصفحة التالية">‹</a>' +
        '<span class="srp-sep"></span>' +
        '<button class="srx-btn ic" type="button" data-prx="zo" data-srx-free aria-label="تصغير">−</button><button class="srx-btn" type="button" data-prx="fit" data-srx-free id="srpZ">ملاءمة العرض</button><button class="srx-btn ic" type="button" data-prx="zi" data-srx-free aria-label="تكبير">+</button>' +
        '<span class="srp-sep"></span>' +
        '<button class="srx-btn" type="button" data-prx="mode" data-srx-free id="srpMode" aria-pressed="false">معاينة</button>' +
        '<button class="srx-btn" type="button" data-prx="show" data-srx-free id="srpShow" aria-pressed="true">إخفاء الحقول</button>' +
        '<button class="srx-btn ic" type="button" data-prx="un" aria-label="تراجع" title="تراجع">' + SVGI.undo + '</button><button class="srx-btn ic" type="button" data-prx="re" aria-label="إعادة" title="إعادة">' + SVGI.redo + "</button>" +
        '<button class="srx-btn ic srp-fav" type="button" data-prx="fav" id="srpFav" aria-pressed="false" aria-label="إضافة إلى المفضلة" title="المفضلة">' + SVGI.star + "</button>" +
        '<span class="srp-sp"></span><span class="srp-save" id="srpSave" role="status">—</span>' +
        '<button class="srx-btn" type="button" data-prx="sv">حفظ</button><button class="srx-btn pri" type="button" data-prx="ex">تصدير وطباعة</button>' +
        '<div class="srp-tb2">' +
          '<label class="srp-sel">النسخة <select id="srpCopy" aria-label="نسخة النموذج"></select></label>' +
          '<button class="srx-btn" type="button" data-prx="cnew">＋ نسخة جديدة</button>' +
          '<button class="srx-btn" type="button" data-prx="cdel" id="srpCDel" hidden>حذف هذه النسخة</button>' +
          '<label class="srp-sel">الحالة <select id="srpStSel" aria-label="حالة الصفحة"><option value="">تلقائية</option><option value="draft">مسودة</option><option value="done">مكتمل</option><option value="arch">مؤرشف</option></select></label>' +
          '<span class="srp-stv" id="srpStV"></span><span class="srp-sp"></span>' +
          '<button class="srx-btn" type="button" data-prx="edit" id="srpEditB" aria-pressed="false">' + SVGI.edit + " تحرير الحقول</button>" +
        "</div>" +
      "</div>" +
      '<div class="srp-ed" id="srpEd" hidden role="toolbar" aria-label="أدوات تحرير الحقول">' +
        '<span class="srp-edh">تحرير الحقول: اسحب على مكان فارغ لإضافة حقل، واسحب الحقل لتحريكه، وزاويته لتغيير حجمه.</span>' +
        '<label class="srp-sel">النوع <select id="srpEType" disabled aria-label="نوع الحقل">' + PR_TYPES.map(function (t) { return '<option value="' + t[0] + '">' + t[1] + "</option>"; }).join("") + "</select></label>" +
        '<button class="srx-btn" type="button" data-pre="dup" disabled>تكرار الحقل</button><button class="srx-btn" type="button" data-pre="del" disabled>حذف الحقل</button>' +
        '<button class="srx-btn ic" type="button" data-pre="un" aria-label="تراجع عن آخر تعديل للحقول">' + SVGI.undo + '</button><button class="srx-btn ic" type="button" data-pre="re" aria-label="إعادة تعديل الحقول">' + SVGI.redo + "</button>" +
        '<span class="srp-sp"></span><button class="srx-btn" type="button" data-pre="reset">استعادة الحقول الآلية</button><button class="srx-btn pri" type="button" data-pre="done">إنهاء التحرير</button>' +
      "</div>" +
      '<div class="srp-stage" id="srpStage"><div class="srp-pg" id="srpPg"><canvas id="srpCv"></canvas><div class="srp-hd" id="srpHd"></div><div class="srp-ov" id="srpOv"></div></div><p class="srp-note" id="srpMsg">جارٍ تحميل الصفحة…</p></div>';
    var me = PV = { f: f, n: n, p: null, tpl: null, fl: [], c: prSt.copyOf[f[0] + "/" + n] || "1", copies: [], v: {}, st: "", undo: [], redo: [], timer: 0, dirty: false, preview: false, edit: false, sel: null, tundo: [], tredo: [] };
    document.getElementById("srpN").addEventListener("change", function () { var k = Math.max(1, Math.min(f[2], +prDigits(this.value) || 1)); location.hash = "#pdf/" + f[0] + "/" + k; });
    document.getElementById("srpCopy").addEventListener("change", function () { prSwitchCopy(me, this.value); });
    document.getElementById("srpStSel").addEventListener("change", function () { prSetStatus(me, this.value); });
    document.getElementById("srpEType").addEventListener("change", function () { prEditType(me, this.value); });
    Promise.all([prManifest(), prTpl(f[0], n), prCopies(f[0], n), prMeta("fav", [])]).then(function (a) {
      if (PV !== me) return;
      me.p = a[0][f[0]].pages[n - 1]; me.tpl = a[1]; me.fl = prFields(me.p, me.tpl); me.copies = a[2];
      if (!me.copies.some(function (x) { return x.c === me.c; })) me.c = "1";
      prPaintFav(me, a[3].indexOf(f[0] + "/" + n) >= 0);
      return prLoadCopy(me).then(function () { return prRender(me); });
    }).catch(function () { var m = document.getElementById("srpMsg"); if (m) m.textContent = "تعذّر تحميل الصفحة. تحقق من الاتصال ثم أعد فتحها."; });
  }
  function prLoadCopy(me) {
    return Promise.all([prLoad(me.f[0], me.n, me.c), prMeta("st|" + prYear() + "|" + me.c + "|" + me.f[0] + "|" + me.n, "")]).then(function (a) {
      if (PV !== me) return;
      me.v = a[0]; me.st = a[1] || ""; me.undo = []; me.redo = [];
      var sel = document.getElementById("srpCopy");
      sel.innerHTML = me.copies.map(function (x) { return '<option value="' + esc(x.c) + '"' + (x.c === me.c ? " selected" : "") + ">" + esc(prCopyName(x)) + "</option>"; }).join("");
      document.getElementById("srpCDel").hidden = me.c === "1";
      document.getElementById("srpStSel").value = me.st;
      prBuildFields(me); prSaved(me, "saved"); prPaintSt(me);
    });
  }
  function prSwitchCopy(me, c) {
    prFlush(me).then(function () { me.c = c; prSt.copyOf[me.f[0] + "/" + me.n] = c; return prLoadCopy(me); });
  }
  function prNewCopy(me) {
    prFlush(me).then(function () {
      var max = me.copies.reduce(function (a, x) { return Math.max(a, +x.c || 0); }, 0), c = String(max + 1);
      me.copies = me.copies.concat([{ c: c, name: "" }]);
      return prSetMeta("copies|" + prYear() + "|" + me.f[0] + "|" + me.n, me.copies).then(function () {
        me.c = c; prSt.copyOf[me.f[0] + "/" + me.n] = c; toast("✓ أُنشئت " + prCopyName({ c: c }) + " من هذا النموذج"); return prLoadCopy(me);
      });
    });
  }
  function prDelCopy(me) {
    if (me.c === "1") return;
    var name = prCopyName(me.copies.filter(function (x) { return x.c === me.c; })[0] || { c: me.c });
    var m = modal('<h2 class="srx-mt">حذف ' + esc(name) + "</h2><p>ستُحذف بيانات " + esc(name) + " من هذه الصفحة نهائيًا من هذا الجهاز، ولا يمكن التراجع عن ذلك. تبقى النسخ الأخرى كما هي.</p>" +
      '<div class="srx-mb"><button class="srx-btn danger" type="button" data-go>حذف النسخة نهائيًا</button><button class="srx-btn" type="button" data-close>إلغاء</button></div>');
    m.el.querySelector("[data-go]").onclick = function () {
      clearTimeout(me.timer); me.dirty = false;
      var y = prYear(), c = me.c;
      me.copies = me.copies.filter(function (x) { return x.c !== c; });
      Promise.all([prPut("vals", prKey(me.f[0], me.n, c), null), prSetMeta("st|" + y + "|" + c + "|" + me.f[0] + "|" + me.n, null),
        prSetMeta("copies|" + y + "|" + me.f[0] + "|" + me.n, me.copies.length > 1 ? me.copies : null)]).then(function () {
        m.close(); me.c = "1"; prSt.copyOf[me.f[0] + "/" + me.n] = "1"; toast("حُذفت " + name); prLoadCopy(me);
      });
    };
  }
  function prSetStatus(me, st) {
    me.st = st; prPaintSt(me);
    prSetMeta("st|" + prYear() + "|" + me.c + "|" + me.f[0] + "|" + me.n, st || null).then(function () { toast(st ? "✓ الحالة: " + PR_ST[st] : "الحالة تُحسب تلقائيًا"); });
  }
  function prPaintSt(me) {
    var el = document.getElementById("srpStV"); if (!el) return;
    var s = me.st || (prFilled(me.v) ? "fill" : "");
    el.className = "srp-stv srp-st on s-" + (s || "none"); el.textContent = PR_ST[s];
  }
  function prPaintFav(me, on) {
    me.fav = on; var b = document.getElementById("srpFav"); if (!b) return;
    b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "إزالة من المفضلة" : "إضافة إلى المفضلة"); b.classList.toggle("on", on);
  }
  function prToggleFav(me) {
    var k = me.f[0] + "/" + me.n;
    prMeta("fav", []).then(function (fav) {
      var on = fav.indexOf(k) < 0; fav = fav.filter(function (x) { return x !== k; }); if (on) fav.unshift(k);
      return prSetMeta("fav", fav).then(function () { prPaintFav(me, on); toast(on ? "✓ أُضيفت الصفحة إلى المفضلة" : "أُزيلت الصفحة من المفضلة"); });
    });
  }

  function prFieldHTML(me, x) {
    var r = x.r, t = r[4], v = me.v[x.k], st = 'style="' + prPos(me.p, r) + ";--fs:" + prFs(r).toFixed(1) + '"', a = 'data-i="' + esc(x.k) + '" ' + st;
    if (t === "c") return '<button type="button" class="srp-f c' + (v ? " on" : "") + '" ' + a + ' role="checkbox" aria-checked="' + !!v + '" aria-label="مربع اختيار">' + (v ? "✓" : "") + "</button>";
    if (t === "sig" || t === "img") {
      var label = t === "sig" ? "توقيع" : "ختم أو صورة";
      var content = prImageValue(v) ? '<img alt="" src="' + esc(v) + '">' : "<span>" + esc(v || label) + "</span>";
      return '<button type="button" class="srp-f img' + (v ? " on" : "") + '" ' + a + ' aria-label="' + label + '">' + content + "</button>";
    }
    if (t === "m") return '<textarea class="srp-f m" ' + a + ' dir="auto" aria-label="حقل نصي">' + esc(v || "") + "</textarea>";
    return '<input class="srp-f ' + t + '" ' + a + ' dir="auto" value="' + esc(v || "") + '" aria-label="' + ({ num: "رقم الخطاب", att: "المرفقات", date: "التاريخ", dt: "التاريخ" }[t] || "حقل نصي") + '"' + (t === "date" || t === "dt" ? ' placeholder=" "' : "") + ">";
  }
  function prBuildFields(me) {
    var p = me.p, ov = document.getElementById("srpOv"), hd = document.getElementById("srpHd"); if (!ov) return;
    if (me.edit) return prBuildEdit(me);
    ov.innerHTML = me.fl.map(function (x) { return prFieldHTML(me, x); }).join("");
    var h = prHead(true);
    hd.innerHTML = ["school", "region"].map(function (k) {
      var b = p.head[k]; if (!b) return "";
      return '<span class="srp-lh" style="left:' + ((b[0] - 18) / p.w * 100).toFixed(3) + "%;top:" + ((b[1] - 2) / p.h * 100).toFixed(3) + "%;width:" + ((b[2] + 20) / p.w * 100).toFixed(3) + "%;height:" + ((b[3] + 6) / p.h * 100).toFixed(3) + '%;--fs:' + (b[3] * 0.62).toFixed(1) + '">' + esc(h[k]) + "</span>";
    }).join("");
    ov.oninput = function (e) {
      var t = e.target, i = t.getAttribute("data-i"); if (i == null || me.edit) return;
      var old = me.v[i] == null ? "" : me.v[i];
      if (!t._u) { me.undo.push([i, old]); me.redo = []; t._u = 1; }
      me.v[i] = t.value; prDirty(me);
    };
    ov.onfocusout = function (e) { if (e.target._u) e.target._u = 0; };
    ov.onclick = function (e) {
      if (me.preview || me.edit) return;
      var t = e.target.closest(".srp-f.c");
      if (t) { var i = t.getAttribute("data-i"), now = !me.v[i]; me.undo.push([i, !!me.v[i]]); me.redo = []; me.v[i] = now; prPaintField(me, i); prDirty(me); return; }
      var g = e.target.closest(".srp-f.img"); if (g) prImgModal(me, g.getAttribute("data-i"));
    };
    prMode(me);
  }
  function prPaintField(me, i) {
    var t = document.querySelector('#srpOv [data-i="' + i + '"]'); if (!t) return;
    var v = me.v[i];
    if (t.classList.contains("c")) { t.classList.toggle("on", !!v); t.setAttribute("aria-checked", !!v); t.textContent = v ? "✓" : ""; }
    else if (t.classList.contains("img")) { var x = me.fl.filter(function (q) { return q.k === i; })[0]; if (x) t.outerHTML = prFieldHTML(me, x); }
    else t.value = v || "";
  }
  function prSetVal(me, i, val) { var old = me.v[i] == null ? "" : me.v[i]; me.undo.push([i, old]); me.redo = []; me.v[i] = val; prPaintField(me, i); prDirty(me); }
  function prDirty(me) {
    me.dirty = true; prSaved(me, "wait"); prPaintSt(me);
    clearTimeout(me.timer); me.timer = setTimeout(function () { prFlush(me); }, 700);
  }
  function prFlush(me) {
    clearTimeout(me.timer); if (!me || !me.dirty) return Promise.resolve();
    me.dirty = false; prSaved(me, "busy");
    var snap = JSON.parse(JSON.stringify(me.v));
    return prSave(me.f[0], me.n, me.c, snap).then(function () { if (!me.dirty) prSaved(me, "saved"); }, function () { me.dirty = true; prSaved(me, "err"); });
  }
  function prSaved(me, s) {
    var el = document.getElementById("srpSave"); if (!el || PV !== me) return;
    el.className = "srp-save " + s;
    el.textContent = { wait: "تعديلات لم تُحفظ بعد", busy: "جارٍ الحفظ…", saved: prFilled(me.v) ? "✓ محفوظ على هذا الجهاز" : "لم تبدأ التعبئة", err: "تعذّر الحفظ — أعد المحاولة" }[s];
  }
  function prUndo(me, back) {
    var a = back ? me.undo : me.redo, b = back ? me.redo : me.undo, x = a.pop(); if (!x) { toast(back ? "لا يوجد ما يُتراجع عنه" : "لا يوجد ما يُعاد"); return; }
    var i = x[0], cur = me.v[i] == null ? "" : me.v[i]; b.push([i, cur]); me.v[i] = x[1]; prPaintField(me, i); prDirty(me);
  }
  function prMode(me) {
    var box = document.getElementById("srxPdf"); if (!box) return;
    box.classList.toggle("srp-prev", !!me.preview); box.classList.toggle("srp-hide", !prSt.show && !me.edit); box.classList.toggle("srp-edit", !!me.edit);
    [].forEach.call(document.querySelectorAll("#srpOv input, #srpOv textarea"), function (t) { t.readOnly = !!me.preview; });
    var m = document.getElementById("srpMode"), s = document.getElementById("srpShow");
    if (m) { m.textContent = me.preview ? "تعبئة" : "معاينة"; m.setAttribute("aria-pressed", !!me.preview); }
    if (s) { s.textContent = prSt.show ? "إخفاء الحقول" : "إظهار الحقول"; s.setAttribute("aria-pressed", prSt.show); }
  }
  var prRT = null;
  function prRender(me) {
    var st = document.getElementById("srpStage"), pg = document.getElementById("srpPg"), cv = document.getElementById("srpCv"); if (!st || !me.p) return;
    var p = me.p, avail = Math.max(280, st.clientWidth - 2), fit = Math.min(avail, p.o === "L" ? 1100 : 860), w = Math.round(prSt.zoom ? fit * prSt.zoom : fit), h = Math.round(w * p.h / p.w);
    pg.style.width = w + "px"; pg.style.height = h + "px"; pg.style.setProperty("--k", (w / p.w).toFixed(4));
    var z = document.getElementById("srpZ"); if (z) z.textContent = prSt.zoom ? "ملاءمة العرض · " + AR(Math.round(prSt.zoom * 100)) + "٪" : "ملاءمة العرض";
    return prDoc(me.f[0]).then(function (d) { return d.getPage(me.n); }).then(function (page) {
      if (PV !== me) return;
      var dpr = Math.min(3, devicePixelRatio || 1), vp = page.getViewport({ scale: w * dpr / p.w });
      if (prRT) try { prRT.cancel(); } catch (e) {}
      var off = document.createElement("canvas"); off.width = Math.ceil(vp.width); off.height = Math.ceil(vp.height);
      prRT = page.render({ canvasContext: off.getContext("2d"), viewport: vp });
      return prRT.promise.then(function () {
        if (PV !== me) return;
        cv.width = off.width; cv.height = off.height; cv.getContext("2d").drawImage(off, 0, 0);
        var m = document.getElementById("srpMsg"); if (m) m.textContent = "";
        pg.classList.add("on");
        prDoc(me.f[0]).then(function (d) { if (me.n > 1) d.getPage(me.n - 1); if (me.n < me.f[2]) d.getPage(me.n + 1); });
      }, function () {});
    });
  }
  var prRz = 0;
  addEventListener("resize", function () { clearTimeout(prRz); prRz = setTimeout(function () { if (PV && document.getElementById("srpPg")) prRender(PV); }, 200); });
  addEventListener("hashchange", function () { if (PV) prFlush(PV); if (PV && !document.getElementById("srpOv")) PV = null; });
  addEventListener("pagehide", function () { if (PV) prFlush(PV); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && PV) prFlush(PV); });

  /* ---- field editor ---- */
  function prEditToggle(me, on) {
    if (on) { prFlush(me); me.preview = false; }
    me.edit = on; me.sel = null;
    document.getElementById("srpEd").hidden = !on;
    var b = document.getElementById("srpEditB"); b.setAttribute("aria-pressed", on); b.classList.toggle("pri", on);
    prBuildFields(me); prMode(me); prEditPanel(me);
  }
  function prBuildEdit(me) {
    var p = me.p, ov = document.getElementById("srpOv"), name = {}; PR_TYPES.forEach(function (t) { name[t[0]] = t[1]; });
    ov.innerHTML = me.fl.map(function (x) {
      return '<div class="srp-e t-' + x.r[4] + (me.sel === x.k ? " sel" : "") + '" data-k="' + esc(x.k) + '" style="' + prPos(p, x.r) + '" title="' + esc(name[x.r[4]] || "حقل") + '"><span class="h" aria-hidden="true"></span></div>';
    }).join("");
    ov.oninput = ov.onclick = ov.onfocusout = null;
    prMode(me);
  }
  function prEditPanel(me) {
    var x = me.fl.filter(function (q) { return q.k === me.sel; })[0], ty = document.getElementById("srpEType");
    ty.disabled = !x; if (x) ty.value = PR_TYPES.some(function (t) { return t[0] === x.r[4]; }) ? x.r[4] : "t";
    [].forEach.call(document.querySelectorAll('#srpEd [data-pre="dup"], #srpEd [data-pre="del"]'), function (b) { b.disabled = !x; });
  }
  function prTplSnap(me) { return JSON.stringify(me.tpl || {}); }
  function prTplOp(me, fn) {
    me.tundo.push(prTplSnap(me)); me.tredo = [];
    var t = me.tpl ? JSON.parse(JSON.stringify(me.tpl)) : { add: {}, mod: {}, del: [], seq: 0 };
    t.add = t.add || {}; t.mod = t.mod || {}; t.del = t.del || []; t.seq = t.seq || 0;
    fn(t); prTplCommit(me, t);
  }
  function prTplCommit(me, t) {
    var empty = !t || (!Object.keys(t.add || {}).length && !Object.keys(t.mod || {}).length && !(t.del || []).length);
    me.tpl = empty ? null : t; if (me.tpl) me.tpl.t = Date.now();
    me.fl = prFields(me.p, me.tpl);
    if (me.sel && !me.fl.some(function (q) { return q.k === me.sel; })) me.sel = null;
    prBuildEdit(me); prEditPanel(me);
    prPut("tpl", me.f[0] + "|" + me.n, me.tpl).catch(function () { toast("تعذّر حفظ تعديل الحقول"); });
  }
  function prSetRect(t, k, r) { if (/^a/.test(k)) t.add[k] = r; else t.mod[k] = r; }
  function prEditType(me, type) {
    var x = me.fl.filter(function (q) { return q.k === me.sel; })[0]; if (!x) return;
    prTplOp(me, function (t) { var r = x.r.slice(); r[4] = type; prSetRect(t, x.k, r); });
  }
  function prEditDel(me) {
    var k = me.sel; if (!k) return;
    prTplOp(me, function (t) { if (/^a/.test(k)) delete t.add[k]; else { delete t.mod[k]; if (t.del.indexOf(k) < 0) t.del.push(k); } });
    toast("حُذف الحقل من الصفحة. ما كُتب فيه سابقًا يبقى محفوظًا ويعود إن استعدت الحقول الآلية");
  }
  function prEditDup(me) {
    var x = me.fl.filter(function (q) { return q.k === me.sel; })[0]; if (!x) return;
    var k; prTplOp(me, function (t) { t.seq++; k = "a" + t.seq; var r = x.r.slice(); r[1] = Math.min(me.p.h - r[3], r[1] + r[3] + 2); t.add[k] = r; });
    me.sel = k; prBuildEdit(me); prEditPanel(me);
  }
  function prEditUndo(me, back) {
    var a = back ? me.tundo : me.tredo, b = back ? me.tredo : me.tundo; if (!a.length) { toast(back ? "لا يوجد ما يُتراجع عنه" : "لا يوجد ما يُعاد"); return; }
    b.push(prTplSnap(me)); var t = JSON.parse(a.pop()); prTplCommit(me, Object.keys(t).length ? t : null);
  }
  function prEditReset(me) {
    if (!me.tpl) { toast("الحقول في هذه الصفحة هي الحقول الآلية"); return; }
    me.tundo.push(prTplSnap(me)); me.tredo = []; prTplCommit(me, null); toast("استُعيدت الحقول الآلية لهذه الصفحة. يمكنك التراجع");
  }
  /* pointer: drag a field to move it, its corner to resize, empty space to draw a new field */
  var prDrag = null;
  document.addEventListener("pointerdown", function (e) {
    var me = PV; if (!me || !me.edit || e.button > 0) return;
    var ov = e.target.closest && e.target.closest("#srpOv"); if (!ov) return;
    var pg = document.getElementById("srpPg"), R = pg.getBoundingClientRect(), k = R.width / me.p.w;
    var pt = function (ev) { return [(ev.clientX - R.left) / k, (ev.clientY - R.top) / k]; }, b = e.target.closest(".srp-e"), s = pt(e);
    if (b) {
      me.sel = b.getAttribute("data-k");
      [].forEach.call(ov.querySelectorAll(".srp-e.sel"), function (q) { q.classList.remove("sel"); }); b.classList.add("sel"); prEditPanel(me);
      var x = me.fl.filter(function (q) { return q.k === me.sel; })[0];
      prDrag = { me: me, el: b, k: me.sel, r0: x.r.slice(), s: s, rs: e.target.classList.contains("h"), pt: pt, moved: false };
    } else {
      var el = document.createElement("div"); el.className = "srp-e new"; ov.appendChild(el);
      prDrag = { me: me, el: el, k: null, r0: [s[0], s[1], 0, 0, "t"], s: s, nw: true, pt: pt, moved: false };
      me.sel = null; [].forEach.call(ov.querySelectorAll(".srp-e.sel"), function (q) { q.classList.remove("sel"); }); prEditPanel(me);
    }
    try { ov.setPointerCapture(e.pointerId); } catch (_) {}
    e.preventDefault();
  });
  function prDragRect(d, ev) {
    var q = d.pt(ev), dx = q[0] - d.s[0], dy = q[1] - d.s[1], r = d.r0.slice(), P = d.me.p, R5 = function (v) { return Math.round(v * 2) / 2; };
    if (d.nw) r = [Math.min(d.s[0], q[0]), Math.min(d.s[1], q[1]), Math.abs(dx), Math.abs(dy), "t"];
    else if (d.rs) { r[0] = Math.min(r[0] + r[2] - 6, r[0] + dx); r[2] = d.r0[2] - (r[0] - d.r0[0]); r[3] = Math.max(6, r[3] + dy); }
    else { r[0] += dx; r[1] += dy; }
    r[0] = R5(Math.max(0, Math.min(P.w - r[2], r[0]))); r[1] = R5(Math.max(0, Math.min(P.h - r[3], r[1]))); r[2] = R5(Math.min(r[2], P.w)); r[3] = R5(Math.min(r[3], P.h));
    d.moved = d.moved || Math.abs(dx) > 1 || Math.abs(dy) > 1;
    return r;
  }
  document.addEventListener("pointermove", function (e) {
    var d = prDrag; if (!d) return;
    var r = prDragRect(d, e); d.el.setAttribute("style", prPos(d.me.p, r));
  });
  document.addEventListener("pointerup", function (e) {
    var d = prDrag; if (!d) return; prDrag = null;
    var me = d.me, r = prDragRect(d, e);
    if (d.nw) {
      d.el.remove();
      if (r[2] < 6 || r[3] < 6) return;
      r[4] = r[3] >= 30 ? "m" : "t";
      var k; prTplOp(me, function (t) { t.seq++; k = "a" + t.seq; t.add[k] = r; });
      me.sel = k; prBuildEdit(me); prEditPanel(me); return;
    }
    if (!d.moved) return;
    prTplOp(me, function (t) { prSetRect(t, d.k, r); });
  });
  document.addEventListener("keydown", function (e) {
    var me = PV; if (!me || !me.edit || !me.sel || /INPUT|SELECT|TEXTAREA/.test((document.activeElement || {}).tagName || "")) return;
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); prEditDel(me); return; }
    var mv = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!mv) return;
    e.preventDefault();
    var x = me.fl.filter(function (q) { return q.k === me.sel; })[0], s = e.shiftKey ? 5 : 0.5;
    prTplOp(me, function (t) { var r = x.r.slice(); r[0] = Math.max(0, r[0] + mv[0] * s); r[1] = Math.max(0, r[1] + mv[1] * s); prSetRect(t, x.k, r); });
  });

  /* ---- signatures, stamps and pictures ---- */
  function prShrink(src, max, type) {
    return new Promise(function (ok, no) {
      var im = new Image(); im.onload = function () {
        var s = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(im.width * s)); c.height = Math.max(1, Math.round(im.height * s));
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); ok(c.toDataURL(type || "image/png"));
      }; im.onerror = no; im.src = src;
    });
  }
  function prTrim(c) {   /* crop a drawn signature to its ink */
    var g = c.getContext("2d"), d = g.getImageData(0, 0, c.width, c.height).data, x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
    for (var y = 0; y < c.height; y++) for (var x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null;
    var p = 8, o = document.createElement("canvas"); x0 = Math.max(0, x0 - p); y0 = Math.max(0, y0 - p); x1 = Math.min(c.width - 1, x1 + p); y1 = Math.min(c.height - 1, y1 + p);
    o.width = x1 - x0 + 1; o.height = y1 - y0 + 1; o.getContext("2d").drawImage(c, -x0, -y0); return o.toDataURL("image/png");
  }
  function prImgModal(me, k) {
    var x = me.fl.filter(function (q) { return q.k === k; })[0]; if (!x) return;
    var isSig = x.r[4] === "sig", cur = me.v[k];
    var m = modal('<h2 class="srx-mt">' + (isSig ? "التوقيع" : "الختم أو الصورة") + '</h2>' +
      '<div class="srp-tabs" role="tablist"><button type="button" role="tab" data-tab="draw" aria-selected="' + isSig + '">رسم بالقلم أو الإصبع</button><button type="button" role="tab" data-tab="up" aria-selected="' + !isSig + '">صورة من الجهاز</button><button type="button" role="tab" data-tab="lib" aria-selected="false">المحفوظة</button></div>' +
      '<div data-pane="draw"' + (isSig ? "" : " hidden") + '><canvas class="srp-pad" width="720" height="260" aria-label="مساحة التوقيع"></canvas><button class="srx-btn" type="button" data-clear>مسح</button></div>' +
      '<div data-pane="up"' + (isSig ? " hidden" : "") + '><label class="srx-btn">اختيار صورة<input type="file" accept="image/png,image/jpeg,image/webp" hidden data-file></label><p class="srp-hint">يُفضّل ختم بخلفية شفافة (PNG). تُصغَّر الصورة وتبقى على جهازك.</p><img class="srp-previmg" alt="" hidden></div>' +
      '<div data-pane="lib" hidden><div class="srp-lib"></div></div>' +
      '<label class="srp-chk"><input type="checkbox" data-keep> حفظها في «المحفوظة» لاستخدامها في صفحات أخرى</label>' +
      '<p class="srp-hint" data-msg role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-use>وضعها في الحقل</button>' + (cur ? '<button class="srx-btn" type="button" data-rm>إزالتها من الحقل</button>' : "") + '<button class="srx-btn" type="button" data-close>إلغاء</button></div>');
    var el = m.el, pad = el.querySelector(".srp-pad"), g = pad.getContext("2d"), drawn = false, up = null, pick = null, tab = isSig ? "draw" : "up", msg = el.querySelector("[data-msg]");
    g.lineWidth = 3.2; g.lineCap = g.lineJoin = "round"; g.strokeStyle = "#0b2a6b";
    var last = null, xy = function (e) { var R = pad.getBoundingClientRect(); return [(e.clientX - R.left) * pad.width / R.width, (e.clientY - R.top) * pad.height / R.height]; };
    pad.addEventListener("pointerdown", function (e) { last = xy(e); try { pad.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
    pad.addEventListener("pointermove", function (e) { if (!last) return; var p = xy(e); g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); last = p; drawn = true; });
    pad.addEventListener("pointerup", function () { last = null; });
    el.querySelector("[data-clear]").onclick = function () { g.clearRect(0, 0, pad.width, pad.height); drawn = false; };
    el.querySelector("[data-file]").onchange = function () {
      var fl = this.files && this.files[0]; if (!fl) return;
      if (fl.size > 8e6) { msg.textContent = "الصورة كبيرة جدًا (أكثر من ٨ ميغابايت)."; return; }
      var rd = new FileReader(); rd.onload = function () {
        prShrink(rd.result, 900, /png|webp/.test(fl.type) ? "image/png" : "image/jpeg").then(function (s) { up = s; var i = el.querySelector(".srp-previmg"); i.src = s; i.hidden = false; msg.textContent = ""; })
          .catch(function () { msg.textContent = "تعذّر قراءة الصورة."; });
      }; rd.readAsDataURL(fl);
    };
    prMeta("lib", []).then(function (lib) {
      var box = el.querySelector(".srp-lib");
      box.innerHTML = lib.length ? lib.map(function (it) { return '<button type="button" class="srp-libi" data-lib="' + esc(it.id) + '"><img alt="" src="' + esc(it.src) + '"><small>' + esc(it.kind === "sig" ? "توقيع" : "ختم / صورة") + '</small></button>'; }).join("") : '<p class="srp-hint">لا توجد تواقيع أو أختام محفوظة بعد.</p>';
      box.onclick = function (e) {
        var b = e.target.closest("[data-lib]"); if (!b) return;
        var it = lib.filter(function (q) { return q.id === b.getAttribute("data-lib"); })[0]; pick = it && it.src;
        [].forEach.call(box.querySelectorAll("[data-lib]"), function (q) { q.classList.toggle("on", q === b); });
      };
    });
    el.querySelector(".srp-tabs").onclick = function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return; tab = b.getAttribute("data-tab");
      [].forEach.call(el.querySelectorAll("[data-tab]"), function (q) { q.setAttribute("aria-selected", q === b); });
      [].forEach.call(el.querySelectorAll("[data-pane]"), function (q) { q.hidden = q.getAttribute("data-pane") !== tab; });
      el.querySelector(".srp-chk").hidden = tab === "lib";
    };
    el.querySelector("[data-use]").onclick = function () {
      var src = tab === "draw" ? (drawn ? prTrim(pad) : null) : tab === "up" ? up : pick;
      if (!src) { msg.textContent = tab === "draw" ? "ارسم التوقيع أولًا." : tab === "up" ? "اختر صورة أولًا." : "اختر من المحفوظة أولًا."; return; }
      var done = function () { prSetVal(me, k, src); m.close(); };
      if (tab !== "lib" && el.querySelector("[data-keep]").checked) {
        prMeta("lib", []).then(function (lib) { lib.unshift({ id: "l" + Date.now(), kind: tab === "draw" ? "sig" : "img", name: "", src: src }); return prSetMeta("lib", lib.slice(0, 40)); }).then(done, done);
      } else done();
    };
    var rm = el.querySelector("[data-rm]"); if (rm) rm.onclick = function () { prSetVal(me, k, ""); m.close(); };
  }

  /* ---- electronic signature of the school principal (the app's HTML documents: decisions, letters, minutes…) ----
     Saved on this device only (localStorage «sr-x-esig»). Every «التوقيع: ……» that belongs to the principal — the line
     after «مدير المدرسة», a line holding the principal's name, or a signers' table column headed «مدير المدرسة» — shows it.
     window.__srSig(root) is called by the app (patched in tools/build-extras.py) before a document is shown, printed or saved. */
  var ESIG_KEY = "sr-x-esig", ESIG_MGR = /^\s*(مدير|مديرة)\s+المدرسة\s*[:：]?\s*$/;
  function esigRaw() { try { return JSON.parse(localStorage.getItem(ESIG_KEY) || "null") || null; } catch (e) { return null; } }
  function esigGet() { var v = esigRaw(); return v && v.src && v.on !== false ? v : null; }
  function esigPrincipal() { try { var f = window.__SR && window.__SR.get("jA"); return String((typeof f === "function" && f()) || "").trim(); } catch (e) { return ""; } }
  function esigIsMgr(sp, nm) {
    var td = sp.closest("td"), blk = td || sp.closest("p,li,div"); if (!blk) return false;
    if (td) {
      var tr = td.parentElement, tb = td.closest("table"), i = [].indexOf.call(tr.cells, td);
      for (var r = 0; tb && r < tb.rows.length && tb.rows[r] !== tr; r++) { var c = tb.rows[r].cells[i]; if (c && ESIG_MGR.test(c.textContent)) return true; }
    }
    var txt = blk.textContent.replace(/\s+/g, " ");
    if (nm && txt.indexOf(nm) >= 0) return true;
    if (td) return false;
    for (var k = 0, prev = blk.previousElementSibling; prev && k < 2; k++, prev = prev.previousElementSibling) {
      if (ESIG_MGR.test(prev.textContent)) return true;
      if (k === 0 && blk.classList.contains("sgl") && nm && prev.textContent.indexOf(nm) >= 0) return true;
    }
    return false;
  }
  /* «الاسم: … التوقيع: ……» on one line → two centred lines (name, then signature), so the block lines up under its title */
  function esigTidy(root) {
    [].forEach.call(root.querySelectorAll("p > .fill.sig"), function (sp) {
      var p = sp.parentNode, t = sp.previousSibling;
      if (p.getAttribute("data-sgx") || !t || t.nodeType !== 3) return;
      var i = t.nodeValue.lastIndexOf("التوقيع"); if (i < 0) return;
      var before = "", n = p.firstChild; while (n && n !== t) { before += n.textContent; n = n.nextSibling; }
      before += t.nodeValue.slice(0, i);
      if (!/الاسم\s*[:：]/.test(before) || !before.trim()) return;
      var d = p.ownerDocument, p2 = p.cloneNode(false);
      p2.appendChild(d.createTextNode(t.nodeValue.slice(i)));
      while (sp.nextSibling) p2.appendChild(sp.nextSibling);
      p2.insertBefore(sp, p2.childNodes[1] || null);
      t.nodeValue = t.nodeValue.slice(0, i).replace(/\s+$/, "");
      p.setAttribute("data-sgx", "1"); p2.setAttribute("data-sgx", "1"); p2.classList.add("sgl");
      p.parentNode.insertBefore(p2, p.nextSibling);
    });
  }
  /* live previews that show the raw template text: «التوقيع: ……» → the same signature line the printed copy uses */
  function esigDots(root) {
    var host = root.closest ? root.closest(".lprev") : null, list = host ? [host] : [].slice.call(root.querySelectorAll(".lprev"));
    list.forEach(function (h) {
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), hit = [], n;
      while ((n = w.nextNode())) if (/التوقيع\s*[:：]?\s*(…{2,}|\.{4,}|_{5,})/.test(n.nodeValue) && !n.parentNode.closest(".fill,input,textarea")) hit.push(n);
      hit.forEach(function (t) {
        var parts = t.nodeValue.split(/(التوقيع\s*[:：]?\s*)(?:…{2,}|\.{4,}|_{5,})/), f = document.createDocumentFragment();
        parts.forEach(function (x, i) {
          if (i % 2 === 0) { if (x) f.appendChild(document.createTextNode(x)); return; }
          f.appendChild(document.createTextNode(x)); var sp = document.createElement("span"); sp.className = "fill sig"; sp.textContent = "……………"; f.appendChild(sp);
        });
        t.parentNode.replaceChild(f, t);
      });
    });
  }
  function esigApply(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.ownerDocument === document || root === document.body) esigDots(root);
    esigTidy(root);
    var v = esigGet(), nm = esigPrincipal();
    [].forEach.call(root.querySelectorAll(".fill.sig"), function (sp) {
      var on = sp.classList.contains("esig");
      if (v && esigIsMgr(sp, nm)) {
        if (on && sp.firstChild && sp.firstChild.getAttribute && sp.firstChild.getAttribute("src") === v.src) return;
        sp.classList.add("esig"); sp.textContent = "";
        var im = (sp.ownerDocument || document).createElement("img"); im.src = v.src; im.alt = "توقيع مدير المدرسة"; sp.appendChild(im);
      } else if (on) { sp.classList.remove("esig"); sp.textContent = "……………"; }
    });
  }
  window.__srSig = esigApply;
  /* previews built inside the page (letters, decisions…) */
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      var tg = m.target && m.target.closest && m.target.closest(".lprev");
      if (tg) { esigApply(tg); return; }
      [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && (n.matches(".fill.sig, .lprev") || n.querySelector(".fill.sig, .lprev"))) esigApply(n.matches(".fill.sig") ? n.parentNode : n); });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
  function openEsig() {
    var cur = esigRaw(), nm = esigPrincipal();
    var m = modal('<h2 class="srx-mt">التوقيع الإلكتروني لمدير المدرسة</h2>' +
      '<p class="srp-hint">يظهر تلقائيًا مكان «التوقيع» الخاص بمدير المدرسة' + (nm ? " (" + esc(nm) + ")" : "") + ' في القرارات والخطابات والمحاضر عند المعاينة والطباعة والتنزيل. يُحفظ على هذا الجهاز فقط.</p>' +
      (cur && cur.src ? '<div class="srp-esig-cur"><span>التوقيع الحالي:</span><img alt="التوقيع الحالي" src="' + esc(cur.src) + '"></div>' : "") +
      '<div class="srp-tabs" role="tablist"><button type="button" role="tab" data-tab="draw" aria-selected="true">رسم بالقلم أو الإصبع</button><button type="button" role="tab" data-tab="up" aria-selected="false">صورة من الجهاز</button><button type="button" role="tab" data-tab="lib" aria-selected="false">المحفوظة</button></div>' +
      '<div data-pane="draw"><canvas class="srp-pad" width="720" height="260" aria-label="مساحة التوقيع"></canvas><button class="srx-btn" type="button" data-clear>مسح</button></div>' +
      '<div data-pane="up" hidden><label class="srx-btn">اختيار صورة<input type="file" accept="image/png,image/jpeg,image/webp" hidden data-file></label><p class="srp-hint">يُفضّل صورة بخلفية شفافة (PNG). تُصغَّر الصورة وتبقى على جهازك.</p><img class="srp-previmg" alt="" hidden></div>' +
      '<div data-pane="lib" hidden><div class="srp-lib"></div></div>' +
      '<label class="srp-chk"><input type="checkbox" data-on' + (!cur || cur.on !== false ? " checked" : "") + '> إظهاره في المستندات</label>' +
      '<p class="srp-hint" data-msg role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-save>حفظ</button>' + (cur ? '<button class="srx-btn" type="button" data-rm>حذف التوقيع</button>' : "") + '<button class="srx-btn" type="button" data-close>إغلاق</button></div>');
    var el = m.el, pad = el.querySelector(".srp-pad"), g = pad.getContext("2d"), drawn = false, up = null, pick = null, tab = "draw", msg = el.querySelector("[data-msg]");
    g.lineWidth = 3.2; g.lineCap = g.lineJoin = "round"; g.strokeStyle = "#0b2a6b";
    var last = null, xy = function (e) { var R = pad.getBoundingClientRect(); return [(e.clientX - R.left) * pad.width / R.width, (e.clientY - R.top) * pad.height / R.height]; };
    pad.addEventListener("pointerdown", function (e) { last = xy(e); try { pad.setPointerCapture(e.pointerId); } catch (_) {} e.preventDefault(); });
    pad.addEventListener("pointermove", function (e) { if (!last) return; var p = xy(e); g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); last = p; drawn = true; });
    pad.addEventListener("pointerup", function () { last = null; });
    el.querySelector("[data-clear]").onclick = function () { g.clearRect(0, 0, pad.width, pad.height); drawn = false; };
    el.querySelector("[data-file]").onchange = function () {
      var fl = this.files && this.files[0]; if (!fl) return;
      if (fl.size > 8e6) { msg.textContent = "الصورة كبيرة جدًا (أكثر من ٨ ميغابايت)."; return; }
      var rd = new FileReader(); rd.onload = function () {
        prShrink(rd.result, 700, "image/png").then(function (s) { up = s; var i = el.querySelector(".srp-previmg"); i.src = s; i.hidden = false; msg.textContent = ""; })
          .catch(function () { msg.textContent = "تعذّر قراءة الصورة."; });
      }; rd.readAsDataURL(fl);
    };
    prMeta("lib", []).then(function (lib) {
      var box = el.querySelector(".srp-lib"); lib = lib.filter(function (q) { return q.kind === "sig"; });
      box.innerHTML = lib.length ? lib.map(function (it) { return '<button type="button" class="srp-libi" data-lib="' + esc(it.id) + '"><img alt="" src="' + esc(it.src) + '"><small>توقيع</small></button>'; }).join("") : '<p class="srp-hint">لا توجد تواقيع محفوظة من «السجلات والنماذج» بعد.</p>';
      box.onclick = function (e) {
        var b = e.target.closest("[data-lib]"); if (!b) return;
        var it = lib.filter(function (q) { return q.id === b.getAttribute("data-lib"); })[0]; pick = it && it.src;
        [].forEach.call(box.querySelectorAll("[data-lib]"), function (q) { q.classList.toggle("on", q === b); });
      };
    });
    el.querySelector(".srp-tabs").onclick = function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return; tab = b.getAttribute("data-tab");
      [].forEach.call(el.querySelectorAll("[data-tab]"), function (q) { q.setAttribute("aria-selected", q === b); });
      [].forEach.call(el.querySelectorAll("[data-pane]"), function (q) { q.hidden = q.getAttribute("data-pane") !== tab; });
    };
    var put = function (v) { try { if (v) localStorage.setItem(ESIG_KEY, JSON.stringify(v)); else localStorage.removeItem(ESIG_KEY); } catch (e) { msg.textContent = "تعذّر الحفظ على هذا الجهاز."; return false; } esigApply(document.body); return true; };
    el.querySelector("[data-save]").onclick = function () {
      var on = el.querySelector("[data-on]").checked;
      var src = tab === "draw" ? (drawn ? prTrim(pad) : null) : tab === "up" ? up : pick;
      if (!src && !(cur && cur.src)) { msg.textContent = tab === "draw" ? "ارسم التوقيع أولًا." : tab === "up" ? "اختر صورة أولًا." : "اختر من المحفوظة أولًا."; return; }
      if (put({ src: src || cur.src, on: on, at: Date.now() })) { m.close(); toast(on ? "✓ حُفظ التوقيع الإلكتروني وسيظهر في المستندات" : "✓ حُفظ التوقيع، وإظهاره في المستندات متوقف"); }
    };
    var rm = el.querySelector("[data-rm]"); if (rm) rm.onclick = function () { if (put(null)) { m.close(); toast("حُذف التوقيع الإلكتروني من هذا الجهاز"); } };
  }
  window.__srEsig = openEsig;

  /* ---- export & print (pdf-lib): the original pages, with what was entered drawn over them ---- */
  var prFontP = null;
  function prFont() { if (!prFontP) prFontP = document.fonts && document.fonts.load ? document.fonts.load('400 40px "IBM Plex Sans Arabic"').catch(function () {}) : Promise.resolve(); return prFontP; }
  function prTextImg(txt, wPt, hPt, fs, align, multi, color) {
    var S = 4, c = document.createElement("canvas"); c.width = Math.max(4, Math.ceil(wPt * S)); c.height = Math.max(4, Math.ceil(hPt * S));
    var g = c.getContext("2d"), pad = 1.5 * S, size = fs * S;
    g.fillStyle = color || "#111827"; g.direction = "rtl"; g.textBaseline = "middle";
    var font = function (s) { g.font = "400 " + s + 'px "IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif'; };
    font(size);
    var raw = String(txt).split(/\r?\n/), W = c.width - 2 * pad, lines;
    var wrap = function () {   /* lines at the current size; null if a single word is wider than the box */
      var out = [], ok = true;
      raw.forEach(function (ln) {
        var cur = "";
        ln.split(/\s+/).forEach(function (w) {
          if (g.measureText(w).width > W) ok = false;
          var t = cur ? cur + " " + w : w;
          if (g.measureText(t).width > W && cur) { out.push(cur); cur = w; } else cur = t;
        });
        out.push(cur);
      });
      return ok ? out : null;
    };
    if (multi) {
      for (;;) {
        lines = wrap();
        if (lines && lines.length * size * 1.3 <= c.height) break;
        if (size <= 4 * S) { lines = lines || raw; break; }
        size -= S / 4; font(size);
      }
    } else {
      lines = [raw.join(" ")];
      while (g.measureText(lines[0]).width > W && size > 4 * S) { size -= S / 4; font(size); }
    }
    var lh = size * 1.3, top = multi ? Math.max(lh / 2, (c.height - lh * lines.length) / 2 + lh / 2) : c.height / 2;
    g.textAlign = align === "c" ? "center" : "right";
    var x = align === "c" ? c.width / 2 : c.width - pad;
    lines.forEach(function (ln, k) { g.fillText(ln, x, top + k * lh); });
    return c.toDataURL("image/png");
  }
  function prImgSize(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok([i.width, i.height]); }; i.onerror = function () { ok([1, 1]); }; i.src = src; }); }
  function prImageValue(value) { return typeof value === "string" && /^data:image\/(png|jpeg);base64,/i.test(value); }
  function prParseRange(s, max) {
    var out = [], seen = {};
    prDigits(s).split(/[,،\s]+/).forEach(function (part) {
      var m = /^(\d+)(?:-(\d+))?$/.exec(part); if (!m) return;
      var a = +m[1], b = m[2] ? +m[2] : a; if (a > b) { var t = a; a = b; b = t; }
      for (var i = Math.max(1, a); i <= Math.min(max, b); i++) if (!seen[i]) { seen[i] = 1; out.push(i); }
    });
    return out;
  }
  /* items for a file's pages: [{ n, c }] — copies: "cur" (the copy open in the viewer), "first", or "all" (every copy with data, else the first) */
  function prItems(id, pages, copies, cur) {
    if (copies !== "all") return Promise.resolve(pages.map(function (n) { return { n: n, c: copies === "cur" && cur ? cur : "1" }; }));
    return Promise.all(pages.map(function (n) { return prCopies(id, n); })).then(function (cs) {
      var out = [];
      pages.forEach(function (n, i) { cs[i].forEach(function (cp) { out.push({ n: n, c: cp.c }); }); });
      return out;
    });
  }
  /* mode: fill (entered data, unspecified letterhead) · blank (no data, unspecified letterhead) · orig (pages unchanged)
     groups: [{ id, items: [{ n, c }] }] → bytes of one PDF */
  function prBuild(groups, mode) {
    return Promise.all([prPdfLib(), prManifest(), prFont()]).then(function (a) {
      var L = a[0], man = a[1];
      if (mode === "orig" && groups.length === 1 && groups[0].items.length === man[groups[0].id].pages.length && groups[0].items.every(function (item, index) { return item.n === index + 1; }))
        return prGetBytes(groups[0].id, true).then(function (b) { return new Uint8Array(b); });
      return L.PDFDocument.create().then(function (out) {
        var head = prHead(mode === "fill" || mode === "school"), chain = Promise.resolve();
        groups.forEach(function (gr) {
          chain = chain.then(function () {
            var mf = man[gr.id], items = gr.items;
            return Promise.all([prGetBytes(gr.id, mode === "orig").then(function (b) { return L.PDFDocument.load(b, { updateMetadata: false }); }),
              Promise.all(items.map(function (it) { return mode === "fill" ? prLoad(gr.id, it.n, it.c) : {}; })),
              Promise.all(items.map(function (it) { return mode === "fill" ? prTpl(gr.id, it.n) : null; }))]).then(function (b) {
              var src = b[0], vals = b[1], tpls = b[2];
              var indices = items.map(function (it) { return it.n - 1; });
              var repeated = indices.some(function (index, position) { return indices.indexOf(index) < position; });
              var pages = repeated ? Promise.all(indices.map(function (index) { return out.copyPages(src, [index]).then(function (copy) { return copy[0]; }); })) : out.copyPages(src, indices);
              return pages.then(function (cp) {
                var jobs = [];
                cp.forEach(function (pg, k) {
                  out.addPage(pg);
                  if (mode === "orig") return;
                  var p = mf.pages[items[k].n - 1], cb = pg.getCropBox(), X = function (x) { return cb.x + x; }, Y = function (y, h) { return cb.y + cb.height - y - h; };
                  ["school", "region"].forEach(function (key) {
                    var bx = p.head[key]; if (!bx) return;
                    var x = bx[0] - 18, y = bx[1] - 2, w = bx[2] + 20, h = bx[3] + 6;   /* room for a longer name, aligned right like the letterhead */
                    pg.drawRectangle({ x: X(x), y: Y(y, h), width: w, height: h, color: L.rgb(1, 1, 1) });
                    if (head[key]) jobs.push(out.embedPng(prTextImg(head[key], w, h, bx[3] * 0.62, "r", false, "#000")).then(function (im) { pg.drawImage(im, { x: X(x), y: Y(y, h), width: w, height: h }); }));
                  });
                  if (mode !== "fill") return;
                  var v = vals[k] || {};
                  prFields(p, tpls[k]).forEach(function (x) {
                    var fl = x.r, val = v[x.k]; if (val === "" || val == null || val === false) return;
                    if (fl[4] === "c") {
                      var s = Math.min(fl[2], fl[3]), cx = X(fl[0]) + fl[2] / 2, cy = Y(fl[1], fl[3]) + fl[3] / 2, th = Math.max(0.8, s / 9), col = L.rgb(0.07, 0.09, 0.15);
                      pg.drawLine({ start: { x: cx - s * 0.32, y: cy }, end: { x: cx - s * 0.08, y: cy - s * 0.26 }, thickness: th, color: col });
                      pg.drawLine({ start: { x: cx - s * 0.08, y: cy - s * 0.26 }, end: { x: cx + s * 0.34, y: cy + s * 0.3 }, thickness: th, color: col });
                      return;
                    }
                    if ((fl[4] === "sig" || fl[4] === "img") && prImageValue(val)) {
                      jobs.push(Promise.all([/^data:image\/png/.test(val) ? out.embedPng(val) : out.embedJpg(val), prImgSize(val)]).then(function (q) {
                        var s = Math.min(fl[2] / q[1][0], fl[3] / q[1][1]), w = q[1][0] * s, h = q[1][1] * s;
                        pg.drawImage(q[0], { x: X(fl[0]) + (fl[2] - w) / 2, y: Y(fl[1], fl[3]) + (fl[3] - h) / 2, width: w, height: h });
                      }));
                      return;
                    }
                    if (fl[4] === "dt" || fl[4] === "date") pg.drawRectangle({ x: X(fl[0]), y: Y(fl[1], fl[3]), width: fl[2], height: fl[3], color: L.rgb(1, 1, 1) });   /* the printed «/  /» gives way to the date written */
                    jobs.push(out.embedPng(prTextImg(val, fl[2], fl[3], prFs(fl), fl[4] === "t" || fl[4] === "dt" || fl[4] === "date" || fl[4] === "num" ? "c" : "r", fl[4] === "m")).then(function (im) {
                      pg.drawImage(im, { x: X(fl[0]), y: Y(fl[1], fl[3]), width: fl[2], height: fl[3] });
                    }));
                  });
                });
                return Promise.all(jobs);
              });
            });
          });
        });
        return chain.then(function () {
          out.setTitle(groups.length === 1 ? man[groups[0].id].name : "السجلات والنماذج"); out.setCreator("السجلات المدرسية"); out.setProducer("السجلات المدرسية");
          return out.save();
        });
      });
    });
  }
  /* ZIP (stored, no compression: PDFs are already compressed) */
  var prCrcT = null;
  function prCrc(b) {
    if (!prCrcT) { prCrcT = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; prCrcT[n] = c >>> 0; } }
    var x = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) x = prCrcT[(x ^ b[i]) & 255] ^ (x >>> 8); return (x ^ 0xFFFFFFFF) >>> 0;
  }
  function prZip(files) {   /* [{ name, data: Uint8Array }] → Blob */
    var enc = new TextEncoder(), parts = [], cen = [], off = 0, d = new Date();
    var time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(function (f) {
      var nm = enc.encode(f.name), crc = prCrc(f.data), h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, time, true); h.setUint16(12, date, true);
      h.setUint32(14, crc, true); h.setUint32(18, f.data.length, true); h.setUint32(22, f.data.length, true); h.setUint16(26, nm.length, true); h.setUint16(28, 0, true);
      parts.push(h, nm, f.data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, time, true); c.setUint16(14, date, true);
      c.setUint32(16, crc, true); c.setUint32(20, f.data.length, true); c.setUint32(24, f.data.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
      cen.push(c, nm); off += 30 + nm.length + f.data.length;
    });
    var size = cen.reduce(function (a, x) { return a + x.byteLength; }, 0), e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(cen, [e]), { type: "application/zip" });
  }
  var PR_MODES = '<fieldset class="srp-fs"><legend>نوع النسخة</legend>' +
    '<label><input type="radio" name="prm" value="fill" checked> معبأة بالبيانات المدخلة وبيانات المدرسة</label>' +
    '<label><input type="radio" name="prm" value="school"> فارغة للتعبئة اليدوية مع بيانات المدرسة في الترويسة</label>' +
    '<label><input type="radio" name="prm" value="blank"> فارغة للتعبئة اليدوية دون بيانات المدرسة</label>' +
    '<label><input type="radio" name="prm" value="orig"> الملف الأصلي دون أي تعديل (بترويسته الأصلية)</label>' +
    '<p class="srp-hint">النسخة الفارغة لا تحذف شيئًا من بياناتك المحفوظة. بيانات المدرسة تُؤخذ من «بيانات المدرسة»، وإن لم تُعبّأ بقيت النقاط.</p></fieldset>';
  var PR_SUFFIX = { fill: "", school: " - فارغ للتعبئة", blank: " - فارغ", orig: " - الأصلي" };
  function prSafe(s) { return String(s).replace(/[\\/:*?"<>|]+/g, "-").trim(); }
  function prDeliver(el, btn, blob, name, ext) {
    var msg = el.querySelector("#prMsg");
    if (btn === "pr" && ext === "pdf") prPrint(blob, msg);
    else { saveFile(name, blob, ext); msg.textContent = "✓ جُهّز الملف."; }
  }
  function prBusy(el, on) { [].forEach.call(el.querySelectorAll("[data-go]"), function (x) { x.disabled = on; }); }
  function prExport(f, n) {
    if (PV) prFlush(PV);
    var cur = PV && PV.n === n ? PV.c : "1";
    var m = modal('<h2 class="srx-mt">تصدير أو طباعة · ' + esc(f[1]) + "</h2>" + PR_MODES +
      '<fieldset class="srp-fs"><legend>الصفحات</legend>' +
        (n ? '<label><input type="radio" name="prs" value="page" checked> هذه الصفحة (' + AR(n) + ")</label>" : "") +
        '<label><input type="radio" name="prs" value="range"' + (n ? "" : " checked") + '> صفحات محددة: <input type="text" id="prR" class="srx-field" placeholder="مثال: ١-٥، ٨، ١٢" dir="ltr" style="width:12em"></label>' +
        '<label><input type="radio" name="prs" value="all"> الملف كاملًا (' + AR(f[2]) + " صفحة)</label></fieldset>" +
      '<fieldset class="srp-fs" data-fillonly><legend>نسخ النموذج</legend>' +
        (n ? '<label><input type="radio" name="prc" value="cur" checked> النسخة المفتوحة الآن</label>' : '<label><input type="radio" name="prc" value="first" checked> النسخة الأولى من كل صفحة</label>') +
        '<label><input type="radio" name="prc" value="all"> كل نسخ كل صفحة، متتالية</label></fieldset>' +
      '<fieldset class="srp-fs"><legend>شكل الملف</legend><label><input type="radio" name="pro" value="one" checked> ملف PDF واحد</label><label><input type="radio" name="pro" value="zip"> ملف PDF لكل صفحة، مجمّعة في ملف ZIP</label></fieldset>' +
      '<p class="srp-hint" id="prMsg" role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-go="dl">تنزيل</button><button class="srx-btn" type="button" data-go="pr">طباعة</button><button class="srx-btn" type="button" data-close>إغلاق</button></div>');
    var el = m.el, r = el.querySelector("#prR");
    var sync = function () { var fill = el.querySelector("[name=prm]:checked").value === "fill"; el.querySelector("[data-fillonly]").hidden = !fill; var zip = el.querySelector("[name=pro]:checked").value === "zip"; el.querySelector('[data-go="pr"]').disabled = zip; };
    el.addEventListener("change", sync); sync();
    r.addEventListener("focus", function () { el.querySelector("[name=prs][value=range]").checked = true; });
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]"); if (!b || b.disabled) return;
      var mode = el.querySelector("[name=prm]:checked").value, sc = el.querySelector("[name=prs]:checked").value, msg = el.querySelector("#prMsg");
      var cps = mode === "fill" ? el.querySelector("[name=prc]:checked").value : "first", zip = el.querySelector("[name=pro]:checked").value === "zip";
      var pages = sc === "page" ? [n] : sc === "all" ? Array.from({ length: f[2] }, function (_, i) { return i + 1; }) : prParseRange(r.value, f[2]);
      if (!pages.length) { msg.textContent = "اكتب أرقام الصفحات، مثل: ١-٥، ٨"; r.focus(); return; }
      prBusy(el, true); msg.textContent = "جارٍ تجهيز " + cnt(pages.length, PAGES) + "…";
      var base = f[1] + (pages.length === f[2] ? "" : " - " + (pages.length === 1 ? "صفحة " + pages[0] : "صفحات مختارة")) + PR_SUFFIX[mode];
      prItems(f[0], pages, cps, cur).then(function (items) {
        if (!zip) return prBuild([{ id: f[0], items: items }], mode).then(function (bytes) { prDeliver(el, b.getAttribute("data-go"), new Blob([bytes], { type: "application/pdf" }), base, "pdf"); });
        var files = [], chain = Promise.resolve();
        items.forEach(function (it, i) {
          chain = chain.then(function () {
            msg.textContent = "جارٍ تجهيز الملف " + AR(i + 1) + " من " + AR(items.length) + "…";
            return prBuild([{ id: f[0], items: [it] }], mode).then(function (bytes) {
              files.push({ name: prSafe(f[1] + " - صفحة " + it.n + (it.c !== "1" ? " - نسخة " + it.c : "") + PR_SUFFIX[mode]) + ".pdf", data: bytes });
            });
          });
        });
        return chain.then(function () { prDeliver(el, "dl", prZip(files), base, "zip"); });
      }).catch(function () { msg.textContent = "تعذّر تجهيز الملف. أعد المحاولة."; }).then(function () { prBusy(el, false); sync(); });
    });
  }
  function prExportMulti() {
    var m = modal('<h2 class="srx-mt">تصدير من عدة مجالات</h2>' +
      '<fieldset class="srp-fs"><legend>المجالات</legend>' + PDF_FILES.map(function (f) { return '<label><input type="checkbox" name="prd" value="' + f[0] + '"> ' + esc(f[1]) + " (" + AR(f[2]) + " صفحة)</label>"; }).join("") + "</fieldset>" +
      PR_MODES +
      '<fieldset class="srp-fs"><legend>شكل الملف</legend><label><input type="radio" name="pro" value="one" checked> ملف PDF واحد يجمعها بالترتيب</label><label><input type="radio" name="pro" value="zip"> ملف PDF لكل مجال، مجمّعة في ملف ZIP</label></fieldset>' +
      '<p class="srp-hint" id="prMsg" role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-go="dl">تنزيل</button><button class="srx-btn" type="button" data-close>إغلاق</button></div>');
    var el = m.el;
    el.querySelector("[data-go]").onclick = function () {
      var ids = [].map.call(el.querySelectorAll("[name=prd]:checked"), function (x) { return x.value; }), msg = el.querySelector("#prMsg");
      if (!ids.length) { msg.textContent = "اختر مجالًا واحدًا على الأقل."; return; }
      var mode = el.querySelector("[name=prm]:checked").value, zip = el.querySelector("[name=pro]:checked").value === "zip";
      prBusy(el, true); msg.textContent = "جارٍ التجهيز…";
      Promise.all(ids.map(function (id) { var f = prFile(id); return prItems(id, Array.from({ length: f[2] }, function (_, i) { return i + 1; }), "first").then(function (items) { return { id: id, items: items }; }); })).then(function (groups) {
        if (!zip) return prBuild(groups, mode).then(function (bytes) { prDeliver(el, "dl", new Blob([bytes], { type: "application/pdf" }), "السجلات والنماذج - " + AR(ids.length) + " مجالات" + PR_SUFFIX[mode], "pdf"); });
        var files = [], chain = Promise.resolve();
        groups.forEach(function (g, i) {
          chain = chain.then(function () {
            msg.textContent = "جارٍ تجهيز " + prFile(g.id)[1] + " (" + AR(i + 1) + " من " + AR(groups.length) + ")…";
            return prBuild([g], mode).then(function (bytes) { files.push({ name: prSafe(prFile(g.id)[1] + PR_SUFFIX[mode]) + ".pdf", data: bytes }); });
          });
        });
        return chain.then(function () { prDeliver(el, "dl", prZip(files), "السجلات والنماذج" + PR_SUFFIX[mode], "zip"); });
      }).catch(function () { msg.textContent = "تعذّر تجهيز الملف. أعد المحاولة."; }).then(function () { prBusy(el, false); });
    };
  }
  function prPrint(blob, msg) {
    var u = URL.createObjectURL(blob), fr = document.getElementById("srpPrint");
    if (fr) fr.remove();
    fr = document.createElement("iframe"); fr.id = "srpPrint"; fr.className = "srp-print"; fr.title = "طباعة"; fr.src = u;
    fr.onload = function () {
      try { fr.contentWindow.focus(); fr.contentWindow.print(); msg.textContent = "✓ فُتحت نافذة الطباعة."; }
      catch (e) { open(u, "_blank"); msg.textContent = "فُتح الملف في نافذة جديدة؛ اطبعه منها."; }
    };
    document.body.appendChild(fr);
  }

  /* ---- backup: own copy, and inside the site's main backup (tools/build-extras.py adds the calls) ---- */
  function prDump() {
    return Promise.all([prAllOf("vals"), prAllOf("meta"), prAllOf("tpl")]).then(function (a) {
      var o = { v: 2, vals: {}, meta: {}, tpl: {} };
      a[0].forEach(function (x) { o.vals[x.k] = x.r; }); a[1].forEach(function (x) { o.meta[x.k] = x.r; }); a[2].forEach(function (x) { o.tpl[x.k] = x.r; });
      return o;
    });
  }
  /* merge: per key, the newer one wins; nothing on this device is removed. Lists (favourites, saved signatures, copies) are joined. */
  function prMerge(d) {
    if (!d) return Promise.resolve({ add: 0, upd: 0, keep: 0 });
    var inc = { vals: d.vals || {}, meta: d.meta || {}, tpl: d.tpl || {} };
    if (Array.isArray(d.vals)) { inc.vals = {}; d.vals.forEach(function (x) { if (x && typeof x.k === "string" && x.v) inc.vals[x.k] = { v: x.v, t: x.t || 0 }; }); }   /* stage-one file */
    var n = { add: 0, upd: 0, keep: 0 };
    var one = function (store) {
      return prAllOf(store).then(function (cur) {
        var have = {}; cur.forEach(function (x) { have[x.k] = x.r; });
        return prTx(store, "readwrite", function (s) {
          Object.keys(inc[store]).forEach(function (k) {
            var x = inc[store][k], h = have[k]; if (!x || typeof x !== "object") return;
            if (!h) { s.put(x, k); n.add++; return; }
            if (store === "meta" && Array.isArray(x.x) && Array.isArray(h.x)) {
              var key = function (it) { return typeof it === "string" ? it : it.id || it.c; }, seen = {}, out = [];
              h.x.concat(x.x).forEach(function (it) { var q = key(it); if (!seen[q]) { seen[q] = 1; out.push(it); } });
              s.put({ x: out, t: Math.max(x.t || 0, h.t || 0) }, k); n.upd++; return;
            }
            if ((x.t || 0) > (h.t || 0)) { s.put(x, k); n.upd++; } else n.keep++;
          });
        });
      });
    };
    return one("vals").then(function () { return one("meta"); }).then(function () { return one("tpl"); }).then(function () { return n; });
  }
  window.__srPdfBk = function () { return prDump().then(function (o) { return Object.keys(o.vals).length || Object.keys(o.meta).length || Object.keys(o.tpl).length ? o : undefined; }); };
  window.__srPdfRs = function (d) { return prMerge(d).then(function (n) { if (PV) { PV = null; pdfPage(true); } return n; }); };
  function prBackup() {
    prDump().then(function (o) {
      o.app = "sr-pdfrec"; o.at = new Date().toISOString();
      saveFile("تعبئة السجلات والنماذج - نسخة", new Blob([JSON.stringify(o)], { type: "application/json" }), "json");
      toast("✓ نُزّلت نسخة من التعبئة (" + cnt(Object.keys(o.vals).length, PAGES) + ")");
    }).catch(function () { toast("تعذّر قراءة البيانات"); });
  }
  function prRestore() {
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
    inp.onchange = function () {
      var fl = inp.files && inp.files[0]; if (!fl) return;
      fl.text().then(function (t) {
        var d = JSON.parse(t);
        if (d && d.app === "school-records" && d.pdfrec) d = d.pdfrec;   /* the site's main backup file */
        else if (!d || d.app !== "sr-pdfrec") throw new Error("bad");
        return prMerge(d).then(function (n) { toast("✓ استُرجعت النسخة: " + AR(n.add) + " جديدة، " + AR(n.upd) + " محدّثة، " + AR(n.keep) + " أحدث على جهازك فبقيت"); pdfPage(true); });
      }).catch(function () { toast("الملف لا يحوي تعبئة للسجلات والنماذج"); });
    };
    inp.click();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("#srxPdf [data-cp], #srxDoms [data-cp]"); if (t) { var r0 = /#pdf\/(\w+)\/(\d+)/.exec(t.getAttribute("href")); if (r0) prSt.copyOf[r0[1] + "/" + r0[2]] = t.getAttribute("data-cp"); }
    var fb = e.target.closest && e.target.closest("#srxPdf [data-prf]");
    if (fb) { prSt.filter = fb.getAttribute("data-prf"); var bx = document.getElementById("srxPdf"), rr = prRoute(); if (bx && rr && rr.id) prFilter(bx, prFile(rr.id)); return; }
    var eb = e.target.closest && e.target.closest("#srxPdf [data-pre]");
    if (eb && PV) {
      var ea = eb.getAttribute("data-pre");
      if (ea === "done") prEditToggle(PV, false); else if (ea === "del") prEditDel(PV); else if (ea === "dup") prEditDup(PV);
      else if (ea === "un") prEditUndo(PV, true); else if (ea === "re") prEditUndo(PV, false); else if (ea === "reset") prEditReset(PV);
      return;
    }
    var b = e.target.closest && e.target.closest("#srxPdf [data-prx]"); if (!b) return;
    var a = b.getAttribute("data-prx"), r = prRoute(), f = r && prFile(r.id);
    if (a === "bk") return prBackup();
    if (a === "rs") return prRestore();
    if ((a === "exm" || a === "ex") && prLocked()) return;
    if (a === "exm") return prExportMulti();
    if (a === "ex" && f) return prExport(f, r.n);
    if (!PV) return;
    if (a === "zi" || a === "zo") { var z = prSt.zoom || 1; z = a === "zi" ? Math.min(3, z + 0.25) : Math.max(0.5, z - 0.25); prSt.zoom = z === 1 ? 0 : z; prRender(PV); }
    else if (a === "fit") { prSt.zoom = 0; prRender(PV); }
    else if (a === "mode") { if (PV.edit) prEditToggle(PV, false); PV.preview = !PV.preview; prMode(PV); }
    else if (a === "show") { prSt.show = !prSt.show; prMode(PV); }
    else if (a === "un") prUndo(PV, true);
    else if (a === "re") prUndo(PV, false);
    else if (a === "sv") { PV.dirty = true; prFlush(PV).then(function () { toast("✓ حُفظت الصفحة على هذا الجهاز"); }); }
    else if (a === "fav") prToggleFav(PV);
    else if (a === "cnew") prNewCopy(PV);
    else if (a === "cdel") prDelCopy(PV);
    else if (a === "edit") prEditToggle(PV, !PV.edit);
  });
  document.addEventListener("keydown", function (e) {
    if (!PV || !document.getElementById("srpOv") || !(e.ctrlKey || e.metaKey)) return;
    if (/^s$/i.test(e.key)) { e.preventDefault(); PV.dirty = true; prFlush(PV).then(function () { toast("✓ حُفظت الصفحة"); }); }
  });
