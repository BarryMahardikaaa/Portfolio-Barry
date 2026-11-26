/* =========================================================
   1. YOUR CONTACT DETAILS - edit only this block
   ========================================================= */
const CONFIG = {
  email: "barrymahardikaa@gmail.com",
  // WhatsApp number in international format: no "+", no spaces, no leading 0.
  // Example: 0812-3456-7890 becomes 6281234567890
  whatsapp: "6281253307906",
  whatsappText: "Hi Barry, I saw your portfolio and would like to talk.",
  instagram: "bbrrymhrdika_",
  linkedin: "", // e.g. "ahmad-barry-mahardika"; leave empty to hide the row
  github: "", // e.g. "barry-username"; leave empty to hide the row
};

/* =========================================================
   2. THEME (dark / light), remembered between pages
   ========================================================= */
(function () {
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  const btn = document.getElementById("tt");
  if (!btn) return;
  btn.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    const isDark = current
      ? current === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = isDark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  });
})();

/* =========================================================
   3. CONTACT LINKS (email, WhatsApp, Instagram, LinkedIn, form)
   ========================================================= */
(function () {
  const set = function (selector, fn) {
    document.querySelectorAll(selector).forEach(fn);
  };
  set("[data-email]", function (el) {
    el.href = "mailto:" + CONFIG.email;
  });
  set("[data-email-text]", function (el) {
    el.textContent = CONFIG.email;
  });
  set("[data-whatsapp]", function (el) {
    el.href =
      "https://wa.me/" +
      CONFIG.whatsapp +
      "?text=" +
      encodeURIComponent(CONFIG.whatsappText);
    el.target = "_blank";
    el.rel = "noopener";
  });
  set("[data-instagram]", function (el) {
    el.href = "https://instagram.com/" + CONFIG.instagram;
    el.target = "_blank";
    el.rel = "noopener";
  });
  set("[data-instagram-text]", function (el) {
    el.textContent = "instagram.com/" + CONFIG.instagram;
  });
  set("[data-linkedin]", function (el) {
    if (!CONFIG.linkedin) {
      el.hidden = true;
      return;
    }
    el.href = "https://linkedin.com/in/" + CONFIG.linkedin;
  });
  set("[data-linkedin-text]", function (el) {
    el.textContent = "linkedin.com/in/" + CONFIG.linkedin;
  });
  set("[data-github]", function (el) {
    if (!CONFIG.github) el.hidden = true;
  });
  set("[data-github-text]", function (el) {
    el.textContent = "github.com/" + CONFIG.github;
  });

  // Contact form: opens the visitor's email app with the message filled in
  const form = document.getElementById("cf");
  if (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      const v = function (id) {
        return document.getElementById(id).value;
      };
      const body = v("m") + "\n\n- " + v("n") + " (" + v("e") + ")";
      window.location.href =
        "mailto:" +
        CONFIG.email +
        "?subject=" +
        encodeURIComponent(v("s")) +
        "&body=" +
        encodeURIComponent(body);
    });
  }
})();

/* =========================================================
   4. HERO PHOTO HOVER: BLACK SPIDER-SUIT REVEAL
   assets/spider.png has the same pose and size as assets/photo.png.
   A soft circle follows the cursor; inside it the suit replaces
   the photo. The look itself is in css/style.css (.spider, .base).
   ========================================================= */
(function () {
  const box = document.querySelector(".hero-photo");
  if (
    !box ||
    !box.querySelector(".spider") ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;

  let tx = 0,
    ty = 0,
    x = 0,
    y = 0,
    r = 1,
    hover = false,
    running = false;
  const goalRadius = function () {
    return Math.max(120, box.clientWidth * 0.42);
  };

  function tick() {
    x += (tx - x) * 0.2;
    y += (ty - y) * 0.2;
    r += ((hover ? goalRadius() : 1) - r) * 0.12;
    box.style.setProperty("--mx", x + "px");
    box.style.setProperty("--my", y + "px");
    box.style.setProperty("--r", r + "px");
    if (hover || r > 1.5 || Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) {
      requestAnimationFrame(tick);
    } else {
      running = false;
      box.style.setProperty("--r", "1px");
    }
  }
  function start() {
    if (!running) {
      running = true;
      requestAnimationFrame(tick);
    }
  }

  box.addEventListener("pointermove", function (e) {
    const b = box.getBoundingClientRect();
    tx = e.clientX - b.left;
    ty = e.clientY - b.top;
    if (!hover) {
      x = tx;
      y = ty;
    }
    hover = true;
    start();
  });
  box.addEventListener("pointerleave", function () {
    hover = false;
    start();
  });
})();

/* =========================================================
   5. WORK PAGE: category tabs (no "All", one category at a time)
   Opens work.html#poster / #social / #banner directly, otherwise the
   first category that has real work.
   ========================================================= */
(function () {
  const tabs = document.querySelectorAll(".filters button");
  const panels = document.querySelectorAll("[data-panel]");
  if (!tabs.length || !panels.length) return;

  function show(cat) {
    tabs.forEach(function (t) {
      const on = t.getAttribute("data-cat") === cat;
      t.classList.toggle("on", on);
      t.setAttribute("aria-pressed", on ? "true" : "false");
    });
    panels.forEach(function (p) {
      p.hidden = p.getAttribute("data-panel") !== cat;
    });
    try {
      history.replaceState(null, "", "#" + cat);
    } catch (e) {}
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      show(t.getAttribute("data-cat"));
    });
  });

  let start = location.hash.slice(1);
  if (!document.querySelector('[data-panel="' + start + '"]')) {
    const filled = Array.from(panels).find(function (p) {
      return p.querySelector(".frame:not(.soon)");
    });
    start = (filled || panels[0]).getAttribute("data-panel");
  }
  show(start);
})();

/* =========================================================
   6. LIGHTBOX: click a work image to see it full size
   Any link with the attribute  data-lightbox  opens its image.
   ========================================================= */
(function () {
  const links = document.querySelectorAll("[data-lightbox]");
  if (!links.length) return;
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<img alt="">';
  document.body.appendChild(box);
  const big = box.querySelector("img");
  function close() {
    box.classList.remove("open");
  }
  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      big.src = a.getAttribute("href");
      big.alt = (a.querySelector("img") || {}).alt || "";
      box.classList.add("open");
    });
  });
  box.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });
})();
