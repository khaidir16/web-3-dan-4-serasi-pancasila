/* State, penyimpanan, dan komponen UI bersama. Semua modul memakai namespace global App. */
(function (root) {
  "use strict";
  const { esc } = root.Core;
  const KEY = "serasi-pancasila:v1";
  const SETTINGS_KEY = "serasi-pancasila:settings";
  const DOSEN_KEY = "serasi-pancasila:dosen";
  const KELAS_KEY = "serasi-pancasila:kelas";

  function defaultState() {
    return {
      schema: root.Core.SCHEMA_VERSION,
      profile: { nama: "", nim: "", kelas: "", prodi: "" },
      koop: {},
      rp: {},
      quiz: { current: {}, submitted: false, attempts: [], best: null },
      tes: { draft: { pre: {}, post: {} }, pre: null, post: null },
      sikap: { self: {}, peer: {}, peerName: "" },
      refleksi: {},
      feedback: null,
      updatedAt: null,
    };
  }

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback();
    } catch (e) {
      return fallback();
    }
  }

  function merge(base, saved) {
    const out = Object.assign({}, base, saved || {});
    for (const k of Object.keys(base)) {
      if (base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) out[k] = Object.assign({}, base[k], (saved && saved[k]) || {});
    }
    return out;
  }

  const App = {
    state: merge(defaultState(), load(KEY, defaultState)),
    settings: Object.assign({ scale: 1, contrast: false, reduceMotion: false }, load(SETTINGS_KEY, () => ({}))),
    dosen: Object.assign({ students: {} }, load(DOSEN_KEY, () => ({}))),
    defaultState,
    merge,
    routes: {},
    actions: {},
  };

  let saveTimer = null;
  App.save = function (now) {
    clearTimeout(saveTimer);
    const write = () => {
      App.state.updatedAt = new Date().toISOString();
      try {
        localStorage.setItem(KEY, JSON.stringify(App.state));
      } catch (e) {
        App.toast("Gagal menyimpan: penyimpanan browser penuh atau diblokir.", true);
      }
    };
    if (now) write();
    else saveTimer = setTimeout(write, 300);
  };
  App.saveSettings = () => localStorage.setItem(SETTINGS_KEY, JSON.stringify(App.settings));
  App.kelas = Object.assign({ roster: "", size: 4, groups: [], roles: {}, called: [], maxNum: 4, groupsCount: 6, noRepeat: true }, load(KELAS_KEY, () => ({})));
  App.saveKelas = () => {
    try {
      localStorage.setItem(KELAS_KEY, JSON.stringify(App.kelas));
    } catch (e) {
      App.toast("Gagal menyimpan data kelas.", true);
    }
  };
  App.saveDosen = () => {
    try {
      localStorage.setItem(DOSEN_KEY, JSON.stringify(App.dosen));
    } catch (e) {
      App.toast("Gagal menyimpan data dosen.", true);
    }
  };
  window.addEventListener("beforeunload", () => App.save(true));

  // ---------- Path data-bind ----------
  // Awalan "@dosen." dan "@settings." menulis ke store lain; selain itu ke state mahasiswa.
  function target(path) {
    if (path.startsWith("@dosen.")) return [App.dosen, path.slice(7), App.saveDosen];
    if (path.startsWith("@kelas.")) return [App.kelas, path.slice(7), App.saveKelas];
    if (path.startsWith("@settings.")) return [App.settings, path.slice(10), () => { App.saveSettings(); App.applySettings(); }];
    return [App.state, path, () => App.save()];
  }
  function getPath(obj, path) {
    return path.split(".").reduce((o, k) => (o === null || o === undefined ? undefined : o[k]), obj);
  }
  function setPath(obj, path, value) {
    const keys = path.split(".");
    let o = obj;
    for (const k of keys.slice(0, -1)) {
      if (o[k] === null || typeof o[k] !== "object") o[k] = {};
      o = o[k];
    }
    o[keys[keys.length - 1]] = value;
  }
  App.get = (path) => {
    const [obj, p] = target(path);
    return getPath(obj, p);
  };
  App.set = (path, value) => {
    const [obj, p, persist] = target(path);
    setPath(obj, p, value);
    persist();
  };
  App.safeKey = (s) => String(s || "").replace(/[^\w-]/g, "_");

  // ---------- Umum ----------
  App.wc = (text) => root.Core.wordCount(text);
  App.toast = function (msg, isErr) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.className = "toast show" + (isErr ? " err" : "");
    clearTimeout(App._toastTimer);
    App._toastTimer = setTimeout(() => (el.className = "toast"), 3200);
  };
  App.applySettings = function () {
    const html = document.documentElement;
    html.style.setProperty("--scale", App.settings.scale || 1);
    html.classList.toggle("contrast", Boolean(App.settings.contrast));
    html.classList.toggle("reduce-motion", Boolean(App.settings.reduceMotion));
  };
  App.download = function (filename, content, type) {
    const blob = new Blob([content], { type: type || "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  App.readJsonFile = (file) =>
    new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        try {
          resolve(JSON.parse(r.result));
        } catch (e) {
          reject(new Error("Berkas " + file.name + " bukan JSON yang valid."));
        }
      };
      r.onerror = () => reject(new Error("Gagal membaca " + file.name));
      r.readAsText(file);
    });
  App.silaLabel = (n) => {
    const s = root.DATA.SILA.find((x) => x.n === n);
    return s ? s.ikon + " Sila ke-" + n : "Sila ke-" + n;
  };

  // ---------- Komponen ----------
  const fieldId = (path) => "f-" + path.replace(/[^\w-]/g, "-");
  function wcText(text, min) {
    const n = App.wc(text);
    if (!min) return n + " kata";
    return n + " kata" + (n >= min ? " ✓" : " (minimal " + min + ")");
  }
  App.wcText = wcText;

  App.textArea = function (path, opt) {
    const o = opt || {};
    const v = App.get(path) || "";
    if (o.locked) {
      return `<div class="field"><span class="field-label">${o.label}</span><div class="locked-answer">${v ? esc(v) : "<em class='muted'>(kosong)</em>"}</div></div>`;
    }
    const id = fieldId(path);
    return `<div class="field"><label for="${id}">${o.label}</label>${o.hint ? `<span class="hint">${o.hint}</span>` : ""}
      <textarea id="${id}" rows="${o.rows || 4}" data-bind="${esc(path)}" ${o.min ? `data-min="${o.min}"` : ""} placeholder="${esc(o.placeholder || "")}">${esc(v)}</textarea>
      <span class="hint wc ${o.min && App.wc(v) >= o.min ? "wc-ok" : ""}" data-wc-for="${esc(path)}">${wcText(v, o.min)}</span></div>`;
  };

  App.input = function (path, opt) {
    const o = opt || {};
    const v = App.get(path);
    const id = fieldId(path);
    return `<div class="field"><label for="${id}">${o.label}</label>${o.hint ? `<span class="hint">${o.hint}</span>` : ""}
      <input id="${id}" type="${o.type || "text"}" data-bind="${esc(path)}" value="${esc(v === undefined || v === null ? "" : v)}" ${o.attrs || ""} ${o.rerender ? "data-rerender" : ""} ${o.locked ? "disabled" : ""} /></div>`;
  };

  /** Daftar centang yang menyimpan array nilai. */
  App.checkList = function (path, items, opt) {
    const o = opt || {};
    const chosen = App.get(path) || [];
    return items
      .map((it) => {
        const val = String(it.value);
        return `<label class="check"><input type="checkbox" data-bind-list="${esc(path)}" value="${esc(val)}" ${chosen.map(String).includes(val) ? "checked" : ""} ${o.locked ? "disabled" : ""} ${o.rerender ? "data-rerender" : ""} /><span>${it.label}</span></label>`;
      })
      .join("");
  };

  App.checkBool = (path, label, opt) =>
    `<label class="check"><input type="checkbox" data-bind="${esc(path)}" ${App.get(path) ? "checked" : ""} ${opt && opt.locked ? "disabled" : ""} /><span>${label}</span></label>`;

  /** Soal pilihan ganda; reveal = tampilkan kunci & pembahasan. */
  App.mcq = function (path, q, index, opt) {
    const o = opt || {};
    const chosen = App.get(path + "." + q.id);
    const opts = q.opsi
      .map((text, i) => {
        let cls = "";
        if (o.reveal) {
          if (i === q.answer) cls = "correct";
          else if (Number(chosen) === i) cls = "wrong";
        }
        return `<label class="option ${cls}"><input type="radio" name="${esc(path + "." + q.id)}" data-bind="${esc(path + "." + q.id)}" data-num value="${i}" ${Number(chosen) === i && chosen !== undefined && chosen !== null ? "checked" : ""} ${o.reveal || o.locked ? "disabled" : ""} /><span>${esc(text)}</span></label>`;
      })
      .join("");
    const ok = Number(chosen) === q.answer;
    const bahas = o.reveal ? `<div class="alert ${ok ? "alert-ok" : "alert-err"} small"><strong>${ok ? "Benar." : "Belum tepat."}</strong> ${esc(q.bahas)}</div>` : "";
    return `<fieldset class="mcq"><legend><span class="chip">${index + 1}</span> ${esc(q.soal)}</legend>${opts}${bahas}</fieldset>`;
  };

  App.allAnswered = (path, questions) => {
    const a = App.get(path) || {};
    return questions.every((q) => a[q.id] !== undefined && a[q.id] !== null && a[q.id] !== "");
  };

  App.bar = (label, value, cls) => {
    const v = value === null || value === undefined ? 0 : value;
    return `<div class="bar-row"><span>${label}</span><div class="progress ${cls || ""}" role="img" aria-label="${esc(label)} ${v}%"><span style="width:${Math.max(0, Math.min(100, v))}%"></span></div><strong>${value === null || value === undefined ? "-" : v}</strong></div>`;
  };

  App.stepper = function (stages, rec, current, baseHash) {
    const access = root.Core.stageAccess(stages.length, rec.done);
    return `<ol class="stepper" aria-label="Tahapan">${access
      .map(
        (a) => `<li><button type="button" data-action="go" data-href="${baseHash}/${a.n}" class="${a.done ? "done" : ""} ${a.n === current ? "current" : ""}" ${a.available ? "" : "disabled"} ${a.n === current ? 'aria-current="step"' : ""}>
          <span class="num">${a.done ? "✓" : a.n}</span><span>${esc(stages[a.n - 1].nama)}</span></button></li>`
      )
      .join("")}</ol>`;
  };

  App.needWords = (text, min, label) => (App.wc(text) >= min ? null : label + " minimal " + min + " kata (sekarang " + App.wc(text) + ").");

  App.pageHead = (title, desc, crumb, icon) =>
    `<div class="page-head"${icon ? ` style='--ph-icon:"${icon}"'` : ""}>${crumb ? `<div class="breadcrumb">${crumb}</div>` : ""}<h1>${title}</h1>${desc ? `<p>${desc}</p>` : ""}</div>`;

  root.App = App;
})(typeof self !== "undefined" ? self : this);
