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
    figma: '<svg class="ico" viewBox="0 0 38 57" fill="currentColor" aria-hidden="true"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>',
    behance: '<svg class="ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 4.5c.7 0 1.34.06 1.92.19.58.13 1.07.33 1.49.61.41.28.73.65.96 1.12.22.47.34 1.05.34 1.73 0 .74-.17 1.36-.51 1.86-.34.5-.84.9-1.5 1.22.9.26 1.58.72 2.02 1.37.45.66.67 1.45.67 2.36 0 .75-.14 1.39-.42 1.93-.28.55-.67 1-1.16 1.35-.48.35-1.05.6-1.67.77-.61.16-1.25.25-1.91.25H0V4.5h6.94zm-.4 5.6c.57 0 1.04-.14 1.4-.41.36-.27.54-.71.54-1.32 0-.34-.06-.62-.18-.84a1.3 1.3 0 0 0-.5-.52 2 2 0 0 0-.73-.26 4.3 4.3 0 0 0-.86-.08H3.1v3.43h3.44zm.2 5.9c.32 0 .62-.03.9-.1.28-.07.53-.18.74-.33.21-.15.38-.36.5-.62.13-.26.19-.59.19-.98 0-.78-.22-1.33-.66-1.67-.44-.33-1.02-.5-1.75-.5H3.1V16h3.64zM16.94 16.66c.44.43 1.07.64 1.9.64.6 0 1.1-.15 1.53-.45.42-.29.68-.6.78-.94h2.59c-.4 1.28-1.05 2.2-1.9 2.75-.85.55-1.88.83-3.08.83-.84 0-1.58-.13-2.27-.4-.67-.27-1.24-.65-1.72-1.14-.46-.5-.82-1.1-1.08-1.8-.25-.7-.38-1.48-.38-2.34 0-.82.13-1.58.4-2.27.27-.69.63-1.29 1.12-1.79.48-.5 1.04-.9 1.71-1.17a5.6 5.6 0 0 1 2.2-.42c.9 0 1.69.17 2.36.51.67.34 1.22.8 1.66 1.38.44.58.75 1.25.95 2 .19.75.25 1.54.19 2.37h-7.7c.04.86.28 1.64.7 2.07zm3.34-5.65c-.35-.38-.89-.59-1.58-.59-.45 0-.82.08-1.12.23-.3.15-.54.35-.72.59-.18.23-.31.48-.38.75-.07.27-.12.5-.14.72h4.7c-.07-.8-.32-1.4-.76-1.7zM15.4 5.3h6.15v1.5H15.4z"/></svg>'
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
  function home() {
    return header() + '<main class="home"><section class="side">' +
      '<div class="pix' + (revealed ? " on" : "") + '" tabindex="0"><img class="photo" src="' + src(SITE.photo) + '" alt="' + t(SITE, "name") + '">' +
      '<canvas aria-hidden="true"></canvas></div>' +
      '<div class="about">' + [].concat(SITE["about_" + lang]).map(function (p) { return "<p>" + esc(typo(p)) + "</p>"; }).join("") + "</div>" +
      '</section><div class="grid">' +
      SITE.cases.map(function (c, i) {
        var img = c.cover ? '<img src="' + src(c.cover) + '" alt="">' : "";
        return '<a class="case" href="#case-' + (i + 1) + '"><div class="tile">' + img + "</div>" +
          '<div class="caption"><h2>' + t(c, "title") + '</h2><span class="year">' + esc(c.year) + "</span></div></a>";
      }).join("") + "</div></main>" + contacts();
  }
  // ---- страница кейса из блоков (sections в content.js) ----
  // текст на нужном языке; если английского нет, берется русский
  function L(o, k) { var v = o[k + "_" + lang]; return (v == null || v === "") ? o[k + "_ru"] : v; }
  // **жирный** и переносы строк внутри абзаца
  function F(x) { return arrows(esc(typo(x))).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="tl" href="$2" target="_blank" rel="noopener">$1</a>').replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n\n/g, "\u0001").replace(/\n/g, " <br class=\"s\">").replace(/\u0001/g, "<br><br>"); }
  function items(arr) { return (arr || []).map(function (x) { return "<li>" + F(x) + "</li>"; }).join(""); }
  function fig(it) {
    var cap = L(it, "caption");
    var dim = it.h ? ' width="' + (it.w || 902) + '" height="' + it.h + '" loading="lazy" decoding="async"' : "";
    return '<figure style="--w:' + (it.w || 902) + '">' + (it.scroll ? '<div class="scr">' : "") + '<img' + (it.shadow ? ' class="shadow"' : "") + dim + ' src="' + src(it.src) + '" alt="">' + (it.scroll ? "</div>" : "") +
      (cap ? "<figcaption>" + F(cap) + "</figcaption>" : "") + "</figure>";
  }
  function block(b) {
    if (b.type === "text") return "<p>" + F(L(b, "text")) + "</p>";
    if (b.type === "list") return "<ul>" + items(L(b, "items")) + "</ul>";
    if (b.type === "nlist") return "<ol>" + items(L(b, "items")) + "</ol>";
    if (b.type === "box") {
      return '<div class="box"><p><strong>' + F(L(b, "title")) + "</strong></p>" +
        (L(b, "text") ? "<p>" + F(L(b, "text")) + "</p>" : "") +
        (L(b, "items") ? "<ul>" + items(L(b, "items")) + "</ul>" : "") + "</div>";
    }
    if (b.type === "img") return fig(b);
    if (b.type === "stack") return '<div class="stack">' + b.items.map(block).join("") + "</div>";
    if (b.type === "video") {
      return '<div class="vid"><iframe data-vimeo src="https://player.vimeo.com/video/' + esc(b.id) + "?" + (b.hash ? "h=" + esc(b.hash) + "&amp;" : "") +
        'muted=1&amp;loop=1&amp;playsinline=1&amp;title=0&amp;byline=0&amp;portrait=0&amp;dnt=1" title="Video" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>';
    }
    if (b.type === "links") {
      return '<div class="links">' + b.items.map(function (m) {
        return '<a href="' + esc(m.href) + '" target="_blank" rel="noopener"><span>' + esc(typo(L(m, "pre"))) + "</span>" + (ICONS[m.icon] || "") + "<b>" + esc(L(m, "text")) + "</b></a>";
      }).join("") + "</div>";
    }
    if (b.type === "imgs") return '<div class="imgs">' + b.items.map(fig).join("") + "</div>";
    if (b.type === "metrics") {
      return '<div class="metrics">' + b.items.map(function (m) {
        var unit = L(m, "unit");
        return '<div class="metric"><b>' + arrows(esc(m["value_" + lang] || m.value)) + (unit ? "<small>" + esc(unit) + "</small>" : "") + "</b><span>" + F(L(m, "label")) + "</span></div>";
      }).join("") + "</div>";
    }
    return "";
  }
  // кнопки внизу: «Предыдущий кейс» (кроме самого первого) и «Следующий кейс»
  function pager(i) {
    var next = (i + 1) % SITE.cases.length;
    return '<footer class="foot">' + (i > 0 ? '<a class="btn ghost" href="#case-' + i + '">' + arrows(UI[lang].prev) + "</a>" : "") +
      '<a class="btn" href="#case-' + (next + 1) + '">' + arrows(UI[lang].next) + "</a></footer>";
  }
  function sectionsPage(c, i) {
    return header() + '<main class="cp"><div class="cp-title"><h1>' + t(c, "title") + '</h1><span class="year">' + esc(c.year) + "</span></div>" +
      c.sections.map(function (s) {
        return '<section class="sec' + (s.wide ? " wide" : "") + '"><h2>' + esc(L(s, "title")) + '</h2><div class="sec-body">' + s.blocks.map(block).join("") + "</div></section>";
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
    app.innerHTML = isCase ? casePage(i) : home();
    pixelate();
    videos();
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
  window.addEventListener("popstate", function () { route = location.hash; render(); window.scrollTo(0, 0); });
  render();
})();
