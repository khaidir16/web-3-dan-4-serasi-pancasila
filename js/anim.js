/* Animasi: elemen muncul saat digulir, angka berhitung naik, dan confetti saat tuntas. Mati bila "Kurangi animasi" aktif. */
(function (root) {
  "use strict";
  const App = root.App;
  const html = document.documentElement;

  const reduced = () => App.settings.reduceMotion || (root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const REVEAL = ".card, .flow-step, .alert, .case-reader, .role-pick, .stepper li, .table-wrap, details, .mcq, .kelas-stage, .lkpd-preview";
  let observer = null;

  function reveal(scope) {
    if (reduced() || !("IntersectionObserver" in root)) {
      html.classList.remove("anim");
      return;
    }
    html.classList.add("anim");
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          observer.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    let i = 0;
    scope.querySelectorAll(REVEAL).forEach((el) => {
      if (el.parentElement && el.parentElement.closest(".reveal:not(.in)")) return;
      el.classList.add("reveal");
      el.style.setProperty("--d", Math.min(i++, 8) * 45 + "ms");
      observer.observe(el);
    });
  }

  function countUp(scope) {
    if (reduced()) return;
    scope.querySelectorAll("[data-count]").forEach((el) => {
      const target = Number(el.dataset.count);
      if (!Number.isFinite(target) || target === 0) return;
      const decimals = (String(el.dataset.count).split(".")[1] || "").length;
      const start = performance.now();
      const dur = 900;
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = el.dataset.count;
      };
      el.textContent = (0).toFixed(decimals);
      requestAnimationFrame(step);
    });
  }

  const COLORS = ["#d97706", "#be185d", "#15803d", "#0369a1", "#0f766e", "#fbbf24", "#c2410c"];
  App.confetti = function (pieces) {
    if (reduced()) return;
    const box = document.createElement("div");
    box.className = "confetti";
    box.setAttribute("aria-hidden", "true");
    const n = pieces || 90;
    for (let k = 0; k < n; k += 1) {
      const i = document.createElement("i");
      i.style.left = Math.random() * 100 + "vw";
      i.style.background = COLORS[k % COLORS.length];
      i.style.animationDelay = Math.random() * 0.5 + "s";
      i.style.animationDuration = 2 + Math.random() * 1.4 + "s";
      i.style.setProperty("--x", (Math.random() * 2 - 1) * 120 + "px");
      i.style.setProperty("--r", 360 + Math.random() * 720 + "deg");
      if (k % 3 === 0) i.style.borderRadius = "50%";
      box.appendChild(i);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 4200);
  };

  let freshTimer = null;
  App.animate = function (scope) {
    reveal(scope);
    countUp(scope);
    if (reduced()) return;
    scope.classList.add("fresh");
    clearTimeout(freshTimer);
    freshTimer = setTimeout(() => scope.classList.remove("fresh"), 1600);
  };
})(typeof self !== "undefined" ? self : this);
