// Этот файл редактировать не нужно.
(function () {
  var lang = "ru";
  try { lang = localStorage.getItem("lang") === "en" ? "en" : "ru"; } catch (e) {}
  var app = document.getElementById("app");
  var route = location.hash;
  var UI = {
    ru: { open: "Смотреть кейс", back: "← Все кейсы", role: "Роль", task: "Задача", solution: "Решение", result: "Результат", next: "Следующий кейс →" },
    en: { open: "View case", back: "← All cases", role: "Role", task: "Challenge", solution: "Solution", result: "Result", next: "Next case →" }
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
  function arrows(h) { return h.replace(/[\u2192\u27F6]/g, ARROW); }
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
  function F(x) { return arrows(esc(typo(x))).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n\n/g, "\u0001").replace(/\n/g, " <br class=\"s\">").replace(/\u0001/g, "<br><br>"); }
  function items(arr) { return (arr || []).map(function (x) { return "<li>" + F(x) + "</li>"; }).join(""); }
  function fig(it) {
    var cap = L(it, "caption");
    return '<figure style="--w:' + (it.w || 902) + '">' + (it.scroll ? '<div class="scr">' : "") + '<img' + (it.shadow ? ' class="shadow"' : "") + ' src="' + src(it.src) + '" alt="">' + (it.scroll ? "</div>" : "") +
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
    if (b.type === "imgs") return '<div class="imgs">' + b.items.map(fig).join("") + "</div>";
    if (b.type === "metrics") {
      return '<div class="metrics">' + b.items.map(function (m) {
        var unit = L(m, "unit");
        return '<div class="metric"><b>' + arrows(esc(m["value_" + lang] || m.value)) + (unit ? "<small>" + esc(unit) + "</small>" : "") + "</b><span>" + F(L(m, "label")) + "</span></div>";
      }).join("") + "</div>";
    }
    return "";
  }
  function sectionsPage(c, next) {
    return header() + '<main class="cp"><div class="cp-title"><h1>' + t(c, "title") + '</h1><span class="year">' + esc(c.year) + "</span></div>" +
      c.sections.map(function (s) {
        return '<section class="sec"><h2>' + esc(L(s, "title")) + '</h2><div class="sec-body">' + s.blocks.map(block).join("") + "</div></section>";
      }).join("") + '</main><footer class="foot"><a class="btn" href="#case-' + (next + 1) + '">' + UI[lang].next + "</a></footer>";
  }
  function casePage(i) {
    var c = SITE.cases[i], u = UI[lang], next = (i + 1) % SITE.cases.length;
    if (c.sections) return sectionsPage(c, next);
    return header() + "<main>" +
      '<div class="head"><h1>' + t(c, "title") + "</h1><p>" + t(c, "summary") + "</p></div>" +
      ["role", "task", "solution", "result"].map(function (k) {
        return '<section class="row"><h2>' + u[k] + "</h2><p>" + t(c, k) + "</p></section>";
      }).join("") +
      '<div class="gallery">' + c.images.map(function (n) { return '<img src="' + src(n) + '" alt="">'; }).join("") +
      '</div></main><footer class="foot"><a class="btn" href="#case-' + (next + 1) + '">' + u.next + "</a></footer>";
  }
  function render() {
    var m = route.match(/^#case-(\d+)$/);
    var i = m ? Number(m[1]) - 1 : -1;
    var isCase = !!SITE.cases[i];
    app.innerHTML = isCase ? casePage(i) : home();
    pixelate();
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
