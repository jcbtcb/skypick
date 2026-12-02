/* SkyPick — small progressive-enhancement layer. No dependencies. */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var products = cfg.products || {};
  var affiliate = cfg.affiliate === true;

  /* ---- product links ---------------------------------------------------- */

  function applyLinks() {
    var nodes = document.querySelectorAll("[data-product]");
    Array.prototype.forEach.call(nodes, function (el) {
      var product = products[el.getAttribute("data-product")];
      if (!product || !product.url) return;

      el.setAttribute("href", product.url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", affiliate ? "sponsored nofollow noopener" : "noopener");

      if (product.name) {
        var label = (el.textContent || "Check price").replace(/\s+/g, " ").trim();
        el.setAttribute("aria-label", label + " — " + product.name + " (opens in a new tab)");
      }
    });
  }

  /* ---- disclosure ------------------------------------------------------- */

  function applyDisclosure() {
    var text = affiliate
      ? "Product links on this page are affiliate links. If you buy through them, we may earn a commission at no extra cost to you."
      : "Product links on this page go to the manufacturer's official product pages. This site is independent and is not sponsored by DJI.";

    var nodes = document.querySelectorAll("[data-disclosure]");
    Array.prototype.forEach.call(nodes, function (el) {
      el.textContent = text;
    });
  }

  /* ---- dates ------------------------------------------------------------ */

  function applyDates() {
    if (!cfg.updated) return;
    var nodes = document.querySelectorAll("[data-updated]");
    Array.prototype.forEach.call(nodes, function (el) {
      el.textContent = cfg.updated;
    });
  }

  /* ---- FAQ: only one open at a time ------------------------------------- */

  function setupFaq() {
    var items = document.querySelectorAll(".faq details");
    Array.prototype.forEach.call(items, function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) return;
        Array.prototype.forEach.call(items, function (other) {
          if (other !== item) other.open = false;
        });
      });
    });
  }

  /* ---- sticky mobile price bar ------------------------------------------ */

  function setupMobileBar() {
    var bar = document.getElementById("mobileBar");
    var hero = document.querySelector(".hero");
    var final = document.querySelector(".final");
    if (!bar || !hero) return;

    var ticking = false;

    function update() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var pastHero = y > hero.offsetHeight * 0.9;
      var beforeFinal = true;

      if (final) {
        var finalTop = final.getBoundingClientRect().top + y;
        beforeFinal = y + window.innerHeight < finalTop + 40;
      }

      bar.hidden = !(pastHero && beforeFinal);
      ticking = false;
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
  }

  function init() {
    applyLinks();
    applyDisclosure();
    applyDates();
    setupFaq();
    setupMobileBar();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
