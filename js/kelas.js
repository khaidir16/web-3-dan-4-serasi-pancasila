/* Mode Kelas untuk proyektor: pembentuk kelompok heterogen, pemanggil nomor NHT, timer TPS, dan pembagi peran. */
(function (root) {
  "use strict";
  const App = root.App;
  const D = root.DATA;
  const Core = root.Core;
  const { esc } = Core;
  const K = () => App.kelas;

  const EXAMPLE = "Ani; P; 88; Jawa\nBudi; L; 75; Batak\nCitra; P; 92; Bugis\nDewa; L; 64; Bali\nEka; P; 70; Sunda\nFarhan; L; 81; Minang\nGita; P; 58; Jawa\nHendra; L; 67; Dayak";

  const reduceMotion = () => App.settings.reduceMotion || (root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);

  let audioCtx = null;
  // iOS Safari hanya mengizinkan suara dari AudioContext yang dibuka saat pengguna mengetuk.
  function unlockAudio() {
    try {
      const Ctx = root.AudioContext || root.webkitAudioContext;
      if (!audioCtx && Ctx) audioCtx = new Ctx();
      if (audioCtx && audioCtx.state === "suspended") {
        const r = audioCtx.resume();
        if (r && r.catch) r.catch(() => {});
      }
    } catch (e) {
      audioCtx = null;
    }
  }
  function beep() {
    try {
      unlockAudio();
      const ctx = audioCtx;
      if (!ctx) return;
      [0, 0.35, 0.7].forEach((t) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.frequency.value = 880;
        g.gain.setValueAtTime(0.25, ctx.currentTime + t);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + t + 0.3);
        o.connect(g).connect(ctx.destination);
        o.start(ctx.currentTime + t);
        o.stop(ctx.currentTime + t + 0.3);
      });
    } catch (e) {
      /* Audio tidak tersedia; tampilan tetap memberi tanda selesai. */
    }
  }

  const stage = (inner) =>
    `<div id="kelas-stage" class="kelas-stage"><button class="btn btn-ghost btn-sm fs-btn" data-action="kelas-fullscreen">${document.documentElement.classList.contains("kelas-fs") ? "✕ Tutup layar penuh" : "⛶ Layar penuh"}</button>${inner}</div>`;

  // ---------- Kelompok ----------
  function groupCards(groups, opt) {
    const o = opt || {};
    return `<div class="grid grid-3 group-grid">${groups
      .map((g, i) => {
        const scores = g.map((s) => s.skor).filter((x) => x !== null);
        const avg = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : null;
        return `<div class="card group-card"><div class="row-between"><h3>Kelompok ${i + 1}</h3>${avg !== null ? `<span class="chip gold">rata-rata ${avg}</span>` : ""}</div>
          <ol class="member-list">${g
            .map((s, j) => {
              const role = o.roles && o.roles[i] ? o.roles[i][j] : null;
              return `<li>${o.numbers ? `<span class="mini-number">${j + 1}</span>` : ""}<strong>${esc(s.nama)}</strong> ${s.jk ? `<span class="chip ${s.jk === "P" ? "info" : ""}">${esc(s.jk)}</span>` : ""} ${s.latar ? `<span class="chip">${esc(s.latar)}</span>` : ""}${role ? `<br /><span class="small">🎭 ${esc(role)}</span>` : ""}</li>`;
            })
            .join("")}</ol></div>`;
      })
      .join("")}</div>`;
  }

  function tabKelompok() {
    const k = K();
    const roster = Core.parseRoster(k.roster);
    return `<div class="grid grid-2">
        <div class="card"><h2>Daftar siswa</h2>
          <div class="field"><label for="roster">Satu siswa per baris: <code>Nama; L/P; skor; latar belakang</code></label>
          <span class="hint">Hanya nama yang wajib. Skor bisa dari nilai ulangan terakhir (skor dasar STAD). Latar belakang bisa suku, agama, atau daerah asal.</span>
          <textarea id="roster" rows="10" data-bind="@kelas.roster" placeholder="${esc(EXAMPLE)}">${esc(k.roster)}</textarea></div>
          <div class="row"><span class="chip">${roster.length} siswa terbaca</span>${k.roster ? "" : `<button class="btn btn-ghost btn-sm" data-action="kelas-example">Isi contoh</button>`}</div></div>
        <div class="card"><h2>Pengaturan</h2>
          <div class="field"><label for="gsize">Anggota per kelompok</label><select id="gsize" data-bind="@kelas.size" data-num>${[2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(k.size) === n ? "selected" : ""}>${n} orang</option>`).join("")}</select></div>
          <p class="small muted">Siswa diurutkan dari skor tertinggi lalu dibagikan dengan pola ular, sehingga setiap kelompok memiliki siswa berkemampuan tinggi, sedang, dan rendah. Dalam setiap putaran, siswa ditempatkan di kelompok yang paling sedikit memiliki jenis kelamin dan latar belakang yang sama.</p>
          <div class="row"><button class="btn" data-action="kelas-group">Bentuk kelompok</button>${k.groups.length ? `<button class="btn btn-secondary" data-action="kelas-group-csv">⬇ CSV</button><button class="btn btn-secondary" data-action="kelas-group-print">🖨 Cetak</button>` : ""}</div></div>
      </div>
      ${k.groups.length ? stage(`<h2>Pembagian kelompok</h2>${groupCards(k.groups, { numbers: true })}`) : ""}`;
  }

  App.actions["kelas-example"] = () => {
    App.set("@kelas.roster", EXAMPLE);
    App.rerender();
  };
  App.actions["kelas-group"] = () => {
    const roster = Core.parseRoster(K().roster);
    if (roster.length < 2) return App.toast("Masukkan minimal 2 nama siswa.", true);
    App.set("@kelas.groups", Core.heterogeneousGroups(roster, K().size));
    App.set("@kelas.roles", {});
    App.rerender();
  };
  App.actions["kelas-group-csv"] = () => {
    const rows = [["Kelompok", "Nomor", "Nama", "L/P", "Skor", "Latar belakang"]];
    K().groups.forEach((g, i) => g.forEach((s, j) => rows.push([i + 1, j + 1, s.nama, s.jk, s.skor ?? "", s.latar])));
    App.download("pembagian-kelompok.csv", "\ufeff" + Core.toCSV(rows), "text/csv;charset=utf-8");
  };
  App.actions["kelas-group-print"] = () => {
    const area = document.getElementById("print-area");
    area.innerHTML = `<div class="lkpd"><h1>PEMBAGIAN KELOMPOK</h1>${K()
      .groups.map((g, i) => `<h2>Kelompok ${i + 1}</h2><table><thead><tr><th>No</th><th>Nama</th><th>L/P</th><th>Latar belakang</th></tr></thead><tbody>${g.map((s, j) => `<tr><td>${j + 1}</td><td>${esc(s.nama)}</td><td>${esc(s.jk)}</td><td>${esc(s.latar)}</td></tr>`).join("")}</tbody></table>`)
      .join("")}</div>`;
    root.print();
  };

  // ---------- Nomor acak ----------
  function tabNomor() {
    const k = K();
    const last = k.called[k.called.length - 1];
    const groupsCount = k.groups.length || Number(k.groupsCount) || 1;
    return `<div class="card row">
        <div class="field"><label for="maxnum">Nomor kepala 1 sampai</label><input id="maxnum" type="number" min="2" max="10" data-bind="@kelas.maxNum" value="${esc(k.maxNum)}" /></div>
        ${k.groups.length ? `<p class="small muted grow">Memakai ${k.groups.length} kelompok dari tab Kelompok.</p>` : `<div class="field"><label for="gcount">Jumlah kelompok</label><input id="gcount" type="number" min="1" max="20" data-bind="@kelas.groupsCount" value="${esc(k.groupsCount)}" /></div>`}
        <label class="check"><input type="checkbox" data-bind="@kelas.noRepeat" ${k.noRepeat ? "checked" : ""} /><span>Jangan ulangi nomor sampai semua terpanggil</span></label>
      </div>
      ${stage(`<div class="caller">
        <p class="caller-label">Nomor yang dipanggil</p>
        <div id="big-number" class="big-number" aria-live="assertive">${last ? last.n : "?"}</div>
        <p id="caller-group" class="caller-sub">${last && last.g ? "Kelompok " + last.g + " menjawab lebih dulu" : "&nbsp;"}</p>
        <div class="row center-row"><button class="btn" data-action="kelas-call">📣 Panggil nomor</button><button class="btn btn-secondary" data-action="kelas-call" data-with-group="1">Panggil nomor + kelompok</button><button class="btn btn-ghost" data-action="kelas-call-reset">Ulang dari awal</button></div>
        ${k.called.length ? `<p class="small">Riwayat: ${k.called.map((c) => c.n + (c.g ? "(K" + c.g + ")" : "")).join(", ")}</p>` : ""}
        <p class="small muted">Siswa bernomor sama dari setiap kelompok bersiap menjawab. ${groupsCount} kelompok aktif.</p></div>`)}`;
  }

  App.actions["kelas-call"] = (el) => {
    const k = K();
    const max = Math.max(2, Math.min(10, Number(k.maxNum) || 4));
    let pool = Array.from({ length: max }, (_, i) => i + 1);
    if (k.noRepeat) {
      const roundStart = k.called.length - (k.called.length % max);
      const used = k.called.slice(roundStart).map((c) => c.n);
      pool = pool.filter((n) => !used.includes(n));
    }
    const n = pool[Core.pickNumber(pool.length) - 1];
    const groupsCount = k.groups.length || Number(k.groupsCount) || 1;
    const g = el.dataset.withGroup ? Core.pickNumber(groupsCount) : null;
    k.called.push({ n, g });
    App.saveKelas();
    const box = document.getElementById("big-number");
    if (!box || reduceMotion()) return App.rerender();
    let ticks = 0;
    box.classList.add("rolling");
    const spin = setInterval(() => {
      box.textContent = Core.pickNumber(max);
      ticks += 1;
      if (ticks >= 10) {
        clearInterval(spin);
        App.rerender();
      }
    }, 70);
  };
  App.actions["kelas-call-reset"] = () => {
    App.set("@kelas.called", []);
    App.rerender();
  };

  // ---------- Timer ----------
  const PRESETS = [
    { id: "think", label: "Think", sec: 120 },
    { id: "pair", label: "Pair", sec: 180 },
    { id: "share", label: "Share", sec: 300 },
    { id: "ahli", label: "Kelompok ahli", sec: 600 },
    { id: "pemeranan", label: "Pemeranan", sec: 480 },
  ];
  const T = { phases: [{ label: "Think", sec: 120 }], idx: 0, remaining: 120, running: false, endAt: 0, done: false, timer: null };
  const mmss = (s) => {
    const v = Math.max(0, Math.ceil(s));
    return String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0");
  };

  function paintTimer() {
    const el = document.getElementById("timer-display");
    if (!el) return;
    el.textContent = mmss(T.remaining);
    const total = T.phases[T.idx].sec;
    const bar = document.getElementById("timer-bar");
    if (bar) bar.style.width = (100 * (1 - T.remaining / total)).toFixed(1) + "%";
    el.classList.toggle("warn", T.remaining <= 30 && T.remaining > 0);
    document.getElementById("kelas-stage").classList.toggle("finished", T.done);
  }
  function tick() {
    T.remaining = (T.endAt - Date.now()) / 1000;
    if (T.remaining <= 0) {
      T.remaining = 0;
      beep();
      if (T.idx < T.phases.length - 1) {
        T.idx += 1;
        T.remaining = T.phases[T.idx].sec;
        T.endAt = Date.now() + T.remaining * 1000;
        if (location.hash.startsWith("#/kelas/timer")) App.rerender();
        return;
      }
      T.running = false;
      T.done = true;
      clearInterval(T.timer);
      if (location.hash.startsWith("#/kelas/timer")) App.rerender();
      return;
    }
    paintTimer();
  }
  function setPhases(phases) {
    clearInterval(T.timer);
    Object.assign(T, { phases, idx: 0, remaining: phases[0].sec, running: false, done: false });
  }

  function tabTimer() {
    const ph = T.phases[T.idx];
    return `<div class="card row">${PRESETS.map((p) => `<button class="btn btn-secondary btn-sm" data-action="timer-preset" data-id="${p.id}">${p.label} ${mmss(p.sec)}</button>`).join("")}
        <button class="btn btn-sm" data-action="timer-tps">Rangkaian Think → Pair → Share</button>
        <div class="field inline-field"><label for="tmin">Menit</label><input id="tmin" type="number" min="1" max="90" value="${Math.round(T.phases[T.idx].sec / 60)}" /></div><button class="btn btn-ghost btn-sm" data-action="timer-custom">Pakai</button></div>
      ${stage(`<div class="caller">
        <p class="caller-label">${esc(ph.label)}${T.phases.length > 1 ? ` <span class="chip gold">tahap ${T.idx + 1}/${T.phases.length}</span>` : ""}</p>
        <div id="timer-display" class="big-number timer" role="timer" aria-live="off">${mmss(T.remaining)}</div>
        <div class="progress timer-progress"><span id="timer-bar" style="width:${(100 * (1 - T.remaining / ph.sec)).toFixed(1)}%"></span></div>
        ${T.done ? `<p class="caller-sub">⏰ Waktu habis!</p>` : `<p class="caller-sub">&nbsp;</p>`}
        <div class="row center-row">${T.running ? `<button class="btn" data-action="timer-pause">⏸ Jeda</button>` : `<button class="btn" data-action="timer-start">▶ Mulai</button>`}<button class="btn btn-ghost" data-action="timer-reset">↺ Ulang</button>${T.phases.length > 1 && T.idx < T.phases.length - 1 ? `<button class="btn btn-ghost" data-action="timer-next">Lewati ke ${esc(T.phases[T.idx + 1].label)} →</button>` : ""}</div></div>`)}`;
  }

  App.actions["timer-preset"] = (el) => {
    const p = PRESETS.find((x) => x.id === el.dataset.id);
    setPhases([{ label: p.label, sec: p.sec }]);
    App.rerender();
  };
  App.actions["timer-tps"] = () => {
    setPhases(PRESETS.slice(0, 3).map((p) => ({ label: p.label, sec: p.sec })));
    App.rerender();
  };
  App.actions["timer-custom"] = () => {
    const m = Number(document.getElementById("tmin").value);
    if (!(m >= 1 && m <= 90)) return App.toast("Isi menit antara 1 dan 90.", true);
    setPhases([{ label: "Kegiatan", sec: Math.round(m * 60) }]);
    App.rerender();
  };
  App.actions["timer-start"] = () => {
    unlockAudio();
    if (T.done) setPhases(T.phases);
    T.running = true;
    T.endAt = Date.now() + T.remaining * 1000;
    clearInterval(T.timer);
    T.timer = setInterval(tick, 250);
    App.rerender();
  };
  App.actions["timer-pause"] = () => {
    T.remaining = (T.endAt - Date.now()) / 1000;
    T.running = false;
    clearInterval(T.timer);
    App.rerender();
  };
  App.actions["timer-reset"] = () => {
    setPhases(T.phases);
    App.rerender();
  };
  App.actions["timer-next"] = () => {
    T.idx += 1;
    T.remaining = T.phases[T.idx].sec;
    T.endAt = Date.now() + T.remaining * 1000;
    App.rerender();
  };

  // ---------- Pembagi peran ----------
  function tabPeran() {
    const k = K();
    const scnId = k.scenario || D.SCENARIOS[0].id;
    const s = D.SCENARIOS.find((x) => x.id === scnId) || D.SCENARIOS[0];
    const assigned = k.roles && k.roles.scenario === s.id ? k.roles.list : null;
    return `<div class="card row">
        <div class="field grow"><label for="scn">Skenario bermain peran</label><select id="scn" data-bind="@kelas.scenario" data-rerender>${D.SCENARIOS.map((x) => `<option value="${x.id}" ${x.id === s.id ? "selected" : ""}>${esc(x.judul)}</option>`).join("")}</select></div>
        <button class="btn" data-action="kelas-roles" ${k.groups.length ? "" : "disabled"}>🎲 Undi peran</button></div>
      ${k.groups.length ? "" : `<div class="alert alert-info">Bentuk kelompok dulu di tab <a href="#/kelas/kelompok">Kelompok</a>.</div>`}
      <p class="small muted">Setiap kelompok mendapat ${s.roles.length} pemeran (${s.roles.map((r) => esc(r.nama.split(" — ")[0])).join(", ")}). Anggota lain menjadi pengamat dengan lembar observasi dari LKPD.</p>
      ${assigned ? stage(`<h2>${esc(s.judul)}</h2>${groupCards(k.groups, { roles: assigned })}`) : ""}`;
  }

  App.actions["kelas-roles"] = () => {
    const k = K();
    const s = D.SCENARIOS.find((x) => x.id === (k.scenario || D.SCENARIOS[0].id));
    const list = k.groups.map((g) => {
      const order = Core.shuffle(g.map((_, i) => i));
      const out = [];
      order.forEach((memberIdx, pos) => {
        out[memberIdx] = pos < s.roles.length ? s.roles[pos].nama : "Pengamat";
      });
      return out;
    });
    App.set("@kelas.roles", { scenario: s.id, list });
    App.rerender();
  };

  // Layar penuh ditandai kelas pada <html> agar tetap aktif saat isi Mode Kelas dirender ulang.
  // Fullscreen API dipakai bila ada (Android, desktop, iPad); iPhone cukup memakai tampilan tetap layar penuh.
  const html = document.documentElement;
  const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement;
  function exitFs() {
    html.classList.remove("kelas-fs");
    if (fsElement()) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
  }
  App.actions["kelas-fullscreen"] = () => {
    if (html.classList.contains("kelas-fs")) {
      exitFs();
      return App.rerender();
    }
    html.classList.add("kelas-fs");
    const req = html.requestFullscreen || html.webkitRequestFullscreen;
    if (req) {
      const res = req.call(html);
      if (res && res.catch) res.catch(() => {});
    }
    App.rerender();
  };
  ["fullscreenchange", "webkitfullscreenchange"].forEach((ev) =>
    document.addEventListener(ev, () => {
      if (!fsElement() && html.classList.contains("kelas-fs") && (html.requestFullscreen || html.webkitRequestFullscreen)) {
        html.classList.remove("kelas-fs");
        App.rerender();
      }
    })
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && html.classList.contains("kelas-fs")) {
      exitFs();
      App.rerender();
    }
  });
  root.addEventListener("hashchange", () => {
    if (html.classList.contains("kelas-fs")) exitFs();
  });

  App.routes.kelas = function (tab) {
    const t = ["kelompok", "nomor", "timer", "peran"].includes(tab) ? tab : "kelompok";
    const tabs = [
      ["kelompok", "👥 Kelompok"],
      ["nomor", "🔢 Nomor acak"],
      ["timer", "⏱ Timer"],
      ["peran", "🎭 Bagi peran"],
    ];
    const body = { kelompok: tabKelompok, nomor: tabNomor, timer: tabTimer, peran: tabPeran }[t]();
    return `${App.pageHead("Mode Kelas", "Alat bantu saat praktik mengajar di kelas SD. Tampilkan di proyektor dengan tombol layar penuh. Data kelas tersimpan terpisah dan tidak ikut ke portofolio.")}
      <div class="tabs" role="tablist">${tabs.map(([id, label]) => `<button role="tab" aria-selected="${id === t}" data-action="go" data-href="#/kelas/${id}">${label}</button>`).join("")}</div>${body}`;
  };
})(typeof self !== "undefined" ? self : this);
