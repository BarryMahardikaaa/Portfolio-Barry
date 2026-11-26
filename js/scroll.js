/* =========================================================
   SCROLL ANIMATIONS
   1. progress bar at the top + navbar shadow
   2. hero parallax (photo drifts slower than the page, text fades)
   3. sections reveal every time they enter the screen (staggered)
   4. skill bars fill and count up every time they appear
   5. navbar link highlights the section you are reading
   Everything is skipped when the visitor has "reduce motion" on.
   Tweak the numbers marked  <-- TWEAK
   ========================================================= */
(function () {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const $ = function (sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  };

  /* ---------- 1 + 2. progress bar, navbar state, hero parallax ---------- */
  const progress = document.createElement("div");
  progress.className = "progress";
  document.body.appendChild(progress);

  const nav = document.querySelector("nav");
  const visual = document.querySelector(".hero-visual");
  const heroText = document.querySelector(".hero-text");
  const hint = document.querySelector(".scroll");
  const PARALLAX = 0.12; // <-- TWEAK: how much slower the photo moves (0 = off)
  let ticking = false;

  function update() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform =
      "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    if (nav) nav.classList.toggle("scrolled", y > 10);
    if (hint) hint.style.opacity = Math.max(0, 1 - y / 160);
    if (y < window.innerHeight * 1.3) {
      if (visual)
        visual.style.transform =
          "translateY(" + (y * PARALLAX).toFixed(1) + "px)";
      if (heroText) {
        heroText.style.transform =
          "translateY(" + (-y * 0.05).toFixed(1) + "px)";
        heroText.style.opacity = Math.max(
          0,
          1 - y / (window.innerHeight * 0.9),
        ).toFixed(3);
      }
    }
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();

  /* ---------- 3. reveal on scroll (staggered) ---------- */
  /* adds .in when an element is on screen, removes it once it is fully off screen,
     so the animation plays again every time you scroll past (up or down) */
  const revealIO = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.intersectionRatio >= 0.15) e.target.classList.add("in");
        else if (!e.isIntersecting) e.target.classList.remove("in");
      });
    },
    { threshold: [0, 0.15], rootMargin: "0px 0px -6% 0px" },
  );

  function reveal(selector, step) {
    const counters = new Map(); // delay counts up per parent, so siblings appear one after another
    $(selector).forEach(function (el) {
      if (el.classList.contains("rv")) return;
      const n = counters.get(el.parentNode) || 0;
      counters.set(el.parentNode, n + 1);
      el.style.setProperty("--d", Math.min(n * step, 600) + "ms");
      el.classList.add("rv");
      revealIO.observe(el);
    });
  }
  /* what gets revealed: [selector, delay between siblings in ms]  <-- TWEAK */
  reveal(".about > div:first-child p", 120);
  reveal(".stats .stat", 100);
  reveal("#skills h2", 0);
  reveal(".group h3", 0);
  reveal(".chips .chip", 60);
  reveal(".bar", 140);
  reveal(".work-intro > *", 130);
  reveal(".chead > *", 110);
  reveal(".cgrid > div", 140);
  reveal(".fgrid > div", 110);
  reveal(".page-head > *", 100); /* work page */
  reveal(".frame", 80); /* work page */

  /* ---------- 4. skill bars fill + count up (replays every time) ---------- */
  const DURATION = 1400; // <-- TWEAK: milliseconds

  function fillBar(bar) {
    if (bar._filled) return;
    bar._filled = true;
    const fill = bar.querySelector(".fill");
    const label = bar.querySelector(".top span:last-child");
    const target = parseFloat(bar.dataset.target) || 0;
    const delay =
      parseFloat(getComputedStyle(bar).getPropertyValue("--d")) || 0;
    fill.style.transition =
      "width " + DURATION + "ms cubic-bezier(.2,.8,.2,1) " + delay + "ms";
    fill.style.width = target + "%";
    const start = performance.now() + delay;
    (function tick(now) {
      const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
      label.textContent = Math.round(target * (1 - Math.pow(1 - t, 3))) + "%";
      if (t < 1) bar._raf = requestAnimationFrame(tick);
    })(performance.now());
  }

  function resetBar(bar) {
    bar._filled = false;
    cancelAnimationFrame(bar._raf);
    const fill = bar.querySelector(".fill");
    fill.style.transition = "none";
    fill.style.width = "0%";
    bar.querySelector(".top span:last-child").textContent = "0%";
  }

  const barIO = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (e.intersectionRatio >= 0.4) fillBar(e.target);
        else if (!e.isIntersecting) resetBar(e.target);
      });
    },
    { threshold: [0, 0.4] },
  );

  $(".bar").forEach(function (bar) {
    const fill = bar.querySelector(".fill");
    const label = bar.querySelector(".top span:last-child");
    if (!fill || !label) return;
    bar.dataset.target =
      parseFloat(fill.style.width) || parseFloat(label.textContent) || 0;
    fill.style.width = "0%";
    label.textContent = "0%";
    barIO.observe(bar);
  });

  /* ---------- 5. highlight the navbar link of the section on screen ---------- */
  const links = $('.links a.h[href^="#"]');
  const sections = new Map();
  links.forEach(function (a) {
    const sec = document.querySelector(a.getAttribute("href"));
    if (sec) sections.set(sec, a);
  });
  if (sections.size) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (l) {
            l.classList.remove("active");
          });
          sections.get(e.target).classList.add("active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach(function (a, sec) {
      spy.observe(sec);
    });
  }
})();
