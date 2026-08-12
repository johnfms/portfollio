(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Reveal sections on scroll ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- Signal rail: pulse position + active node ---- */
  var pulse = document.getElementById("railPulse");
  var nodes = document.querySelectorAll(".rail__node");
  var sections = Array.prototype.map.call(nodes, function (n) {
    return document.querySelector(n.getAttribute("href"));
  });

  function updateRail() {
    if (!pulse) return;

    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop;
    var scrollHeight = doc.scrollHeight - window.innerHeight;
    var progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

    var track = document.querySelector(".rail__line");
    if (track) {
      var trackRect = track.getBoundingClientRect();
      var railRect = document.querySelector(".rail").getBoundingClientRect();
      var top = trackRect.top - railRect.top;
      var height = trackRect.height;
      pulse.style.top = (top + progress * height) + "px";
    }

    var activeIndex = 0;
    var mid = window.innerHeight * 0.4;
    sections.forEach(function (sec, i) {
      if (!sec) return;
      var rect = sec.getBoundingClientRect();
      if (rect.top <= mid) activeIndex = i;
    });

    nodes.forEach(function (n, i) {
      n.classList.toggle("is-active", i === activeIndex);
    });
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateRail();
        ticking = false;
      });
      ticking = true;
    }
  });
  window.addEventListener("resize", updateRail);
  window.addEventListener("load", updateRail);
  updateRail();
})();
