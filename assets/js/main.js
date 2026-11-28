(function () {
  "use strict";

  var ME = "Ufaq Khan";
  var PUBS = window.PUBS || [];
  var NEWS = window.NEWS || [];
  var SITE = window.SITE || {};
  var NEWS_VISIBLE = 6;

  var $ = function (s, r) { return (r || document).querySelector(s); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------------------------------------------------------- site facts */
  if (SITE.scholar) {
    $("#factCites").textContent = SITE.scholar.citations;
    $("#factH").textContent = SITE.scholar.hindex;
    $("#factAsOf").textContent = "(Scholar, " + SITE.scholar.asOf + ")";
  }
  if (SITE.updated) $("#updated").textContent = SITE.updated;

  /* ---------------------------------------------------------------- news */
  (function renderNews() {
    var list = $("#newsList");
    var more = $("#newsMore");
    list.innerHTML = NEWS.map(function (n, i) {
      var extra = i >= NEWS_VISIBLE;
      return '<li class="news__item' + (extra ? " is-extra" : "") + '"' + (extra ? " hidden" : "") + ">" +
        '<time class="news__date">' + esc(n.date) + "</time>" +
        '<div class="news__body">' + n.html + "</div></li>";
    }).join("");
    if (NEWS.length > NEWS_VISIBLE) {
      more.hidden = false;
      more.addEventListener("click", function () {
        var extras = list.querySelectorAll(".is-extra");
        var opening = extras[0] && extras[0].hidden;
        extras.forEach(function (el) { el.hidden = !opening; });
        more.textContent = opening ? "Show less" : "Show earlier news";
      });
    }
  })();

  /* -------------------------------------------------------- publications */
  function authorsHTML(list) {
    return list.map(function (a) {
      var star = /\*$/.test(a);
      var name = a.replace(/\*$/, "");
      var inner = esc(name) + (star ? "<sup>*</sup>" : "");
      return name === ME ? '<span class="me">' + inner + "</span>" : inner;
    }).join(", ");
  }

  var LINK_LABELS = [
    ["paper", "Paper"], ["arxiv", "arXiv"], ["page", "Venue page"], ["project", "Project"],
    ["code", "Code"], ["demo", "Demo"], ["press", "Press"]
  ];

  function linksHTML(p) {
    var l = p.links || {};
    var out = LINK_LABELS.filter(function (k) { return l[k[0]]; }).map(function (k) {
      return '<a class="plink" href="' + esc(l[k[0]]) + '">' + k[1] + "</a>";
    });
    out.push('<button class="plink plink--btn" type="button" data-bib="' + esc(p.id) + '">BibTeX</button>');
    return '<div class="plinks">' + out.join("") + "</div>";
  }

  function venueBadge(p) {
    return '<span class="badge' + (p.type === "preprint" ? " badge--pre" : "") + '">' + esc(p.venue) + "</span>";
  }

  function awardBadge(p) {
    return p.award ? '<span class="badge badge--award"><svg class="i"><use href="#i-award"/></svg>' + esc(p.award) + "</span>" : "";
  }

  function thumbHTML(p) {
    if (p.thumb) return '<img src="assets/thumbs/' + esc(p.thumb) + '" alt="" loading="lazy" decoding="async">';
    return '<div class="tile" aria-hidden="true"><span class="tile__venue">' + esc(p.venue) +
      '</span><span class="tile__name">' + esc(p.tile || p.venue) + "</span></div>";
  }

  var tileN = 0;
  $("#selectedList").innerHTML = PUBS.filter(function (p) { return p.featured; }).map(function (p) {
    var tone = p.thumb ? "" : " tone-" + (tileN++ % 3);
    return '<article class="spub" id="pub-' + esc(p.id) + '">' +
      '<div class="spub__media' + tone + '">' + thumbHTML(p) + "</div>" +
      '<div class="spub__body">' +
        '<div class="spub__meta">' + venueBadge(p) + awardBadge(p) + "</div>" +
        '<h3 class="spub__title">' + esc(p.title) + "</h3>" +
        '<p class="authors">' + authorsHTML(p.authors) + "</p>" +
        (p.tldr ? '<p class="tldr">' + esc(p.tldr) + "</p>" : "") +
        linksHTML(p) +
      "</div></article>";
  }).join("");

  $("#moreList").innerHTML = PUBS.filter(function (p) { return !p.featured; }).map(function (p) {
    var links = linksHTML(p);
    return '<li class="lpub" id="pub-' + esc(p.id) + '">' +
      '<div class="lpub__venue">' + venueBadge(p) + "</div>" +
      '<div class="lpub__body">' +
        '<p class="lpub__title">' + esc(p.title) + (p.award ? " " + awardBadge(p) : "") + "</p>" +
        '<p class="authors">' + authorsHTML(p.authors) + "</p>" +
        '<div class="lpub__foot">' +
          (p.venueFull ? '<span class="venuefull">' + esc(p.venueFull) + "</span>" : "") + links +
        "</div>" +
      "</div></li>";
  }).join("");

  /* BibTeX (generated from data) */
  function bibtex(p) {
    var kind = p.type === "journal" ? "article" : (p.type === "preprint" ? "misc" : "inproceedings");
    var elided = p.authors.some(function (a) { return a.indexOf("…") >= 0; });
    var authors = p.authors.filter(function (a) { return a.indexOf("…") < 0; })
      .map(function (a) { return a.replace(/\*$/, ""); }).join(" and ") + (elided ? " and others" : "");
    var lines = ["@" + kind + "{" + p.id + ",", "  title = {" + p.title + "},", "  author = {" + authors + "},"];
    if (kind === "article") lines.push("  journal = {" + (p.venueFull || p.venue) + "},");
    else if (kind === "inproceedings") lines.push("  booktitle = {" + (p.venueFull || p.venue) + "},");
    lines.push("  year = {" + p.year + "}", "}");
    return lines.join("\n");
  }

  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 1800);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (err) {}
    document.body.removeChild(ta);
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-bib]");
    if (b) {
      var p = PUBS.filter(function (x) { return x.id === b.getAttribute("data-bib"); })[0];
      if (!p) return;
      var text = bibtex(p);
      var done = function () { toast("BibTeX copied to clipboard"); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      } else { fallbackCopy(text); done(); }
      return;
    }
    /* Research-theme links: scroll to the paper and flash it */
    var a = e.target.closest('a[href^="#pub-"]');
    if (a) {
      var el = document.getElementById(a.getAttribute("href").slice(1));
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
      }
    }
  });

  /* --------------------------------------------------------------- theme */
  var root = document.documentElement;
  function currentTheme() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  $("#themeToggle").addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ---------------------------------------------------------- mobile nav */
  var nav = $("#nav"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) { nav.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  /* ------------------------------------------------- active section in nav */
  if ("IntersectionObserver" in window) {
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.toggle("is-active", k === en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
