/* Approval prototype: chapter navigation with the landing-page chapter picker. */
(function () {
  "use strict";

  var chapters = [
    { file: "introduction.html", label: "Introduction: The Wealth of Nations" },
    { file: "how-to-get-the-most-out-of-this-book.html", label: "How to Get the Most Out of This Book" },
    { file: "Chapter0.html", label: "Algebra Review" },
    { file: "Chapter1.html", label: "Thinking Like an Economist" },
    { file: "Chapter2.html", label: "Consumer Choice" },
    { file: "Chapter3.html", label: "Supply and Demand I: The Price System" },
    { file: "Chapter4.html", label: "Supply and Demand II: Shifts, Shocks, and Price Controls" },
    { file: "Chapter5.html", label: "Trade, Specialization, and Efficiency" },
    { file: "Chapter6.html", label: "Welfare Analysis" },
    { file: "Chapter7.html", label: "Intervention Distortions I: Taxes, Subsidies, and Incidence" },
    { file: "Chapter8.html", label: "Gains from Trade: The Case for International Cooperation" },
    { file: "Chapter9.html", label: "Firm Model I: Costs" },
    { file: "Chapter10.html", label: "Firm Model II: Short-Run Decisions" },
    { file: "Chapter11.html", label: "Firm Model III: Long-Run Decisions" },
    { file: "Chapter12.html", label: "Factor Markets" },
    { file: "Chapter13.html", label: "Labor Markets and Discrimination" },
    { file: "Chapter14.html", label: "Unit Capstone: The Free Market Prescription for Poverty" },
    { file: "Chapter15.html", label: "Elasticity" },
    { file: "Chapter16.html", label: "Institutions" },
    { file: "Chapter17.html", label: "Market Failures I: Externalities" },
    { file: "Chapter18.html", label: "Market Failures II: The Tragedy of the Commons" },
    { file: "Chapter19.html", label: "Market Failures III: Taxes, Subsidies, and Incentives" },
    { file: "Chapter20.html", label: "Unit Capstone: The Economics of Healthcare" },
    { file: "Chapter21.html", label: "Market Power I: Monopoly" },
    { file: "Chapter22.html", label: "Market Power II: Addressing Market Power" },
    { file: "Chapter23.html", label: "Imperfect Competition I: Monopolistic Competition" },
    { file: "Chapter24.html", label: "Imperfect Competition II: Oligopoly, Cartels, and Collusion" },
    { file: "Chapter25.html", label: "Behavioral Economics" },
    { file: "Chapter26.html", label: "The Case for (and Limits of) Markets" }
  ];

  var groups = [
    { label: "The Opening Pages", start: 0, end: 2, prefix: ["i", "ii", "iii"] },
    { label: "Unit 1 · The Case for the Market", start: 3, end: 10 },
    { label: "Unit 2 · The Logic of Competition", start: 11, end: 16 },
    { label: "Unit 3 · The Critique of the Market", start: 17, end: 22 },
    { label: "Unit 4 · When Competition Breaks Down", start: 23, end: 28 }
  ];

  function pageName(name) { return (name || "index.html").toLowerCase().replace(/\.html$/, ""); }
  var current = pageName(window.location.pathname.split("/").pop());
  var index = -1;
  chapters.forEach(function (chapter, i) {
    if (pageName(chapter.file) === current) index = i;
  });
  if (index < 0) return;

  function optionLabel(item, i) {
    if (i === 0) return "i. " + item.label;
    if (i === 1) return "ii. " + item.label;
    if (i === 2) return "iii. " + item.label;
    if (i === 3) return "1. " + item.label;
    return (i - 2) + ". " + item.label;
  }

  function makeOptions() {
    return groups.map(function (group) {
      var html = '<optgroup label="' + group.label + '">';
      for (var i = group.start; i <= group.end; i++) {
        html += '<option value="' + chapters[i].file + '">' + optionLabel(chapters[i], i) + '</option>';
      }
      return html + "</optgroup>";
    }).join("");
  }

  function makeCustomOptions() {
    return groups.map(function (group) {
      var html = '<div class="etb-nav-unit" role="presentation">' + group.label + '</div>';
      for (var i = group.start; i <= group.end; i++) {
        html += '<button type="button" class="etb-nav-option" data-value="' + chapters[i].file + '">' + optionLabel(chapters[i], i) + '</button>';
      }
      return html;
    }).join("");
  }

  function highlightSearchTerm() {
    var params = new URLSearchParams(window.location.search);
    var query = (params.get("search") || "").trim();
    var root = document.querySelector(".etb");
    if (!query || !root) return;
    var terms = query.split(/\s+/).filter(Boolean).map(function (term) { return term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); });
    if (!terms.length) return;
    var pattern = new RegExp("(" + terms.join("|") + ")", "ig");
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [], node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue.trim() || node.parentElement.closest("script,style,svg,mark")) continue;
      nodes.push(node);
    }
    var first = null;
    nodes.forEach(function (textNode) {
      if (!pattern.test(textNode.nodeValue)) { pattern.lastIndex = 0; return; }
      pattern.lastIndex = 0;
      var fragment = document.createDocumentFragment(), last = 0, match;
      while ((match = pattern.exec(textNode.nodeValue))) {
        fragment.appendChild(document.createTextNode(textNode.nodeValue.slice(last, match.index)));
        var mark = document.createElement("mark");
        mark.className = "etb-search-highlight";
        mark.textContent = match[0];
        fragment.appendChild(mark);
        if (!first) first = mark;
        last = match.index + match[0].length;
      }
      fragment.appendChild(document.createTextNode(textNode.nodeValue.slice(last)));
      textNode.parentNode.replaceChild(fragment, textNode);
    });
    if (first) window.setTimeout(function () { first.scrollIntoView({ behavior: "smooth", block: "center" }); }, 100);
  }

  function init() {
    if (!document.body || document.querySelector(".etb-nav")) return;

    var style = document.createElement("style");
    style.textContent = [
      ".etb-nav{position:fixed;left:0;right:0;bottom:0;z-index:1000;background:rgba(255,255,255,.97);border-top:1px solid #dce3ea;box-shadow:0 -1px 5px rgba(26,58,92,.12);backdrop-filter:blur(8px);font-family:Arial,sans-serif}",
      "body{padding-bottom:calc(var(--etb-nav-height,60px) + 12px)!important;scroll-padding-bottom:calc(var(--etb-nav-height,60px) + 12px)!important}",
      "body:has(.etb-nav) .etb-ap{bottom:51px}",
      ".etb-nav-inner{width:100%;max-width:740px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:nowrap;gap:8px;padding:8px 12px}",
      ".etb-nav a{display:inline-flex;align-items:center;justify-content:center;min-height:34px;padding:0 11px;border:1px solid #d6e0e8;border-radius:6px;color:#1a3a5c;background:#fff;font-size:12px;font-weight:700;text-decoration:none;white-space:nowrap}",
      ".etb-nav a:hover,.etb-nav a:focus{background:#eef4fb;border-color:#9aaebe;outline:none}",
      ".etb-nav .etb-nav-disabled{color:#aab4bd;background:#f7f9fb;border-color:#e5eaee}",
      ".etb-nav-jump{display:flex;align-items:center;gap:8px;flex:0 1 230px;min-width:0}",
      ".etb-nav-jump-label{color:#4f5f72;font-size:12px;font-weight:400;white-space:nowrap}",
      ".etb-nav-jump select{height:34px;width:230px;min-width:230px;max-width:230px;flex:0 0 230px;padding:0 8px;border:1px solid #cfd8e2;border-radius:6px;background:#fff;color:#111820;font:400 12px Arial,sans-serif}.etb-nav-jump select.placeholder{color:#1a3a5c}.etb-nav-jump select option,.etb-nav-jump select optgroup{font-family:Arial,sans-serif;font-size:12px;line-height:1.2}.etb-nav-jump select option{font-weight:400}.etb-nav-jump select optgroup{font-weight:700}",
      ".etb-nav-jump select:focus-visible{outline:3px solid #b9d0df;outline-offset:2px}",
      ".etb-nav-jump button{height:34px;min-width:42px;padding:0 9px;border:1px solid #172436;border-radius:6px;background:#1a3a5c;color:#fff;font:700 12px Arial,sans-serif;cursor:pointer}",
      ".etb-nav-jump button:hover,.etb-nav-jump button:focus-visible{background:#294e72;outline:none}",
      "@media(max-width:760px){.etb-nav-inner{justify-content:flex-start;gap:6px;padding:7px 8px;overflow-x:auto}.etb-nav a{padding:0 7px;font-size:11px}.etb-nav-jump-label{display:none}.etb-nav-jump select{height:32px;width:180px;min-width:180px;max-width:180px;font:400 11px Arial,sans-serif;padding:0 6px;background:#fff;color:#111820}.etb-nav-jump button{height:32px;min-width:38px;font-size:11px;padding:0 7px}}",
      ".etb-nav-custom{position:relative;flex:0 1 230px;min-width:0}",
      ".etb-nav-select-button{display:flex;align-items:center;justify-content:space-between;width:230px;height:34px;padding:0 8px;border:1px solid #cfd8e2;border-radius:6px;background:#fff;color:#1a3a5c;font:700 12px Arial,sans-serif;cursor:pointer;text-align:left}",
      ".etb-nav-select-button.placeholder{color:#1a3a5c}",
      ".etb-nav-select-chevron{display:block;width:0;height:0;margin-left:auto;border-left:5px solid transparent;border-right:5px solid transparent;border-top:6px solid #1a3a5c}",
      ".etb-nav-select-menu{display:none;position:absolute;left:0;bottom:calc(100% + 6px);width:230px;max-height:420px;overflow-y:auto;padding:4px 0;background:#fff;border:1px solid #cfd8e2;border-radius:6px;box-shadow:0 8px 22px rgba(26,58,92,.22);z-index:1100}",
      ".etb-nav-custom.open .etb-nav-select-menu{display:block}",
      ".etb-nav-unit{padding:7px 12px 4px;color:#1a3a5c;font:700 12px/1.2 Arial,sans-serif}",
      ".etb-nav-option{display:block;width:100%;padding:5px 12px;border:0;background:#fff;color:#1a3a5c;font:400 12px/1.2 Arial,sans-serif;text-align:left;cursor:pointer}",
      ".etb-nav-option:hover,.etb-nav-option:focus{background:#eef4fb;outline:none}",
      "@media(max-width:760px){.etb-nav-custom{flex:0 0 180px}.etb-nav-select-button{width:180px;height:32px;font-size:11px}.etb-nav-select-menu{width:180px}.etb-nav-unit{font-size:11px}.etb-nav-option{font-size:11px;padding:5px 8px}}",
      ".chapter17-search-toggle{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:5px;border:1px solid #d5e1e4;border-radius:5px;background:#fff;color:#263d4a;cursor:pointer}",
      ".chapter17-search-toggle:hover,.chapter17-search-toggle:focus-visible{background:#eef6f5;outline:3px solid #b9d0df;outline-offset:2px}",
      ".chapter17-search-icon{position:relative;display:block;width:14px;height:14px;border:2px solid currentColor;border-radius:50%;box-sizing:border-box}",
      ".chapter17-search-icon::after{content:\"\";position:absolute;width:7px;height:2px;right:-6px;bottom:-3px;background:currentColor;transform:rotate(45deg);transform-origin:left center;border-radius:2px}",
      ".etb-textbook-search-overlay{display:none;position:fixed;inset:0;z-index:11000;align-items:flex-start;justify-content:center;padding:9vh 16px 24px;background:rgba(18,26,36,.55);font-family:Arial,sans-serif}",
      ".etb-textbook-search-overlay.is-open{display:flex}",
      ".etb-textbook-search-dialog{position:relative;width:min(640px,100%);max-height:82vh;overflow:auto;padding:22px 24px 24px;border:1px solid #cbd8e2;border-radius:12px;background:#fff;color:#1a1a1a;box-shadow:0 16px 44px rgba(0,0,0,.28)}",
      ".etb-textbook-search-dialog h2{margin:0 38px 14px 0;color:#183d61;font:700 22px/1.2 Georgia,serif}",
      ".etb-textbook-search-close{position:absolute;top:12px;right:14px;border:0;background:transparent;color:#5f6d78;font-size:25px;line-height:1;cursor:pointer}",
      ".etb-textbook-search-form{display:flex;gap:8px}.etb-textbook-search-input{flex:1;min-width:0;height:38px;padding:0 11px;border:1px solid #aebdca;border-radius:6px;background:#fff;color:#17212b;font:14px Arial,sans-serif}.etb-textbook-search-submit{height:38px;padding:0 15px;border:1px solid #1a3a5c;border-radius:6px;background:#1a3a5c;color:#fff;font:700 13px Arial,sans-serif;cursor:pointer}",
      ".etb-textbook-search-status{margin:12px 0 8px;color:#687b88;font-size:12px}.etb-textbook-search-results{display:grid;gap:8px}.etb-textbook-search-result{display:block;padding:10px 12px;border:1px solid #d5e1e8;border-radius:7px;background:#f8fafb;color:#1a3a5c;text-decoration:none}.etb-textbook-search-result:hover{background:#eef5f8;border-color:#9eb8c8}.etb-textbook-search-result strong{display:block;margin-bottom:4px;font-size:14px}.etb-textbook-search-result span{display:block;color:#5e707c;font-size:12px;line-height:1.45}.etb-textbook-search-result mark{background:#ffe79a;color:inherit;border-radius:2px;padding:0 1px}",
      "body.etb-reader-mode-night .chapter17-search-toggle{background:#303641;border-color:#667789;color:#f3f5f7}",
      "body.etb-reader-mode-night .chapter17-search-toggle:hover{background:#3d4a5a}",
      "body.etb-reader-mode-night .etb-textbook-search-dialog{background:#252b34;color:#f3f5f7;border-color:#596675}",
      "body.etb-reader-mode-night .etb-textbook-search-dialog h2{color:#f3f5f7}",
      "body.etb-reader-mode-night .etb-textbook-search-close{color:#d7e1ea}",
      "body.etb-reader-mode-night .etb-textbook-search-input{background:#303641;color:#f3f5f7;border-color:#667789}",
      "body.etb-reader-mode-night .etb-textbook-search-status{color:#c8d1da}",
      "body.etb-reader-mode-night .etb-textbook-search-result{background:#303641;color:#f3f5f7;border-color:#596675}",
      "body.etb-reader-mode-night .etb-textbook-search-result span{color:#c8d1da}",
      "body.etb-reader-mode-night .etb-textbook-search-result:hover{background:#3d4a5a}"
    ].join("");
    document.head.appendChild(style);

    // Reader Preferences is loaded once from the shared navigation so the
    // same controls and saved settings work on every textbook page.
    if (!document.querySelector('link[data-etb-reader-preferences]')) {
      var preferencesStyles = document.createElement("link");
      preferencesStyles.rel = "stylesheet";
      preferencesStyles.href = "assets/reader-preferences.css?v=reader-preferences-20";
      preferencesStyles.setAttribute("data-etb-reader-preferences", "true");
      document.head.appendChild(preferencesStyles);
    }

    var previous = index > 0
      ? '<a href="' + chapters[index - 1].file + '" aria-label="Go to ' + chapters[index - 1].label + '">← Previous</a>'
      : '<span class="etb-nav etb-nav-disabled" aria-disabled="true">← Previous</span>';
    var next = index < chapters.length - 1
      ? '<a href="' + chapters[index + 1].file + '" aria-label="Go to ' + chapters[index + 1].label + '">Next →</a>'
      : '<span class="etb-nav-disabled" aria-disabled="true">Next →</span>';

    var nav = document.createElement("nav");
    nav.className = "etb-nav";
    nav.setAttribute("aria-label", "Textbook chapter navigation");
    nav.innerHTML = '<div class="etb-nav-inner">' + previous +
      '<div class="etb-nav-custom" aria-label="Jump to a chapter">' +
      '<button type="button" class="etb-nav-select-button placeholder" aria-expanded="false" aria-controls="etb-nav-menu">Jump to a Chapter <span class="etb-nav-select-chevron" aria-hidden="true"></span></button>' +
      '<div id="etb-nav-menu" class="etb-nav-select-menu" role="menu">' + makeCustomOptions() + '</div>' +
      '</div>' +
      '<button type="button" class="etb-reader-preferences-trigger" aria-label="Reader Preferences" title="Reader Preferences" aria-haspopup="dialog" aria-controls="etb-reader-preferences">Aa</button>' +
      next + '</div>';

    function openSearch() {
      var overlay = document.querySelector("#etb-textbook-search");
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "etb-textbook-search";
        overlay.className = "etb-textbook-search-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-labelledby", "etb-textbook-search-title");
        overlay.innerHTML = '<div class="etb-textbook-search-dialog"><button type="button" class="etb-textbook-search-close" aria-label="Close textbook search">×</button><h2 id="etb-textbook-search-title">Search the textbook</h2><form class="etb-textbook-search-form"><input class="etb-textbook-search-input" type="search" placeholder="Search by keyword" aria-label="Search the textbook"><button class="etb-textbook-search-submit" type="submit">Search</button></form><div class="etb-textbook-search-status" aria-live="polite">Search all textbook chapters.</div><div class="etb-textbook-search-results"></div></div>';
        document.body.appendChild(overlay);
        var form = overlay.querySelector(".etb-textbook-search-form");
        var input = overlay.querySelector(".etb-textbook-search-input");
        var results = overlay.querySelector(".etb-textbook-search-results");
        var status = overlay.querySelector(".etb-textbook-search-status");
        function escapeHTML(value) { return value.replace(/[&<>\"]/g, function (ch) { return { "&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;" }[ch]; }); }
        function highlightSnippet(text, query) {
          var safe = escapeHTML(text);
          return safe.replace(new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig"), function (match) { return "<mark>" + match + "</mark>"; });
        }
        function searchAll(query) {
          var clean = query.trim();
          if (!clean) { status.textContent = "Search all textbook chapters."; results.innerHTML = ""; return; }
          status.textContent = "Searching the textbook…";
          Promise.all(chapters.map(function (chapter) {
            return fetch(chapter.file).then(function (response) { return response.ok ? response.text() : ""; }).then(function (html) {
              var doc = new DOMParser().parseFromString(html, "text/html");
              var root = doc.querySelector(".etb") || doc.body;
              root.querySelectorAll("script,style,noscript").forEach(function (node) { node.remove(); });
              return { chapter: chapter, text: (root.textContent || "").replace(/\s+/g, " ").trim() };
            }).catch(function () { return { chapter: chapter, text: "" }; });
          })).then(function (items) {
            var terms = clean.toLowerCase().split(/\s+/).filter(Boolean);
            var matches = items.filter(function (item) { var lower = item.text.toLowerCase(); return terms.every(function (term) { return lower.indexOf(term) >= 0; }); }).slice(0, 20);
            status.textContent = matches.length + " result" + (matches.length === 1 ? "" : "s") + " found.";
            results.innerHTML = matches.map(function (item) {
              var lower = item.text.toLowerCase(), at = lower.indexOf(terms[0]), start = Math.max(0, at - 90), snippet = item.text.slice(start, start + 220);
              return '<a class="etb-textbook-search-result" href="' + item.chapter.file + "?search=" + encodeURIComponent(clean) + '"><strong>' + escapeHTML(item.chapter.label) + '</strong><span>' + highlightSnippet(snippet, clean) + '</span></a>';
            }).join("") || '<div class="etb-textbook-search-status">No matching chapters found.</div>';
          });
        }
        form.addEventListener("submit", function (event) { event.preventDefault(); searchAll(input.value); });
        overlay.querySelector(".etb-textbook-search-close").addEventListener("click", function () { overlay.classList.remove("is-open"); });
        overlay.addEventListener("click", function (event) { if (event.target === overlay) overlay.classList.remove("is-open"); });
        overlay.addEventListener("keydown", function (event) { if (event.key === "Escape") overlay.classList.remove("is-open"); });
      }
      overlay.classList.add("is-open");
      overlay.querySelector(".etb-textbook-search-input").focus();
    }

    var topNav = document.querySelector(".chapter17-topbar nav");
    if (topNav && !topNav.querySelector(".chapter17-search-toggle")) {
      var searchButton = document.createElement("button");
      searchButton.type = "button";
      searchButton.className = "chapter17-search-toggle";
      searchButton.setAttribute("aria-label", "Search textbook");
      searchButton.title = "Search textbook";
      searchButton.innerHTML = '<span class="chapter17-search-icon" aria-hidden="true"></span>';
      searchButton.addEventListener("click", openSearch);
      topNav.appendChild(searchButton);
    }
    var picker = nav.querySelector(".etb-nav-custom");
    var trigger = nav.querySelector(".etb-nav-select-button");
    var menu = nav.querySelector(".etb-nav-select-menu");
    function setMenu(open) {
      picker.classList.toggle("open", open);
      trigger.classList.toggle("open", open);
      trigger.setAttribute("aria-expanded", String(open));
    }
    trigger.addEventListener("click", function (event) {
      event.stopPropagation();
      setMenu(!picker.classList.contains("open"));
    });
    menu.querySelectorAll(".etb-nav-option").forEach(function (option) {
      option.addEventListener("click", function () {
        window.location.href = option.getAttribute("data-value");
      });
    });
    document.addEventListener("click", function () { setMenu(false); });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });
    function reserveNavSpace() {
      var height = Math.ceil(nav.getBoundingClientRect().height || 60);
      document.documentElement.style.setProperty("--etb-nav-height", height + "px");
      document.body.style.paddingBottom = (height + 12) + "px";
    }

    document.body.insertBefore(nav, document.body.firstChild);
    reserveNavSpace();
    if (window.ResizeObserver) {
      new ResizeObserver(reserveNavSpace).observe(nav);
    }
    window.addEventListener("resize", reserveNavSpace);

    /* Chapter 17 opening image: shared by Textbook and Focus views. */
    function addChapter17HookArt() {
      var titleCard = document.querySelector(".etb-title-card");
      var hook = document.querySelector(".etb-hook");
      var typesSection = document.querySelector(".etb-ext-matrices");
      if (!titleCard || !hook || !typesSection || document.querySelector(".ch17-commons-hero")) return;

      var figure = document.createElement("figure");
      figure.className = "ch17-commons-hero";
      figure.setAttribute("aria-labelledby", "ch17-commons-caption");
      figure.innerHTML = '<img src="assets/chapter17-commons-hook.jpg" alt="A frustrated fisherman holding an empty hook while many boats crowd a lake"><figcaption id="ch17-commons-caption"><strong>Everyone brought a hook. Nobody brought more fish.</strong> The tragedy of the commons begins when private incentives overwhelm shared responsibility.</figcaption>';
      titleCard.insertAdjacentElement("afterend", figure);

      var startY = 0;
      var dropY = 0;
      var fadeStartY = 0;
      var floating = false;
      var floatingCard = null;
      function measure() {
        var typesY = typesSection.getBoundingClientRect().top + window.scrollY;
        var navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--etb-nav-height")) || 60;
        var figureHeight = figure.getBoundingClientRect().height || 420;
        startY = figure.getBoundingClientRect().top + window.scrollY - navHeight - 12;
        dropY = typesY - figureHeight - navHeight - 24;
        fadeStartY = dropY - Math.max(220, figureHeight * .55);
      }
      function syncFloatingPosition(navHeight) {
        if (!floatingCard) return;
        var rect = figure.getBoundingClientRect();
        floatingCard.style.setProperty("--ch17-floating-left", Math.round(rect.left) + "px");
        floatingCard.style.setProperty("--ch17-floating-width", Math.round(rect.width) + "px");
        floatingCard.style.setProperty("--ch17-floating-top", navHeight + "px");
      }
      function beginFloating(navHeight) {
        if (floating) return;
        floatingCard = figure.cloneNode(true);
        floatingCard.removeAttribute("aria-labelledby");
        floatingCard.querySelectorAll("[id]").forEach(function (node) { node.removeAttribute("id"); });
        floatingCard.classList.remove("is-ended", "is-source-hidden");
        floatingCard.classList.add("is-floating");
        floatingCard.setAttribute("aria-hidden", "true");
        document.body.appendChild(floatingCard);
        figure.classList.add("is-source-hidden");
        floating = true;
        syncFloatingPosition(navHeight);
      }
      function endFloating() {
        if (!floating) return;
        if (floatingCard) {
          floatingCard.remove();
          floatingCard = null;
        }
        figure.classList.remove("is-source-hidden");
        figure.classList.add("is-ended");
        floating = false;
      }
      function update() {
        var navHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--etb-nav-height")) || 60;
        var scrollY = window.scrollY || window.pageYOffset || 0;
        var fadeProgress = Math.max(0, Math.min(1, (scrollY - fadeStartY) / Math.max(1, dropY - fadeStartY)));
        if (floatingCard) floatingCard.style.setProperty("--ch17-hook-progress", fadeProgress.toFixed(3));

        if (!floating && scrollY >= startY && scrollY < dropY) {
          figure.classList.remove("is-ended");
          beginFloating(navHeight);
        }

        if (floating && scrollY >= dropY) {
          endFloating();
        }
        if (!floating && scrollY < startY) {
          figure.classList.remove("is-ended");
        }
        syncFloatingPosition(navHeight);
      }
      measure();
      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", function () { measure(); update(); });
    }
    addChapter17HookArt();

    var preferencesScript = document.createElement("script");
    preferencesScript.src = "assets/reader-preferences.js?v=reader-preferences-24";
    preferencesScript.defer = true;
    preferencesScript.setAttribute("data-etb-reader-preferences", "true");
    document.body.appendChild(preferencesScript);
    highlightSearchTerm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
