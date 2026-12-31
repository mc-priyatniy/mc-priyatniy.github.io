// Этот файл редактировать не нужно.
(function () {
  var lang = "ru";
  try { lang = localStorage.getItem("lang") === "en" ? "en" : "ru"; } catch (e) {}
  var app = document.getElementById("app");
  var route = location.hash;
  var UI = {
    ru: { open: "Смотреть кейс", back: "← Все кейсы", role: "Роль", task: "Задача", solution: "Решение", result: "Результат", next: "Следующий кейс →", prev: "← Предыдущий кейс" },
    en: { open: "View case", back: "← All cases", role: "Role", task: "Challenge", solution: "Solution", result: "Result", next: "Next case →", prev: "← Previous case" }
  };
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // не оставляет предлоги и союзы висеть в конце строки: склеивает их со следующим словом
  var SHORT = /(^|[\s(«])(в|во|на|с|со|к|ко|у|о|об|и|а|но|или|за|из|от|до|по|над|под|при|про|для|без|через|не|ни|я|a|an|the|in|on|of|to|and|or|for|with|at|by|as|I) +/gi;
  function typo(s) {
    s = String(s == null ? "" : s);
    return s.replace(SHORT, "$1$2\u00a0").replace(SHORT, "$1$2\u00a0").replace(/ —/g, "\u00a0—");
  }
  // значки в тексте «обо мне»: {pen} {lens} {cap}
  function icons(h) {
    var G = function (n) { return '<span class="gi gi-' + n + '" aria-hidden="true"></span>'; };
    return h.replace(/\{(pen|lens)\}(\S+)/g, function (m, n, w) { return '<span class="nw">' + G(n) + w + "</span>"; })
            .replace(/(\S+)\{cap\}/g, function (m, w) { return '<span class="nw">' + w + G("cap") + "</span>"; });
  }
  function t(obj, key) { return esc(typo(obj[key + "_" + lang])); }
  function src(name) { return esc((window.ASSETS || {})[name] || name); }
  // иконка скачивания из Figma (залитая, цвет берется от текста)
  var DOWNLOAD_ICON = '<svg viewBox="0 2 24 20" fill="currentColor" aria-hidden="true"><path d="M0 13.7647H2.4V19.6471H21.6V13.7647H24V19.6471C24 20.9529 22.932 22 21.6 22H2.4C1.08 22 0 20.9529 0 19.6471V13.7647ZM12 17.2941L17.78 11.7193C18.2615 11.255 18.2633 10.4844 17.784 10.0178C17.3234 9.56941 16.5893 9.57012 16.1296 10.0194L13.2 12.8824V3.2C13.2 2.53726 12.6627 2 12 2C11.3373 2 10.8 2.53726 10.8 3.2V12.8824L7.88764 10.0271C7.4257 9.57422 6.6863 9.57422 6.22436 10.0271C5.74657 10.4955 5.74972 11.2659 6.23133 11.7304L12 17.2941Z"/></svg>';
  // стрелка → рисуется картинкой, чтобы выглядела одинаково на любом устройстве
  var ARROW = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12h19M14.5 5.5L21 12l-6.5 6.5"/></svg>';
  var ARROW_L = '<svg class="ar l" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12H3M9.5 5.5L3 12l6.5 6.5"/></svg>';
  function arrows(h) { return h.replace(/[\u2192\u27F6]/g, ARROW).replace(/\u2190/g, ARROW_L); }
  // иконки для строки «Больше картинок на Бехансе / Больше экранов в Фигме»
  var ICONS = {
    figma: '<svg class="ico" viewBox="0 0 40 40" aria-hidden="true"><path d="M0 9.1405C0 4.09241 4.09241 0 9.1405 0H30.8593C35.9076 0 40 4.09241 40 9.1405V30.8593C40 35.9076 35.9076 40 30.8593 40H9.1405C4.09241 40 0 35.9076 0 30.8593V9.1405Z" fill="currentColor"/><path d="M10.625 29.3749C10.625 26.786 12.7237 24.6874 15.3125 24.6874H19.9998V29.3749C19.9998 31.9637 17.9013 34.0624 15.3125 34.0624C12.7237 34.0624 10.625 31.9637 10.625 29.3749Z" fill="#24CB71"/><path d="M19.9999 5.93748V15.3123H24.6874C27.2762 15.3123 29.3749 13.2138 29.3749 10.625C29.3749 8.03617 27.2762 5.93748 24.6874 5.93748H19.9999Z" fill="#FF7237"/><path d="M24.6486 24.6873C27.2374 24.6873 29.336 22.5887 29.336 19.9998C29.336 17.411 27.2374 15.3124 24.6486 15.3124C22.0597 15.3124 19.9611 17.411 19.9611 19.9998C19.9611 22.5887 22.0597 24.6873 24.6486 24.6873Z" fill="#00B6FF"/><path d="M10.625 10.625C10.625 13.2138 12.7237 15.3125 15.3125 15.3125H19.9998L19.9999 5.93748H15.3125C12.7237 5.93748 10.625 8.03617 10.625 10.625Z" fill="#FF3737"/><path d="M10.625 19.9999C10.625 22.5887 12.7237 24.6874 15.3125 24.6874H19.9998V15.3125H15.3125C12.7237 15.3125 10.625 17.411 10.625 19.9999Z" fill="#874FFF"/></svg>',
    behance: '<svg class="ico" viewBox="0 0 40 40" aria-hidden="true"><path d="M27.8661 18C30.4464 18 30.4107 20.5714 30.4107 20.5714H24.9286C24.9286 20.5714 25.2857 18 27.8661 18Z" fill="currentColor"/><path d="M15.4286 20.5714C15.4286 20.5714 17.1875 20.5447 17.1875 22.8661C17.1875 24.8214 15.8839 25.0179 15.1875 25.0357H10.5714V20.5714H15.4286Z" fill="currentColor"/><path d="M15.4286 14.2768C15.4286 14.2768 16.6071 14.2768 16.6071 16.0089C16.6071 17.7411 15.9107 18 15.125 18H10.5714V14.2768H15.4286Z" fill="currentColor"/><path d="M20 0C31.0446 0 40 8.95536 40 20C40 31.0446 31.0446 40 20 40C8.95536 40 0 31.0446 0 20C0 8.95536 8.95536 0 20 0ZM27.7946 15.5446C21.375 15.5446 21.3839 21.9554 21.3839 21.9554C21.3838 21.9575 20.9476 28.3393 27.7946 28.3393C27.7976 28.3395 33.5089 28.6684 33.5089 23.9018H30.5714C30.5714 23.9018 30.6696 25.6964 27.8929 25.6964C27.8929 25.6964 24.9554 25.8929 24.9554 22.7946H33.6071C33.6071 22.7946 34.5536 15.5536 27.7946 15.5446ZM6.75 28H15.4286C15.4286 28 20.7321 28.1607 20.7321 23.0714C20.7321 23.0714 20.9643 18.9286 17.6071 18.9286C17.6081 18.9285 20.1518 18.7405 20.1518 15.75C20.1518 12.7589 18.0714 11.3036 15.4286 11.3036H6.75V28ZM24.2143 14.3393H31.0982V12.2857H24.2143V14.3393Z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/></svg>'
  };
  function icon(d, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  function header() {
    var other = lang === "ru" ? "en" : "ru";
    var file = SITE["cv_" + lang];
    return '<header class="bar"><a class="me" href="#"><img class="avatar" src="' + src(SITE.photo) + '" alt="">' + t(SITE, "name") + "</a>" +
      '<nav class="menu"><a href="' + src(file) + '" download="Zakhar-Petrov-CV-' + lang.toUpperCase() + '.pdf">CV' + DOWNLOAD_ICON + '</a>' +
      '<button type="button" data-lang="' + other + '">' + other.toUpperCase() + "</button>" +
      '<button type="button" class="theme" data-theme-toggle aria-label="' + (lang === "ru" ? "Тёмная тема" : "Dark mode") + '"></button></nav></header>';
  }
  function contacts() {
    return '<footer class="contacts-wrap"><nav class="contacts">' + SITE.contacts.map(function (c) {
      var ext = /^http/.test(c.link) ? ' target="_blank" rel="noopener"' : "";
      return '<a href="' + esc(c.link) + '"' + ext + "><span>" + esc(c.text) + "</span>" + icon("M3 13L13 3M5 3h8v8", 24) + "</a>";
    }).join("") + "</nav></footer>";
  }
  // большое фото сначала нарисовано крупными пикселями, а после клика становится обычным
  var PIXELS = 12;        // сколько квадратиков по ширине: меньше число = крупнее пиксели
  var HAND = '<img class="cur cur-hand" src="cursor-hand.png" alt="" width="99" height="102"><img class="cur cur-arrow" src="cursor-arrow.png" alt="" width="86" height="116">';
  var revealed = false;   // после клика фото остается обычным, пока страницу не перезагрузят
  function pixelate() {
    var canvas = app.querySelector(".pix canvas");
    if (!canvas) return;
    var img = canvas.parentNode.querySelector("img");
    function draw() {
      var side = Math.min(img.naturalWidth, img.naturalHeight);
      canvas.width = canvas.height = PIXELS;
      var ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side, 0, 0, PIXELS, PIXELS);
    }
    if (img.complete && img.naturalWidth) draw(); else img.addEventListener("load", draw);
  }
  function reveal(e) {
    var box = e.target.closest(".pix");
    if (!box) return;
    revealed = true;
    box.classList.add("on");
  }
  app.addEventListener("click", reveal);
  app.addEventListener("keydown", function (e) { if (e.key === "Enter") reveal(e); });
  // название кейса: подчёркивание только на тексте, стрелка в конце (на мобиле) остаётся без линии
  function caseTitle(x) {
    var k = x.lastIndexOf(" ");
    var head = k < 0 ? "" : x.slice(0, k + 1), last = k < 0 ? x : x.slice(k + 1);
    return (head ? '<span class="tt">' + head + "</span>" : "") + '<span class="nw"><span class="tt">' + last + "</span>" +
      '<svg class="ca" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 13L13 3M5 3h8v8"/></svg></span>';
  }
  function home() {
    var tg = [].concat(SITE["tagline_" + lang] || []);
    var tagline = tg.length ? '<h1 class="tagline">' + tg.map(function (l, k) { return '<span' + (k ? ' class="hl"' : "") + ">" + esc(typo(l)) + "</span>"; }).join(" ") + "</h1>" : "";
    return header() + '<main class="home">' + tagline + '<section class="side">' +
      '<div class="pix' + (revealed ? " on" : "") + '" tabindex="0"><img class="photo" src="' + src(SITE.photo) + '" alt="' + t(SITE, "name") + '">' +
      '<canvas aria-hidden="true"></canvas>' + HAND + '</div>' +
      '<div class="about">' + [].concat(SITE["about_" + lang]).map(function (p) { return "<p>" + icons(esc(typo(p))) + "</p>"; }).join("") + "</div>" +
      '</section><div class="grid">' +
      SITE.cases.map(function (c, i) {
        var img = c.cover ? '<img src="' + src(c.cover) + '" alt="">' : "";
        return '<a class="case" href="#case-' + (i + 1) + '"><div class="tile">' + img + "</div>" +
          '<div class="caption"><h2>' + caseTitle(t(c, "title")) + '</h2><span class="year">' + esc(c.year) + "</span></div></a>";
      }).join("") + "</div></main>" + contacts();
  }
  // ---- страница кейса из блоков (sections в content.js) ----
  // текст на нужном языке; если английского нет, берется русский
  function L(o, k) { var v = o[k + "_" + lang]; return (v == null || v === "") ? o[k + "_ru"] : v; }
  // **жирный** и переносы строк внутри абзаца
  function F(x) { return arrows(esc(typo(x))).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="tl" href="$2" target="_blank" rel="noopener">$1</a>').replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*([^*\s][^*]*?)\*/g, "<em>$1</em>").replace(/\n\n/g, "\u0001").replace(/\n/g, " <br class=\"s\">").replace(/\u0001/g, "<br><br>"); }
  function items(arr) { return (arr || []).map(function (x) { return "<li>" + F(x) + "</li>"; }).join(""); }
  function fig(it) {
    var cap = L(it, "caption");
    var dim = it.h ? ' width="' + (it.w || 902) + '" height="' + it.h + '" loading="lazy" decoding="async"' : "";
    var cls = (it.phone ? " ph" : "") + (it.bleed ? " bl" : "") + (it.src_m ? " dm" : "") + (it.mw ? " mw" : "") + (it.nozoom ? " nz" : "");
    var mw = it.mw ? ";--mw:" + it.mw : "";
    var bl = it.bleed ? ";--bl:" + it.bleed[0] + ";--bt:" + it.bleed[1] + ";--bb:" + it.bleed[2] : "";
    var im = '<img' + (it.shadow ? ' class="shadow"' : "") + dim + ' src="' + src(it.src) + '" alt="">';
    if (it.src_m) im = '<picture><source media="(max-width:800px)" srcset="' + src(it.src_m) + '" width="' + it.dim_m[0] + '" height="' + it.dim_m[1] + '">' + im + "</picture>";
    return '<figure' + (cls ? ' class="' + cls.trim() + '"' : "") + ' style="--w:' + (it.w || 902) + bl + mw + '">' + (it.scroll ? '<div class="scr">' : "") + im + (it.scroll ? "</div>" : "") +
      (cap ? "<figcaption>" + F(cap) + "</figcaption>" : "") + "</figure>";
  }
  function block(b) {
    if (b.type === "hr") return '<hr class="bhr">';
    if (b.type === "text") return "<p>" + F(L(b, "text")) + "</p>";
    if (b.type === "list") return "<ul>" + items(L(b, "items")) + "</ul>";
    if (b.type === "nlist") return "<ol" + (b.plain ? ' class="plain"' : "") + (b.start ? ' start="' + Number(b.start) + '"' : "") + ">" + items(L(b, "items")) + "</ol>";
    if (b.type === "box") {
      return '<div class="box">' + (L(b, "title") ? "<p><strong>" + F(L(b, "title")) + "</strong></p>" : "") +
        (L(b, "paras") ? L(b, "paras").map(function (x) { return "<p>" + F(x) + "</p>"; }).join("") : "") +
        (L(b, "text") ? "<p>" + F(L(b, "text")) + "</p>" : "") +
        (L(b, "items") ? "<ul>" + items(L(b, "items")) + "</ul>" : "") + "</div>";
    }
    if (b.type === "h") return "<h3>" + F(L(b, "text")) + "</h3>";
    if (b.type === "img") return fig(b);
    if (b.type === "stack") return '<div class="stack' + (b.big ? " big" : "") + (b.cls ? " " + b.cls : "") + '">' + b.items.map(block).join("") + "</div>";
    if (b.type === "clip") {
      return '<div class="clip"><video src="' + esc(b.src) + '" autoplay loop muted playsinline preload="auto" disablepictureinpicture></video></div>';
    }
    if (b.type === "video") {
      return '<div class="vid"' + (b.zoom ? ' style="--z:' + Number(b.zoom) + '"' : "") + '><iframe data-vimeo src="https://player.vimeo.com/video/' + esc(b.id) + "?" + (b.hash ? "h=" + esc(b.hash) + "&amp;" : "") +
        'muted=1&amp;loop=1&amp;playsinline=1&amp;title=0&amp;byline=0&amp;portrait=0&amp;dnt=1" title="Video" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>';
    }
    if (b.type === "links") {
      return '<div class="links' + (b.items.length < 2 ? " one" : "") + '">' + b.items.map(function (m) {
        return '<a href="' + esc(m.href) + '" target="_blank" rel="noopener"><span>' + esc(typo(L(m, "pre"))) + "</span>" + (ICONS[m.icon] || "") + "<b>" + esc(L(m, "text")) + "</b></a>";
      }).join("") + "</div>";
    }
    if (b.type === "imgs") return '<div class="imgs">' + b.items.map(fig).join("") + "</div>";
    if (b.type === "metrics") {
      return '<div class="metrics">' + b.items.map(function (m) {
        var unit = L(m, "unit");
        return '<div class="metric"><b>' + arrows(esc(m["value_" + lang] || m.value)) + (unit ? "<small>" + esc(unit) + "</small>" : "") + "</b><span>" + (L(m, "label_m") ? '<i class="dk">' + F(L(m, "label")) + '</i><i class="mb">' + F(L(m, "label_m")) + "</i>" : F(L(m, "label"))) + "</span></div>";
      }).join("") + "</div>";
    }
    return "";
  }
  // кнопки внизу: «Предыдущий кейс» (кроме самого первого) и «Следующий кейс»
  function pager(i) {
    var next = (i + 1) % SITE.cases.length;
    return '<footer class="foot"><div class="pair">' + (i > 0 ? '<a class="btn ghost" href="#case-' + i + '">' + arrows(UI[lang].prev) + "</a>" : "") +
      (i < SITE.cases.length - 1 ? '<a class="btn" href="#case-' + (next + 1) + '">' + arrows(UI[lang].next) + "</a>" : "") + "</div></footer>";
  }
  // строки с метриками над первым разделом (включается флагом topmetrics: true у кейса)
  function topMetrics(c) {
    if (!c.topmetrics) return "";
    var items = [];
    c.sections.forEach(function (s) { s.blocks.forEach(function (b) { if (b.type === "metrics") items = items.concat(b.items); }); });
    if (!items.length) return "";
    return '<div class="kpis">' + block({ type: "metrics", items: items.map(function (m) { var o = {}; for (var k in m) o[k] = m[k]; if (m.top_ru) { o.label_ru = m.top_ru; o.label_en = m.top_en || m.top_ru; o.label_m_ru = o.label_m_en = ""; } return o; }) }) + "</div>";
  }
  function sectionsPage(c, i) {
    var rd = L(c, "read");
    var clock = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    return header() + '<main class="cp"><div class="cp-title' + (rd ? " hasread" : "") + '"><h1>' + t(c, "title") + '</h1><span class="year">' + esc(c.year) + "</span></div>" +
      (rd ? '<div class="read">' + clock + "<span>" + esc(rd) + "</span></div>" : "") + topMetrics(c) +
      c.sections.map(function (s) {
        return '<section class="sec' + (s.wide ? " wide" : "") + (s.nohr ? " nohr" : "") + '"><h2>' + esc(L(s, "title")) + '</h2><div class="sec-body">' + s.blocks.map(block).join("") + "</div></section>";
      }).join("") + "</main>" + pager(i);
  }
  function casePage(i) {
    var c = SITE.cases[i], u = UI[lang];
    if (c.sections) return sectionsPage(c, i);
    return header() + "<main>" +
      '<div class="head"><h1>' + t(c, "title") + "</h1><p>" + t(c, "summary") + "</p></div>" +
      ["role", "task", "solution", "result"].map(function (k) {
        return '<section class="row"><h2>' + u[k] + "</h2><p>" + t(c, k) + "</p></section>";
      }).join("") +
      '<div class="gallery">' + c.images.map(function (n) { return '<img src="' + src(n) + '" alt="">'; }).join("") +
      "</div></main>" + pager(i);
  }
  // видео Vimeo: играют, когда до них доскроллили, и ставятся на паузу, когда они уходят с экрана
  var vio = null;
  function videos() {
    if (vio) { vio.disconnect(); vio = null; }
    var list = app.querySelectorAll("iframe[data-vimeo]");
    if (!list.length || !("IntersectionObserver" in window)) return;
    if (!window.Vimeo) {
      if (!document.getElementById("vimeo-sdk")) {
        var sc = document.createElement("script");
        sc.id = "vimeo-sdk"; sc.src = "https://player.vimeo.com/api/player.js"; sc.onload = videos;
        document.head.appendChild(sc);
      }
      return;
    }
    vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var p = e.target._player || (e.target._player = new window.Vimeo.Player(e.target));
        var r = e.isIntersecting ? p.play() : p.pause();
        if (r && r.catch) r.catch(function () {});
      });
    }, { threshold: 0.5 });
    Array.prototype.forEach.call(list, function (f) { vio.observe(f); });
  }
  function render() {
    var m = route.match(/^#case-(\d+)$/);
    var i = m ? Number(m[1]) - 1 : -1;
    var isCase = !!SITE.cases[i];
    document.documentElement.classList.toggle("is-home", !isCase);
    app.innerHTML = isCase ? casePage(i) : home();
    pixelate();
    videos();
    document.querySelectorAll(".clip video").forEach(function (v) { v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {}); });
    document.documentElement.lang = lang;
    document.title = (isCase ? SITE.cases[i]["title_" + lang] + " · " : "") + SITE["name_" + lang];
  }
  app.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]");
    if (!b) return;
    lang = b.getAttribute("data-lang");
    try { localStorage.setItem("lang", lang); } catch (err) {}
    render();
  });
  // переключатель светлой и тёмной темы (выбор запоминается)
  app.addEventListener("click", function (e) {
    if (!e.target.closest("[data-theme-toggle]")) return;
    var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", cur);
    try { localStorage.setItem("theme", cur); } catch (err) {}
  });
  // переходы между страницами: работают и там, где окно просмотра не дает менять адрес
  app.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    route = a.getAttribute("href");
    try { history.pushState(null, "", route); } catch (err) {}
    render(); window.scrollTo(0, 0);
  });
  // по клику на e-mail адрес еще и копируется
  function copyText(text, done) {
    function fallback() {
      var a = document.createElement("textarea");
      a.value = text; a.style.position = "fixed"; a.style.opacity = "0";
      document.body.appendChild(a); a.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) {}
      a.remove();
      if (ok) done();
    }
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  }
  app.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="mailto:"]');
    if (!a) return;
    var label = a.querySelector("span");
    copyText(a.getAttribute("href").slice(7), function () {
      if (!a.dataset.label) a.dataset.label = label.textContent;
      label.textContent = lang === "ru" ? "скопировано" : "copied";
      clearTimeout(a.timer);
      a.timer = setTimeout(function () { label.textContent = a.dataset.label; }, 2000);
    });
  });
  /* клик по картинке на десктопе: показать на весь экран */
  var big = null;
  function closeBig() { if (big) { big.remove(); big = null; } }
  app.addEventListener("click", function (e) {
    var im = e.target.closest(".sec-body figure:not(.nz):not(.bl) img");
    if (!im || !window.matchMedia("(min-width:801px)").matches) return;
    closeBig();
    big = document.createElement("div");
    big.className = "zoom" + (im.closest(".stack.res") ? " res" : "");
    var row = im.closest(".imgs");
    var list = row ? [].slice.call(row.querySelectorAll("img")) : [im];
    big.style.setProperty("--n", list.length);
    big.innerHTML = '<button class="zoom-x" aria-label="Close"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l16 16M20 4L4 20"/></svg></button>' + list.map(function (x) { return '<img src="' + x.currentSrc + '" alt="">'; }).join("");
    big.addEventListener("click", closeBig);
    document.body.appendChild(big);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBig(); });
  window.addEventListener("popstate", function () { closeBig(); });
  /* кнопка «наверх» на страницах кейсов: появляется после половины страницы */
  var top = document.createElement("button");
  top.className = "totop"; top.type = "button"; top.setAttribute("aria-label", "Наверх / Back to top");
  top.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20V4M5 11l7-7 7 7"/></svg>';
  var goingTop = false;   /* едем наверх: обе стрелки прячем на время прокрутки */
  top.addEventListener("click", function () {
    goingTop = true; topUpdate();
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(function () { goingTop = false; topUpdate(); }, 4000);
  });
  ["wheel", "touchstart", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { if (goingTop) { goingTop = false; topUpdate(); } }, { passive: true });
  });
  document.body.appendChild(top);
  /* кнопка «вниз к результату»: появляется почти сразу, исчезает у блока «Результат» */
  var down = document.createElement("button");
  down.className = "todown"; down.type = "button"; down.setAttribute("aria-label", "К результату / To the result");
  down.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 4v16M5 13l7 7 7-7"/></svg>';
  function resultHead() {
    var hs = document.querySelectorAll(".sec h2");
    return hs.length > 1 ? hs[hs.length - 1] : null;
  }
  down.addEventListener("click", function () {
    var h = resultHead(); if (!h) return;
    var bar = document.querySelector(".bar"), off = (bar ? bar.offsetHeight : 0) + 24;
    window.scrollTo({ top: h.getBoundingClientRect().top + window.scrollY - off, behavior: "smooth" });
  });
  document.body.appendChild(down);
  var armed = true;   /* можно ли показывать стрелку вниз */
  function downUpdate(pastStart) {
    var h = /^#case-/.test(location.hash) ? resultHead() : null;
    var want = false;
    if (h) {
      var bar = document.querySelector(".bar"), off = (bar ? bar.offsetHeight : 0) + 24;
      var d = h.getBoundingClientRect().top - off;      /* сколько пикселей до слова «Результат» */
      var seen = h.getBoundingClientRect().top <= window.innerHeight - 160;  /* заголовок и первый абзац уже показались снизу */
      if (seen) armed = false;                           /* результат появился — стрелка вниз тает */
      else if (d >= window.innerHeight) armed = true;    /* ушли от него вверх на целый экран — снова можно */
      want = armed && !seen;
    }
    /* «вверх» стоит выше, пока «вниз» нужна; смена места плавная (см. transition в style.css) */
    document.body.classList.toggle("dn", want);
    down.classList.toggle("on", want && pastStart && !goingTop);
  }
  function topUpdate() {
    var d = document.documentElement, max = d.scrollHeight - window.innerHeight;
    var pastStart = max > 0 && window.scrollY > max * 0.10;   /* прокручено 10% страницы */
    downUpdate(pastStart);
    if (window.scrollY <= 1) goingTop = false;
    var show = /^#case-/.test(location.hash) && pastStart && !goingTop;
    top.classList.toggle("on", show);
    /* не заезжать на кнопки «Следующий/Предыдущий кейс»: останавливаться над ними */
    var shift = 0, bs = document.querySelectorAll(".foot .btn");
    if (show && bs.length && window.matchMedia("(max-width:800px)").matches) {
      var y = Math.min.apply(null, [].map.call(bs, function (x) { return x.getBoundingClientRect().top; }));
      /* отступ как между последним блоком кейса (например, карточкой) и кнопками */
      var last = document.querySelector(".sec:last-of-type .sec-body"); last = last && last.lastElementChild;
      var gap = last ? y - last.getBoundingClientRect().bottom : 16;
      if (!(gap > 0)) gap = 16;
      var bottomEdge = window.innerHeight - 24;
      if (y - gap < bottomEdge) shift = bottomEdge - (y - gap);
    }
    top.style.transform = shift ? "translateY(-" + shift + "px)" : "";
  }
  window.addEventListener("scroll", topUpdate, { passive: true });
  window.addEventListener("hashchange", function () { armed = true; goingTop = false; topUpdate(); setTimeout(topUpdate, 50); });
  window.addEventListener("resize", topUpdate);
  window.addEventListener("popstate", function () { route = location.hash; render(); window.scrollTo(0, 0); });
  render();
  topUpdate();
})();
