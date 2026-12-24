/* Halaman: Portofolio mahasiswa, Ruang Dosen, dan Pengaturan. */
(function (root) {
  "use strict";
  const App = root.App;
  const D = root.DATA;
  const Core = root.Core;
  const { esc } = Core;
  const R = App.routes;

  // ---------- Ringkasan isi portofolio (dipakai mahasiswa & dosen) ----------
  function activitySummary(st) {
    const koop = D.COOP_TYPES.map((c) => {
      const rec = (st.koop || {})[c.id] || { done: {}, data: {} };
      return { nama: c.nama, done: Core.countDone(rec.done, App.KOOP_STAGES[c.id].length), total: App.KOOP_STAGES[c.id].length, d: rec.data || {} };
    });
    const rp = D.SCENARIOS.map((s) => {
      const rec = (st.rp || {})[s.id] || { done: {}, data: {} };
      const d = rec.data || {};
      const r1 = d.peran ? App.roleOf(s, d.peran) : null;
      const r2 = d.peran2 ? App.roleOf(s, d.peran2) : null;
      return {
        s,
        done: Core.countDone(rec.done, App.RP_STAGES.length),
        total: App.RP_STAGES.length,
        d,
        r1,
        r2,
        s1: r1 ? Core.roleplayScore(r1.keputusan, d.run1) : null,
        s2: r2 ? Core.roleplayScore(r2.keputusan, d.run2) : null,
      };
    });
    return { koop, rp };
  }

  const progressTables = (sum) => `<div class="grid grid-2">
      <div class="card"><h3>Cooperative Learning</h3><table><tbody>${sum.koop.map((k) => `<tr><td>${esc(k.nama)}</td><td>${k.done}/${k.total}</td><td>${k.d.kuisSkor !== undefined && k.d.kuisSkor !== null ? "kuis " + k.d.kuisSkor : ""}</td></tr>`).join("")}</tbody></table></div>
      <div class="card"><h3>Role Playing</h3><table><tbody>${sum.rp.map((r) => `<tr><td>${esc(r.s.judul)}</td><td>${r.done}/${r.total}</td><td>${r.s1 && r.s1.complete ? "D " + r.s1.demokratis + " · E " + r.s1.empati : ""}${r.s2 && r.s2.complete ? " → D " + r.s2.demokratis + " · E " + r.s2.empati : ""}</td></tr>`).join("")}</tbody></table></div></div>`;

  function exportPortfolio() {
    const p = App.state.profile;
    if (!String(p.nim || "").trim() || !String(p.nama || "").trim()) return App.toast("Isi nama dan NIM terlebih dahulu.", true);
    App.save(true);
    const data = JSON.parse(JSON.stringify(App.state));
    delete data.feedback;
    const payload = { app: Core.APP_ID, type: "portfolio", schema: Core.SCHEMA_VERSION, exportedAt: new Date().toISOString(), data };
    App.download(`portofolio-serasi-${App.safeKey(p.nim)}.json`, JSON.stringify(payload, null, 2));
    App.toast("Portofolio diunduh. Kirim berkas ini kepada dosen.");
  }

  // ---------- Portofolio ----------
  R.portofolio = function () {
    const p = App.progressSummary();
    const sum = activitySummary(App.state);
    const fb = App.state.feedback;
    return `${App.pageHead("Portofolio", "Identitas, rekap progres, cadangan data, dan umpan balik dosen.")}
      <div class="grid grid-2">
        <section class="card"><h2>Identitas</h2>${App.input("profile.nama", { label: "Nama lengkap" })}${App.input("profile.nim", { label: "NIM" })}${App.input("profile.kelas", { label: "Kelas/rombel" })}${App.input("profile.prodi", { label: "Program studi", hint: "Contoh: PGSD" })}</section>
        <section class="card"><h2>Rekap</h2><ul><li>Tipe kooperatif tuntas: <strong>${p.koopFull}/${D.COOP_TYPES.length}</strong></li><li>Skenario bermain peran tuntas: <strong>${p.rpFull}/${D.SCENARIOS.length}</strong></li><li>Kuis terbaik: <strong>${p.quizBest === null ? "-" : p.quizBest}</strong></li><li>Skor sikap diri: <strong>${p.sikap.overall === null ? "-" : p.sikap.overall}</strong></li></ul>
          <div class="row"><button class="btn" data-action="export-portfolio">⬇ Unduh portofolio (JSON)</button>
          <label class="btn btn-secondary file-btn">⬆ Pulihkan cadangan<input type="file" accept="application/json,.json" data-file="restore" hidden /></label></div>
          <p class="small muted">Berkas portofolio juga berfungsi sebagai cadangan. Memulihkan akan menimpa data di browser ini.</p></section>
      </div>
      <h2>Progres aktivitas</h2>${progressTables(sum)}
      <h2>Umpan balik dosen</h2>
      ${fb ? `<div class="card gold"><p class="small muted">Diterima ${Core.formatDate(fb.createdAt)}</p><div class="grid grid-5">${[["Kooperatif", fb.scores.koop], ["Bermain peran", fb.scores.rp], ["Kuis", fb.scores.kuis], ["Nilai akhir", fb.scores.final], ["Huruf", fb.scores.grade]].map(([l, v]) => `<div class="center"><div class="stat">${v === null || v === undefined ? "-" : esc(v)}</div><span class="small">${l}</span></div>`).join("")}</div>${fb.catatan ? `<h3>Catatan dosen</h3><p class="pre">${esc(fb.catatan)}</p>` : ""}</div>` : `<p class="muted">Belum ada umpan balik.</p>`}
      <label class="btn btn-secondary file-btn">⬆ Impor umpan balik dosen<input type="file" accept="application/json,.json" data-file="feedback" hidden /></label>`;
  };

  App.actions["export-portfolio"] = exportPortfolio;

  App.files = {
    async restore(files) {
      const obj = await App.readJsonFile(files[0]);
      const v = Core.validatePortfolio(obj);
      if (!v.ok) return App.toast(v.reason, true);
      if (!confirm("Timpa data di browser ini dengan cadangan milik " + (obj.data.profile.nama || obj.data.profile.nim) + "?")) return;
      App.state = App.merge(App.defaultState(), obj.data);
      App.save(true);
      App.toast("Cadangan dipulihkan.");
      App.rerender();
    },
    async feedback(files) {
      const obj = await App.readJsonFile(files[0]);
      const v = Core.validateFeedback(obj, App.state.profile.nim);
      if (!v.ok) return App.toast(v.reason, true);
      App.state.feedback = obj;
      App.save(true);
      App.toast("Umpan balik dosen diterima.");
      App.rerender();
    },
    async dosenImport(files) {
      let added = 0;
      const errors = [];
      for (const f of files) {
        try {
          const obj = await App.readJsonFile(f);
          const v = Core.validatePortfolio(obj);
          if (!v.ok) {
            errors.push(f.name + ": " + v.reason);
            continue;
          }
          const key = App.safeKey(obj.data.profile.nim);
          const prev = App.dosen.students[key] || { grades: { koop: {}, rp: {} }, catatan: "" };
          App.dosen.students[key] = Object.assign(prev, { portfolio: obj.data, importedAt: new Date().toISOString() });
          added += 1;
        } catch (e) {
          errors.push(e.message);
        }
      }
      App.saveDosen();
      App.toast(added + " portofolio diimpor." + (errors.length ? " Gagal: " + errors.join("; ") : ""), errors.length > 0);
      App.rerender();
    },
  };

  // ---------- Dosen ----------
  function gradeOf(entry) {
    const koop = Core.scoreRubric(D.RUBRIC_KOOP, entry.grades.koop);
    const rp = Core.scoreRubric(D.RUBRIC_RP, entry.grades.rp);
    const kuis = entry.portfolio.quiz ? entry.portfolio.quiz.best : null;
    const parts = { koop: koop.ok ? koop.score : null, rp: rp.ok ? rp.score : null, kuis: typeof kuis === "number" ? kuis : null };
    const final = Core.finalScore(parts, D.FINAL_WEIGHTS);
    return { ...parts, final, grade: Core.letterGrade(final) };
  }

  function rubricTable(rubric, path) {
    const sel = App.get(path) || {};
    return `<div class="table-wrap"><table class="rubric"><thead><tr><th>Kriteria (bobot)</th>${[0, 1, 2, 3, 4].map((n) => `<th>${n}</th>`).join("")}</tr></thead><tbody>${rubric
      .map(
        (c) => `<tr><td><strong>${esc(c.judul)}</strong> <span class="chip">×${c.weight}</span><br /><span class="small muted">${esc(c.fokus)}</span></td>${c.levels
          .map((l) => `<td class="${Number(sel[c.id]) === l.score && sel[c.id] !== undefined ? "sel" : ""}"><label><input type="radio" name="${esc(path + c.id)}" data-bind="${esc(path)}.${c.id}" data-num value="${l.score}" data-rerender ${Number(sel[c.id]) === l.score && sel[c.id] !== undefined ? "checked" : ""} /> <strong>${l.label}</strong><br />${esc(l.descriptor)}</label></td>`)
          .join("")}</tr>`
      )
      .join("")}</tbody></table></div>`;
  }

  function studentDetail(key) {
    const e = App.dosen.students[key];
    if (!e) return `<div class="alert alert-err">Data mahasiswa tidak ditemukan. <a href="#/dosen">Kembali</a></div>`;
    e.grades = e.grades || { koop: {}, rp: {} };
    const st = e.portfolio;
    const sum = activitySummary(st);
    const g = gradeOf(e);
    const base = "@dosen.students." + key;
    const koopAnswers = sum.koop
      .filter((k) => k.done > 0)
      .map((k) => {
        const d = k.d;
        const items = [["Catatan ahli", d.catatan], ["Diskusi ahli", d.diskusi], ["Kesimpulan", d.kesimpulan], ["Tutor sebaya", d.tutor], ["Refleksi", d.refleksi], ["Think", d.think], ["Pair", d.pair], ["Share", d.share]].filter(([, v]) => v);
        const nht = d.tim ? D.NHT_QUESTIONS.map((q, i) => ["Jawaban tim P" + (i + 1), d.tim[q.id]]).filter(([, v]) => v) : [];
        return `<details><summary>${esc(k.nama)} — ${k.done}/${k.total} tahap</summary>${items.concat(nht).map(([l, v]) => `<p><strong>${l}:</strong></p><div class="locked-answer">${esc(v)}</div>`).join("") || "<p class='muted'>Belum ada jawaban tertulis.</p>"}
          ${d.think && d.pair ? `<p><strong>Perubahan Think → Pair:</strong></p>${App.diffHtml(d.think, d.pair)}` : ""}</details>`;
      })
      .join("");
    const rpAnswers = sum.rp
      .filter((r) => r.done > 0)
      .map((r) => {
        const d = r.d;
        const items = [["Pemanasan", d.pemanasan], ["Kalimat pembuka", d.pembuka], ...D.RP_EVAL.map((x) => [x.label, (d.eval || {})[x.id]]), ["Evaluasi II", d.eval2], ["Generalisasi", d.generalisasi], ["Komitmen", d.komitmen]].filter(([, v]) => v);
        return `<details><summary>${esc(r.s.judul)} — ${r.done}/${r.total} tahap</summary>
          <p>Peran: ${r.r1 ? esc(r.r1.nama) : "-"}${r.r2 ? " → ulang: " + esc(r.r2.nama) : ""}</p>
          ${r.s1 && r.s1.complete ? App.rpScoreBars(r.s1) : ""}${r.s2 && r.s2.complete ? `<p class="small">Pemeranan ulang:</p>${App.rpScoreBars(r.s2)}` : ""}
          ${items.map(([l, v]) => `<p><strong>${esc(l)}:</strong></p><div class="locked-answer">${esc(v)}</div>`).join("")}</details>`;
      })
      .join("");
    const sikap = Core.attitudeScore(D.ATTITUDE, D.DIMENSIONS, (st.sikap || {}).self);
    return `${App.pageHead(esc(st.profile.nama || "-") + " <span class='muted small'>(" + esc(st.profile.nim) + ")</span>", esc([st.profile.kelas, st.profile.prodi].filter(Boolean).join(" · ")), `<a href="#/dosen">Dosen</a> › Penilaian`)}
      <div class="grid grid-5">${[["Kooperatif", g.koop], ["Bermain peran", g.rp], ["Kuis terbaik", g.kuis], ["Nilai akhir", g.final], ["Huruf", g.grade]].map(([l, v]) => `<div class="card center"><div class="stat">${v === null ? "-" : v}</div><span class="small">${l}</span></div>`).join("")}</div>
      <p class="small muted">Bobot nilai akhir: kooperatif ${D.FINAL_WEIGHTS.koop * 100}%, bermain peran ${D.FINAL_WEIGHTS.rp * 100}%, kuis ${D.FINAL_WEIGHTS.kuis * 100}%. Skor sikap diri (${sikap.overall === null ? "-" : sikap.overall}) bersifat formatif.</p>
      ${progressTables(sum)}
      <h2>Jawaban Cooperative Learning</h2>${koopAnswers || "<p class='muted'>Belum ada.</p>"}
      <h3>Rubrik Cooperative Learning</h3>${rubricTable(D.RUBRIC_KOOP, base + ".grades.koop")}
      <h2>Jawaban Role Playing</h2>${rpAnswers || "<p class='muted'>Belum ada.</p>"}
      <h3>Rubrik Role Playing</h3>${rubricTable(D.RUBRIC_RP, base + ".grades.rp")}
      <h2>Refleksi mahasiswa</h2>${D.REFLECTION.map((r) => ((st.refleksi || {})[r.id] ? `<p><strong>${esc(r.label)}</strong></p><div class="locked-answer">${esc(st.refleksi[r.id])}</div>` : "")).join("") || "<p class='muted'>Belum diisi.</p>"}
      <h2>Catatan &amp; umpan balik</h2>${App.textArea(base + ".catatan", { label: "Catatan untuk mahasiswa", rows: 4 })}
      <button class="btn" data-action="export-feedback" data-key="${esc(key)}">⬇ Unduh umpan balik untuk mahasiswa</button>`;
  }

  R.dosen = function (key) {
    if (key) return studentDetail(key);
    const list = Object.entries(App.dosen.students);
    return `${App.pageHead("Ruang Dosen", "Impor berkas portofolio mahasiswa, nilai dengan rubrik analitik, lalu kirim umpan balik. Data dosen tersimpan terpisah di browser ini.")}
      <div class="row"><label class="btn file-btn">⬆ Impor portofolio (bisa banyak)<input type="file" accept="application/json,.json" multiple data-file="dosenImport" hidden /></label>
      ${list.length ? `<button class="btn btn-secondary" data-action="export-csv">⬇ Rekap nilai (CSV)</button>` : ""}</div>
      ${list.length ? `<div class="table-wrap"><table><thead><tr><th>NIM</th><th>Nama</th><th>Kelas</th><th>Kooperatif</th><th>Bermain peran</th><th>Kuis</th><th>Akhir</th><th></th></tr></thead><tbody>${list
        .map(([k, e]) => {
          e.grades = e.grades || { koop: {}, rp: {} };
          const g = gradeOf(e);
          const p = e.portfolio.profile;
          return `<tr><td>${esc(p.nim)}</td><td>${esc(p.nama)}</td><td>${esc(p.kelas)}</td><td>${g.koop === null ? "-" : g.koop}</td><td>${g.rp === null ? "-" : g.rp}</td><td>${g.kuis === null ? "-" : g.kuis}</td><td>${g.final === null ? "-" : g.final + " (" + g.grade + ")"}</td>
            <td class="row"><a class="btn btn-sm" href="#/dosen/${encodeURIComponent(k)}">Nilai</a><button class="btn btn-sm btn-danger" data-action="dosen-delete" data-key="${esc(k)}">Hapus</button></td></tr>`;
        })
        .join("")}</tbody></table></div>` : `<p class="muted">Belum ada portofolio yang diimpor.</p>`}`;
  };

  App.actions["export-feedback"] = function (el) {
    const e = App.dosen.students[el.dataset.key];
    const g = gradeOf(e);
    if (g.koop === null || g.rp === null) return App.toast("Lengkapi kedua rubrik terlebih dahulu.", true);
    const p = e.portfolio.profile;
    const fb = { app: Core.APP_ID, type: "feedback", nim: p.nim, nama: p.nama, scores: g, rubric: e.grades, catatan: e.catatan || "", createdAt: new Date().toISOString() };
    App.download(`umpan-balik-serasi-${App.safeKey(p.nim)}.json`, JSON.stringify(fb, null, 2));
  };
  App.actions["export-csv"] = function () {
    const rows = [["NIM", "Nama", "Kelas", "Prodi", "Kooperatif", "Bermain Peran", "Kuis", "Nilai Akhir", "Huruf"]];
    for (const e of Object.values(App.dosen.students)) {
      const g = gradeOf(e);
      const p = e.portfolio.profile;
      rows.push([p.nim, p.nama, p.kelas, p.prodi, g.koop ?? "", g.rp ?? "", g.kuis ?? "", g.final ?? "", g.grade]);
    }
    App.download("rekap-nilai-serasi.csv", "\ufeff" + Core.toCSV(rows), "text/csv;charset=utf-8");
  };
  App.actions["dosen-delete"] = function (el) {
    if (!confirm("Hapus data mahasiswa ini dari ruang dosen?")) return;
    delete App.dosen.students[el.dataset.key];
    App.saveDosen();
    App.rerender();
  };

  // ---------- Pengaturan ----------
  R.pengaturan = function () {
    const s = App.settings;
    return `${App.pageHead("Pengaturan", "Aksesibilitas tampilan dan pengelolaan data.")}
      <section class="card stack"><h2>Tampilan</h2>
        <div class="field"><label for="scale">Ukuran huruf</label><select id="scale" data-bind="@settings.scale" data-num>${[
          [0.9, "Kecil"],
          [1, "Normal"],
          [1.15, "Besar"],
          [1.3, "Sangat besar"],
        ].map(([v, l]) => `<option value="${v}" ${Number(s.scale) === v ? "selected" : ""}>${l}</option>`).join("")}</select></div>
        ${App.checkBool("@settings.contrast", "Kontras tinggi")}${App.checkBool("@settings.reduceMotion", "Kurangi animasi")}</section>
      <section class="card stack"><h2>Data</h2><p>Semua data tersimpan di browser perangkat ini. Unduh portofolio sebagai cadangan sebelum menghapus.</p>
        <div class="row"><button class="btn btn-secondary" data-action="export-portfolio">⬇ Unduh portofolio</button><button class="btn btn-danger" data-action="reset-all">Hapus semua data mahasiswa</button></div></section>`;
  };
  App.actions["reset-all"] = function () {
    if (!confirm("Hapus semua jawaban dan identitas di browser ini? Tindakan ini tidak dapat dibatalkan.")) return;
    App.state = App.defaultState();
    App.save(true);
    App.toast("Data dihapus.");
    location.hash = "#/beranda";
    App.rerender();
  };
})(typeof self !== "undefined" ? self : this);
