/* Site-wide text and display preferences. */
(function () {
  "use strict";

  var STORAGE_KEY = "etb-reader-preferences-v1";
  var defaults = { size: 18, font: "default", mode: "day", highVisibility: false };
  var state = load();
  var lastFocus = null;

  function load() {
    try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}")); }
    catch (error) { return Object.assign({}, defaults); }
  }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (error) {}
  }

  function apply() {
    var body = document.body;
    body.classList.add("etb-reader-customized");
    ["day", "night", "sepia", "cyan"].forEach(function (mode) { body.classList.remove("etb-reader-mode-" + mode); });
    body.classList.add("etb-reader-mode-" + state.mode);
    body.classList.toggle("etb-reader-high-visibility", Boolean(state.highVisibility));
    document.documentElement.style.setProperty("--etb-reader-size", state.size + "px");
    document.documentElement.style.setProperty("--etb-reader-line-height", state.highVisibility ? "1.9" : "1.85");
    document.documentElement.style.setProperty("--etb-reader-letter-spacing", state.highVisibility ? ".025em" : "normal");
    var fonts = {
      times: "'Times New Roman', Times, serif",
      courier: "Courier, 'Courier New', monospace",
      calibri: "Calibri, Arial, sans-serif",
      comic: "'Comic Sans MS', 'Comic Sans', cursive",
      jetbrains: "'JetBrains Mono', 'Courier New', monospace"
    };
    var font = state.highVisibility ? "Arial, Trebuchet MS, sans-serif" : (fonts[state.font] || "");
    if (font) document.documentElement.style.setProperty("--etb-reader-font", font);
    else document.documentElement.style.removeProperty("--etb-reader-font");
    document.querySelectorAll(".etb-dashboard-card iframe").forEach(function (frame) {
      function syncDashboardTheme() {
        try {
          if (frame.contentDocument && frame.contentDocument.documentElement) {
            frame.contentDocument.documentElement.classList.toggle("etb-night-dashboard", state.mode === "night");
          }
        } catch (error) {}
      }
      frame.addEventListener("load", syncDashboardTheme);
      syncDashboardTheme();
    });
  }

  function modal() {
    var overlay = document.createElement("div");
    overlay.className = "etb-reader-preferences-overlay";
    overlay.id = "etb-reader-preferences";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "etb-reader-preferences-title");
    overlay.innerHTML = [
      '<div class="etb-reader-preferences-dialog">',
      '<div class="etb-reader-preferences-header"><div class="etb-reader-preferences-heading"><span class="etb-reader-preferences-book-icon etb-reader-preferences-book-icon-custom" aria-hidden="true"></span><h2 class="etb-reader-preferences-title" id="etb-reader-preferences-title">Reader Settings</h2></div><button type="button" class="etb-reader-preferences-close" aria-label="Close reader settings">×</button></div>',
      '<div class="etb-reader-preferences-body">',
      '<section class="etb-reader-preferences-row"><div class="etb-reader-preferences-icon" aria-hidden="true">AA</div><div class="etb-reader-preferences-control"><label for="etb-reader-size">Text Size</label><div class="etb-reader-preferences-size-row"><input id="etb-reader-size" type="range" min="12" max="26" step="1" value="18" aria-label="Text size"><span class="etb-reader-preferences-size-value" id="etb-reader-size-value">18 px</span></div></div></section>',
      '<section class="etb-reader-preferences-row"><div class="etb-reader-preferences-icon etb-reader-preferences-icon-mixed" aria-hidden="true">Aa</div><div class="etb-reader-preferences-control"><label for="etb-reader-font">Font</label><select class="etb-reader-preferences-select" id="etb-reader-font"><option value="default">Default Font</option><option value="times">Times New Roman</option><option value="courier">Courier</option><option value="calibri">Calibri</option><option value="comic">Comic Sans MS</option><option value="jetbrains">JetBrains Mono</option></select></div></section>',
      '<section class="etb-reader-preferences-row"><div class="etb-reader-preferences-icon etb-reader-preferences-icon-theme" aria-hidden="true"><span></span></div><div class="etb-reader-preferences-control"><span class="etb-reader-preferences-label">Theme</span><div class="etb-reader-preferences-modes" role="group" aria-label="Reading theme"><button type="button" class="etb-reader-preferences-mode" data-mode="day" aria-label="Day theme" title="Day"><span class="etb-reader-preferences-theme-swatch"></span></button><button type="button" class="etb-reader-preferences-mode" data-mode="night" aria-label="Night theme" title="Night"><span class="etb-reader-preferences-theme-swatch"></span></button><button type="button" class="etb-reader-preferences-mode" data-mode="sepia" aria-label="Sepia theme" title="Sepia"><span class="etb-reader-preferences-theme-swatch"></span></button><button type="button" class="etb-reader-preferences-mode" data-mode="cyan" aria-label="Cyan theme" title="Cyan"><span class="etb-reader-preferences-theme-swatch"></span></button></div></div></section>',
      '<section class="etb-reader-preferences-row etb-reader-preferences-accessibility"><div class="etb-reader-preferences-icon etb-reader-preferences-icon-eye etb-reader-preferences-icon-eye-custom" aria-hidden="true">●</div><div class="etb-reader-preferences-control"><strong>High Contrast</strong><span class="etb-reader-preferences-description">Clearer text, more spacing, and stronger contrast.</span></div><label class="etb-reader-preferences-switch"><input id="etb-reader-high-visibility" type="checkbox"><span aria-hidden="true"></span></label></section>',
      '</div></div>'
    ].join("");
    document.body.appendChild(overlay);
    return overlay;
  }

  function sync(overlay) {
    overlay.querySelector("#etb-reader-size").value = state.size;
    overlay.querySelector("#etb-reader-size-value").textContent = state.size + " px";
    overlay.querySelector("#etb-reader-font").value = state.font;
    overlay.querySelector("#etb-reader-high-visibility").checked = Boolean(state.highVisibility);
    overlay.querySelectorAll("[data-mode]").forEach(function (button) {
      var selected = button.getAttribute("data-mode") === state.mode;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  function init() {
    if (!document.body || document.querySelector("#etb-reader-preferences")) return;
    apply();
    var trigger = document.querySelector(".etb-reader-preferences-trigger");
    if (!trigger) return;
    var overlay = modal();
    var closeButton = overlay.querySelector(".etb-reader-preferences-close");
    function open() { lastFocus = document.activeElement; sync(overlay); overlay.classList.add("is-open"); document.documentElement.style.overflow = "hidden"; closeButton.focus(); }
    function close() { overlay.classList.remove("is-open"); document.documentElement.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
    trigger.addEventListener("click", open);
    closeButton.addEventListener("click", close);
    overlay.addEventListener("click", function (event) { if (event.target === overlay) close(); });
    overlay.addEventListener("keydown", function (event) { if (event.key === "Escape") close(); });
    overlay.querySelector("#etb-reader-size").addEventListener("input", function (event) { state.size = Number(event.target.value); apply(); save(); sync(overlay); });
    overlay.querySelector("#etb-reader-font").addEventListener("change", function (event) { state.font = event.target.value; apply(); save(); });
    overlay.querySelector("#etb-reader-high-visibility").addEventListener("change", function (event) { state.highVisibility = event.target.checked; apply(); save(); });
    overlay.querySelectorAll("[data-mode]").forEach(function (button) { button.addEventListener("click", function () { state.mode = button.getAttribute("data-mode"); apply(); save(); sync(overlay); }); });
    sync(overlay);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
