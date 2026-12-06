/* Read-only viewer: decodes #d=<base64url(deflate-raw(JSON))> made by extras.js and shows it.
   The content is untrusted (anyone can craft a link), so it is rebuilt from an allow-list of
   tags and attributes; view.html's CSP additionally blocks any script it might carry. */
(function () {
  "use strict";
  var main = document.getElementById("srvMain");
  var fail = function (m) { main.innerHTML = ""; var p = document.createElement("p"); p.className = "srv-msg bad"; p.textContent = m; main.appendChild(p); };
  document.getElementById("srvPrint").onclick = function () { window.print(); };

  var TAGS = /^(P|DIV|SPAN|B|STRONG|I|EM|U|S|SMALL|SUB|SUP|BR|HR|H1|H2|H3|H4|H5|H6|UL|OL|LI|TABLE|THEAD|TBODY|TFOOT|TR|TH|TD|COLGROUP|COL|CAPTION|SECTION|ARTICLE|HEADER|FOOTER|FIGURE|FIGCAPTION|BLOCKQUOTE|PRE|CODE|MARK|IMG|LABEL|CENTER|FONT|DL|DT|DD)$/;
  var ATTRS = /^(class|dir|colspan|rowspan|align|valign|width|height|alt|title|lang|span)$/;
  var DROP = /^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|LINK|META|BASE|FORM|INPUT|BUTTON|SELECT|TEXTAREA|SVG|MATH|TEMPLATE|NOSCRIPT|AUDIO|VIDEO|SOURCE|CANVAS|FRAME|FRAMESET)$/;
  var safeStyle = function (v) {
    v = String(v);
    if (/url\s*\(|expression|@import|behavior|javascript:|-moz-binding|position\s*:\s*fixed/i.test(v)) return "";
    return v.length > 600 ? "" : v;
  };
  var safeImg = function (src) {
    try {
      var u = new URL(src, location.href);
      if (u.origin === location.origin && /\/img\/[0-9a-f]{12}\.jpg$/.test(u.pathname)) return u.href;
    } catch (e) {}
    return /^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(src) && src.length < 400000 ? src : "";
  };
  function clean(node, out) {
    node.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { out.appendChild(document.createTextNode(n.nodeValue)); return; }
      if (n.nodeType !== 1) return;
      var tag = n.tagName.toUpperCase();
      if (DROP.test(tag)) return;
      if (!TAGS.test(tag)) { clean(n, out); return; }          // unknown wrapper: keep its text
      var el = document.createElement(tag === "FONT" || tag === "CENTER" ? "span" : tag.toLowerCase());
      for (var i = 0; i < n.attributes.length; i++) {
        var a = n.attributes[i], name = a.name.toLowerCase();
        if (ATTRS.test(name)) el.setAttribute(name, String(a.value).slice(0, 300));
        else if (name === "style") { var st = safeStyle(a.value); if (st) el.setAttribute("style", st); }
      }
      if (tag === "IMG") { var s = safeImg(n.getAttribute("src") || ""); if (!s) return; el.setAttribute("src", s); el.setAttribute("loading", "lazy"); }
      if (tag === "CENTER") el.style.textAlign = "center";
      clean(n, el); out.appendChild(el);
    });
    return out;
  }
  function fragment(html) {
    // <template> content is inert: nothing in it loads or runs while we read it.
    var tpl = document.createElement("template");
    tpl.innerHTML = String(html || "");
    return clean(tpl.content, document.createDocumentFragment());
  }
  var text = function (v, max) { return String(v == null ? "" : v).slice(0, max || 200); };

  function b64u(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "=";
    var bin = atob(s), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  var m = /[#&]d=([A-Za-z0-9_-]+)/.exec(location.hash);
  if (!m) return fail("الرابط غير مكتمل. اطلب من المرسل نسخه مرة أخرى كاملًا.");
  if (!window.DecompressionStream) return fail("متصفحك قديم ولا يستطيع فتح هذا الرابط. حدّث المتصفح أو افتحه من جهاز آخر.");
  var bytes;
  try { bytes = b64u(m[1]); } catch (e) { return fail("الرابط تالف. اطلب من المرسل نسخه مرة أخرى كاملًا."); }
  new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(function (json) {
    var d = JSON.parse(json);
    if (!d || d.v !== 1 || !Array.isArray(d.p) || !d.p.length) throw 0;
    document.title = text(d.t, 120) + " · للاطلاع";
    document.getElementById("srvTitle").textContent = text(d.t, 120);
    document.getElementById("srvMeta").textContent = [text(d.s, 120), d.at ? "شوركت في " + text(d.at, 40) : "", d.p.length > 1 ? d.p.length + " صفحات" : ""].filter(Boolean).join(" · ");
    main.innerHTML = "";
    d.p.slice(0, 400).forEach(function (pg, i) {
      var art = document.createElement("article"); art.className = "paper";
      var hd = fragment(d.h); art.appendChild(hd);
      var doc = document.createElement("div"); doc.className = "doc";
      if (!/^\s*<h4 class="ttl">/.test(pg.h || "") && pg.t) { var h4 = document.createElement("h4"); h4.className = "ttl"; h4.textContent = text(pg.t, 200); doc.appendChild(h4); }
      doc.appendChild(fragment(pg.h));
      art.appendChild(doc);
      if (d.p.length > 1) { var n = document.createElement("p"); n.className = "srv-pgno"; n.textContent = "صفحة " + (i + 1) + " من " + d.p.length; art.appendChild(n); }
      main.appendChild(art);
    });
  }).catch(function () { fail("تعذّر فتح السجل؛ الرابط تالف أو غير مكتمل. اطلب من المرسل نسخه مرة أخرى."); });
})();
