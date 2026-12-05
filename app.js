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
  function icon(d, size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="' + d + '"/></svg>';
  }
  function header() {
    var other = lang === "ru" ? "en" : "ru";
    var file = SITE["cv_" + lang];
    return '<header class="bar"><a class="me" href="#"><img class="avatar" src="' + src(SITE.photo) + '" alt="">' + t(SITE, "name") + "</a>" +
      '<nav class="menu"><a href="' + src(file) + '" download="Zakhar-Petrov-CV-' + lang.toUpperCase() + '.pdf">CV' + icon("M8 2v9M4 7.5l4 4 4-4M3 14h10", 24) + '</a>' +
      '<button type="button" data-lang="' + other + '">' + other.toUpperCase() + "</button></nav></header>";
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
  function casePage(i) {
    var c = SITE.cases[i], u = UI[lang], next = (i + 1) % SITE.cases.length;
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
