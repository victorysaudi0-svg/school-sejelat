  /* ---------- 16) App shell: service registry, sidebar, top bar, command palette, service hub, home, settings, theme ----------
     Source: src/shell.js (styles: src/shell.css). tools/build-extras.py inserts this file into extras.js, inside its closure,
     so it shares the helpers above (SR, esc, AR, modal, toast, jget/jset, favourites, recent pages, licence, install…).
     Nothing here changes the app's data: preferences are kept under sr-x-* keys in localStorage. */

  /* ---- 16a) Icons: the app's own line icons (SR("ee")) plus a few for the shell ---- */
  var SVG = function (d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var UI = {
    menu: SVG('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    search: SVG('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    home: SVG('<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>'),
    grid: SVG('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
    star: SVG('<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>'),
    starOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/></svg>',
    clock: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    gear: SVG('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>', 1.6),
    moon: SVG('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
    sun: SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>'),
    chev: SVG('<path d="m9 6 6 6-6 6" transform="matrix(-1 0 0 1 24 0)"/>'),
    down: SVG('<path d="m6 9 6 6 6-6"/>'),
    up: SVG('<path d="m6 15 6-6 6 6"/>'),
    x: SVG('<path d="M6 6l12 12M18 6 6 18"/>'),
    plus: SVG('<path d="M12 5v14M5 12h14"/>'),
    pin: SVG('<path d="M9 4h6l-1 5 3 3v2H7v-2l3-3zM12 14v6"/>'),
    side: SVG('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M15 4.5v15"/>'),
    doc: SVG('<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20z" transform="translate(-.5 0)"/><path d="M13.5 3.5V8h4.5M9.5 12.5h6M9.5 16h6"/>'),
    text: SVG('<path d="M4 18 9 6l5 12M6 14h6M15 18l3-7 3 7M16 16h4"/>'),
    key: SVG('<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>'),
    app: SVG('<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>'),
    sync: SVG('<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>'),
    chat: SVG('<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12z"/>'),
    trash: SVG('<path d="M4.5 7h15M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'),
    qr: SVG('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>'),
    mic: SVG('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3"/>'),
    logo: SVG('<path d="M5 4.5h10.5L19 8v11.5H5z"/><path d="M8.5 9.5h7M8.5 13h7M8.5 16.5h4"/>', 1.7)
  };
  /* the design kit's line icons (img/icons/school/*.svg), drawn inline so each takes the colour of its place (gold in the sidebar, green on cards) */
  var KSV = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; };
  var KIT = {
    home: KSV('<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'),
    grid: KSV('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    folder: KSV('<path d="M3 6h7l2 3h9v11H3z"/>'),
    flag: KSV('<path d="M3 21h18M5 21V10l7-6 7 6v11M10 21v-5h4v5M9 11h1m4 0h1"/>'),
    teach: KSV('<path d="m2 8 10-5 10 5-10 5zM6 10v6q6 5 12 0v-6M22 8v8"/>'),
    klass: KSV('<circle cx="9" cy="7" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v2"/>'),
    cal: KSV('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h1m3 0h1m3 0h1"/>'),
    minutes: KSV('<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 8-4 7m8-7 4 7M8 18h8"/>'),
    plan: KSV('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 9-9m-5 0v5h5"/>'),
    kpi: KSV('<path d="M3 21h18M5 21V12h4v9m2 0V8h4v13m2 0V3h4v18"/>'),
    evid: KSV('<path d="M3 6h7l2 3h9v11H3zM8 14l3 3 5-5"/>'),
    star: KSV('<path d="m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>'),
    layers: KSV('<path d="m12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5"/>'),
    check: KSV('<path d="m5 12 5 5L20 7"/>'),
    doc: KSV('<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>'),
    restore: KSV('<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2"/>'),
    arrow: KSV('<path d="M20 12H4m7-7-7 7 7 7"/>'),
    screen: KSV('<rect x="4" y="3" width="16" height="13" rx="2"/><path d="M2 20h20M10 7l5 3-5 3z"/>'),
    book: KSV('<path d="M12 6Q7 2 3 4v15q5-2 9 2 4-4 9-2V4q-4-2-9 2v15"/>'),
    full: KSV('<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>'),
    backup: KSV('<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v5l3 2"/>')
  };
  function kicon(k) { return KIT[k] || icon(k); }
  function appIcon(k) { var ee = SR("ee") || {}; return String(ee[k] || ee.blank || UI.doc).replace(/\s(width|height)="[\d.]+"/g, ""); }
  function icon(k) { return UI[k] || appIcon(k); }

  /* ---- 16a2) SchoolIcon: one place that maps every service, section and record to a soft-3D asset from
     img/school-3d/ (relative path, so it works under /school-sejelat/ on GitHub Pages and inside the desktop app).
     New icons: drop the .webp in img/school-3d/, add its name to S3D_TILES (or S3D_ART), then map ids below. ---- */
  var S3D_DIR = "img/school-3d/";   /* the seven domain pictures (S3D_ART) are shared with the home cards in img/school/ */
  var S3D_TILES = { home: 1, services: 1, records: 1, "school-management": 1, teachers: 1, students: 1, calendar: 1, teams: 1, quality: 1, reports: 1, portfolio: 1,
    online: 1, bell: 1, star: 1, moon: 1, settings: 1, filter: 1, search: 1, view: 1, add: 1, edit: 1, "delete": 1, share: 1, print: 1, download: 1, restore: 1 };
  var S3D_ART = { administration: 1, "school-environment": 1, "teaching-learning": 1, "learning-outcomes": 1, "procedural-guide": 1, "supporting-records": 1, "distance-learning": 1 };
  var S3D_OP = { administration: 1, "school-environment": 1, "distance-learning": 1 };   /* cut with a fixed background: shown inside a light frame */
  /* the record domains (#pdf/<id>) use the large domain art */
  var S3D_REC = { admin: "administration", environment: "school-environment", teaching: "teaching-learning", outcomes: "learning-outcomes",
    support: "supporting-records", procedures: "procedural-guide", distance: "distance-learning" };
  var S3D_CAT = { lead: "school-management", records: "records", teachers: "teachers", students: "students", sched: "calendar", committees: "teams",
    plan: "quality", reports: "reports", achieve: "portfolio", support: "settings", mine: "star" };
  /* services: by id first (exact meaning), then by the service's own line icon, then by its section */
  var S3D_ID = { attendance: "calendar", staffatt: "calendar", clsatt: "calendar", absmap: "calendar", timetable: "calendar", periods: "calendar", duty: "calendar",
    cover: "calendar", calendar: "calendar", occasions: "calendar", students: "students", stu360: "students", teacher: "teachers", svisit: "teachers",
    committees: "teams", minutes: "teams", cagenda: "teams", pmeet: "teams", plan: "quality", aplan: "quality", cplan: "quality", hplan: "quality", guide: "quality",
    reports: "reports", kpi: "reports", monthly: "reports", portfolio: "portfolio", evidence: "portfolio", tachieve: "portfolio", tree: "portfolio",
    backup: "restore", esign: "edit", merge: "restore", yearend: "restore", chglog: "restore", "school-info": "school-management", setup: "settings", tools: "services",
    letters: "edit", corresp: "records", morning: "bell", board: "bell", screen: "view", tbooks: "records", lrc: "records", exams: "records", examwork: "records" };
  var S3D_LINE = { clipList: "records", users: "students", trend: "reports", book: "records", calendar: "calendar", fileText: "records", checkSq: "quality",
    fileChart: "reports", calCheck: "calendar", present: "reports", trophy: "star", compass: "quality", sparkles: "star", map: "quality", bulb: "star",
    barChart: "reports", archive: "records", fileCheck: "portfolio", target: "quality", logout: "calendar", userCheck: "calendar", seat: "students",
    hourglass: "calendar", clipCheck: "quality", userSwap: "calendar", idCard: "students", heart: "students", sun: "bell", inbox: "records", gift: "star",
    bus: "students", chat: "share", steth: "students", listCheck: "quality", award: "star", pencil: "edit", layers: "records", network: "teams", dice: "star",
    heat: "reports", eye: "view", shieldAlert: "bell", star: "star", mail: "share", alert: "bell", msgSquare: "share", smile: "students", lifebuoy: "teams",
    flag: "school-management", utensils: "services", firstaid: "students", syringe: "students", calGrid: "calendar", bell: "bell", party: "star",
    rocket: "quality", pulse: "reports", activity: "reports", gauge: "reports", folderStar: "portfolio", image: "portfolio", crown: "star", tree: "portfolio",
    building: "school-management", wand: "settings", download: "download", merge: "restore", key: "settings", monitor: "download", sync: "restore",
    grid4: "services", help: "search", tv: "view", zap: "star", mic: "share", filePen: "edit", fileAlert: "bell", megaphone: "bell", news: "records",
    monCheck: "view", userPlus: "add", bookOpen: "records", flask: "services", library: "records", wallet: "reports", shieldCheck: "quality", wrench: "settings",
    history: "restore", teach: "teachers", klass: "students", cal: "calendar", minutes: "teams", plan: "quality", kpi: "reports", full: "school-management", report: "reports", dash: "services", card: "students", evid: "portfolio", backup: "restore", app: "download", folder: "records", grid: "services" };
  function s3dKey(x) {
    if (!x) return "services";
    if (typeof x === "string") return S3D_TILES[x] || S3D_ART[x] ? x : S3D_LINE[x] || S3D_CAT[x] || "services";
    if (x.kind === "record") { var rid = String(x.id || "").replace(/^pdf-/, ""); if (S3D_REC[rid]) return S3D_REC[rid]; }
    if (x.id && S3D_ID[x.id]) return S3D_ID[x.id];
    var m = metaOf(x); if (m && m[2] && S3D_LINE[m[2]]) return S3D_LINE[m[2]];
    if (x.ic && S3D_LINE[x.ic]) return S3D_LINE[x.ic];
    return S3D_CAT[x.cat] || "services";
  }
  var S3D_PX = { btn: 22, nav: 30, svc: 52, lg: 64, dom: 120 };
  /* schoolIcon(key or service, size, label?): decorative by default (aria-hidden); pass a label when the icon stands alone.
     If a file is missing, the line icon underneath shows instead (see the capture «error» listener below). */
  function schoolIcon(x, size, label, fb) {
    var k = s3dKey(x), px = S3D_PX[size] || +size || 30, art = !!S3D_ART[k];
    var line = fb || (typeof x === "string" ? kicon(x) : x ? svcIcon(x) : UI.doc);
    return '<span class="sx3 sx3-' + (S3D_PX[size] ? size : "c") + (art ? " art" : "") + (S3D_OP[k] ? " op" : "") + '" style="--sx:' + px + 'px"' +
      (label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true"') + ">" +
      '<img src="' + (art ? "img/school/" : S3D_DIR) + k + '.webp" alt="" width="' + px + '" height="' + px + '" loading="lazy" decoding="async" draggable="false">' +
      '<i class="sx3-fb">' + line + "</i></span>";
  }
  document.addEventListener("error", function (e) {
    var t = e.target; if (t && t.tagName === "IMG" && t.parentNode && t.parentNode.classList && t.parentNode.classList.contains("sx3")) t.parentNode.classList.add("bad");
  }, true);

  /* ---- 16b) Service registry: one list of every service, built from the app's own data ---- */
  var CATS = [
    { k: "lead", t: "الإدارة والقيادة المدرسية", s: "الإدارة المدرسية", d: "صباح المدير والقرارات والخطابات والزيارات الإشرافية والتشغيل", ic: "flag", tone: 1 },
    { k: "records", t: "السجلات والنماذج", s: "السجلات والنماذج", d: "سجلات المعايير بترويسة المدرسة والتاريخ الهجري، جاهزة للطباعة", ic: "folder", tone: 3 },
    { k: "teachers", t: "شؤون المعلمين", s: "شؤون المعلمين", d: "التحضير والدرجات والاختبارات وأدوات الفصل وحضور المنسوبين", ic: "teach", tone: 2 },
    { k: "students", t: "شؤون الطلاب", s: "شؤون الطلاب", d: "الطلاب والحضور والسلوك والتوجيه والنشاط والصحة المدرسية", ic: "klass", tone: 5 },
    { k: "sched", t: "الجداول والانتظار", s: "الجداول المدرسية", d: "الجدول المدرسي والانتظار والمناوبة وتوقيت الحصص والتقويم", ic: "cal", tone: 1 },
    { k: "committees", t: "اللجان والفرق", s: "اللجان والفرق", d: "تشكيل اللجان والفرق ومحاضر الاجتماعات ولجان الاختبارات", ic: "minutes", tone: 4 },
    { k: "plan", t: "التخطيط والجودة", s: "التخطيط والجودة", d: "الخطة التشغيلية ودليل المعايير والخطط السنوية والاستبانات", ic: "plan", tone: 6 },
    { k: "reports", t: "التقارير والإحصاءات", s: "التقارير والتحليل", d: "تحليل التقارير ومؤشرات الأداء والتقارير الدورية", ic: "kpi", tone: 2 },
    { k: "achieve", t: "الإنجاز والشواهد", s: "ملفات الإنجاز", d: "ملف الإنجاز ومكتبة الشواهد والتكريم", ic: "evid", tone: 3 },
    { k: "support", t: "الأدوات المساندة", s: "الأدوات المساندة", d: "النسخ الاحتياطي والمساعدة والتحفيز والأنشطة المدرسية", ic: "wand", tone: 5 }
  ];
  var CAT_OF = {};
  [["lead", "tasks morning visitfile mfollow letters corresp account certs budget noorf chglog yearend safety assets transfer bus tbooks board messages newsletter lab lrc ask"],
   ["teachers", "staffatt svisit pdplan workshops teacher grades testbank testgen itemanalysis diag autocorr lstyles strategies myday mprep weekprep curric lomap cmap seats picker exit qcal classroom peer clsatt clsfollow absmap"],
   ["students", "students hwfollow parrep risk psheet pfollow attendance behavior permits remedial enrich stu360 points stuprog pmeet pledges counsel casestudy referrals talk supcards tracks orient gclass climate discaward cmorning impmap canteen firstaid hcamp hmsg clinic clubs volunteer contests trips activity transfer tbooks"],
   ["sched", "duty cover periods calendar occasions timetable"],
   ["committees", "committees minutes cagenda exams examwork"],
   ["plan", "plan guide survey ideas aplan cplan hplan"],
   ["reports", "reports kpi monthly wsum areport crep hreport present impact"],
   ["achieve", "portfolio evidence honorboard improve stucert tachieve"],
   ["records", "full"],
   ["support", "backup setup help news quiz countdown compete screen radio greet school-info tools"]
  ].forEach(function (g) { g[1].split(" ").forEach(function (id) { if (!CAT_OF[id]) CAT_OF[id] = g[0]; }); });
  var APPCAT = { "الطلاب والانضباط": "students", "الاختبارات والطلاب": "students", "الجداول والتنظيم": "sched", "السجلات والملفات": "records",
    "التقارير والملفات": "reports", "أدوات المعلم": "teachers", "للمعلم في الفصل": "teachers", "التواصل": "lead", "رسائل ونشرات": "lead",
    "المتابعة والتحليل": "reports", "المتعة والتحفيز": "support", "الأنشطة والمناسبات": "sched", "المساعدة": "support",
    "التوجيه والنشاط والصحة": "students", "أدوات إضافية": "support" };
  /* main pages that are not in the app's tool list */
  var CORE = [
    ["#school-info", "بيانات المدرسة", "تظهر في ترويسة كل صفحة وكل ملف طباعة: اسم المدرسة وإدارة التعليم والعام الدراسي.", "support", "full", "بيانات مدرسه شعار مدير اسم"],
    ["#timetable", "الجدول المدرسي", "المواد وعدد حصصها لكل صف، وإسنادها للمعلمين، وتوليد الجدول الأسبوعي تلقائيًا.", "sched", "cal", "جدول حصص توزيع نصاب"],
    ["#committees", "اللجان والفرق", "أسماء أعضاء اللجان وفرق العمل، تظهر تلقائيًا في قرارات التشكيل والتكليف بالسجلات.", "committees", "minutes", "لجنه لجان فريق تشكيل اعضاء"],
    ["#reports", "تحليل التقارير", "ارفع تقرير التقويم أو نافس أو القدرات والتحصيلي، فيصدر تقرير بالنتائج وخطة تحسين.", "reports", "report", "تقرير تحليل نافس قدرات تحصيلي تقويم ذاتي"],
    ["#tools", "أدوات المدرسة حسب الدور", "صفحة الأدوات مرتبة في أقسام بحسب دورك في المدرسة.", "support", "dash", "ادوات"]
  ];
  /* tools added by this file's extras (they open a window instead of a page) */
  var ACTIONS = [
    ["cards", "بطاقات الطلاب وماسح التأخر", "اطبع بطاقة برمز لكل طالب، وامسح بطاقات المتأخرين بكاميرا الجوال.", "students", "card"],
    ["tree", "شجرة الإنجاز", "صورة لإنجاز مدرستك: ورقة لكل سجل تخضرّ مع إنجازه، جاهزة للمشاركة.", "achieve", "evid"],
    ["esign", "التوقيع الإلكتروني لمدير المدرسة", "ارسم توقيع المدير أو ارفعه ليظهر تلقائيًا في القرارات والخطابات والمحاضر.", "support", "filePen"],
    ["merge", "دمج نسختين احتياطيتين", "اجمع عمل أكثر من جهاز في ملف واحد.", "support", "backup"],
    ["lic", "الاشتراك والتفعيل", "تجربة مجانية ٣٠ يومًا، ثم اشتراك لكل مدرسة برمز واحد لكل أجهزتها.", "support", "key"],
    ["install", "تثبيت البرنامج على الجهاز", "أيقونة على جهازك تفتح السجلات في نافذة مستقلة وتعمل دون إنترنت.", "support", "app"],
    ["update", "تحديث البرنامج", "تحقّق من وجود إصدار أحدث لبرنامج سطح المكتب.", "support", "sync"]
  ];
  var SHORT = { "#timetable": "تنظيم الحصص الدراسية", "#cover": "إدارة حصص الانتظار", "#hub-records": "إنشاء وطباعة السجلات", "#portfolio": "توثيق الأعمال والشواهد",
    "#committees": "تشكيل اللجان والفرق", "#reports": "تحليل التقارير والنتائج", "#attendance": "تسجيل الغياب والتأخر", "#duty": "توزيع المناوبة والإشراف",
    "#morning": "ملخص يومك في دقيقة", "#visitfile": "جاهزية الزيارة الإشرافية", "#weekprep": "تحضير أسبوعك", "#grades": "رصد الدرجات", "#curric": "توزيع المنهج على الأسابيع",
    "#letters": "قرارات وخطابات جاهزة", "#minutes": "محاضر الاجتماعات", "#behavior": "المخالفات السلوكية", "#school-info": "ترويسة كل السجلات", "#backup": "حفظ بياناتك ونقلها" };

  function norm(s) {
    return String(s || "").replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي").toLowerCase().replace(/\s+/g, " ").trim();
  }
  var REG = null;
  function registry() {
    if (REG) return REG;
    var list = [], seen = {}, syn = {};
    TOOLS.forEach(function (t) { syn[t[0]] = t[2]; });
    syn["#backup"] = (syn["#backup"] || "") + " عمل جماعي دمج منسوبين";
    function add(x) { if (seen[x.h]) return; seen[x.h] = 1; x.kw = (syn[x.h] || "") + " " + (x.std || "") + " " + (x.kw || ""); x.n = norm(x.t); x.nd = norm(x.d + " " + x.kw); list.push(x); }
    CORE.forEach(function (c) { add({ h: c[0], id: c[0].slice(1), t: c[1], d: c[2], cat: c[3], ic: c[4], kw: c[5], kind: "page" }); });
    (SR("oe") || []).forEach(function (t) { if (t[0] === "full") return; add({ h: "#" + t[0], id: t[0], t: t[2], d: t[3] || "", cat: CAT_OF[t[0]] || APPCAT[t[4]] || "support", ic: t[1], kind: "tool" }); });
    ACTIONS.forEach(function (a) {
      if (a[0] === "update" && !window.__srApp) return;
      if (a[0] === "install" && isInstalled()) return;
      add({ h: "srx:" + a[0], act: a[0], id: a[0], t: a[1], d: a[2], cat: a[3], ic: a[4], kind: "action" });
    });
    /* السجلات والنماذج: the school's original PDF files (section 17). The earlier HTML records (#r-*) and
       «الملف الشامل» are no longer listed; their addresses still open, and nothing saved in them is removed. */
    PDF_FILES.forEach(function (f) { add({ h: "#pdf/" + f[0], id: "pdf-" + f[0], t: f[1], d: AR(f[2]) + " صفحة من الملف الأصلي، تُعبّأ وتُصدَّر وتُطبع", np: f[2], cat: "records", ic: f[3], kind: "record", kw: "سجل سجلات نموذج نماذج pdf" }); });
    if (list.length > 60) REG = list;   /* the app's data is ready: keep it */
    return list;
  }
  function byHash(h) { var r = registry(); for (var i = 0; i < r.length; i++) if (r[i].h === h) return r[i]; return null; }
  function catOf(k) { for (var i = 0; i < CATS.length; i++) if (CATS[i].k === k) return CATS[i]; return null; }
  function inCat(k) { return registry().filter(function (x) { return x.cat === k; }); }
  function role() { var Q = SR("Q"); return (Q && Q("hubrole", "")) || ""; }
  function forRole(x) {   /* suggested for the chosen role (ordering only: nothing is hidden) */
    var r = role(), ci = SR("ci");
    if (!r || r === "all" || typeof ci !== "function" || x.kind !== "tool") return false;
    try { return !!ci(r, [x.id]); } catch (e) { return false; }
  }
  /* Arabic number–noun agreement: ١ خدمة واحدة · ٢ خدمتان · ٣–١٠ خدمات · ١١+ خدمة */
  var SVC = ["خدمة واحدة", "خدمتان", "خدمات", "خدمة"], RECS = ["سجل واحد", "سجلان", "سجلات", "سجلًا"], RES = ["نتيجة واحدة", "نتيجتان", "نتائج", "نتيجة"];
  function cnt(n, w) { var m = n % 100; return n === 1 ? w[0] : n === 2 ? w[1] : AR(n) + " " + (m >= 3 && m <= 10 ? w[2] : w[3]); }
  function catCount(k) { var n = inCat(k).length; return cnt(n, k === "records" ? RECS : SVC); }
  function schoolName() { var s = ((SR("B") || {}).settings || {}).school || ""; return /^\s*(اسم المدرسة)?\s*$/.test(s) ? "" : s.trim(); }
  function tone(x) { var c = catOf(x.cat); return c ? c.tone : 1; }
  function itemIcon(x) { return schoolIcon(x, "svc"); }
  function linkAttrs(x) { return x.act ? 'href="#" data-srx="' + x.act + '"' : 'href="' + esc(x.h) + '"'; }
  function runAction(a) { ({ esign: function () { window.__srEsig && window.__srEsig(); }, cards: openCards, tree: openTree, merge: openMerge, lic: openLicense, install: openInstall, update: openUpdate }[a] || function () {})(); }
  function go(h) {
    if (/^srx:/.test(h)) return runAction(h.slice(4));
    if ((location.hash || "#") === h) { scrollTo({ top: 0, behavior: "smooth" }); return; }
    location.hash = h === "#" ? "" : h;
  }

  /* ---- 16c) Search: Arabic-aware (diacritics, alef forms, ta marbuta), partial words, ranked ---- */
  function words(q) {
    return norm(q).split(/[\s،,.؟?!«»"()\-]+/).filter(Boolean).map(function (w) { return w.length > 3 ? w.replace(/^(وال|بال|كال|فال|لل|ال)/, "") : w; });
  }
  function scoreOf(x, ws) {
    var s = 0;
    for (var i = 0; i < ws.length; i++) {
      var w = ws[i], st = stem(w);
      if (x.n.indexOf(w) === 0) s += 6;
      else if ((" " + x.n).indexOf(" " + w) >= 0 || x.n.indexOf("ال" + w) >= 0) s += 5;
      else if (x.n.indexOf(w) >= 0) s += 3;
      else if (st.length >= 3 && x.n.indexOf(st) >= 0) s += 2;
      else if (x.nd.indexOf(w) >= 0 || (st.length >= 3 && x.nd.indexOf(st) >= 0)) s += 1;
      else return 0;
    }
    return s + (x.kind === "record" ? 0 : 0.3) + (forRole(x) ? 0.2 : 0);
  }
  function search(q, kinds) {
    var ws = words(q); if (!ws.length) return [];
    return registry().map(function (x) { return [scoreOf(x, ws), x]; }).filter(function (p) { return p[0] > 0 && (!kinds || kinds.indexOf(p[1].kind) >= 0); })
      .sort(function (a, b) { return b[0] - a[0] || a[1].t.length - b[1].t.length; }).map(function (p) { return p[1]; });
  }
  function hl(text, q) {
    var t = String(text || ""), ws = words(q).filter(function (w) { return w.length >= 2; });
    if (!ws.length) return esc(t);
    var D = "[ً-ٰٟـ]*", MAP = { "ا": "[اأإآٱ]", "ه": "[هة]", "ي": "[يىئ]", "و": "[وؤ]" };
    var re = new RegExp("(" + ws.map(function (w) { return w.split("").map(function (c) { return (MAP[c] || c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) + D; }).join(""); }).join("|") + ")", "gi");
    var out = "", last = 0, m;
    while ((m = re.exec(t))) { if (!m[0]) { re.lastIndex++; continue; } out += esc(t.slice(last, m.index)) + "<mark>" + esc(m[0]) + "</mark>"; last = m.index + m[0].length; }
    return out + esc(t.slice(last));
  }
  function fullSearch(q) {   /* the app's own search through every page's content */
    var i = document.getElementById("q"); if (!i) return;
    i.value = q; i.dispatchEvent(new Event("input", { bubbles: true }));
  }

  /* ---- 16d) Command palette (Ctrl K / ⌘K / "/") ---- */
  var cmd = null, MAC = /Mac|iPhone|iPad/.test(navigator.platform || "");
  var KEY = MAC ? "⌘K" : "Ctrl K";
  function optRow(id, x, q, sub) {
    return '<div class="srx-opt" role="option" id="srxO' + id + '" data-h="' + esc(x.h) + '" aria-selected="false"><span class="ic ic3">' + schoolIcon(x, "nav") + '</span><span class="tx"><b>' + hl(x.t, q) +
      "</b><small>" + esc(sub || ((catOf(x.cat) || {}).t || "") + (x.d ? " · " + x.d : "")) + '</small></span><span class="go">فتح ↵</span></div>';
  }
  function openPalette(initial) {
    if (cmd) { cmd.input.focus(); return; }
    var prev = document.activeElement;
    var ov = document.createElement("div");
    ov.className = "srx-cmd-ov"; ov.setAttribute("data-srx-free", "");
    ov.innerHTML = '<div class="srx-cmd" role="dialog" aria-modal="true" aria-label="البحث الشامل"><div class="srx-cmd-in">' + UI.search +
      '<input type="search" id="srxCmdQ" role="combobox" aria-expanded="true" aria-controls="srxCmdList" aria-autocomplete="list" placeholder="ابحث عن خدمة أو سجل، أو اكتب ما تريد إنجازه…" autocomplete="off" enterkeyhint="go">' +
      '<button type="button" class="srx-ib" data-x aria-label="إغلاق البحث">' + UI.x + '</button></div><div class="srx-cmd-list" id="srxCmdList" role="listbox" aria-label="النتائج"></div>' +
      '<div class="srx-cmd-foot"><span><kbd>↑</kbd><kbd>↓</kbd>للتنقل</span><span><kbd>Enter</kbd>للفتح</span><span><kbd>Esc</kbd>للإغلاق</span></div></div>';
    document.body.appendChild(ov);
    var input = ov.querySelector("input"), list = ov.querySelector(".srx-cmd-list"), items = [], sel = 0;
    function close() {
      ov.remove(); cmd = null; document.removeEventListener("keydown", trap, true);
      if (prev && prev.focus && document.contains(prev)) try { prev.focus({ preventScroll: true }); } catch (e) {}
    }
    function trap(e) { if (e.key === "Tab" && cmd) { e.preventDefault(); input.focus(); } }
    function render() {
      var q = input.value.trim(), html = "", n = 0;
      var grp = function (title, rows) { if (!rows.length) return; html += '<div class="srx-cmd-g" role="presentation">' + title + "</div>" + rows.join(""); };
      if (!q) {
        var fav = favs().slice(0, 5).map(function (f) { var x = byHash(f.h) || { h: f.h, t: f.t, ic: "star", cat: "" }; return optRow(n++, x, "", "المفضلة"); });
        var rec = jget(REC_KEY).slice(0, 5).map(function (r) { var x = byHash(r.h) || { h: r.h, t: r.t, ic: "clock", cat: "" }; return optRow(n++, x, "", "آخر استخدام · " + ago(r.at)); });
        grp("المفضلة", fav); grp("آخر استخدام", rec);
        grp("الأقسام", CATS.map(function (c) { return optRow(n++, { h: "#hub-" + c.k, t: c.t, ic: c.ic }, "", catCount(c.k) + " · " + c.d); }));
      } else {
        var cats = CATS.filter(function (c) { var ws = words(q), cn = norm(c.t + " " + c.s); return ws.every(function (w) { return cn.indexOf(w) >= 0; }); });
        var svc = search(q, ["tool", "page", "action"]), recs = search(q, ["record"]);
        var shown = {}; svc.concat(recs).forEach(function (x) { shown[x.h] = 1; });
        var task = taskMatches(q).map(function (t) { return byHash(t[0]); }).filter(function (x) { return x && !shown[x.h]; });
        grp("الأقسام", cats.map(function (c) { return optRow(n++, { h: "#hub-" + c.k, t: c.t, ic: c.ic }, q, catCount(c.k)); }));
        grp("الخدمات", svc.slice(0, 8).map(function (x) { return optRow(n++, x, q); }));
        grp("السجلات", recs.slice(0, 6).map(function (x) { return optRow(n++, x, q, x.std || "سجل"); }));
        grp("خدمات تناسب ما تريد إنجازه", task.slice(0, 4).map(function (x) { return optRow(n++, x, q); }));
        if (!n) html += '<p class="srx-cmd-empty">لا توجد خدمة أو سجل باسم «' + esc(q) + '». جرّب كلمة أقصر، أو ابحث في محتوى الصفحات:</p>';
        html += '<div class="srx-cmd-g" role="presentation">البحث في المحتوى</div><div class="srx-opt" role="option" id="srxO' + (n++) + '" data-act="find" data-q="' + esc(q) + '" aria-selected="false"><span class="ic">' + UI.search +
          '</span><span class="tx"><b>ابحث عن «' + esc(q) + '» داخل كل السجلات والصفحات</b><small>بحث في نصوص السجلات والأدوات</small></span><span class="go">فتح ↵</span></div>';
        if (!svc.length && !recs.length && !task.length) grp("خدمات مقترحة", quickList().slice(0, 4).map(function (x) { return optRow(n++, x, ""); }));
      }
      list.innerHTML = html;
      items = [].slice.call(list.querySelectorAll("[role=option]")); sel = 0; mark();
    }
    function mark() {
      items.forEach(function (el, i) { el.setAttribute("aria-selected", i === sel ? "true" : "false"); });
      if (items[sel]) { input.setAttribute("aria-activedescendant", items[sel].id); items[sel].scrollIntoView({ block: "nearest" }); }
    }
    function choose(o) {
      var act = o.getAttribute("data-act"), h = o.getAttribute("data-h"), q = o.getAttribute("data-q");
      close();
      if (act === "find") fullSearch(q); else go(h);
    }
    var t0;
    input.addEventListener("input", function () { clearTimeout(t0); t0 = setTimeout(render, 40); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(items.length - 1, sel + 1); mark(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
      else if (e.key === "Home" && !input.value) { sel = 0; mark(); }
      else if (e.key === "Enter") { e.preventDefault(); clearTimeout(t0); if (t0) render(); if (items[sel]) choose(items[sel]); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); }
    });
    list.addEventListener("click", function (e) { var o = e.target.closest("[role=option]"); if (o) choose(o); });
    list.addEventListener("mousemove", function (e) { var o = e.target.closest("[role=option]"), i = items.indexOf(o); if (o && i !== sel) { sel = i; mark(); } });
    ov.addEventListener("mousedown", function (e) { if (e.target === ov) close(); });
    ov.querySelector("[data-x]").onclick = close;
    document.addEventListener("keydown", trap, true);
    cmd = { input: input, close: close };
    input.value = initial || ""; render(); input.focus();
  }

  /* ---- 16e) Favourites (with pinning) and recent use ---- */
  function favs() { var f = jget(FAV_KEY); return f.filter(function (x) { return x.pin; }).concat(f.filter(function (x) { return !x.pin; })); }
  function setFav(h, on) {
    var f = jget(FAV_KEY).filter(function (x) { return x.h !== h; }), x = byHash(h);
    if (on) f.unshift({ h: h, t: x ? x.t : pageTitle() });
    jset(FAV_KEY, f.slice(0, 40)); paintFav(); paintShell(); refreshMine();
    toast(on ? "أُضيف إلى المفضلة" : "أُزيل من المفضلة");
  }
  function setPin(h) {
    var f = jget(FAV_KEY), on = false;
    f.forEach(function (x) { if (x.h === h) { x.pin = !x.pin; on = x.pin; } });
    jset(FAV_KEY, f); paintShell(); refreshMine();
    toast(on ? "ثُبّت في القائمة الجانبية" : "أُلغي التثبيت");
  }
  function clearRecent() { jset(REC_KEY, []); refreshMine(); toast("مُسح سجل الاستخدام"); }
  function favStar(x) {
    var on = isFav(x.h);
    return '<button type="button" class="srx-star" data-srxstar="' + esc(x.h) + '" aria-pressed="' + on + '" aria-label="' + (on ? "إزالة من المفضلة: " : "إضافة إلى المفضلة: ") + esc(x.t) + '">' + (on ? UI.starOn : UI.star) + "</button>";
  }
  function mineLists(full) {
    var f = favs(), r = jget(REC_KEY), lim = full ? 40 : 6;
    var fl = f.length ? '<ul class="srx-mlist">' + f.slice(0, lim).map(function (x) {
      var it = byHash(x.h);
      return '<li><a href="' + esc(x.h) + '">' + (x.pin ? UI.pin : (it ? schoolIcon(it, "nav") : UI.star)) + '<span class="t">' + esc(it ? it.t : x.t) + "</span></a>" +
        '<button type="button" class="srx-ib' + (x.pin ? " on" : "") + '" data-srxpin="' + esc(x.h) + '" aria-pressed="' + !!x.pin + '" aria-label="' + (x.pin ? "إلغاء التثبيت" : "تثبيت في القائمة الجانبية") + '" title="' + (x.pin ? "إلغاء التثبيت" : "تثبيت في القائمة الجانبية") + '">' + UI.pin + "</button>" +
        (full ? '<button type="button" class="srx-ib" data-srxunfav="' + esc(x.h) + '" aria-label="إزالة من المفضلة" title="إزالة من المفضلة">' + UI.x + "</button>" : "") + "</li>";
    }).join("") + "</ul>" : '<p class="srx-empty">اضغط ☆ بجانب أي خدمة، أو «أضف إلى المفضلة» أعلى أي صفحة، لتجدها هنا دائمًا.</p>';
    var rl = r.length ? '<ul class="srx-mlist">' + r.slice(0, lim).map(function (x) {
      var it = byHash(x.h);
      return '<li><a href="' + esc(x.h) + '">' + (it ? schoolIcon(it, "nav") : UI.clock) + '<span class="t">' + esc(it ? it.t : x.t) + "</span><small>" + ago(x.at) + "</small></a>" +
        (isFav(x.h) ? "" : '<button type="button" class="srx-ib" data-srxstar="' + esc(x.h) + '" aria-pressed="false" aria-label="إضافة إلى المفضلة" title="إضافة إلى المفضلة">' + UI.star + "</button>") + "</li>";
    }).join("") + "</ul>" : '<p class="srx-empty">ستظهر هنا آخر الخدمات والسجلات التي فتحتها.</p>';
    return '<div class="srx-mine"><div class="srx-card srx-mcol"><h3><span>' + UI.starOn + "المفضلة</span>" + (full ? "" : '<a class="srx-link" href="#hub-mine">إدارة</a>') + "</h3>" + fl + "</div>" +
      '<div class="srx-card srx-mcol"><h3><span>' + UI.clock + "آخر استخدام</span>" + (r.length ? '<button type="button" class="srx-link" data-srxclear>مسح السجل</button>' : "") + "</h3>" + rl + "</div></div>";
  }
  function refreshMine() {
    var m = document.getElementById("srxMine"); if (m) m.innerHTML = mineLists(m.getAttribute("data-full") === "1");
    [].forEach.call(document.querySelectorAll("[data-srxstar].srx-star"), function (b) {
      var h = b.getAttribute("data-srxstar"), on = isFav(h); b.setAttribute("aria-pressed", on); b.innerHTML = on ? UI.starOn : UI.star;
    });
  }

  /* ---- 16f) Quick actions: per role by default, customisable ---- */
  var QK = "sr-x-quick";
  var QDEF = ["#timetable", "#cover", "#hub-records", "#portfolio", "#committees", "#reports"];
  function quickDefault() {
    var Hs = SR("Hs") || {}, r = Hs[role()], out = [];
    if (r && r.a) r.a.forEach(function (a) { out.push(a[0]); });
    QDEF.forEach(function (h) { if (out.indexOf(h) < 0) out.push(h); });
    return out.slice(0, 6);
  }
  function quickHashes() { var q = jget(QK); return q.length ? q : quickDefault(); }
  function quickItem(h) {
    if (h === "#hub-records") return { h: h, t: "السجلات المدرسية", d: "", cat: "records", ic: "folder" };
    if (/^#hub-/.test(h)) { var c = catOf(h.slice(5)); return c ? { h: h, t: c.t, d: c.d, cat: c.k, ic: c.ic } : null; }
    return byHash(h);
  }
  function quickList() { return quickHashes().map(quickItem).filter(Boolean); }
  function quickHTML() {
    return '<section class="srx-sec" id="srxQuick" data-srx-free aria-labelledby="srxQuickT"><div class="srx-sech"><div><h2 id="srxQuickT">ماذا تريد أن تنجز اليوم؟</h2></div>' +
      '<button type="button" class="srx-btn sm ghost" data-srxquick>' + UI.gear + "تخصيص</button></div>" +
      '<div class="srx-qgrid">' + quickList().map(function (x, i) {
        return "<a class=\"srx-qcard\" " + linkAttrs(x) + '>' + schoolIcon(x, "svc") + '<span class="srx-tx"><b>' + esc(x.t) + "</b><small>" + esc(SHORT[x.h] || shortOf(x)) + "</small></span></a>";
      }).join("") + "</div></section>";
  }
  function openQuickEditor() {
    var cur = quickHashes().slice();
    var m = modal('<div class="srx-set"><h2>تخصيص «ماذا تريد أن تنجز اليوم؟»</h2><p class="srx-sub">رتّب الخدمات التي تستخدمها كثيرًا، أو أضف غيرها (حتى ٩ خدمات).</p>' +
      '<ul class="srx-qed" id="srxQed"></ul><div class="srx-fieldw">' + UI.search + '<input class="srx-field" id="srxQf" type="search" placeholder="أضف خدمة: اكتب اسمها…" autocomplete="off"></div><div class="srx-qadd" id="srxQadd" hidden></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxQsave">حفظ</button><button class="srx-btn" id="srxQreset">استعادة الافتراضي</button><button class="srx-btn" data-close>إلغاء</button></div></div>');
    var ul = m.el.querySelector("#srxQed"), add = m.el.querySelector("#srxQadd"), f = m.el.querySelector("#srxQf");
    function paint() {
      ul.innerHTML = cur.map(function (h, i) {
        var x = quickItem(h); if (!x) return "";
        return '<li><span>' + esc(x.t) + '</span><button type="button" class="srx-ib" data-up="' + i + '" aria-label="تقديم ' + esc(x.t) + '"' + (i ? "" : " disabled") + ">" + UI.up + '</button><button type="button" class="srx-ib" data-dn="' + i + '" aria-label="تأخير ' + esc(x.t) + '"' + (i < cur.length - 1 ? "" : " disabled") + ">" + UI.down +
          '</button><button type="button" class="srx-ib" data-rm="' + i + '" aria-label="إزالة ' + esc(x.t) + '">' + UI.x + "</button></li>";
      }).join("");
    }
    function results() {
      var q = f.value.trim(); if (!q) { add.hidden = true; return; }
      var r = search(q).filter(function (x) { return cur.indexOf(x.h) < 0; }).slice(0, 8);
      add.hidden = false;
      add.innerHTML = r.length ? r.map(function (x) { return '<button type="button" data-add="' + esc(x.h) + '">' + esc(x.t) + " <small>" + esc((catOf(x.cat) || {}).t || "") + "</small></button>"; }).join("") : '<p class="srx-empty" style="padding:10px 12px">لا توجد نتائج.</p>';
    }
    f.addEventListener("input", results);
    m.el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var i;
      if (b.hasAttribute("data-up")) { i = +b.getAttribute("data-up"); cur.splice(i - 1, 0, cur.splice(i, 1)[0]); paint(); }
      else if (b.hasAttribute("data-dn")) { i = +b.getAttribute("data-dn"); cur.splice(i + 1, 0, cur.splice(i, 1)[0]); paint(); }
      else if (b.hasAttribute("data-rm")) { cur.splice(+b.getAttribute("data-rm"), 1); paint(); }
      else if (b.hasAttribute("data-add")) { if (cur.length >= 9) return toast("الحد الأقصى ٩ خدمات"); cur.push(b.getAttribute("data-add")); f.value = ""; results(); paint(); f.focus(); }
      else if (b.id === "srxQreset") { cur = quickDefault(); paint(); }
      else if (b.id === "srxQsave") { jset(QK, cur.join() === quickDefault().join() ? [] : cur); m.close(); repaintHome(); toast("✓ حُفظ ترتيب الخدمات السريعة"); }
    });
    paint();
  }

  /* ---- 16g) Home ---- */
  function isHome() { return !location.hash || location.hash === "#"; }
  function dates() {
    var d = new Date(), out = [];
    try { out.push(new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura-nu-arab", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(d)); } catch (e) {}
    try { out.push(new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-arab", { day: "numeric", month: "long", year: "numeric" }).format(d) + "م"); } catch (e) {}
    return out;
  }
  function heroHTML() {
    var s = schoolName(), h = new Date().getHours();
    return '<section class="srx-hero" id="srxHero" data-srx-free aria-labelledby="srxHeroT"><div class="srx-hero-tx">' +
      '<p class="srx-kick"><span>' + (h < 12 ? "صباح الخير" : "مساء الخير") + "</span>" + dates().map(function (x) { return '<span class="dot" aria-hidden="true"></span><span>' + esc(x) + "</span>"; }).join("") + "</p>" +
      '<h1 id="srxHeroT">مرحبًا بك في السجلات المدرسية</h1>' +
      '<p class="srx-hero-d">إدارة وتنظيم السجلات والنماذج لجميع مجالات العمل المدرسي</p>' +
      (s ? '<p class="srx-hero-school"><span class="srx-chip">' + esc(s) + "</span></p>" : "") + "</div>" +
      '<div class="srx-hero-art"><img src="img/school/hero-school.webp" alt="" width="684" height="158" decoding="async" fetchpriority="high"></div></section>';
  }

  /* ---- 16g1) Record domains on the home page: totals and progress come from what was entered in «السجلات والنماذج»
     (prSummary: a page counts as complete when it is marked «مكتمل» or «مؤرشف», as started once it holds data or a status). ---- */
  var DOM_ART = { admin: "administration", environment: "school-environment", teaching: "teaching-learning", outcomes: "learning-outcomes",
    support: "supporting-records", procedures: "procedural-guide", distance: "distance-learning" };
  var DOM_IC = { admin: "doc", environment: "doc", teaching: "teach", outcomes: "kpi", support: "evid", procedures: "doc", distance: "screen" };
  var DOM_OPAQUE = { admin: 1, environment: 1, distance: 1 };   /* cut from the reference with their white ground: framed softly */
  function pct(a, b) { return b ? Math.round(a * 100 / b) : 0; }
  function statHTML(ic, id, label) {
    return '<div class="srx-stat"><span class="srx-stat-ic">' + KIT[ic] + '</span><span class="srx-stat-tx"><b id="' + id + '">…</b><small>' + label + "</small></span></div>";
  }
  function statsHTML() {
    var tot = PDF_FILES.reduce(function (a, f) { return a + f[2]; }, 0);
    return '<section class="srx-stats" id="srxStats" data-srx-free aria-label="ملخص إنجاز السجلات والنماذج">' +
      '<div class="srx-stat"><span class="srx-stat-ic">' + KIT.grid + '</span><span class="srx-stat-tx"><b>' + AR(PDF_FILES.length) + "</b><small>إجمالي المجالات</small></span></div>" +
      '<div class="srx-stat"><span class="srx-stat-ic">' + KIT.layers + '</span><span class="srx-stat-tx"><b>' + AR(tot) + "</b><small>إجمالي الصفحات</small></span></div>" +
      statHTML("check", "srxStDone", "الصفحات المكتملة") + statHTML("doc", "srxStLeft", "الصفحات المتبقية") +
      '<div class="srx-stat srx-stat-ring"><span class="srx-ring" id="srxStRing" style="--p:0" role="img" aria-label="نسبة الإنجاز الكلية"></span><span class="srx-stat-tx"><b id="srxStPct">…</b><small>نسبة الإنجاز الكلية</small></span></div>' +
      '<a class="srx-btn pri srx-stats-go" href="#hub-reports">' + KIT.kpi + "<span>التقارير والإحصائيات</span>" + KIT.arrow + "</a></section>";
  }
  function domsHTML() {
    return '<section class="srx-sec srx-doms" id="srxDoms" data-srx-free aria-labelledby="srxDomsT"><div class="srx-domh">' +
      '<h2 id="srxDomsT"><span class="srx-domh-ic">' + KIT.layers + "</span>المجالات المدرسية</h2>" +
      '<div class="srx-fieldw">' + UI.search + '<input class="srx-field" type="search" id="srpQ" placeholder="ابحث فيما عبّأته: اسم، رقم، عبارة…" autocomplete="off" aria-label="ابحث فيما عبّأته في السجلات"></div>' +
      '<a class="srx-btn srx-restore" href="#backup">' + KIT.restore + "<span>استرجاع نسخة احتياطية</span></a></div>" +
      '<span class="srx-count" id="srpQN" role="status"></span><div id="srpRes"></div>' +
      '<div class="srx-dgrid">' + PDF_FILES.map(function (f) {
        return '<a class="srx-dom" href="#pdf/' + f[0] + '" data-dom="' + f[0] + '"><span class="srx-dom-tx">' +
          '<span class="srx-dom-h"><span class="srx-dom-ic">' + kicon(DOM_IC[f[0]] || "doc") + "</span><b>" + esc(f[1]) + "</b></span>" +
          '<span class="srx-dom-meta"><span>' + AR(f[2]) + ' صفحة</span><span class="dot" aria-hidden="true"></span><span data-dst>…</span></span>' +
          '<span class="srx-dom-prog"><span class="srx-dom-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="نسبة إنجاز ' + esc(f[1]) + '"><i class="st"></i><i class="dn"></i></span><span class="srx-dom-pct" data-dpct>٠٪</span></span>' +
          '<span class="srx-dom-go">استعراض السجلات' + KIT.arrow + "</span></span>" +
          '<span class="srx-dom-art' + (DOM_OPAQUE[f[0]] ? " op" : "") + '"><img src="img/school/' + DOM_ART[f[0]] + '.webp" alt="" loading="lazy" decoding="async"></span></a>';
      }).join("") + "</div></section>";
  }
  function paintDoms() {
    var box = document.getElementById("srxDoms"); if (!box || typeof prSummary !== "function") return;
    prSummary().then(function (S) {
      var by = {}, tot = 0, done = 0;
      PDF_FILES.forEach(function (f) { by[f[0]] = { n: f[2], done: 0, start: 0 }; tot += f[2]; });
      Object.keys(S).forEach(function (k) {
        var id = k.split("/")[0], n = +k.split("/")[1], d = by[id], x = S[k]; if (!d || !(n >= 1 && n <= d.n)) return;
        if (x.st === "done" || x.st === "arch") d.done++; else if (x.data || x.st) d.start++;
      });
      PDF_FILES.forEach(function (f) {
        var d = by[f[0]], el = box.querySelector('[data-dom="' + f[0] + '"]'); if (!el) return; done += d.done;
        var p = pct(d.done, d.n), ps = pct(d.done + d.start, d.n);
        el.querySelector("[data-dst]").textContent = d.done === d.n ? "مكتمل" : d.done ? "مكتمل " + AR(d.done) + (d.start ? " · قيد التعبئة " + AR(d.start) : "") : d.start ? "بدأ العمل · " + cnt(d.start, PAGES) + " قيد التعبئة" : "لم تبدأ التعبئة";
        el.classList.toggle("on", !!(d.done || d.start)); el.classList.toggle("ok", d.done === d.n);
        var bar = el.querySelector(".srx-dom-bar"); bar.style.setProperty("--d", p + "%"); bar.style.setProperty("--s", ps + "%"); bar.setAttribute("aria-valuenow", p);
        bar.setAttribute("aria-valuetext", "مكتمل " + AR(p) + "٪" + (d.start ? "، وبدأ العمل في " + cnt(d.start, PAGES) : ""));
        el.querySelector("[data-dpct]").textContent = AR(p) + "٪";
      });
      var P = pct(done, tot), set = function (id, t) { var e = document.getElementById(id); if (e) e.textContent = t; };
      set("srxStDone", AR(done)); set("srxStLeft", AR(tot - done)); set("srxStPct", AR(P) + "٪");
      var r = document.getElementById("srxStRing"); if (r) { r.style.setProperty("--p", P); r.setAttribute("aria-label", "نسبة الإنجاز الكلية " + AR(P) + "٪"); }
    }).catch(function () {});
    var q = document.getElementById("srpQ");
    if (q && !q._srx) { q._srx = 1; var qt = 0; q.addEventListener("input", function () { clearTimeout(qt); qt = setTimeout(function () { prSearch(q.value.trim()); }, 200); }); }
  }
  function hubPreviewHTML() {
    var R = registry(), tools = R.filter(function (x) { return x.kind !== "record"; }).length;
    return '<section class="srx-sec" id="srxHubPrev" data-srx-free aria-labelledby="srxHubT"><div class="srx-sech"><div><h2 id="srxHubT">مركز الخدمات المدرسية</h2><p>' + cnt(tools, SVC) + " و" + cnt(inCat("records").filter(function (x) { return x.kind === "record"; }).length, RECS) + "، مصنفة حسب طبيعة العمل</p></div>" +
      '<a class="srx-link" href="#hub">عرض الكل</a></div><div class="srx-cgrid">' + CATS.map(function (c) {
        return '<a class="srx-cat" href="#hub-' + c.k + '">' + schoolIcon(S3D_CAT[c.k], "svc", null, icon(c.ic)) + '<span class="srx-tx"><b>' + c.t + "</b><small>" + catCount(c.k) + "</small></span></a>";
      }).join("") + "</div></section>";
  }
  function homeShell() {
    if (!isHome()) return;
    var wrap = document.querySelector("main#view > .wrap"); if (!wrap || document.getElementById("srxHero")) return;
    if (registry().length < 60) return;   /* the app is still starting */
    var html = heroHTML() + statsHTML() + domsHTML() + quickHTML() + hubPreviewHTML() +
      '<section class="srx-sec" data-srx-free aria-labelledby="srxMineT"><div class="srx-sech"><h2 id="srxMineT">المفضلة وآخر استخدام</h2></div><div id="srxMine">' + mineLists(false) + "</div></section>" +
      '<h2 class="srx-divh" id="srxBoardT">لوحة المدرسة</h2>';
    var intro = wrap.querySelector(":scope > .intro");
    if (intro) intro.insertAdjacentHTML("afterend", html); else wrap.insertAdjacentHTML("afterbegin", html);
    foldRecords(wrap); watchHeroSearch(); paintDoms();
  }
  /* the full list of records by standard (the app's own finder and progress cards) folds into one section on the home page */
  function foldRecords(wrap) {
    var finder = wrap.querySelector(":scope > section.finder"); if (!finder || finder.closest(".srx-recs")) return;
    var groups = wrap.querySelectorAll(":scope > section.stdgrp"), n = registry().filter(function (x) { return x.kind === "record"; }).length;
    var d = document.createElement("details"); d.className = "srx-recs"; d.open = opt("recs", "0") === "1";
    d.innerHTML = '<summary><span class="srx-ic t3">' + icon("folder") + '</span><span class="srx-tx"><b>السجلات حسب المعايير</b><small>' + cnt(n, RECS) + " مع نسبة إنجاز كل سجل، والبحث فيها</small></span>" + UI.down + "</summary>";
    finder.parentNode.insertBefore(d, finder); d.appendChild(finder);
    [].forEach.call(groups, function (g) { d.appendChild(g); });
    d.addEventListener("toggle", function () { setOpt("recs", d.open ? "1" : "0"); });
  }
  var heroIO = null;
  function watchHeroSearch() {
    var hs = document.querySelector(".srx-hero-search"), H = document.documentElement; if (!hs || !window.IntersectionObserver) { H.classList.remove("srx-herosearch"); return; }
    if (heroIO) heroIO.disconnect();
    heroIO = new IntersectionObserver(function (es) { H.classList.toggle("srx-herosearch", es[0].isIntersecting); });
    heroIO.observe(hs);
  }
  function repaintHome() { ["srxHero", "srxStats", "srxDoms", "srxQuick", "srxHubPrev", "srxBoardT"].forEach(function (id) { var e = document.getElementById(id); if (e) e.remove(); }); var m = document.getElementById("srxMine"); if (m) m.closest("section").remove(); homeShell(); }


  /* ---- 16h0) Service cards: semantic colours, service icons, short descriptions, sub-categories ----
     One source for every view (cards, list, compact, search). META adds presentation only; ids and links are the app's own. */
  var SI = {
    megaphone: SVG('<path d="m3 11 15-5v12L3 13z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>'),
    filePen: SVG('<path d="M12.5 21H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h8l4 4v4"/><path d="M14 3v4h4"/><path d="M19.4 13.6a1.4 1.4 0 0 1 2 2L16 21l-3 .5.5-3z"/>'),
    inbox: SVG('<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z"/>'),
    bookOpen: SVG('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'),
    shieldCheck: SVG('<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/><path d="m9 12 2 2 4-4"/>'),
    flask: SVG('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>'),
    library: SVG('<path d="M4 4v16M8 7v13M12 7v13M16 6l4 14"/>'),
    wrench: SVG('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>'),
    wallet: SVG('<path d="M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 6v12a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3"/>'),
    award: SVG('<circle cx="12" cy="8.5" r="5.5"/><path d="M15.2 13.2 16.5 21 12 18.5 7.5 21l1.3-7.8"/>'),
    chat: SVG('<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.1A8 8 0 1 1 20 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'),
    sun: SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/>'),
    clipCheck: SVG('<rect x="8" y="2.5" width="8" height="4" rx="1"/><path d="M16 4.5h2a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'),
    history: SVG('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>'),
    userPlus: SVG('<circle cx="10" cy="8" r="4"/><path d="M2.5 21a7.5 7.5 0 0 1 12.6-5.5M19 15v6M22 18h-6"/>'),
    bus: SVG('<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3M8 14.5h.01M16 14.5h.01"/>'),
    archive: SVG('<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4"/>'),
    news: SVG('<path d="M4 20h15a2 2 0 0 0 2-2V5a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v13a2 2 0 0 1-4 0V9h4"/><path d="M11 8h6M11 12h6M11 16h4"/>'),
    monCheck: SVG('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9 10l2 2 4-4"/>'),
    listCheck: SVG('<path d="m3 6 2 2 3-3M3 13l2 2 3-3M12 6.5h9M12 13.5h9M4 19.5h17"/>'),
    fileAlert: SVG('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M12 11v4M12 18h.01"/>'),
    arrow: SVG('<path d="M19 12H5M11 18l-6-6 6-6"/>'),
    vGrid: SVG('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
    vList: SVG('<rect x="3.5" y="4.5" width="17" height="6" rx="2"/><rect x="3.5" y="13.5" width="17" height="6" rx="2"/>'),
    vCompact: SVG('<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>'),
    reset: SVG('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
    user: SVG('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    users: SVG('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>'),
    userCheck: SVG('<circle cx="9" cy="8" r="4"/><path d="M2.5 21a6.5 6.5 0 0 1 13 0M16 11l2 2 4-4"/>'),
    userSwap: SVG('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 11-4.7M16 14h6M19 11l3 3-3 3"/>'),
    calendar: SVG('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    calCheck: SVG('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>'),
    calGrid: SVG('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01"/>'),
    bell: SVG('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),
    barChart: SVG('<path d="M4 20h16M7 16v-5M12 16V7M17 16v-8"/>'),
    trend: SVG('<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
    target: SVG('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>'),
    pencil: SVG('<path d="M4 20l1-4L16 5a2.1 2.1 0 0 1 3 3L8 19z"/><path d="M14 7l3 3"/>'),
    clipList: SVG('<rect x="8" y="2.5" width="8" height="4" rx="1"/><path d="M16 4.5h2a2 2 0 0 1 2 2V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2h2"/><path d="M9 11h6M9 15h6M9 19h3"/>'),
    trophy: SVG('<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 21h7M9.5 17h5"/>'),
    star: SVG('<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>'),
    heart: SVG('<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>'),
    pulse: SVG('<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/><path d="M7.5 12h2l1-2 2 4 1-2h3"/>'),
    steth: SVG('<path d="M5 3v5a4 4 0 0 0 8 0V3"/><path d="M9 12v3a5 5 0 0 0 10 0v-2"/><circle cx="19" cy="11" r="2"/>'),
    compass: SVG('<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'),
    present: SVG('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M7 12l3-3 2 2 4-4"/>'),
    mic: SVG('<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v3"/>'),
    tv: SVG('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    dice: SVG('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 9h.01M12 12h.01M9 15h.01M15 15h.01"/>'),
    seat: SVG('<path d="M7 4v8h10V4"/><path d="M5 12h14v3H5zM7 15v5M17 15v5"/>'),
    bulb: SVG('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2v.1h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>'),
    gift: SVG('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0"/>'),
    logout: SVG('<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/>'),
    alert: SVG('<path d="M12 4 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/>'),
    mail: SVG('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>'),
    map: SVG('<path d="m9 4-6 2.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),
    heat: SVG('<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17"/>'),
    eye: SVG('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>'),
    layers: SVG('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>'),
    network: SVG('<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M11 7.3 6.2 16.8M13 7.3l4.8 9.5M7.5 19h9"/>'),
    sparkles: SVG('<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>'),
    lifebuoy: SVG('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="m6 6 3.5 3.5M14.5 14.5 18 18M18 6l-3.5 3.5M9.5 14.5 6 18"/>'),
    shieldAlert: SVG('<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6z"/><path d="M12 8.5v4M12 15.5h.01"/>'),
    msgSquare: SVG('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>'),
    smile: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14a4 4 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/>'),
    utensils: SVG('<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2.5-3 6h3v12"/>'),
    firstaid: SVG('<rect x="3.5" y="6.5" width="17" height="13" rx="2"/><path d="M9 6.5V4h6v2.5M12 10v6M9 13h6"/>'),
    syringe: SVG('<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a1 1 0 0 1-1.4 0l-2.6-2.6a1 1 0 0 1 0-1.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>'),
    idCard: SVG('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5.5 16.5a3.5 3.5 0 0 1 7 0M15 10h3M15 14h3"/>'),
    image: SVG('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m20.5 16-5-5-9 8.5"/>'),
    folderStar: SVG('<path d="M3.5 7V18a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5V9A1.5 1.5 0 0 0 19 7.5h-7L10 5H5A1.5 1.5 0 0 0 3.5 6.5z"/><path d="m12 10.5.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z"/>'),
    crown: SVG('<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>'),
    help: SVG('<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 16.5h.01"/>'),
    hourglass: SVG('<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>'),
    download: SVG('<path d="M12 3v12M7 10l5 5 5-5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>'),
    zap: SVG('<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'),
    building: SVG('<path d="M3 21h18M5 21V8l7-4 7 4v13M9.5 21v-5h5v5M9 11h.01M15 11h.01"/>'),
    merge: SVG('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5v7M8 7c5 0 5 5 8 5"/>'),
    tree: SVG('<circle cx="12" cy="9" r="6"/><path d="M12 21v-7M12 16l-3-3M12 14l3-3"/>'),
    fileCheck: SVG('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 14l2 2 4-4"/>'),
    fileChart: SVG('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 17v-3M12 17v-6M15 17v-2"/>'),
    fileText: SVG('<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    book: SVG('<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v16H6.5A1.5 1.5 0 0 0 5 20.5z"/><path d="M5 20.5A1.5 1.5 0 0 0 6.5 22H19M9 7h6"/>'),
    checkSq: SVG('<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="m8 12 3 3 5-6"/>'),
    rocket: SVG('<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-5 5-9 12-9 0 7-4 11-9 12z"/><circle cx="14.5" cy="9.5" r="1.5"/>'),
    activity: SVG('<path d="M3 12h4l3-8 4 16 3-8h4"/>'),
    gauge: SVG('<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/>'),
    party: SVG('<path d="M4 20 9 6l9 9z"/><path d="M14 4l1 2M18 3l-1 3M20 8l-2 1"/>'),
    key: SVG('<circle cx="8" cy="15" r="4"/><path d="m11 12 8-8M16 7l2 2M14 9l2 2"/>'),
    monitor: SVG('<rect x="3.5" y="4.5" width="17" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>'),
    sync: SVG('<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>'),
    wand: SVG('<path d="m3 21 12-12M15 3v3M19.5 4.5l-2 2M21 9h-3M13.5 6.5l4 4"/>'),
    flag: SVG('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
    grid4: SVG('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>')
  };
  /* semantic colour per section (fallback) — em: management/communication · gold: official papers · blue: analysis/budget ·
     purple: achievement/documentation · orange: safety/maintenance · teal: technical/organisation */
  var CAT_SEM = { lead: "em", records: "gold", teachers: "teal", students: "em", sched: "teal", committees: "em", plan: "blue", reports: "blue", achieve: "purple", support: "teal" };
  /* id: [sub-category, colour, icon, short description] — descriptions say only what the tool really does */
  var META = {
    tasks: ["المتابعة والإشراف", "em", "clipList", "تكليف المنسوبين بمهام لها موعد ومتابعة إنجازها."],
    /* شؤون المعلمين */
    teacher: ["التحضير والتخطيط", "gold", "book", "الخطة الأسبوعية ومتابعة الطلاب والتواصل مع أولياء الأمور."],
    myday: ["التحضير والتخطيط", "em", "calendar", "حصص يومك ودروسها وواجباتها وجدولك الأسبوعي."],
    weekprep: ["التحضير والتخطيط", "em", "pencil", "تحضير حصص الأسبوع من الجدول وتوزيع المنهج."],
    mprep: ["التحضير والتخطيط", "teal", "fileText", "إعداد الدرس بحقول منصة مدرستي وترتيبها مع النسخ."],
    curric: ["التحضير والتخطيط", "teal", "layers", "توزيع دروس المادة على أسابيع الفصل الدراسي."],
    lomap: ["التحضير والتخطيط", "blue", "map", "نواتج كل درس ومستواها وأداة قياسها."],
    cmap: ["التحضير والتخطيط", "teal", "network", "رسم خرائط المفاهيم من الأفكار وتنزيلها."],
    strategies: ["التحضير والتخطيط", "em", "bulb", "عشرون استراتيجية تدريس بخطوات تطبيقها."],
    grades: ["الاختبارات والتقويم", "blue", "barChart", "رصد الدرجات بأعمدة مرنة وحساب المجموع تلقائيًا."],
    testbank: ["الاختبارات والتقويم", "gold", "archive", "اختباراتك وبنوك الأسئلة مصنفة حسب المادة."],
    testgen: ["الاختبارات والتقويم", "gold", "fileCheck", "أسئلة بأربعة أنواع ونموذجان وإجابة نموذجية."],
    diag: ["الاختبارات والتقويم", "blue", "target", "قياس المهارات السابقة مع خطط علاجية وإثرائية."],
    autocorr: ["الاختبارات والتقويم", "teal", "checkSq", "تصحيح الإجابات بمفتاح وترحيل الدرجات."],
    itemanalysis: ["الاختبارات والتقويم", "blue", "fileChart", "صعوبة كل سؤال والمهارات الضعيفة ومستويات الطلاب."],
    exit: ["الاختبارات والتقويم", "em", "logout", "ثلاثة أسئلة نهاية الحصة ورصد إتقان كل طالب."],
    qcal: ["الاختبارات والتقويم", "teal", "calCheck", "تنسيق مواعيد الاختبارات القصيرة بين المعلمين."],
    clsatt: ["أدوات الفصل", "em", "userCheck", "تسجيل حضور الحصة وملاحظات الطلاب من الجوال."],
    seats: ["أدوات الفصل", "teal", "seat", "ترتيب مقاعد الفصل وتسجيل الحضور والمشاركة منها."],
    picker: ["أدوات الفصل", "teal", "dice", "اختيار عادل لطالب يجيب وتسجيل مشاركته."],
    classroom: ["أدوات الفصل", "teal", "hourglass", "عجلة الاختيار وتقسيم المجموعات والمؤقت."],
    absmap: ["أدوات الفصل", "blue", "heat", "الأيام والحصص التي يكثر فيها غياب طلابك."],
    lstyles: ["أدوات الفصل", "purple", "eye", "استبانة أنماط التعلم وتقرير للفصل."],
    clsfollow: ["المتابعة والتطوير المهني", "em", "clipCheck", "متابعة حضور الحصص وملاحظات المعلمين المحالة."],
    staffatt: ["المتابعة والتطوير المهني", "orange", "users", "تأخر الموظفين وغيابهم وإجازاتهم يوميًا."],
    svisit: ["المتابعة والتطوير المهني", "purple", "clipList", "بطاقة الزيارة الصفية والتوصيات لكل معلم."],
    peer: ["المتابعة والتطوير المهني", "em", "userSwap", "سجل تبادل الزيارات بين المعلمين."],
    pdplan: ["المتابعة والتطوير المهني", "blue", "trend", "الاحتياجات التدريبية والبرامج وساعات التدريب."],
    workshops: ["المتابعة والتطوير المهني", "purple", "present", "تقرير لكل ورشة عمل بصورها وملفاتها."],
    /* شؤون الطلاب */
    students: ["الطلاب والحضور", "em", "users", "استيراد الطلاب من نور وتنظيمهم في الفصول."],
    attendance: ["الطلاب والحضور", "em", "calCheck", "تسجيل الغياب والتأخر اليومي وإشعار ولي الأمر."],
    permits: ["الطلاب والحضور", "teal", "logout", "استئذان الطلاب ودخول الزوار وسجلهما الشهري."],
    pledges: ["الطلاب والحضور", "gold", "fileText", "نماذج الإشعار والتعهد عند بلوغ حدود الغياب."],
    hwfollow: ["الطلاب والحضور", "blue", "checkSq", "متابعة الواجبات والغياب والمشاركة لكل طالب."],
    psheet: ["الطلاب والحضور", "gold", "book", "سجل الأعمال والغياب بتصميم السجل الورقي."],
    pfollow: ["الطلاب والحضور", "gold", "clipList", "كشوف المشاركة والواجبات والغياب لكل فترة."],
    stu360: ["الطلاب والحضور", "purple", "idCard", "كل ما يخص الطالب في صفحة واحدة."],
    cards: ["الطلاب والحضور", "teal", "idCard", "بطاقات برمز لكل طالب وماسح للمتأخرين."],
    behavior: ["السلوك والانضباط", "orange", "shieldAlert", "تسجيل المخالفة ودرجتها والإجراء وطباعة المحضر."],
    points: ["السلوك والانضباط", "em", "star", "نقاط السلوك الإيجابي ونجم الأسبوع."],
    discaward: ["السلوك والانضباط", "purple", "trophy", "ترتيب شهري للفصول الأكثر انضباطًا."],
    stuprog: ["السلوك والانضباط", "blue", "trend", "بطاقة شهرية بتقدم الطالب لولي أمره."],
    parrep: ["التواصل مع أولياء الأمور", "em", "mail", "تقرير شهري أو أسبوعي لكل طالب يُرسل لولي أمره."],
    pmeet: ["التواصل مع أولياء الأمور", "gold", "calendar", "استدعاء ولي الأمر ومحضر اللقاء والتعهد."],
    supcards: ["التواصل مع أولياء الأمور", "em", "heart", "بطاقات دعم إيجابي تُرسل لولي الأمر."],
    risk: ["التوجيه والإرشاد", "orange", "alert", "رصد الطلاب المتعثرين مبكرًا وتدخل سريع."],
    cmorning: ["التوجيه والإرشاد", "em", "sun", "الإحالات واللقاءات والمتابعات في صفحة واحدة."],
    referrals: ["التوجيه والإرشاد", "em", "inbox", "الطلاب المحالون ومراحل متابعتهم."],
    talk: ["التوجيه والإرشاد", "teal", "msgSquare", "طلب الطالب لقاء الموجه بسرية."],
    casestudy: ["التوجيه والإرشاد", "gold", "fileText", "نموذج دراسة حالة يُنزّل ولا يُحفظ حفاظًا على السرية."],
    counsel: ["التوجيه والإرشاد", "gold", "compass", "برامج الموجه وجلساته ولقاءاته مع إحصاء شهري."],
    tracks: ["التوجيه والإرشاد", "blue", "map", "استبانة الميول لاختيار المسار وتقرير لكل طالب."],
    orient: ["التوجيه والإرشاد", "em", "gift", "برنامج أسبوع تهيئة المستجدين ودليل ولي الأمر."],
    gclass: ["التوجيه والإرشاد", "teal", "present", "عروض جاهزة لحصص التوجيه الجماعي."],
    climate: ["التوجيه والإرشاد", "blue", "smile", "مقياس جو الفصل بإجابات دون أسماء."],
    impmap: ["التوجيه والإرشاد", "purple", "trend", "أثر تدخل الموجه قبل المتابعة وبعدها."],
    remedial: ["الدعم العلاجي والإثرائي", "orange", "lifebuoy", "خطة علاجية لكل طالب متعثر مع المتابعة."],
    enrich: ["الدعم العلاجي والإثرائي", "purple", "sparkles", "خطة إثرائية لكل طالب متميز."],
    activity: ["النشاط الطلابي", "purple", "flag", "توثيق البرامج والأنشطة الطلابية وتقاريرها."],
    clubs: ["النشاط الطلابي", "em", "users", "الأندية وأعضاؤها ولقاءاتها ونسبة المشاركة."],
    volunteer: ["النشاط الطلابي", "em", "heart", "الفرص التطوعية وساعات كل طالب وشهادته."],
    contests: ["النشاط الطلابي", "purple", "trophy", "مشاركات الطلاب في المسابقات ونتائجها."],
    trips: ["النشاط الطلابي", "teal", "bus", "خطة الرحلة وطلابها وموافقات أولياء الأمور."],
    canteen: ["الصحة المدرسية", "orange", "utensils", "جولات المقصف والمرافق ونسبة الالتزام."],
    firstaid: ["الصحة المدرسية", "orange", "firstaid", "محتويات صناديق الإسعاف وتواريخ انتهائها."],
    hcamp: ["الصحة المدرسية", "teal", "syringe", "حملات الفحص والتطعيم بأعداد دون أسماء."],
    hmsg: ["الصحة المدرسية", "em", "chat", "رسائل توعية صحية جاهزة لأولياء الأمور."],
    clinic: ["الصحة المدرسية", "blue", "steth", "إحصاء زيارات العيادة دون أسماء."],
    /* الجداول والانتظار */
    timetable: ["", "teal", "calGrid", "إسناد المواد للمعلمين وتوليد الجدول الأسبوعي."],
    cover: ["", "em", "userSwap", "توزيع حصص الانتظار بالعدل عند غياب المعلم."],
    duty: ["", "em", "userCheck", "توزيع المناوبة والإشراف على الموظفين بالعدل."],
    periods: ["", "teal", "bell", "حساب توقيت الحصص للدوام المعتاد والشتوي ورمضان."],
    calendar: ["", "blue", "calCheck", "مواعيد العام الدراسي ومهام كل شهر."],
    occasions: ["", "purple", "party", "المناسبات الوطنية والعالمية وأفكار أنشطتها."],
    /* اللجان والفرق */
    committees: ["", "em", "users", "أعضاء اللجان والفرق لقرارات التشكيل والسجلات."],
    minutes: ["", "gold", "clipList", "محاضر الاجتماعات ومتابعة تنفيذ التوصيات."],
    examwork: ["", "gold", "fileCheck", "جدول الاختبارات والملاحظون ولجنة الكنترول."],
    exams: ["", "teal", "seat", "توزيع الطلاب على اللجان وأرقام الجلوس."],
    cagenda: ["", "em", "listCheck", "جدول أعمال لجنة التوجيه من الحالات المفتوحة."],
    /* التخطيط والجودة */
    plan: ["", "blue", "target", "متابعة أهداف الخطة التشغيلية ونسبة تنفيذها."],
    guide: ["", "gold", "book", "شرح مختصر لكل معيار وسجلاته."],
    survey: ["", "blue", "checkSq", "استبانات رضا جاهزة وتقرير بنتائجها."],
    ideas: ["", "em", "bulb", "مبادرات المنسوبين لتطوير المدرسة والتصويت عليها."],
    aplan: ["", "purple", "rocket", "برامج النشاط الطلابي لكل شهر ونسبة تنفيذها."],
    cplan: ["", "em", "compass", "برامج التوجيه لكل شهر ونسبة تنفيذها."],
    hplan: ["", "teal", "pulse", "برامج التوعية الصحية لكل شهر."],
    /* التقارير والإحصاءات */
    reports: ["", "blue", "fileChart", "تحليل تقارير التقويم ونافس والقدرات وخطة التحسين."],
    wsum: ["", "blue", "calendar", "ملخص أسبوع المدرسة في صفحة واحدة."],
    kpi: ["", "blue", "trend", "مؤشرات كل فصل دراسي ومقارنتها بالأعوام."],
    present: ["", "teal", "present", "عرض الإنجاز والمؤشرات بشاشة كاملة."],
    monthly: ["", "blue", "barChart", "تقرير شهري يُجمع تلقائيًا من كل الأدوات."],
    areport: ["", "purple", "activity", "تقرير النشاط الفصلي من البرامج والأندية والمسابقات."],
    impact: ["", "blue", "gauge", "قياس أثر البرامج باستبانة قبلها وبعدها."],
    crep: ["", "em", "compass", "تقرير الموجه الفصلي جاهزًا للإدارة والمشرف."],
    hreport: ["", "teal", "steth", "تقرير الموجه الصحي من العيادة والتوعية والحملات."],
    /* الإنجاز والشواهد */
    portfolio: ["", "purple", "folderStar", "شواهدك حسب عناصر تقييم الأداء مع غلاف وفهرس."],
    evidence: ["", "purple", "image", "صور الشواهد مرتبة تحت كل معيار."],
    improve: ["", "em", "sparkles", "اكتشاف الطلاب المتحسنين وتهنئتهم بشهادة."],
    honorboard: ["", "gold", "crown", "لوحة شرف شهرية بأسماء المتميزين."],
    stucert: ["", "purple", "award", "شهادات تفوق ملونة للطلاب تُطبع دفعة واحدة."],
    tachieve: ["", "blue", "fileChart", "تقرير إنجاز المعلم من عمله في الموقع."],
    tree: ["", "em", "tree", "صورة لإنجاز سجلات مدرستك جاهزة للمشاركة."],
    /* الأدوات المساندة */
    "school-info": ["البيانات والإعداد", "em", "building", "اسم المدرسة وبياناتها لترويسة كل الصفحات."],
    setup: ["البيانات والإعداد", "em", "wand", "إدخال بيانات المدرسة والمنسوبين في ثلاث خطوات."],
    backup: ["البيانات والإعداد", "teal", "download", "تنزيل بياناتك في ملف واسترجاعها على أي جهاز."],
    esign: ["البيانات والإعداد", "gold", "filePen", "توقيع المدير يظهر تلقائيًا في القرارات والخطابات والمحاضر."],
    merge: ["البيانات والإعداد", "teal", "merge", "جمع عمل أكثر من جهاز في ملف واحد."],
    lic: ["البيانات والإعداد", "gold", "key", "الفترة التجريبية وتفعيل اشتراك المدرسة."],
    install: ["البيانات والإعداد", "teal", "monitor", "تثبيت البرنامج ليعمل دون إنترنت."],
    update: ["البيانات والإعداد", "teal", "sync", "التحقق من إصدار أحدث للبرنامج."],
    tools: ["البيانات والإعداد", "em", "grid4", "الأدوات مرتبة بحسب دورك في المدرسة."],
    help: ["المساعدة", "blue", "help", "خطوات البداية وإجابات الأسئلة الشائعة."],
    news: ["المساعدة", "purple", "sparkles", "آخر التحديثات وتقييم الموقع."],
    screen: ["أنشطة وتحفيز", "teal", "tv", "شاشة الممر: الساعة والحصة والإعلانات."],
    quiz: ["أنشطة وتحفيز", "purple", "zap", "مسابقة على الشاشة بمؤقت ونقاط للفرق."],
    countdown: ["أنشطة وتحفيز", "teal", "hourglass", "عدّاد الأيام المتبقية للاختبارات والإجازات."],
    compete: ["أنشطة وتحفيز", "purple", "trophy", "نقاط شهرية للفصول ولوحة ترتيب."],
    radio: ["أنشطة وتحفيز", "em", "mic", "فقرات الإذاعة المدرسية جاهزة للطباعة."],
    greet: ["أنشطة وتحفيز", "em", "gift", "تهاني جاهزة للمنسوبين في المناسبات."],
    letters: ["القرارات والمعاملات", "gold", "filePen", "إنشاء القرارات والخطابات الرسمية بالترويسة."],
    corresp: ["القرارات والمعاملات", "gold", "inbox", "قيد المعاملات الواردة والصادرة برقم متسلسل."],
    account: ["القرارات والمعاملات", "gold", "fileAlert", "مساءلة الغياب أو التأخر مع إفادة الموظف."],
    board: ["التواصل والإعلانات", "em", "megaphone", "إدارة الإعلانات والتعاميم الداخلية للموظفين."],
    messages: ["التواصل والإعلانات", "em", "chat", "رسائل جاهزة لأولياء الأمور وسجل للتواصل."],
    newsletter: ["التواصل والإعلانات", "em", "news", "نشرة أسبوعية مصورة لأولياء الأمور."],
    morning: ["المتابعة والإشراف", "em", "sun", "تنبيهات اليوم والغياب والانتظار والمناوبة."],
    visitfile: ["المتابعة والإشراف", "purple", "clipCheck", "ملف مرتب لزيارة المشرف أو فريق التقويم."],
    mfollow: ["المتابعة والإشراف", "blue", "monCheck", "متابعة أسبوعية لتفعيل منصة مدرستي لكل معلم."],
    noorf: ["المتابعة والإشراف", "blue", "listCheck", "متابعة رصد الدرجات في نور لكل معلم."],
    transfer: ["شؤون التشغيل", "em", "userPlus", "متابعة القبول والنقل واستكمال المستندات."],
    tbooks: ["شؤون التشغيل", "em", "bookOpen", "متابعة تسليم الكتب الدراسية وإرجاعها."],
    bus: ["شؤون التشغيل", "teal", "bus", "طلاب كل حافلة وغيابها اليومي."],
    lab: ["المرافق والموارد", "teal", "flask", "إدارة التجارب والتجهيزات وطلبات المختبر."],
    lrc: ["المرافق والموارد", "teal", "library", "تنظيم الحجوزات والإعارة والفهرسة."],
    budget: ["المرافق والموارد", "blue", "wallet", "تنظيم المخصصات والمصروفات ومستنداتها."],
    safety: ["السلامة والصيانة", "orange", "shieldCheck", "متابعة وسائل السلامة وتجارب الإخلاء."],
    assets: ["السلامة والصيانة", "orange", "wrench", "متابعة العهد وطلبات الصيانة حتى الإنجاز."],
    certs: ["التوثيق والأرشفة", "purple", "award", "إعداد شهادات التقدير وطباعتها دفعة واحدة."],
    chglog: ["التوثيق والأرشفة", "purple", "history", "توثيق التعديلات والتراجع عن الحذف."],
    yearend: ["التوثيق والأرشفة", "purple", "archive", "نسخة العام وترفيع الطلاب وبدء عام جديد."]
  };
  var SUBS = {
    lead: ["القرارات والمعاملات", "التواصل والإعلانات", "المتابعة والإشراف", "شؤون التشغيل", "المرافق والموارد", "السلامة والصيانة", "التوثيق والأرشفة"],
    teachers: ["التحضير والتخطيط", "الاختبارات والتقويم", "أدوات الفصل", "المتابعة والتطوير المهني"],
    students: ["الطلاب والحضور", "السلوك والانضباط", "التواصل مع أولياء الأمور", "التوجيه والإرشاد", "الدعم العلاجي والإثرائي", "النشاط الطلابي", "الصحة المدرسية"],
    support: ["البيانات والإعداد", "المساعدة", "أنشطة وتحفيز"]
  };
  function metaOf(x) { return META[x.id] || null; }
  function semOf(x) { var m = metaOf(x); return (m && m[1]) || CAT_SEM[x.cat] || "em"; }
  function svcIcon(x) { var m = metaOf(x); return (m && m[2] && (SI[m[2]] || icon(m[2]))) || icon(x.ic); }
  var PAGES = ["صفحة واحدة", "صفحتان", "صفحات", "صفحة"];
  function shortOf(x) {
    var m = metaOf(x); if (m && m[3]) return m[3];
    if (x.kind === "record") {   /* the record's own page list, cut to its first entry */
      var first = String(x.d || "").split(/[،,.]/)[0].trim();
      return (x.np ? cnt(x.np, PAGES) + " بترويسة المدرسة" : "بترويسة المدرسة") + (first && first.length < 46 ? "، منها: " + first + "." : ".");
    }
    return SHORT[x.h] || x.d;
  }
  function subOf(x) { var m = metaOf(x); if (m && m[0]) return m[0]; if (x.cat === "records") return x.kind === "record" ? (x.std || "") : "ملفات وأدوات السجلات"; return ""; }
  function subsOf(k) {
    if (SUBS[k]) return SUBS[k];
    var out = []; inCat(k).forEach(function (x) { var s = subOf(x); if (s && out.indexOf(s) < 0) out.push(s); });
    return out.length > 1 ? out : [];
  }

  /* ---- 16h) Hub pages: #hub (all sections), #hub-<section>, #hub-mine (favourites + recent) ---- */
  function crumbs(list) {
    return '<nav class="srx-bc" aria-label="مسار التنقل"><a href="#">الرئيسية</a>' + list.map(function (c, i) {
      return '<span class="sep" aria-hidden="true">›</span>' + (i === list.length - 1 ? '<span aria-current="page">' + esc(c[0]) + "</span>" : '<a href="' + esc(c[1]) + '">' + esc(c[0]) + "</a>");
    }).join("") + "</nav>";
  }
  function svcCard(x) {
    return '<article class="srx-sc s-' + semOf(x) + '"><a class="srx-sc-a" ' + linkAttrs(x) + '>' +
      '<span class="srx-sc-ic ic3">' + schoolIcon(x, "svc") + '</span><span class="srx-sc-tx"><b>' + esc(x.t) + '</b><small>' + esc(shortOf(x)) + '</small></span>' +
      '<span class="srx-sc-go"><span class="t">فتح الخدمة</span>' + SI.arrow + '</span></a>' + favStar(x) + '</article>';
  }
  function svcGrid(items) { return '<div class="srx-cgrid">' + items.map(svcCard).join("") + "</div>"; }
  function filterBox(ph) { return '<div class="srx-tools"><div class="srx-fieldw">' + UI.search + '<input class="srx-field" type="search" id="srxHubQ" placeholder="' + ph + '" autocomplete="off" aria-label="' + ph + '"></div><span class="srx-count" id="srxHubN" role="status"></span></div>'; }
  function ordered(items) { return items.slice().sort(function (a, b) { return (forRole(b) ? 1 : 0) - (forRole(a) ? 1 : 0); }); }
  function hubBody(k, q) {
    if (k === "") {
      if (q) {
        var r = search(q);
        return r.length ? CATS.map(function (c) { var g = r.filter(function (x) { return x.cat === c.k; }); return g.length ? '<section class="srx-grp"><h2>' + c.t + " <small>" + cnt(g.length, SVC) + "</small></h2>" + svcGrid(g) + "</section>" : ""; }).join("")
          : '<p class="srx-noresult">لا توجد خدمة بهذا الاسم. <button type="button" class="srx-link" data-srxfind="' + esc(q) + '">ابحث عن «' + esc(q) + "» داخل كل الصفحات</button></p>";
      }
      return '<div class="srx-hcats">' + CATS.map(function (c) {
        var items = ordered(inCat(c.k));
        return '<div class="srx-hcat"><a href="#hub-' + c.k + '">' + schoolIcon(S3D_CAT[c.k], "lg", null, icon(c.ic)) + "<span><b>" + c.t + "</b><small>" + catCount(c.k) + " · " + c.d + "</small></span></a>" +
          "<ul>" + items.slice(0, 4).map(function (x) { return "<li><a " + linkAttrs(x) + ">" + esc(x.t) + "</a></li>"; }).join("") + "</ul>" +
          '<a class="srx-btn sm more" href="#hub-' + c.k + '">عرض جميع خدمات القسم (' + AR(items.length) + ")</a></div>";
      }).join("") + "</div>";
    }
    var items = ordered(inCat(k));
    if (q) { var ws = words(q); items = items.filter(function (x) { return scoreOf(x, ws) > 0; }); }
    if (!items.length) return '<p class="srx-noresult">لا توجد نتائج في هذا القسم. <button type="button" class="srx-link" data-srxfind="' + esc(q) + '">ابحث عن «' + esc(q) + "» في كل الصفحات</button></p>";
    if (k === "records") {
      var groups = [], seen = {};
      items.forEach(function (x) { var g = x.kind === "record" ? x.std : "ملفات وأدوات السجلات"; if (!seen[g]) { seen[g] = []; groups.push(g); } seen[g].push(x); });
      return groups.map(function (g) { return '<section class="srx-grp"><h2>' + esc(g) + " <small>" + cnt(seen[g].length, seen[g][0].kind === "record" ? RECS : SVC) + "</small></h2>" + svcGrid(seen[g]) + "</section>"; }).join("");
    }
    return svcGrid(items);
  }

  /* ---- 16h1) Section pages: header with art, filters (all · my role · favourites · recent), sub-categories, sort, three views ---- */
  var HS = { k: null, f: "all", sub: "", q: "" };
  function pref(k, d, ok) { try { var v = localStorage.getItem("sr-x-" + k); return ok.indexOf(v) >= 0 ? v : d; } catch (e) { return d; } }
  function setPref(k, v) { try { localStorage.setItem("sr-x-" + k, v); } catch (e) {} }
  function hubView() { return pref("hubview", "grid", ["grid", "list", "compact"]); }
  function hubSort() { return pref("hubsort", "def", ["def", "name", "recent", "fav"]); }
  function recentHashes() { return jget(REC_KEY).map(function (x) { return x.h; }); }
  function secArt(c) {
    var ic = '<image href="' + S3D_DIR + (S3D_CAT[c.k] || "services") + '.webp" x="200" y="26" width="88" height="88" preserveAspectRatio="xMidYMid meet"/>';
    return '<svg class="srx-sh-art" viewBox="0 0 340 140" preserveAspectRatio="xMinYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><pattern id="srxStar8" width="34" height="34" patternUnits="userSpaceOnUse"><g fill="none" stroke="currentColor" stroke-width=".8">' +
      '<rect x="10" y="10" width="14" height="14"/><rect x="10" y="10" width="14" height="14" transform="rotate(45 17 17)"/></g></pattern>' +
      '<linearGradient id="srxFade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".75" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<mask id="srxMask"><rect width="340" height="140" fill="url(#srxFade)"/></mask></defs>' +
      '<rect width="340" height="140" fill="url(#srxStar8)" mask="url(#srxMask)" opacity=".28"/>' +
      '<circle cx="244" cy="70" r="58" class="ring"/><circle cx="244" cy="70" r="46" class="disc"/>' + ic + "</svg>";
  }
  function secHead(k, c) {
    var n = inCat(k).length, subs = subsOf(k);
    return '<header class="srx-sh s-' + (CAT_SEM[k] || "em") + '"><span class="srx-sh-ic ic3">' + schoolIcon(S3D_CAT[k], "lg", null, icon(c.ic)) + '</span><div class="srx-sh-tx"><h1>' + c.t + "</h1><p>" + c.d + "</p>" +
      '<div class="srx-sh-n"><span>' + catCount(k) + "</span>" + (subs.length ? "<span>" + AR(subs.length) + " تصنيفات فرعية</span>" : "") + "</div></div>" + secArt(c) + "</header>";
  }
  function chip(f, label, n, ic) {
    return '<button type="button" class="srx-chip2" data-hf="' + f + '" aria-pressed="' + (HS.f === f) + '">' + (ic || "") + "<span>" + label + "</span>" + (n == null ? "" : '<span class="n">' + AR(n) + "</span>") + "</button>";
  }
  function hubBar(k) {
    var all = inCat(k), rh = recentHashes(), hasRole = role() && role() !== "all";
    var nRole = hasRole ? all.filter(forRole).length : null, nFav = all.filter(function (x) { return isFav(x.h); }).length,
        nRec = all.filter(function (x) { return rh.indexOf(x.h) >= 0; }).length, v = hubView(), so = hubSort();
    var subs = subsOf(k);
    var search = '<div class="srx-fieldw srx-tbq">' + UI.search + '<input class="srx-field" type="search" id="srxHubQ" value="' + esc(HS.q) + '" placeholder="ابحث في خدمات القسم…" autocomplete="off" aria-label="ابحث في خدمات القسم"></div>';
    return '<div class="srx-tb"><div class="srx-tb-r" role="group" aria-label="تصفية الخدمات">' +
      chip("all", "جميع الخدمات", all.length, UI.grid) + chip("role", "المناسبة لدوري", nRole, SI.user) + chip("fav", "المفضلة", nFav, UI.star) + chip("recent", "المستخدمة مؤخرًا", nRec, UI.clock) + "</div>" +
      '<div class="srx-tb-l"><label class="srx-selw"><span class="srx-vh">ترتيب الخدمات</span><select class="srx-sel" id="srxSort" title="ترتيب الخدمات">' +
      [["def", "الترتيب الافتراضي"], ["name", "حسب الاسم"], ["recent", "آخر استخدام"], ["fav", "المفضلة أولًا"]].map(function (o) { return '<option value="' + o[0] + '"' + (so === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") +
      '</select></label><div class="srx-views" role="group" aria-label="طريقة العرض">' +
      [["grid", "البطاقات", SI.vGrid], ["list", "القائمة", SI.vList], ["compact", "العرض المدمج", SI.vCompact]].map(function (o) { return '<button type="button" data-hview="' + o[0] + '" aria-pressed="' + (v === o[0]) + '" aria-label="' + o[1] + '" title="' + o[1] + '">' + o[2] + "</button>"; }).join("") +
      "</div></div></div>" +
      '<div class="srx-tb2">' + (subs.length ? '<div class="srx-subs" role="group" aria-label="التصنيفات الفرعية"><button type="button" class="srx-chip3" data-hsub="" aria-pressed="' + !HS.sub + '">كل التصنيفات</button>' +
        subs.map(function (t) { var n = all.filter(function (x) { return subOf(x) === t; }).length; return '<button type="button" class="srx-chip3" data-hsub="' + esc(t) + '" aria-pressed="' + (HS.sub === t) + '">' + esc(t) + ' <span class="n">' + AR(n) + "</span></button>"; }).join("") + "</div>" : '<div class="srx-subs"></div>') + search + "</div>" +
      '<div class="srx-resbar"><span id="srxHubN" role="status" aria-live="polite"></span><button type="button" class="srx-link" data-hreset hidden>' + SI.reset + "إعادة ضبط التصفية</button></div>";
  }
  function catList(k) {
    var items = inCat(k), rh = recentHashes(), so = hubSort();
    if (HS.f === "role") items = items.filter(forRole);
    else if (HS.f === "fav") items = items.filter(function (x) { return isFav(x.h); });
    else if (HS.f === "recent") items = items.filter(function (x) { return rh.indexOf(x.h) >= 0; });
    if (HS.sub) items = items.filter(function (x) { return subOf(x) === HS.sub; });
    if (HS.q) { var ws = words(HS.q); items = items.filter(function (x) { return scoreOf(x, ws) > 0; }); }
    var idx = function (x) { var i = rh.indexOf(x.h); return i < 0 ? 999 : i; };
    if (so === "name") items.sort(function (a, b) { return a.t.localeCompare(b.t, "ar"); });
    else if (so === "recent" || (so === "def" && HS.f === "recent")) items.sort(function (a, b) { return idx(a) - idx(b); });
    else if (so === "fav") items.sort(function (a, b) { return (isFav(b.h) ? 1 : 0) - (isFav(a.h) ? 1 : 0); });
    else items = ordered(items);
    return items;
  }
  function catBody(k) {
    var items = catList(k);
    if (!items.length) {
      var msg = HS.q ? "لا توجد نتائج لـ«" + esc(HS.q) + "» بالتصفية الحالية." :
        HS.f === "fav" ? "لم تضف خدمات من هذا القسم إلى المفضلة بعد. اضغط النجمة في أي بطاقة لتجدها هنا." :
        HS.f === "recent" ? "لم تفتح خدمات من هذا القسم بعد. ستظهر هنا آخر الخدمات التي تستخدمها." :
        HS.f === "role" ? "لا توجد خدمات مقترحة لدورك في هذا القسم. كل الخدمات تبقى متاحة في «جميع الخدمات»." : "لا توجد خدمات بهذه التصفية.";
      return '<div class="srx-emptybox"><span class="srx-sh-ic">' + (HS.f === "fav" ? UI.star : HS.f === "recent" ? UI.clock : UI.search) + "</span><p>" + msg + "</p>" +
        '<div class="row"><button type="button" class="srx-btn sm" data-hreset>عرض جميع خدمات القسم</button>' +
        (HS.q ? '<button type="button" class="srx-btn sm ghost" data-srxfind="' + esc(HS.q) + '">ابحث عن «' + esc(HS.q) + "» في كل الصفحات</button>" : "") + "</div></div>";
    }
    var subs = subsOf(k);
    if (subs.length && !HS.sub && !HS.q && HS.f === "all" && hubSort() === "def") {
      return subs.map(function (t) {
        var g = items.filter(function (x) { return subOf(x) === t; });
        return g.length ? '<section class="srx-grp"><h2>' + esc(t) + " <small>" + cnt(g.length, k === "records" && g[0].kind === "record" ? RECS : SVC) + "</small></h2>" + svcGrid(g) + "</section>" : "";
      }).join("");
    }
    return svcGrid(items);
  }
  function paintCat(k, bar) {
    var page = document.getElementById("srxHub"); if (!page) return;
    if (bar) { var b = document.getElementById("srxHubBar"), had = document.activeElement && document.activeElement.id; b.innerHTML = hubBar(k); if (had) { var e = document.getElementById(had); if (e) { e.focus(); if (e.setSelectionRange) try { e.setSelectionRange(e.value.length, e.value.length); } catch (x) {} } } }
    var body = document.getElementById("srxHubBody"); body.innerHTML = catBody(k);
    body.className = "srx-cards v-" + hubView();
    var n = body.querySelectorAll(".srx-sc").length, ch = HS.f !== "all" || HS.sub || HS.q;
    document.getElementById("srxHubN").textContent = ch ? "تُعرض " + cnt(n, SVC) + " من " + AR(inCat(k).length) : cnt(n, k === "records" ? RECS : SVC);
    var r = page.querySelector(".srx-resbar [data-hreset]"); if (r) r.hidden = !ch;
  }
  function bindCat(k) {
    var page = document.getElementById("srxHub");
    page.addEventListener("click", function (e) {
      var t = e.target.closest("[data-hf],[data-hsub],[data-hview],[data-hreset],[data-srxstar]"); if (!t) return;
      if (t.hasAttribute("data-hf")) {
        var f = t.getAttribute("data-hf");
        if (f === "role" && !(role() && role() !== "all")) { toast("اختر دورك في المدرسة أولًا، ثم تظهر الخدمات المناسبة له"); openSettings(); return; }
        HS.f = HS.f === f && f !== "all" ? "all" : f; paintCat(k, true);
      } else if (t.hasAttribute("data-hsub")) { HS.sub = t.getAttribute("data-hsub"); paintCat(k, true); }
      else if (t.hasAttribute("data-hview")) { setPref("hubview", t.getAttribute("data-hview")); paintCat(k, true); }
      else if (t.hasAttribute("data-hreset")) { HS.f = "all"; HS.sub = ""; HS.q = ""; paintCat(k, true); }
      else if (t.classList.contains("srx-star")) {
        t.classList.remove("pop"); void t.offsetWidth; t.classList.add("pop");
        setTimeout(function () { if (HS.f === "fav" || hubSort() === "fav") paintCat(k, true); else { var bar = document.getElementById("srxHubBar"); var keep = HS; bar.innerHTML = hubBar(k); var n = page.querySelector(".srx-resbar [data-hreset]"); if (n) n.hidden = !(keep.f !== "all" || keep.sub || keep.q); paintCount(k); } }, 0);
      }
    });
    page.addEventListener("input", function (e) { if (e.target.id === "srxHubQ") { HS.q = e.target.value.trim(); paintCat(k); } });
    page.addEventListener("change", function (e) { if (e.target.id === "srxSort") { setPref("hubsort", e.target.value); paintCat(k, true); } });
  }
  function paintCount(k) { var body = document.getElementById("srxHubBody"), n = body.querySelectorAll(".srx-sc").length, ch = HS.f !== "all" || HS.sub || HS.q; document.getElementById("srxHubN").textContent = ch ? "تُعرض " + cnt(n, SVC) + " من " + AR(inCat(k).length) : cnt(n, k === "records" ? RECS : SVC); }

  function hubPage() {
    var m = /^#hub(?:-([\w]+))?$/.exec(location.hash || ""); if (!m) return;
    var k = m[1] || "", v = document.querySelector("main#view"); if (!v) return;
    if (k === "records") { location.replace("#pdf"); return; }
    var cur = document.getElementById("srxHub");
    if (cur && cur.getAttribute("data-k") === k) return;
    if (registry().length < 60) return;
    var c = catOf(k), html;
    if (k === "mine") {
      document.title = "المفضلة وآخر استخدام · السجلات المدرسية";
      html = crumbs([["المفضلة وآخر استخدام"]]) + '<header class="srx-ph">' + schoolIcon("star", "lg", null, UI.starOn) + '<div><h1>المفضلة وآخر استخدام</h1><p>ثبّت الخدمات المهمة لتظهر في القائمة الجانبية، وارجع بسرعة إلى ما فتحته مؤخرًا. لا يُحفظ هنا إلا أسماء الخدمات، ولا شيء من بيانات الطلاب.</p></div></header>' +
        '<div id="srxMine" data-full="1">' + mineLists(true) + "</div>";
    } else if (k && !c) { location.hash = "#hub"; return; }
    else if (k) {
      if (HS.k !== k) HS = { k: k, f: "all", sub: "", q: "" };
      document.title = c.t + " · السجلات المدرسية";
      html = crumbs([["مركز الخدمات", "#hub"], [c.t]]) + secHead(k, c) + '<div id="srxHubBar">' + hubBar(k) + '</div><div id="srxHubBody" class="srx-cards"></div>';
    }
    else {
      document.title = "مركز الخدمات · السجلات المدرسية";
      html = crumbs([["مركز الخدمات"]]) +
        '<header class="srx-ph">' + schoolIcon("services", "lg", null, icon("grid")) + "<div><h1>مركز الخدمات</h1><p>" +
        cnt(registry().filter(function (x) { return x.kind !== "record"; }).length, SVC) + " و" + cnt(inCat("records").filter(function (x) { return x.kind === "record"; }).length, RECS) + "، مصنفة في عشرة أقسام حسب طبيعة العمل المدرسي." + (role() && role() !== "all" ? " الخدمات المناسبة لدورك تظهر أولًا، وكل شيء يبقى متاحًا." : "") + "</p></div></header>" +
        filterBox("ابحث في كل الخدمات والسجلات…") + '<div id="srxHubBody" class="srx-cards v-grid">' + hubBody("", "") + "</div>";
    }
    v.innerHTML = '<div class="wrap srx-page" id="srxHub" data-k="' + k + '" data-srx-free>' + html + "</div>";
    if (k && k !== "mine") { bindCat(k); paintCat(k); }
    else {
      var q = document.getElementById("srxHubQ");
      if (q) q.addEventListener("input", function () {
        var b = document.getElementById("srxHubBody"); b.innerHTML = hubBody(k, q.value.trim());
        var n = b.querySelectorAll(".srx-sc").length; document.getElementById("srxHubN").textContent = q.value.trim() ? cnt(n, RES) : "";
      });
    }
    paintShell();
  }

  /* ---- 16i) Inner pages: breadcrumb instead of the "→ back" link ---- */
  function breadcrumb() {
    var head = document.querySelector("main#view > .wrap.panel-page > header"); if (!head) return;
    var page = head.parentNode; if (page.querySelector(":scope > .srx-bc")) return;
    var h = baseHash(), x = byHash(h), c = x && catOf(x.cat), back = head.querySelector(".backlink"), trail = [];
    if (c) trail.push([c.t, "#hub-" + c.k]);
    if (back) { var bh = back.getAttribute("href") || ""; if (bh && bh !== "#tools" && bh !== "#" && bh !== h) trail.push([back.textContent.replace(/^[\s→←]+/, "").trim(), bh]); }
    var h1 = head.querySelector("h1"); trail.push([(x && x.t) || (h1 && h1.textContent.trim()) || document.title]);
    page.insertAdjacentHTML("afterbegin", crumbs(trail));
    /* the service's 3D icon beside the page title (decorative; the title already names it) */
    if ((h === "#school-info" || h === "#letters") && !page.querySelector(".srx-esig-note")) {
      var es = null; try { es = JSON.parse(localStorage.getItem("sr-x-esig") || "null"); } catch (e) {}
      head.insertAdjacentHTML("afterend", '<div class="srx-esig-note">' + UI.doc + "<span>" + (es && es.src ? (es.on !== false ? "التوقيع الإلكتروني لمدير المدرسة مفعّل ويظهر في المستندات." : "التوقيع الإلكتروني محفوظ لكن إظهاره متوقف.") : "أضف التوقيع الإلكتروني لمدير المدرسة ليظهر تلقائيًا في القرارات والخطابات.") +
        '</span><button type="button" class="srx-btn sm" data-srx="esign">' + (es && es.src ? "إدارة التوقيع" : "إضافة التوقيع") + "</button></div>");
    }
    var ik = x || (/^#r-/.test(h) ? "records" : h === "#setup" ? "settings" : null);
    if (ik && h1 && !head.querySelector(":scope > .sx3")) { h1.insertAdjacentHTML("beforebegin", schoolIcon(ik, "lg")); head.classList.add("srx-th3"); }
  }

  /* ---- 16j) Sidebar, top bar, bottom navigation ---- */
  function si(h, ic, t, n) {
    return '<a class="srx-si" href="' + esc(h) + '" data-h="' + esc(h) + '" title="' + esc(t) + '"><span class="ic">' + (ic === "pin" ? kicon(ic) : schoolIcon(ic, "nav", null, kicon(ic))) + '</span><span class="tx">' + esc(t) + "</span>" + (n ? '<span class="n">' + AR(n) + "</span>" : "") + "</a>";
  }
  function sideHTML() {
    var pins = favs().filter(function (x) { return x.pin; }).slice(0, 6), open = opt("secs", "1") === "1";
    return '<div class="srx-side-in"><a class="srx-brand" href="#" aria-label="السجلات المدرسية: الرئيسية"><span class="srx-logo">' + UI.logo + '</span><span class="srx-bt"><b>السجلات المدرسية</b><small>' +
      esc(schoolName() || "منصتك المدرسية المتكاملة") + "</small></span></a>" +
      '<nav class="srx-snav" aria-label="القائمة الرئيسية">' + si("#", "home", "الرئيسية") + si("#hub", "grid", "مركز الخدمات") + si("#hub-records", "folder", "السجلات والنماذج", inCat("records").length) +
      '<button type="button" class="srx-sgh" aria-expanded="' + open + '" aria-controls="srxSecs">' + UI.down + "<span>الأقسام</span></button>" +
      '<div class="srx-sgb" id="srxSecs"' + (open ? "" : " hidden") + ">" + CATS.filter(function (c) { return c.k !== "records"; }).map(function (c) { return si("#hub-" + c.k, c.ic, c.s, inCat(c.k).length); }).join("") + "</div>" +
      '<div class="srx-slabel">مساحتي</div>' + si("#hub-mine", "star", "المفضلة وآخر استخدام") +
      pins.map(function (p) { var x = byHash(p.h); return si(p.h, "pin", x ? x.t : p.t); }).join("") + "</nav>" +
      '<div class="srx-sfoot">' + si("#school-info", "full", "بيانات المدرسة") + si("#backup", "backup", "النسخ الاحتياطي") +
      '<button type="button" class="srx-si" data-srxset title="الإعدادات"><span class="ic">' + schoolIcon("settings", "nav", null, UI.gear) + '</span><span class="tx">الإعدادات</span></button>' +
      '<button type="button" class="srx-si srx-collapse" data-srxcollapse aria-label="طي القائمة الجانبية" title="طي القائمة"><span class="ic">' + UI.side + '</span><span class="tx">طي القائمة</span></button></div></div>';
  }
  function topHTML() {
    return '<div class="srx-top-in"><button type="button" class="srx-ib srx-menu" data-srxmenu aria-label="فتح القائمة" aria-expanded="false" aria-controls="srxSide">' + UI.menu + "</button>" +
      '<a class="srx-tbrand" href="#"><span class="srx-logo">' + UI.logo + '</span><span><b>السجلات المدرسية</b><small id="srxTopSchool"></small></span></a>' +
      '<button type="button" class="srx-search" data-srxcmd aria-label="البحث الشامل (' + KEY + ')" aria-keyshortcuts="' + (MAC ? "Meta+K" : "Control+K") + '">' + UI.search + "<span>ابحث عن خدمة أو سجل أو مهمة…</span><kbd>" + KEY + "</kbd></button>" +
      '<span class="srx-tsp"></span><span class="srx-net" id="srxNet" role="status"></span><span class="srx-ntw-slot" id="srxNtwSlot"></span>' +
      '<button type="button" class="srx-ib" data-srxtheme aria-label="الوضع الليلي" aria-pressed="false"></button>' +
      '<a class="srx-ib srx-fav-top" href="#hub-mine" aria-label="المفضلة" title="المفضلة">' + UI.star + "</a>" +
      '<button type="button" class="srx-ib" data-srxset aria-label="الإعدادات" title="الإعدادات">' + UI.gear + "</button></div>";
  }
  function bnavHTML() {
    return '<nav class="srx-bnav" id="srxBnav" aria-label="التنقل السفلي" data-srx-free>' +
      '<a href="#" data-h="#">' + UI.home + "الرئيسية</a>" + '<a href="#hub" data-h="#hub">' + UI.grid + "الخدمات</a>" +
      '<a href="#hub-mine" data-h="#hub-mine">' + UI.star + "المفضلة</a>" + '<button type="button" data-srxset>' + UI.gear + "الإعدادات</button></nav>";
  }
  function ensureShell() {
    var H = document.documentElement;
    if (!document.getElementById("srxSide")) {
      if (!document.body || registry().length < 60) return false;
      var side = document.createElement("aside"); side.className = "srx-side"; side.id = "srxSide"; side.setAttribute("aria-label", "القائمة الجانبية"); side.setAttribute("data-srx-free", "");
      side.innerHTML = sideHTML();
      var top = document.createElement("header"); top.className = "srx-top"; top.id = "srxTop"; top.setAttribute("data-srx-free", ""); top.innerHTML = topHTML();
      var scrim = document.createElement("div"); scrim.className = "srx-scrim"; scrim.setAttribute("data-srxscrim", "");
      var anchor = document.getElementById("srxLicBar");
      document.body.insertBefore(top, anchor ? anchor.nextSibling : document.body.firstChild);
      document.body.appendChild(scrim); document.body.appendChild(side);
      document.body.insertAdjacentHTML("beforeend", bnavHTML());
      var ntw = document.querySelector("header.bar .ntw"); if (ntw) document.getElementById("srxNtwSlot").appendChild(ntw);
      var oldTab = document.getElementById("srxTab"); if (oldTab) oldTab.remove();
      H.classList.add("srx-shell"); H.classList.toggle("srx-col", opt("side", "") === "col");
      footerLinks(); paintNet(); syncDark();
    }
    return true;
  }
  function paintShell() {
    var side = document.getElementById("srxSide"); if (!side) return;
    var open = side.querySelector(".srx-sgb"), scroll = side.querySelector(".srx-side-in").scrollTop;
    side.innerHTML = sideHTML(); side.querySelector(".srx-side-in").scrollTop = scroll;
    if (open) { /* keep the section group's state */ }
    var ts = document.getElementById("srxTopSchool"); if (ts) ts.textContent = schoolName();
    paintActive();
  }
  function paintActive() {
    var h = location.hash || "#", b = baseHash() || "#", x = byHash(b), cat = /^#(r-|pdf)/.test(h) ? "records" : (x ? x.cat : (/^#hub-(\w+)/.exec(b) || [])[1]);
    if (b === "#tools") cat = "";
    [].forEach.call(document.querySelectorAll(".srx-si[data-h], .srx-bnav [data-h]"), function (a) {
      var ah = a.getAttribute("data-h"), on = ah === h || ah === b || (ah === "#" && h === "#") || (a.closest(".srx-bnav") && ah === "#hub" && /^#hub(?!-mine)/.test(h));
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      a.classList.toggle("in", !on && !!cat && ah === "#hub-" + cat);
    });
    var home = h === "#" || !location.hash; document.documentElement.classList.toggle("srx-home", home);
    if (!home) document.documentElement.classList.remove("srx-herosearch");
  }
  function footerLinks() {
    var w = document.querySelector("#credit .wrap"); if (!w || w.querySelector(".srx-flinks")) return;
    var wa = document.getElementById("waLink");
    w.insertAdjacentHTML("afterbegin", '<nav class="srx-flinks" aria-label="روابط الموقع"><a href="#help">المساعدة</a><a href="#news">ما الجديد</a><a href="#terms">الشروط والخصوصية</a>' +
      (wa ? '<a href="' + esc(wa.href) + '" target="_blank" rel="noopener">التواصل والاقتراحات عبر واتساب</a>' : "") + "</nav>");
  }
  function paintNet() {
    var n = document.getElementById("srxNet"); if (!n) return;
    var on = navigator.onLine !== false;
    n.classList.toggle("off", !on);
    n.textContent = on ? "متصل" : "دون اتصال";
    n.title = on ? "متصل بالإنترنت. بياناتك محفوظة على هذا الجهاز." : "دون اتصال بالإنترنت: المنصة تعمل على جهازك وبياناتك محفوظة فيه.";
  }
  addEventListener("online", paintNet); addEventListener("offline", paintNet);

  /* ---- 16k) Theme: the app's own setting (sr-read.theme: "light", "dark", or absent = follow the system) ---- */
  var mqDark = matchMedia("(prefers-color-scheme: dark)");
  function readPrefs() { try { return JSON.parse(localStorage.getItem("sr-read") || "{}") || {}; } catch (e) { return {}; } }
  function themeMode() { var t = readPrefs().theme; return t === "light" || t === "dark" ? t : "auto"; }
  function isDark() { var t = document.documentElement.getAttribute("data-theme"); return t === "dark" || (t !== "light" && mqDark.matches); }
  function syncDark() {
    var d = isDark(), H = document.documentElement; H.classList.toggle("srx-dark", d);
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute("content", d ? "#0F1716" : "#103C33");
    paintTheme();
  }
  function paintTheme() {
    var b = document.querySelector("[data-srxtheme]"); if (!b) return;
    var dark = document.documentElement.classList.contains("srx-dark");
    b.innerHTML = dark ? UI.sun : UI.moon; b.setAttribute("aria-pressed", dark); b.setAttribute("aria-label", dark ? "الوضع الفاتح" : "الوضع الليلي"); b.title = dark ? "الوضع الفاتح" : "الوضع الليلي";
  }
  function setTheme(t) {
    var r = readPrefs(); if (t === "auto") delete r.theme; else r.theme = t;
    try { localStorage.setItem("sr-read", JSON.stringify(r)); } catch (e) {}
    var dm = SR("dm"); if (typeof dm === "function") dm(); else if (t === "auto") document.documentElement.removeAttribute("data-theme"); else document.documentElement.setAttribute("data-theme", t);
    syncDark();
  }
  if (mqDark.addEventListener) mqDark.addEventListener("change", syncDark);
  new MutationObserver(syncDark).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });   /* the reading panel changes it too */
  syncDark();

  /* ---- 16k2) Dates inside tables stay on one line ----
     A Hijri date such as ٦/‏٧/‏١٤٤٨هـ carries direction marks, so the browser neither wraps it nor widens
     its column: it spills over the next cell. Short cells holding a date are marked and kept on one line,
     which makes the column grow to fit. Text and data are untouched (only a class is added). */
  var DATE_RE = /[0-9٠-٩]{1,4}\s*\/[‎‏]?\s*[0-9٠-٩]{1,2}\s*\/[‎‏]?\s*[0-9٠-٩]{1,4}/;
  function markDateCells(root) {
    if (!root || !root.querySelectorAll) return;
    var tds = root.tagName === "TD" ? [root] : root.querySelectorAll("td");
    for (var i = 0; i < tds.length; i++) {
      var td = tds[i];
      if (td.classList.contains("srx-dcell") || td.querySelector("input,select,textarea,table")) continue;
      var t = td.textContent; if (t.length > 40 || !DATE_RE.test(t)) continue;
      td.classList.add("srx-dcell");
    }
  }
  /* runs as soon as tables are inserted (before a PDF capture of the same content) */
  new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) { var a = ms[i].addedNodes; for (var j = 0; j < a.length; j++) { var n = a[j]; if (n.nodeType === 3) n = n.parentElement && n.parentElement.closest("td"); if (n && n.nodeType === 1) markDateCells(n); } }
  }).observe(document.body, { childList: true, subtree: true });
  markDateCells(document.body);

  /* ---- 16l) Settings ---- */
  function openSettings() {
    var Hs = SR("Hs") || {}, r = role() || "all", t = themeMode(), Rp = typeof Rec !== "undefined" && Rec;
    var roles = [["all", "الكل"]].concat(Object.keys(Hs).map(function (k) { return [k, Hs[k].r]; }));
    var m = modal('<div class="srx-set"><h2>الإعدادات</h2><p class="srx-sub">تُحفظ على هذا الجهاز فقط.</p>' +
      "<h3>المظهر</h3>" + '<div class="srx-seg" role="group" aria-label="المظهر">' + [["light", "فاتح"], ["dark", "داكن"], ["auto", "حسب النظام"]].map(function (o) { return '<button type="button" data-theme="' + o[0] + '" aria-pressed="' + (o[0] === t) + '">' + o[1] + "</button>"; }).join("") + "</div>" +
      "<h3>دورك في المدرسة</h3>" + '<p class="srx-sub" style="margin-top:-4px">يرتّب الخدمات المقترحة لك أولًا. لا يخفي أي خدمة ولا يمنح صلاحيات.</p><div class="srx-roles" role="group" aria-label="دورك في المدرسة">' +
      roles.map(function (o) { return '<button type="button" data-role="' + o[0] + '" aria-pressed="' + (o[0] === r) + '">' + esc(o[1]) + "</button>"; }).join("") + "</div>" +
      "<h3>القراءة والأدوات</h3>" + '<div class="srx-slist">' +
      '<button type="button" data-s="read">' + UI.text + "<span>إعدادات القراءة: حجم الخط والتباين</span></button>" +
      '<button type="button" data-s="qr">' + UI.qr + "<span>رمز QR في ملفات PDF للسجلات</span><em>" + (opt("qr", "1") === "1" ? "مفعّل" : "متوقف") + "</em></button>" +
      (Rp ? '<button type="button" data-s="voice">' + UI.mic + "<span>الكتابة بالصوت</span><em>" + (opt("voice", "1") === "1" ? "مفعّلة" : "متوقفة") + "</em></button>" : "") +
      '<button type="button" data-s="quick">' + UI.grid + "<span>تخصيص الخدمات السريعة</span></button>" +
      '<button type="button" data-s="clear">' + UI.trash + "<span>مسح سجل الاستخدام</span><em>" + AR(jget(REC_KEY).length) + "</em></button></div>" +
      "<h3>البيانات والبرنامج</h3>" + '<div class="srx-slist">' +
      '<a href="#school-info" data-close>' + icon("full") + "<span>بيانات المدرسة</span></a>" +
      '<a href="#backup" data-close>' + icon("backup") + "<span>النسخ الاحتياطي والعمل الجماعي</span></a>" +
      '<button type="button" data-s="lic">' + UI.key + "<span>الاشتراك والتفعيل</span></button>" +
      (isInstalled() ? "" : '<button type="button" data-s="install">' + UI.app + "<span>تثبيت البرنامج على الجهاز</span></button>") +
      (window.__srApp ? '<button type="button" data-s="update">' + UI.sync + "<span>التحقق من وجود تحديث</span></button>" : "") +
      '<a href="#help" data-close>' + icon("help") + "<span>المساعدة والأسئلة الشائعة</span></a></div>" +
      '<div class="srx-row"><button class="srx-btn" data-close>إغلاق</button></div></div>');
    m.el.querySelector(".srx-box").classList.add("srx-sheet");
    m.el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.hasAttribute("data-theme")) { setTheme(b.getAttribute("data-theme")); [].forEach.call(m.el.querySelectorAll("[data-theme]"), function (x) { x.setAttribute("aria-pressed", x === b); }); return; }
      if (b.hasAttribute("data-role")) {
        var v = b.getAttribute("data-role"); try { localStorage.setItem("sr-hubrole", JSON.stringify(v)); } catch (er) {}
        [].forEach.call(m.el.querySelectorAll("[data-role]"), function (x) { x.setAttribute("aria-pressed", x === b); });
        toast("✓ رُتّبت الخدمات المقترحة حسب دورك"); dispatchEvent(new HashChangeEvent("hashchange")); return;
      }
      var s = b.getAttribute("data-s"); if (!s) return;
      if (s === "read") { m.close(); var rb = document.getElementById("readBtn"); if (rb) rb.click(); }
      else if (s === "qr" || s === "voice") {
        var on = opt(s, "1") === "1"; setOpt(s, on ? "0" : "1"); b.querySelector("em").textContent = s === "qr" ? (on ? "متوقف" : "مفعّل") : (on ? "متوقفة" : "مفعّلة");
        if (s === "voice" && on) { var mc = document.getElementById("srxMic"); if (mc) mc.classList.remove("on"); }
      }
      else if (s === "quick") { m.close(); openQuickEditor(); }
      else if (s === "clear") { clearRecent(); b.querySelector("em").textContent = AR(0); }
      else { m.close(); runAction(s); }
    });
  }

  /* ---- 16m) Events ---- */
  function drawer(open) {
    var H = document.documentElement; H.classList.toggle("srx-drawer", open);
    var b = document.querySelector("[data-srxmenu]"); if (b) b.setAttribute("aria-expanded", open);
    if (open) { var f = document.querySelector("#srxSide .srx-si"); if (f) f.focus(); }
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-srxcmd],[data-srxset],[data-srxmenu],[data-srxscrim],[data-srxtheme],[data-srxcollapse],.srx-sgh,[data-srxstar],[data-srxpin],[data-srxunfav],[data-srxclear],[data-srxquick],[data-srxfind]");
    if (!t) { if (e.target.closest("#srxSide a")) drawer(false); return; }
    e.preventDefault();
    if (t.hasAttribute("data-srxcmd")) openPalette();
    else if (t.hasAttribute("data-srxset")) { drawer(false); openSettings(); }
    else if (t.hasAttribute("data-srxmenu")) drawer(!document.documentElement.classList.contains("srx-drawer"));
    else if (t.hasAttribute("data-srxscrim")) drawer(false);
    else if (t.hasAttribute("data-srxtheme")) setTheme(isDark() ? "light" : "dark");
    else if (t.hasAttribute("data-srxcollapse")) { var col = !document.documentElement.classList.contains("srx-col"); setOpt("side", col ? "col" : ""); document.documentElement.classList.toggle("srx-col", col); }
    else if (t.classList.contains("srx-sgh")) { var o = t.getAttribute("aria-expanded") !== "true"; setOpt("secs", o ? "1" : "0"); t.setAttribute("aria-expanded", o); document.getElementById("srxSecs").hidden = !o; }
    else if (t.hasAttribute("data-srxstar")) { var h = t.getAttribute("data-srxstar"); setFav(h, !isFav(h)); }
    else if (t.hasAttribute("data-srxpin")) setPin(t.getAttribute("data-srxpin"));
    else if (t.hasAttribute("data-srxunfav")) setFav(t.getAttribute("data-srxunfav"), false);
    else if (t.hasAttribute("data-srxclear")) { if (confirm("مسح سجل آخر استخدام من هذا الجهاز؟ لا تتأثر بياناتك ولا المفضلة.")) clearRecent(); }
    else if (t.hasAttribute("data-srxquick")) openQuickEditor();
    else if (t.hasAttribute("data-srxfind")) fullSearch(t.getAttribute("data-srxfind"));
  });
  addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && /^k$/i.test(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); if (cmd) cmd.close(); else openPalette(); return; }
    if (e.key === "Escape" && document.documentElement.classList.contains("srx-drawer")) { drawer(false); return; }
    var a = document.activeElement;
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !(a && (/INPUT|SELECT|TEXTAREA/.test(a.tagName) || a.isContentEditable)) && !document.querySelector(".srx-ov")) { e.preventDefault(); e.stopImmediatePropagation(); openPalette(); }
  }, true);
  addEventListener("hashchange", function () { drawer(false); paintActive(); });
  addEventListener("resize", function () { if (innerWidth >= 1100) drawer(false); });

  function shellInject() {
    if (!ensureShell()) return;
    paintActive(); homeShell(); hubPage(); pdfPage(); breadcrumb();
    var ts = document.getElementById("srxTopSchool"); if (ts && ts.textContent !== schoolName()) { ts.textContent = schoolName(); paintShell(); }
  }
