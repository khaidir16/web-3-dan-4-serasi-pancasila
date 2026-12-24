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
    const tes = App.tesSummary(App.state);
    const fb = App.state.feedback;
    return `${App.pageHead("Portofolio", "Identitas, rekap progres, cadangan data, dan umpan balik dosen.")}
      <div class="grid grid-2">
        <section class="card"><h2>Identitas</h2>${App.input("profile.nama", { label: "Nama lengkap" })}${App.input("profile.nim", { label: "NIM" })}${App.input("profile.kelas", { label: "Kelas/rombel" })}${App.input("profile.prodi", { label: "Program studi", hint: "Contoh: PGSD" })}</section>
        <section class="card"><h2>Rekap</h2><ul><li>Tipe kooperatif tuntas: <strong>${p.koopFull}/${D.COOP_TYPES.length}</strong></li><li>Skenario bermain peran tuntas: <strong>${p.rpFull}/${D.SCENARIOS.length}</strong></li><li>Kuis terbaik: <strong>${p.quizBest === null ? "-" : p.quizBest}</strong></li><li>Skor sikap diri: <strong>${p.sikap.overall === null ? "-" : p.sikap.overall}</strong></li><li>Pretest → posttest: <strong>${tes.pre ?? "-"} → ${tes.post ?? "-"}</strong>${tes.gain ? ` (N-gain ${tes.gain.g}, ${tes.gain.kategori})` : ""}</li></ul>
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
    const tes = App.tesSummary(st);
    return `${App.pageHead(esc(st.profile.nama || "-") + " <span class='muted small'>(" + esc(st.profile.nim) + ")</span>", esc([st.profile.kelas, st.profile.prodi].filter(Boolean).join(" · ")), `<a href="#/dosen">Dosen</a> › Penilaian`)}
      <div class="grid grid-5">${[["Kooperatif", g.koop], ["Bermain peran", g.rp], ["Kuis terbaik", g.kuis], ["Nilai akhir", g.final], ["Huruf", g.grade]].map(([l, v]) => `<div class="card center"><div class="stat">${v === null ? "-" : v}</div><span class="small">${l}</span></div>`).join("")}</div>
      <p class="small muted">Bobot nilai akhir: kooperatif ${D.FINAL_WEIGHTS.koop * 100}%, bermain peran ${D.FINAL_WEIGHTS.rp * 100}%, kuis ${D.FINAL_WEIGHTS.kuis * 100}%. Skor sikap diri (${sikap.overall === null ? "-" : sikap.overall}) bersifat formatif. Pretest → posttest: ${tes.pre ?? "-"} → ${tes.post ?? "-"}${tes.gain ? ` (N-gain ${tes.gain.g}, ${tes.gain.kategori})` : ""}.</p>
      ${progressTables(sum)}
      <h2>Jawaban Cooperative Learning</h2>${koopAnswers || "<p class='muted'>Belum ada.</p>"}
      <h3>Rubrik Cooperative Learning</h3>${rubricTable(D.RUBRIC_KOOP, base + ".grades.koop")}
      <h2>Jawaban Role Playing</h2>${rpAnswers || "<p class='muted'>Belum ada.</p>"}
      <h3>Rubrik Role Playing</h3>${rubricTable(D.RUBRIC_RP, base + ".grades.rp")}
      <h2>Refleksi mahasiswa</h2>${D.REFLECTION.map((r) => ((st.refleksi || {})[r.id] ? `<p><strong>${esc(r.label)}</strong></p><div class="locked-answer">${esc(st.refleksi[r.id])}</div>` : "")).join("") || "<p class='muted'>Belum diisi.</p>"}
      <h2>Catatan &amp; umpan balik</h2>${App.textArea(base + ".catatan", { label: "Catatan untuk mahasiswa", rows: 4 })}
      <button class="btn" data-action="export-feedback" data-key="${esc(key)}">⬇ Unduh umpan balik untuk mahasiswa</button>`;
  }

  // ---------- Penelitian ----------
  const avgOf = (xs) => {
    const v = xs.filter((x) => typeof x === "number" && !Number.isNaN(x));
    return v.length ? Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 100) / 100 : null;
  };
  const fmt = (v) => (v === null || v === undefined ? "-" : v);

  function researchRows() {
    return Object.values(App.dosen.students).map((e) => {
      const st = e.portfolio;
      const t = App.tesSummary(st);
      const sum = activitySummary(st);
      const rp = sum.rp.filter((r) => r.s1 && r.s1.complete);
      const rp2 = sum.rp.filter((r) => r.s2 && r.s2.complete);
      const sikap = Core.attitudeScore(D.ATTITUDE, D.DIMENSIONS, (st.sikap || {}).self);
      return {
        p: st.profile,
        st,
        pre: t.pre,
        post: t.post,
        gain: t.gain,
        dem1: avgOf(rp.map((r) => r.s1.demokratis)),
        emp1: avgOf(rp.map((r) => r.s1.empati)),
        dem2: avgOf(rp2.map((r) => r.s2.demokratis)),
        emp2: avgOf(rp2.map((r) => r.s2.empati)),
        sikap,
        kuis: st.quiz ? st.quiz.best : null,
      };
    });
  }

  function itemTable(title, kind, rows) {
    const resp = rows.filter((r) => r.st.tes && r.st.tes[kind]).map((r) => r.st.tes[kind].answers);
    if (resp.length < 2) return `<h3>${title}</h3><p class="muted">Butuh minimal 2 mahasiswa yang sudah mengerjakan.</p>`;
    const a = Core.itemAnalysis(D.TES, resp);
    return `<h3>${title} <span class="chip">n = ${a.n}</span> <span class="chip gold">KR-20 = ${fmt(a.kr20)}</span></h3>
      <div class="table-wrap"><table><thead><tr><th>Butir</th><th>Kesukaran (p)</th><th>Kategori</th><th>Daya beda (D)</th><th>Kategori</th></tr></thead><tbody>${a.items
        .map((it, i) => `<tr><td title="${esc(D.TES[i].soal)}">${i + 1}</td><td>${fmt(it.p)}</td><td>${it.pLabel}</td><td>${fmt(it.d)}</td><td>${it.dLabel === "Jelek" ? `<span class="chip warn">${it.dLabel}</span>` : it.dLabel}</td></tr>`)
        .join("")}</tbody></table></div>`;
  }

  function choiceRecap() {
    const students = Object.values(App.dosen.students).map((e) => e.portfolio);
    return D.SCENARIOS.map((s) => {
      const roles = s.roles
        .map((r) => {
          const runs = students.map((st) => (((st.rp || {})[s.id] || {}).data || {})).filter((d) => d.peran === r.id && d.run1);
          if (!runs.length) return "";
          const scenes = r.keputusan
            .map((dec, i) => {
              const best = dec.opsi.reduce((a, b) => (b.demokratis + b.empati > a.demokratis + a.empati ? b : a));
              const counts = dec.opsi.map((o) => ({ o, c: runs.filter((d) => d.run1[i] === o.id).length }));
              return `<tr><td>Adegan ${i + 1}</td>${counts.map(({ o, c }) => `<td class="${o.id === best.id ? "best-choice" : ""}" title="${esc(o.teks)}">${o.id.toUpperCase()}: <strong>${c}</strong> <span class="small muted">(${Math.round((c / runs.length) * 100)}%)</span></td>`).join("")}</tr>`;
            })
            .join("");
          return `<p><strong>${esc(r.nama)}</strong> <span class="chip">${runs.length} mahasiswa</span></p><div class="table-wrap"><table><tbody>${scenes}</tbody></table></div>`;
        })
        .join("");
      return roles ? `<details><summary>${esc(s.judul)}</summary>${roles}<p class="small muted">Sel hijau = pilihan dengan skor demokratis + empati tertinggi. Arahkan kursor ke sel untuk membaca teks pilihan.</p></details>` : "";
    }).join("") || `<p class="muted">Belum ada data pemeranan.</p>`;
  }

  function researchPage() {
    const rows = researchRows();
    const done = rows.filter((r) => r.gain);
    const cats = ["Tinggi", "Sedang", "Rendah"].map((c) => [c, done.filter((r) => r.gain.kategori === c).length]);
    const meanPre = avgOf(done.map((r) => r.pre));
    const meanPost = avgOf(done.map((r) => r.post));
    const classGain = Core.nGain(meanPre, meanPost);
    return `${App.pageHead("Data Penelitian", "Rekap pretest-posttest, N-gain, analisis butir, dan sikap dari portofolio yang diimpor. Cocok untuk penelitian tindakan kelas atau artikel jurnal.", `<a href="#/dosen">Dosen</a> › Penelitian`)}
      <div class="row"><button class="btn" data-action="export-research">⬇ Data per mahasiswa (CSV)</button><button class="btn btn-secondary" data-action="export-items" data-kind="pre">⬇ Matriks butir pretest (CSV)</button><button class="btn btn-secondary" data-action="export-items" data-kind="post">⬇ Matriks butir posttest (CSV)</button></div>
      <h2>Ringkasan N-gain</h2>
      <div class="grid grid-5">${[["Mahasiswa lengkap", done.length + "/" + rows.length], ["Rata-rata pretest", fmt(meanPre)], ["Rata-rata posttest", fmt(meanPost)], ["Rata-rata N-gain", fmt(avgOf(done.map((r) => r.gain.g)))], ["N-gain kelas", classGain ? classGain.g + " (" + classGain.kategori + ")" : "-"]].map(([l, v]) => `<div class="card center"><div class="stat">${v}</div><span class="small">${l}</span></div>`).join("")}</div>
      <p class="small muted">Kategori N-gain (Hake, 1998): tinggi ≥ 0,7; sedang 0,3–0,7; rendah &lt; 0,3. Sebaran: ${cats.map(([c, n]) => c + " " + n).join(", ")}. "Rata-rata N-gain" adalah rata-rata gain individu, sedangkan "N-gain kelas" dihitung dari rata-rata pretest dan posttest.</p>
      <div class="table-wrap"><table><thead><tr><th>NIM</th><th>Nama</th><th>Pre</th><th>Post</th><th>N-gain</th><th>Kategori</th><th>Demokratis 1→2</th><th>Empati 1→2</th><th>Sikap diri</th></tr></thead><tbody>${rows
        .map((r) => `<tr><td>${esc(r.p.nim)}</td><td>${esc(r.p.nama)}</td><td>${fmt(r.pre)}</td><td>${fmt(r.post)}</td><td>${r.gain ? r.gain.g : "-"}</td><td>${r.gain ? r.gain.kategori : "-"}</td><td>${fmt(r.dem1)} → ${fmt(r.dem2)}</td><td>${fmt(r.emp1)} → ${fmt(r.emp2)}</td><td>${fmt(r.sikap.overall)}</td></tr>`)
        .join("")}</tbody></table></div>
      <h2>Analisis butir tes</h2>
      <p class="small muted">Kesukaran: mudah &gt; 0,7; sedang 0,3–0,7; sukar &lt; 0,3. Daya beda dari 27% kelompok atas dan bawah: sangat baik ≥ 0,4; baik ≥ 0,3; cukup ≥ 0,2; jelek &lt; 0,2. KR-20 setara dengan Cronbach's alpha untuk butir benar-salah.</p>
      <div class="grid grid-2"><div>${itemTable("Pretest", "pre", rows)}</div><div>${itemTable("Posttest", "post", rows)}</div></div>
      <h2>Rekap pilihan bermain peran (pemeranan pertama)</h2>${choiceRecap()}`;
  }

  App.actions["export-research"] = function () {
    const head = ["NIM", "Nama", "Kelas", "Pretest", "Posttest", "N-gain", "Kategori N-gain", "Kuis terbaik", "Demokratis P1", "Empati P1", "Demokratis P2", "Empati P2", ...D.DIMENSIONS.map((d) => "Skor " + d.label), "Sikap rata-rata"];
    const rows = researchRows().map((r) => [r.p.nim, r.p.nama, r.p.kelas, r.pre ?? "", r.post ?? "", r.gain ? r.gain.g : "", r.gain ? r.gain.kategori : "", r.kuis ?? "", r.dem1 ?? "", r.emp1 ?? "", r.dem2 ?? "", r.emp2 ?? "", ...r.sikap.dimensions.map((d) => d.score ?? ""), r.sikap.overall ?? ""]);
    App.download("data-penelitian-serasi.csv", "\ufeff" + Core.toCSV([head, ...rows]), "text/csv;charset=utf-8");
  };
  App.actions["export-items"] = function (el) {
    const kind = el.dataset.kind;
    const students = researchRows().filter((r) => r.st.tes && r.st.tes[kind]);
    if (!students.length) return App.toast("Belum ada data " + (kind === "pre" ? "pretest" : "posttest") + ".", true);
    const a = Core.itemAnalysis(D.TES, students.map((r) => r.st.tes[kind].answers));
    const head = ["NIM", "Nama", ...D.TES.map((_, i) => "B" + (i + 1)), "Total"];
    const rows = students.map((r, i) => [r.p.nim, r.p.nama, ...a.matrix[i], a.matrix[i].reduce((x, y) => x + y, 0)]);
    App.download(`matriks-butir-${kind === "pre" ? "pretest" : "posttest"}-serasi.csv`, "\ufeff" + Core.toCSV([head, ...rows]), "text/csv;charset=utf-8");
  };

  R.dosen = function (key) {
    if (key === "_riset") return researchPage();
    if (key) return studentDetail(key);
    const list = Object.entries(App.dosen.students);
    return `${App.pageHead("Ruang Dosen", "Impor berkas portofolio mahasiswa, nilai dengan rubrik analitik, lalu kirim umpan balik. Data dosen tersimpan terpisah di browser ini.")}
      <div class="row"><label class="btn file-btn">⬆ Impor portofolio (bisa banyak)<input type="file" accept="application/json,.json" multiple data-file="dosenImport" hidden /></label>
      ${list.length ? `<button class="btn btn-secondary" data-action="export-csv">⬇ Rekap nilai (CSV)</button><a class="btn btn-secondary" href="#/dosen/_riset">📊 Data penelitian</a>` : ""}</div>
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
