/* Router hash, delegasi event, dan inisialisasi SERASI. */
(function (root) {
  "use strict";
  const App = root.App;
  const appEl = document.getElementById("app");

  function parseHash() {
    return location.hash
      .replace(/^#\/?/, "")
      .split("/")
      .filter(Boolean)
      .map((s) => decodeURIComponent(s));
  }

  const NAV_ALIAS = { lkpd: "modul-ajar" };
  function setActiveNav(name) {
    const page = NAV_ALIAS[name] || name;
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === page;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  let lastAnimated = null;
  App.rerender = function () {
    const [page, ...rest] = parseHash();
    const name = App.routes[page] ? page : "beranda";
    try {
      appEl.innerHTML = App.routes[name](...rest);
    } catch (e) {
      console.error(e);
      appEl.innerHTML = `<div class="alert alert-err"><strong>Terjadi kesalahan saat menampilkan halaman.</strong><p class="small">${root.Core.esc(e.message)}</p><a href="#/beranda">Kembali ke beranda</a></div>`;
    }
    setActiveNav(name);
    document.body.dataset.section = name;
    appEl.dataset.page = name;
    if (App.animate && location.hash !== lastAnimated) {
      lastAnimated = location.hash;
      App.animate(appEl);
    }
    const title = (appEl.querySelector("h1") || {}).textContent;
    document.title = (title ? title.trim() + " — " : "") + "SERASI Pancasila";
  };

  window.addEventListener("hashchange", () => {
    App.rerender();
    window.scrollTo(0, 0);
    appEl.focus({ preventScroll: true });
    const nav = document.getElementById("main-nav");
    nav.classList.remove("open");
    document.querySelector(".nav-toggle").setAttribute("aria-expanded", "false");
  });

  App.actions.go = (el) => {
    location.hash = el.dataset.href;
  };
  App.actions.rerender = () => App.rerender();
  App.actions["toggle-nav"] = (el) => {
    const nav = document.getElementById("main-nav");
    const open = nav.classList.toggle("open");
    el.setAttribute("aria-expanded", String(open));
  };

  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    const fn = App.actions[el.dataset.action];
    if (fn) {
      e.preventDefault();
      fn(el, e);
    }
  });

  const isTextLike = (t) => t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && ["text", "number", "url", "date", "search"].includes(t.type));

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (!t.dataset || !t.dataset.bind || !isTextLike(t)) return;
    App.set(t.dataset.bind, t.type === "number" ? (t.value === "" ? "" : Number(t.value)) : t.value);
    const wc = document.querySelector(`[data-wc-for="${CSS.escape(t.dataset.bind)}"]`);
    if (wc) {
      const min = Number(t.dataset.min) || 0;
      wc.textContent = App.wcText(t.value, min);
      wc.classList.toggle("wc-ok", min > 0 && App.wc(t.value) >= min);
    }
  });

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (!t.dataset) return;
    if (t.dataset.file && App.files[t.dataset.file]) {
      if (t.files && t.files.length) App.files[t.dataset.file](Array.from(t.files)).catch((err) => App.toast(err.message, true));
      t.value = "";
      return;
    }
    if (t.dataset.bindList) {
      const path = t.dataset.bindList;
      const list = (App.get(path) || []).map(String).filter((v) => v !== t.value);
      if (t.checked) list.push(t.value);
      App.set(path, list);
    } else if (t.dataset.bind) {
      const path = t.dataset.bind;
      if (t.type === "checkbox") App.set(path, t.checked);
      else if (t.type === "radio" || t.tagName === "SELECT") {
        const prev = App.get(path);
        const val = t.dataset.num !== undefined ? Number(t.value) : t.value;
        App.set(path, val);
        if (t.dataset.reset && prev !== val) App.set(t.dataset.reset, {});
      } else if (!isTextLike(t)) return;
    } else return;
    if (t.dataset.rerender !== undefined) App.rerender();
  });

  App.applySettings();
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
  if (!location.hash) history.replaceState(null, "", "#/beranda");
  App.rerender();
})(typeof self !== "undefined" ? self : this);
