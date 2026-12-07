  /* ---- 17) السجلات والنماذج: the school's original PDF files as fixed templates with a fill layer ----
     Routes: #pdf (domains) · #pdf/<file> (pages) · #pdf/<file>/<page> (viewer + fill).
     The PDFs in pdf/ are never changed. pdf/manifest.json (tools/pdf-analyze) gives each page's size and
     its fields as [x, y, w, h, type] in PDF points from the top-left corner.
     Entered values are kept on this device only, in IndexedDB "sr-pdfrec" (store "vals"),
     key "<year>|<copy>|<file>|<page>" → { v: { <field index>: value }, t: time }. */
  var PDF_FILES = [
    ["admin", "مجال الإدارة المدرسية", 260, "lead"],
    ["environment", "مجال البيئة المدرسية", 75, "safety"],
    ["teaching", "مجال التعليم والتعلم", 72, "teach"],
    ["outcomes", "مجال نواتج التعلم", 12, "kpi"],
    ["support", "سجلات ونماذج مساندة", 44, "wand"],
    ["procedures", "سجلات ونماذج الدليل الإجرائي", 95, "guide"],
    ["distance", "مهام المدرسة في التعليم عن بعد", 11, "screen"]
  ];
  var PR_DEF = { school: "مدرسة الشيخ محمد بن إبراهيم الثانوية", region: "الإدارة العامة للتعليم بحائل" };
  function prFile(id) { for (var i = 0; i < PDF_FILES.length; i++) if (PDF_FILES[i][0] === id) return PDF_FILES[i]; return null; }
  function prUrl(p) { return new URL(p, document.baseURI).href; }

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
  function prGetBytes(id) {
    if (!prBytes[id]) prBytes[id] = prManifest().then(function (m) { return fetch(prUrl(m[id].file)); })
      .then(function (r) { if (!r.ok) throw new Error("pdf"); return r.arrayBuffer(); })
      .catch(function (e) { delete prBytes[id]; throw e; });
    return prBytes[id];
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
      var q = indexedDB.open("sr-pdfrec", 1);
      q.onupgradeneeded = function () { var d = q.result; if (!d.objectStoreNames.contains("vals")) d.createObjectStore("vals"); };
      q.onsuccess = function () { ok(q.result); }; q.onerror = function () { prDbP = null; no(q.error); };
    });
    return prDbP;
  }
  function prTx(mode, fn) {
    return prDb().then(function (d) {
      return new Promise(function (ok, no) {
        var t = d.transaction("vals", mode), s = t.objectStore("vals"), out = fn(s);
        t.oncomplete = function () { ok(out && "result" in out ? out.result : out); }; t.onerror = t.onabort = function () { no(t.error); };
      });
    });
  }
  function prYear() { var y = String(((SR("B") || {}).settings || {}).year || "").replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/\D/g, ""); return y || "0"; }
  function prKey(id, n) { return prYear() + "|1|" + id + "|" + n; }
  function prLoad(id, n) { return prTx("readonly", function (s) { return s.get(prKey(id, n)); }).then(function (r) { return (r && r.v) || {}; }); }
  function prSave(id, n, v) {
    var k = prKey(id, n), empty = !Object.keys(v).some(function (i) { return v[i] !== "" && v[i] !== false; });
    return prTx("readwrite", function (s) { if (empty) s.delete(k); else s.put({ v: v, t: Date.now() }, k); });
  }
  function prAll() {   /* every saved page: [{ k, v, t }] */
    return prTx("readonly", function (s) {
      var out = []; s.openCursor().onsuccess = function (e) { var c = e.target.result; if (c) { out.push({ k: c.key, v: c.value.v, t: c.value.t }); c.continue(); } };
      return { get result() { return out; } };
    });
  }
  function prFilled(v) { var n = 0; for (var i in v) if (v[i] !== "" && v[i] !== false && v[i] != null) n++; return n; }

  /* ---- letterhead: the school's own data from «بيانات المدرسة», when filled in ---- */
  function prHead() {
    var st = (SR("B") || {}).settings || {}, sc = schoolName(), rg = String(st.admin || "").trim();
    if (rg && !/^(الإدارة العامة للتعليم ب?|إدارة التعليم ب?)$/.test(rg) && !/^الإدارة العامة للتعليم/.test(rg) && !/^إدارة/.test(rg)) rg = "الإدارة العامة للتعليم ب" + rg.replace(/^منطقة\s+|^محافظة\s+/, "");
    return { school: sc && sc !== PR_DEF.school ? sc : "", region: rg && rg !== PR_DEF.region ? rg : "" };
  }

  /* ---- page list ---- */
  var prSt = { id: "", n: 0, zoom: 0, show: true, preview: false };
  function prRoute() { var m = /^#pdf(?:\/(\w+)(?:\/(\d+))?)?$/.exec(location.hash || ""); return m ? { id: m[1] || "", n: m[2] ? +m[2] : 0 } : null; }
  function pdfPage() {
    var r = prRoute(); if (!r) return;
    var v = document.querySelector("main#view"); if (!v) return;
    var key = r.id + "/" + r.n, cur = document.getElementById("srxPdf");
    if (cur && cur.getAttribute("data-r") === key) return;
    if (r.id && !prFile(r.id)) { location.hash = "#pdf"; return; }
    var f = r.id && prFile(r.id);
    if (r.n && (r.n < 1 || r.n > f[2])) { location.hash = "#pdf/" + r.id; return; }
    v.innerHTML = '<div class="wrap srx-page srp" id="srxPdf" data-r="' + key + '"></div>';
    var box = document.getElementById("srxPdf");
    if (!r.id) prIndex(box); else if (!r.n) prPages(box, f); else prViewer(box, f, r.n);
    if (typeof paintShell === "function") paintShell();
    scrollTo(0, 0);
  }

  function prIndex(box) {
    document.title = "السجلات والنماذج · السجلات المدرسية";
    var tot = PDF_FILES.reduce(function (a, f) { return a + f[2]; }, 0);
    box.innerHTML = crumbs([["السجلات والنماذج"]]) +
      '<header class="srx-ph"><span class="srx-ic t3">' + icon("folder") + '</span><div><h1>السجلات والنماذج</h1><p>' +
      "ملفات السجلات الأصلية كما هي (" + AR(PDF_FILES.length) + " ملفات، " + AR(tot) + " صفحة)، تُعبّأ إلكترونيًا فوق الصفحة الأصلية وتُحفظ على جهازك، ثم تُصدَّر أو تُطبع معبأة أو فارغة للتعبئة اليدوية.</p></div></header>" +
      '<div class="srp-bar"><span class="srp-note">' + UI.doc + " العام الدراسي للحفظ: <b>" + esc(prYear() === "0" ? "غير محدد" : AR(prYear()) + "هـ") + '</b> · من «بيانات المدرسة»</span>' +
      '<span class="srp-sp"></span><button class="srx-btn" type="button" data-prx="bk">تنزيل نسخة من التعبئة</button><button class="srx-btn" type="button" data-prx="rs">استرجاع نسخة</button></div>' +
      '<div class="srp-files">' + PDF_FILES.map(function (f) {
        return '<a class="srp-file" href="#pdf/' + f[0] + '"><span class="srx-ic t3">' + icon(f[3]) + '</span><span class="tx"><b>' + esc(f[1]) + "</b><small>" + AR(f[2]) + ' صفحة · <span data-prc="' + f[0] + '">…</span></small></span><span class="srp-go">' + (SI.arrow || "") + "</span></a>";
      }).join("") + "</div>";
    prAll().then(function (all) {
      var y = prYear() + "|1|", c = {};
      all.forEach(function (x) { if (x.k.indexOf(y) === 0 && prFilled(x.v)) { var id = x.k.split("|")[2]; c[id] = (c[id] || 0) + 1; } });
      [].forEach.call(box.querySelectorAll("[data-prc]"), function (s) { var n = c[s.getAttribute("data-prc")] || 0; s.textContent = n ? "بدأت تعبئة " + cnt(n, PAGES) : "لم تبدأ التعبئة"; });
    }).catch(function () { [].forEach.call(box.querySelectorAll("[data-prc]"), function (s) { s.textContent = ""; }); });
  }
  var PAGES = ["صفحة واحدة", "صفحتين", "صفحات", "صفحة"];

  var prThumbQ = [], prThumbBusy = 0, prThumbIO = null;
  function prThumbNext() {
    while (prThumbBusy < 2 && prThumbQ.length) {
      var j = prThumbQ.shift(); if (!j.cv.isConnected) continue;
      prThumbBusy++;
      prDoc(j.id).then(function (d) { return d.getPage(j.n); }).then(function (pg) {
        var vp1 = pg.getViewport({ scale: 1 }), s = (j.cv.clientWidth || 160) * Math.min(2, devicePixelRatio || 1) / vp1.width, vp = pg.getViewport({ scale: s });
        j.cv.width = Math.ceil(vp.width); j.cv.height = Math.ceil(vp.height);
        return pg.render({ canvasContext: j.cv.getContext("2d"), viewport: vp }).promise;
      }).catch(function () {}).then(function () { prThumbBusy--; j.cv.classList.add("on"); prThumbNext(); });
    }
  }
  function prPages(box, f) {
    document.title = f[1] + " · السجلات المدرسية";
    box.innerHTML = crumbs([["السجلات والنماذج", "#pdf"], [f[1]]]) +
      '<header class="srx-ph"><span class="srx-ic t3">' + icon(f[3]) + '</span><div><h1>' + esc(f[1]) + "</h1><p>" + AR(f[2]) + " صفحة من الملف الأصلي. اختر الصفحة لتعبئتها أو تصديرها.</p></div></header>" +
      '<div class="srp-bar"><button class="srx-btn" type="button" data-prx="ex">تصدير أو طباعة من هذا الملف</button><span class="srp-sp"></span><span class="srp-note" id="srpLoad">جارٍ تحميل الملف…</span></div>' +
      '<div class="srp-thumbs" id="srpThumbs"></div>';
    prManifest().then(function (m) {
      var mf = m[f[0]], th = document.getElementById("srpThumbs"); if (!th) return;
      th.innerHTML = mf.pages.map(function (p) {
        return '<a class="srp-th" href="#pdf/' + f[0] + "/" + p.n + '"><span class="srp-thc' + (p.o === "L" ? " l" : "") + '"><canvas data-n="' + p.n + '"></canvas></span><span class="srp-thn">صفحة ' + AR(p.n) + (p.o === "L" ? " · أفقية" : "") + ' <i data-prs="' + p.n + '"></i></span></a>';
      }).join("");
      if (prThumbIO) prThumbIO.disconnect();
      prThumbIO = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { prThumbIO.unobserve(e.target); prThumbQ.push({ id: f[0], n: +e.target.getAttribute("data-n"), cv: e.target }); prThumbNext(); } });
      }, { rootMargin: "300px" });
      [].forEach.call(th.querySelectorAll("canvas"), function (c) { prThumbIO.observe(c); });
      return prAll().then(function (all) {
        var y = prYear() + "|1|" + f[0] + "|";
        all.forEach(function (x) { if (x.k.indexOf(y) === 0 && prFilled(x.v)) { var i = th.querySelector('[data-prs="' + x.k.split("|")[3] + '"]'); if (i) { i.className = "srp-st on"; i.textContent = "قيد التعبئة"; } } });
      });
    }).then(function () { var l = document.getElementById("srpLoad"); if (l) l.textContent = ""; })
      .catch(function () { var l = document.getElementById("srpLoad"); if (l) l.textContent = "تعذّر تحميل الملف. تحقق من الاتصال ثم أعد فتح الصفحة."; });
    prDoc(f[0]).catch(function () {});
  }

  /* ---- viewer + fill layer ---- */
  var PV = null;   /* the open page: { f, n, p, v, undo, redo, timer, dirty } */
  function prFs(p, fl) { return Math.max(5, Math.min(fl[4] === "m" ? 10.5 : 12, fl[3] * (fl[4] === "c" ? 0.8 : 0.68))); }
  function prViewer(box, f, n) {
    document.title = f[1] + " · صفحة " + AR(n) + " · السجلات المدرسية";
    box.classList.add("srp-v");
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
        '<button class="srx-btn ic" type="button" data-prx="un" aria-label="تراجع" title="تراجع">' + SVG('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>') + '</button><button class="srx-btn ic" type="button" data-prx="re" aria-label="إعادة" title="إعادة">' + SVG('<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>') + '</button>' +
        '<span class="srp-sp"></span><span class="srp-save" id="srpSave" role="status">—</span>' +
        '<button class="srx-btn" type="button" data-prx="sv">حفظ</button><button class="srx-btn pri" type="button" data-prx="ex">تصدير وطباعة</button>' +
      "</div>" +
      '<div class="srp-stage" id="srpStage"><div class="srp-pg" id="srpPg"><canvas id="srpCv"></canvas><div class="srp-hd" id="srpHd"></div><div class="srp-ov" id="srpOv"></div></div><p class="srp-note" id="srpMsg">جارٍ تحميل الصفحة…</p></div>';
    var me = PV = { f: f, n: n, p: null, v: {}, undo: [], redo: [], timer: 0, dirty: false };
    document.getElementById("srpN").addEventListener("change", function () { var k = Math.max(1, Math.min(f[2], +this.value || 1)); location.hash = "#pdf/" + f[0] + "/" + k; });
    Promise.all([prManifest(), prLoad(f[0], n)]).then(function (a) {
      if (PV !== me) return;
      me.p = a[0][f[0]].pages[n - 1]; me.v = a[1];
      prBuildFields(me); prSaved(me, "saved"); return prRender(me);
    }).catch(function () { var m = document.getElementById("srpMsg"); if (m) m.textContent = "تعذّر تحميل الصفحة. تحقق من الاتصال ثم أعد فتحها."; });
  }
  function prBuildFields(me) {
    var p = me.p, ov = document.getElementById("srpOv"), hd = document.getElementById("srpHd");
    ov.innerHTML = p.fields.map(function (fl, i) {
      var st = 'style="left:' + (fl[0] / p.w * 100).toFixed(3) + "%;top:" + (fl[1] / p.h * 100).toFixed(3) + "%;width:" + (fl[2] / p.w * 100).toFixed(3) + "%;height:" + (fl[3] / p.h * 100).toFixed(3) + "%;--fs:" + prFs(p, fl).toFixed(1) + '"', v = me.v[i];
      if (fl[4] === "c") return '<button type="button" class="srp-f c' + (v ? " on" : "") + '" data-i="' + i + '" ' + st + ' role="checkbox" aria-checked="' + !!v + '" aria-label="مربع اختيار">' + (v ? "✓" : "") + "</button>";
      if (fl[4] === "m") return '<textarea class="srp-f m" data-i="' + i + '" ' + st + ' dir="auto" aria-label="حقل نصي">' + esc(v || "") + "</textarea>";
      return '<input class="srp-f ' + fl[4] + '" data-i="' + i + '" ' + st + ' dir="auto" value="' + esc(v || "") + '" aria-label="' + ({ num: "رقم الخطاب", att: "المرفقات", date: "التاريخ", dt: "التاريخ" }[fl[4]] || "حقل نصي") + '"' + (fl[4] === "date" ? ' placeholder="   /   /١٤٤٨هـ"' : fl[4] === "dt" ? ' placeholder=" "' : "") + ">";
    }).join("");
    var h = prHead();
    hd.innerHTML = ["school", "region"].map(function (k) {
      var b = p.head[k]; if (!b || !h[k]) return "";
      return '<span class="srp-lh" style="left:' + ((b[0] - 18) / p.w * 100).toFixed(3) + "%;top:" + ((b[1] - 2) / p.h * 100).toFixed(3) + "%;width:" + ((b[2] + 20) / p.w * 100).toFixed(3) + "%;height:" + ((b[3] + 6) / p.h * 100).toFixed(3) + '%;--fs:' + (b[3] * 0.62).toFixed(1) + '">' + esc(h[k]) + "</span>";
    }).join("");
    ov.oninput = function (e) {
      var t = e.target, i = t.getAttribute("data-i"); if (i == null) return;
      var old = me.v[i] == null ? "" : me.v[i];
      if (!t._u) { me.undo.push([i, old]); me.redo = []; t._u = 1; }
      me.v[i] = t.value; prDirty(me);
    };
    ov.addEventListener("focusout", function (e) { if (e.target._u) e.target._u = 0; });
    ov.onclick = function (e) {
      var t = e.target.closest(".srp-f.c"); if (!t || me.preview) return;
      var i = t.getAttribute("data-i"), now = !me.v[i];
      me.undo.push([i, !!me.v[i]]); me.redo = []; me.v[i] = now; prPaintField(me, i); prDirty(me);
    };
    prMode(me);
  }
  function prPaintField(me, i) {
    var t = document.querySelector('#srpOv [data-i="' + i + '"]'); if (!t) return;
    var v = me.v[i];
    if (t.classList.contains("c")) { t.classList.toggle("on", !!v); t.setAttribute("aria-checked", !!v); t.textContent = v ? "✓" : ""; }
    else t.value = v || "";
  }
  function prDirty(me) {
    me.dirty = true; prSaved(me, "wait");
    clearTimeout(me.timer); me.timer = setTimeout(function () { prFlush(me); }, 700);
  }
  function prFlush(me) {
    clearTimeout(me.timer); if (!me.dirty) return Promise.resolve();
    me.dirty = false; prSaved(me, "busy");
    var snap = JSON.parse(JSON.stringify(me.v));
    return prSave(me.f[0], me.n, snap).then(function () { if (!me.dirty) prSaved(me, "saved"); }, function () { me.dirty = true; prSaved(me, "err"); });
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
    box.classList.toggle("srp-prev", !!me.preview); box.classList.toggle("srp-hide", !prSt.show);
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
  addEventListener("hashchange", function () { if (PV && !document.getElementById("srpOv")) PV = null; else if (PV) prFlush(PV); });
  addEventListener("pagehide", function () { if (PV) prFlush(PV); });
  document.addEventListener("visibilitychange", function () { if (document.hidden && PV) prFlush(PV); });

  /* ---- export & print (pdf-lib): the original pages, with entered text drawn as images over them ---- */
  var prFontP = null;
  function prFont() { if (!prFontP) prFontP = document.fonts && document.fonts.load ? document.fonts.load('400 40px "IBM Plex Sans Arabic"').catch(function () {}) : Promise.resolve(); return prFontP; }
  function prTextImg(txt, wPt, hPt, fs, align, multi, color) {
    var S = 4, c = document.createElement("canvas"); c.width = Math.max(4, Math.ceil(wPt * S)); c.height = Math.max(4, Math.ceil(hPt * S));
    var g = c.getContext("2d"), pad = 1.5 * S, size = fs * S;
    g.fillStyle = color || "#111827"; g.direction = "rtl"; g.textBaseline = "middle";
    var font = function (s) { g.font = "400 " + s + 'px "IBM Plex Sans Arabic", "Segoe UI", Tahoma, sans-serif'; };
    font(size);
    var raw = String(txt).split(/\r?\n/), W = c.width - 2 * pad, lines;
    var wrap = function () {   /* lines at the current size; false if a single word is wider than the box */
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
  function prParseRange(s, max) {
    var out = [], seen = {};
    String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).split(/[,،\s]+/).forEach(function (part) {
      var m = /^(\d+)(?:-(\d+))?$/.exec(part); if (!m) return;
      var a = +m[1], b = m[2] ? +m[2] : a; if (a > b) { var t = a; a = b; b = t; }
      for (var i = Math.max(1, a); i <= Math.min(max, b); i++) if (!seen[i]) { seen[i] = 1; out.push(i); }
    });
    return out;
  }
  /* mode: fill (entered data + school data) · blank (as the original) · school (no data, school letterhead) · orig (unchanged) */
  function prBuild(id, pages, mode) {
    return Promise.all([prPdfLib(), prGetBytes(id), prManifest(), prFont()]).then(function (a) {
      var L = a[0], bytes = a[1], mf = a[2][id];
      if (mode === "orig" && pages.length === mf.pages.length) return new Uint8Array(bytes);
      return Promise.all([L.PDFDocument.load(bytes, { updateMetadata: false }), L.PDFDocument.create(),
        mode === "fill" ? Promise.all(pages.map(function (n) { return prLoad(id, n); })) : Promise.resolve([])]).then(function (b) {
        var src = b[0], out = b[1], vals = b[2], head = mode === "fill" || mode === "school" ? prHead() : {};
        return out.copyPages(src, pages.map(function (n) { return n - 1; })).then(function (cp) {
          var jobs = [];
          cp.forEach(function (pg, k) {
            out.addPage(pg);
            if (mode === "orig" || mode === "blank") return;
            var p = mf.pages[pages[k] - 1], cb = pg.getCropBox(), X = function (x) { return cb.x + x; }, Y = function (y, h) { return cb.y + cb.height - y - h; };
            ["school", "region"].forEach(function (key) {
              var bx = p.head[key]; if (!bx || !head[key]) return;
              var x = bx[0] - 18, y = bx[1] - 2, w = bx[2] + 20, h = bx[3] + 6;   /* room for a longer name, aligned right like the letterhead */
              pg.drawRectangle({ x: X(x), y: Y(y, h), width: w, height: h, color: L.rgb(1, 1, 1) });
              jobs.push(out.embedPng(prTextImg(head[key], w, h, bx[3] * 0.62, "r", false, "#000")).then(function (im) { pg.drawImage(im, { x: X(x), y: Y(y, h), width: w, height: h }); }));
            });
            var v = vals[k] || {};
            p.fields.forEach(function (fl, i) {
              var val = v[i]; if (val === "" || val == null || val === false) return;
              if (fl[4] === "c") {
                var s = Math.min(fl[2], fl[3]), cx = X(fl[0]) + fl[2] / 2, cy = Y(fl[1], fl[3]) + fl[3] / 2, th = Math.max(0.8, s / 9), col = L.rgb(0.07, 0.09, 0.15);
                pg.drawLine({ start: { x: cx - s * 0.32, y: cy }, end: { x: cx - s * 0.08, y: cy - s * 0.26 }, thickness: th, color: col });
                pg.drawLine({ start: { x: cx - s * 0.08, y: cy - s * 0.26 }, end: { x: cx + s * 0.34, y: cy + s * 0.3 }, thickness: th, color: col });
                return;
              }
              if (fl[4] === "dt") pg.drawRectangle({ x: X(fl[0]), y: Y(fl[1], fl[3]), width: fl[2], height: fl[3], color: L.rgb(1, 1, 1) });   /* the printed «/  /» gives way to the date written */
              jobs.push(out.embedPng(prTextImg(val, fl[2], fl[3], prFs(p, fl), fl[4] === "t" || fl[4] === "dt" || fl[4] === "num" ? "c" : "r", fl[4] === "m")).then(function (im) {
                pg.drawImage(im, { x: X(fl[0]), y: Y(fl[1], fl[3]), width: fl[2], height: fl[3] });
              }));
            });
          });
          return Promise.all(jobs).then(function () { out.setTitle(mf.name); out.setCreator("السجلات المدرسية"); out.setProducer("السجلات المدرسية"); return out.save(); });
        });
      });
    });
  }
  function prExport(f, n) {
    if (PV) prFlush(PV);
    var m = modal('<h2 class="srx-mt">تصدير أو طباعة · ' + esc(f[1]) + '</h2>' +
      '<fieldset class="srp-fs"><legend>نوع النسخة</legend>' +
        '<label><input type="radio" name="prm" value="fill" checked> معبأة بالبيانات المدخلة وبيانات المدرسة</label>' +
        '<label><input type="radio" name="prm" value="school"> فارغة للتعبئة اليدوية مع بيانات المدرسة في الترويسة</label>' +
        '<label><input type="radio" name="prm" value="blank"> فارغة كما في الملف الأصلي</label>' +
        '<label><input type="radio" name="prm" value="orig"> الملف الأصلي دون أي تعديل</label>' +
        '<p class="srp-hint">النسخة الفارغة لا تحذف شيئًا من بياناتك المحفوظة.</p></fieldset>' +
      '<fieldset class="srp-fs"><legend>الصفحات</legend>' +
        (n ? '<label><input type="radio" name="prs" value="page" checked> هذه الصفحة (' + AR(n) + ")</label>" : "") +
        '<label><input type="radio" name="prs" value="range"' + (n ? "" : " checked") + '> صفحات محددة: <input type="text" id="prR" class="srx-field" placeholder="مثال: ١-٥، ٨، ١٢" dir="ltr" style="width:12em"></label>' +
        '<label><input type="radio" name="prs" value="all"> الملف كاملًا (' + AR(f[2]) + " صفحة)</label></fieldset>" +
      '<p class="srp-hint" id="prMsg" role="status"></p>' +
      '<div class="srx-mb"><button class="srx-btn pri" type="button" data-go="dl">تنزيل PDF</button><button class="srx-btn" type="button" data-go="pr">طباعة</button><button class="srx-btn" type="button" data-close>إغلاق</button></div>');
    var el = m.el, r = el.querySelector("#prR");
    r.addEventListener("focus", function () { el.querySelector('[name=prs][value=range]').checked = true; });
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-go]"); if (!b || b.disabled) return;
      var mode = el.querySelector("[name=prm]:checked").value, sc = el.querySelector("[name=prs]:checked").value, msg = el.querySelector("#prMsg");
      var pages = sc === "page" ? [n] : sc === "all" ? Array.from({ length: f[2] }, function (_, i) { return i + 1; }) : prParseRange(r.value, f[2]);
      if (!pages.length) { msg.textContent = "اكتب أرقام الصفحات، مثل: ١-٥، ٨"; r.focus(); return; }
      [].forEach.call(el.querySelectorAll("[data-go]"), function (x) { x.disabled = true; });
      msg.textContent = "جارٍ تجهيز " + cnt(pages.length, PAGES) + "…";
      prBuild(f[0], pages, mode).then(function (bytes) {
        var blob = new Blob([bytes], { type: "application/pdf" }), nm = f[1] + (pages.length === f[2] ? "" : " - " + (pages.length === 1 ? "صفحة " + pages[0] : "صفحات مختارة")) + ({ fill: "", school: " - فارغ للتعبئة", blank: " - فارغ", orig: " - الأصلي" }[mode]);
        if (b.getAttribute("data-go") === "dl") { saveFile(nm, blob, "pdf"); msg.textContent = "✓ جُهّز الملف (" + cnt(pages.length, PAGES) + ")."; }
        else prPrint(blob, msg);
      }).catch(function () { msg.textContent = "تعذّر تجهيز الملف. أعد المحاولة."; })
        .then(function () { [].forEach.call(el.querySelectorAll("[data-go]"), function (x) { x.disabled = false; }); });
    });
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

  /* ---- copy of the entered data (separate from the site's main backup) ---- */
  function prBackup() {
    prAll().then(function (all) {
      var blob = new Blob([JSON.stringify({ app: "sr-pdfrec", v: 1, at: new Date().toISOString(), vals: all })], { type: "application/json" });
      saveFile("تعبئة السجلات والنماذج - نسخة", blob, "json"); toast("✓ نُزّلت نسخة من " + cnt(all.length, PAGES));
    }).catch(function () { toast("تعذّر قراءة البيانات"); });
  }
  function prRestore() {
    var inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json,application/json";
    inp.onchange = function () {
      var fl = inp.files && inp.files[0]; if (!fl) return;
      fl.text().then(function (t) {
        var d = JSON.parse(t); if (!d || d.app !== "sr-pdfrec" || !Array.isArray(d.vals)) throw new Error("bad");
        return prAll().then(function (cur) {
          var have = {}; cur.forEach(function (x) { have[x.k] = x; });
          var add = 0, upd = 0, keep = 0;
          return prTx("readwrite", function (s) {
            d.vals.forEach(function (x) {
              if (!x || typeof x.k !== "string" || !x.v) return;
              var h = have[x.k];
              if (!h) { s.put({ v: x.v, t: x.t || Date.now() }, x.k); add++; }
              else if ((x.t || 0) > (h.t || 0)) { s.put({ v: x.v, t: x.t }, x.k); upd++; } else keep++;
            });
          }).then(function () { toast("✓ استُرجعت النسخة: " + AR(add) + " جديدة، " + AR(upd) + " محدّثة، " + AR(keep) + " أحدث على جهازك فبقيت"); var b = document.getElementById("srxPdf"); if (b) { b.removeAttribute("data-r"); pdfPage(); } });
        });
      }).catch(function () { toast("الملف ليس نسخة من تعبئة السجلات والنماذج"); });
    };
    inp.click();
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#srxPdf [data-prx]"); if (!b) return;
    var a = b.getAttribute("data-prx"), r = prRoute(), f = r && prFile(r.id);
    if (a === "bk") return prBackup();
    if (a === "rs") return prRestore();
    if (a === "ex" && f) return prExport(f, r.n);
    if (!PV) return;
    if (a === "zi" || a === "zo") { var z = prSt.zoom || 1; z = a === "zi" ? Math.min(3, z + 0.25) : Math.max(0.5, z - 0.25); prSt.zoom = z === 1 ? 0 : z; prRender(PV); }
    else if (a === "fit") { prSt.zoom = 0; prRender(PV); }
    else if (a === "mode") { PV.preview = !PV.preview; prMode(PV); }
    else if (a === "show") { prSt.show = !prSt.show; prMode(PV); }
    else if (a === "un") prUndo(PV, true);
    else if (a === "re") prUndo(PV, false);
    else if (a === "sv") { PV.dirty = true; prFlush(PV).then(function () { toast("✓ حُفظت الصفحة على هذا الجهاز"); }); }
  });
  document.addEventListener("keydown", function (e) {
    if (!PV || !document.getElementById("srpOv") || !(e.ctrlKey || e.metaKey)) return;
    if (/^s$/i.test(e.key)) { e.preventDefault(); PV.dirty = true; prFlush(PV).then(function () { toast("✓ حُفظت الصفحة"); }); }
  });
