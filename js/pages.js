/* Halaman: Beranda, Materi, Kooperatif, Bermain Peran, Kuis, Refleksi & Sikap. */
(function (root) {
  "use strict";
  const App = root.App;
  const D = root.DATA;
  const Core = root.Core;
  const { esc } = Core;
  const R = App.routes;

  const koopDone = (id) => Core.countDone(App.record("koop", id).done, App.KOOP_STAGES[id].length);
  const rpDone = (id) => Core.countDone(App.record("rp", id).done, App.RP_STAGES.length);
  App.koopDone = koopDone;
  App.rpDone = rpDone;

  App.progressSummary = function () {
    const koopFull = D.COOP_TYPES.filter((t) => koopDone(t.id) === App.KOOP_STAGES[t.id].length).length;
    const rpFull = D.SCENARIOS.filter((s) => rpDone(s.id) === App.RP_STAGES.length).length;
    const sikap = Core.attitudeScore(D.ATTITUDE, D.DIMENSIONS, App.state.sikap.self);
    return { koopFull, rpFull, quizBest: App.state.quiz.best, sikap };
  };

  const synTable = (rows) =>
    `<div class="table-wrap"><table><thead><tr><th>No</th><th>Tahap</th><th>Kegiatan guru</th><th>Kegiatan siswa</th></tr></thead><tbody>${rows
      .map((s, i) => `<tr><td>${i + 1}</td><td><strong>${esc(s.nama)}</strong></td><td>${esc(s.guru)}</td><td>${esc(s.siswa)}</td></tr>`)
      .join("")}</tbody></table></div>`;

  // ---------- Beranda ----------
  R.beranda = function () {
    const p = App.progressSummary();
    const nama = App.state.profile.nama;
    return `<section class="hero"><p class="chip gold">Model No. 3 + No. 4 · Pendidikan Pancasila SD</p>
        <h1>SERASI: Sinergi Kooperatif &amp; Bermain Peran</h1>
        <p>Laboratorium pembelajaran untuk mahasiswa PGSD: rasakan sendiri <strong>Cooperative Learning</strong> (Jigsaw, STAD, Numbered Heads Together, Think-Pair-Share) untuk memahami keberagaman suku, agama, dan budaya, lalu terapkan nilainya melalui <strong>Role Playing</strong> musyawarah memilih ketua kelas.</p>
        <div class="row"><a class="btn btn-secondary" href="#/kooperatif">Mulai Kooperatif</a><a class="btn btn-secondary" href="#/bermain-peran">Mulai Bermain Peran</a></div></section>
      ${nama ? `<p>Selamat datang kembali, <strong>${esc(nama)}</strong>.</p>` : `<div class="alert alert-info">Isi identitas di menu <a href="#/portofolio">Portofolio</a> agar hasil belajarmu dapat dikirim ke dosen.</div>`}
      <h2>Mengapa digabung?</h2>
      <div class="table-wrap"><table><thead><tr><th>No</th><th>Model</th><th>Cocok untuk</th><th>Contoh materi</th></tr></thead><tbody>
        <tr><td>3</td><td><strong>Cooperative Learning</strong> (Jigsaw, STAD, NHT, TPS)</td><td>Kerja sama, toleransi, tanggung jawab</td><td>Keberagaman suku, agama, dan budaya</td></tr>
        <tr><td>4</td><td><strong>Role Playing</strong> (bermain peran)</td><td>Sikap demokratis dan empati</td><td>Musyawarah memilih ketua kelas</td></tr></tbody></table></div>
      <div class="flow">${D.INTEGRATION_FLOW.map((f) => `<div class="flow-step"><strong>${esc(f.label)}</strong><span class="small">${esc(f.detail)}</span></div>`).join("")}</div>
      <h2>Progres belajarmu</h2>
      <div class="grid grid-5">
        <a class="card card-link center" href="#/kooperatif"><div class="stat">${p.koopFull}/${D.COOP_TYPES.length}</div><span class="small">tipe kooperatif tuntas</span></a>
        <a class="card card-link center" href="#/bermain-peran"><div class="stat">${p.rpFull}/${D.SCENARIOS.length}</div><span class="small">skenario bermain peran</span></a>
        <a class="card card-link center" href="#/kuis"><div class="stat">${p.quizBest === null ? "-" : p.quizBest}</div><span class="small">skor kuis terbaik</span></a>
        <a class="card card-link center" href="#/refleksi"><div class="stat">${p.sikap.overall === null ? "-" : p.sikap.overall}</div><span class="small">skor sikap diri</span></a>
        <a class="card card-link center" href="#/lkpd"><div class="stat">🖨</div><span class="small">cetak LKPD</span></a>
      </div>`;
  };

  // ---------- Materi ----------
  R.materi = function (tab) {
    const t = ["kooperatif", "bermain-peran", "pancasila"].includes(tab) ? tab : "kooperatif";
    const tabs = [
      ["kooperatif", "Cooperative Learning"],
      ["bermain-peran", "Role Playing"],
      ["pancasila", "Pancasila & CP"],
    ];
    let body = "";
    if (t === "kooperatif") {
      body = `<p>Pembelajaran kooperatif adalah model yang mengelompokkan siswa secara <strong>heterogen</strong> (kemampuan, jenis kelamin, latar belakang suku/agama) untuk mencapai tujuan bersama. Keberhasilan kelompok bergantung pada keberhasilan setiap anggotanya.</p>
        <h3>Lima unsur pembelajaran kooperatif</h3><div class="grid grid-3">${D.COOP_ELEMENTS.map((e, i) => `<div class="card"><span class="chip">${i + 1}</span><h4>${esc(e.nama)}</h4><p class="small">${esc(e.detail)}</p></div>`).join("")}</div>
        ${D.COOP_TYPES.map((c) => `<details ${c.id === "jigsaw" ? "open" : ""}><summary>${c.ikon} ${esc(c.nama)} — <span class="muted">${esc(c.tokoh)}</span></summary><p>${esc(c.ringkas)} <span class="chip gold">${esc(c.fokus)}</span></p>${synTable(c.sintaks)}<a class="btn btn-sm" href="#/kooperatif/${c.id}">Praktikkan ${esc(c.nama)}</a></details>`).join("")}
        <div class="alert alert-info"><strong>Kaitan nilai Pancasila:</strong> kelompok heterogen melatih toleransi (sila 1–3), pembagian tugas yang adil melatih keadilan (sila 5), dan pengambilan keputusan kelompok melatih musyawarah (sila 4).</div>`;
    } else if (t === "bermain-peran") {
      body = `<p>Bermain peran (<em>role playing</em>) adalah model yang meminta siswa memerankan tokoh dalam situasi bermasalah, lalu mendiskusikan tindakan para tokoh. Melalui pengalaman “menjadi orang lain”, siswa belajar <strong>empati</strong> dan mempraktikkan <strong>sikap demokratis</strong> seperti bermusyawarah, menghargai pendapat, dan menerima keputusan bersama.</p>
        <h3>Sembilan tahap bermain peran (Shaftel &amp; Shaftel)</h3>${synTable(D.RP_SYNTAX)}
        <div class="grid grid-2"><div class="card gold"><h4>Tips untuk guru SD</h4><ul><li>Gunakan situasi dekat dengan kehidupan siswa (ketua kelas, kesepakatan kelas, karya wisata).</li><li>Siapkan kartu peran berisi watak, tujuan, dan perasaan tokoh.</li><li>Beri setiap pengamat lembar observasi agar semua siswa terlibat.</li><li>Tekankan bahwa yang dinilai adalah tindakan tokoh, bukan pribadi pemeran.</li></ul></div>
        <div class="card gold"><h4>Musyawarah mufakat &amp; voting</h4><p class="small">Musyawarah mufakat diutamakan. Jika mufakat tidak tercapai, pemungutan suara dilakukan secara jujur dan bebas, dan hasilnya diterima bersama dengan lapang dada (sila ke-4).</p></div></div>`;
    } else {
      body = `<div class="grid grid-5">${D.SILA.map((s) => `<div class="card sila-card"><div class="ikon" aria-hidden="true">${s.ikon}</div><strong>Sila ke-${s.n}</strong><p class="small">${esc(s.nama)}</p><span class="chip gold">${esc(s.simbol)}</span></div>`).join("")}</div>
        <h3>${esc(D.CP.judul)}</h3><ul>${D.CP.poin.map((p) => `<li>${esc(p)}</li>`).join("")}</ul><p class="small muted">${esc(D.CP.catatan)}</p>
        <h3>Materi keberagaman</h3><div class="grid grid-2">${D.TOPICS.map((x) => `<details><summary>${x.ikon} ${esc(x.judul)}</summary>${x.teks.map((p) => `<p>${esc(p)}</p>`).join("")}</details>`).join("")}</div>`;
    }
    return `${App.pageHead("Materi", "Landasan konsep Cooperative Learning, Role Playing, dan materi Pendidikan Pancasila yang dipakai di laboratorium ini.")}
      <div class="tabs" role="tablist">${tabs.map(([id, label]) => `<button role="tab" aria-selected="${id === t}" data-action="go" data-href="#/materi/${id}">${label}</button>`).join("")}</div>${body}`;
  };

  // ---------- Kooperatif ----------
  R.kooperatif = function (typeId, n) {
    const type = D.COOP_TYPES.find((c) => c.id === typeId);
    if (type) {
      return App.renderActivity({
        kind: "koop",
        id: type.id,
        n,
        stages: App.KOOP_STAGES[type.id],
        sintaks: type.sintaks,
        baseHash: "#/kooperatif/" + type.id,
        title: type.ikon + " " + esc(type.nama),
        crumb: `<a href="#/kooperatif">Kooperatif</a> › ${esc(type.nama)}`,
        intro: esc(type.ringkas) + " Materi: keberagaman suku, agama, budaya, dan bahasa.",
      });
    }
    return `${App.pageHead("Lab Cooperative Learning", "Pilih tipe pembelajaran kooperatif. Setiap tipe disimulasikan bersama tim virtual (" + D.TEAM.nama + ": " + D.TEAM.anggota.join(", ") + ") dengan materi keberagaman suku, agama, budaya, dan bahasa.")}
      <div class="grid grid-2">${D.COOP_TYPES.map((c) => {
        const done = koopDone(c.id);
        const total = App.KOOP_STAGES[c.id].length;
        return `<a class="card card-link accent" href="#/kooperatif/${c.id}"><div class="row-between"><h3>${c.ikon} ${esc(c.nama)}</h3><span class="chip ${done === total ? "ok" : ""}">${done}/${total}</span></div>
          <p class="small muted">${esc(c.tokoh)}</p><p>${esc(c.ringkas)}</p><span class="chip gold">${esc(c.fokus)}</span>
          <div class="progress"><span style="width:${(done / total) * 100}%"></span></div></a>`;
      }).join("")}</div>`;
  };

  // ---------- Bermain Peran ----------
  R["bermain-peran"] = function (id, n) {
    const s = App.scenarioById(id);
    if (s) {
      return App.renderActivity({
        kind: "rp",
        id: s.id,
        n,
        stages: App.RP_STAGES,
        sintaks: D.RP_SYNTAX,
        baseHash: "#/bermain-peran/" + s.id,
        title: "🎭 " + esc(s.judul),
        crumb: `<a href="#/bermain-peran">Bermain Peran</a> › ${esc(s.judul)}`,
        intro: `${esc(s.fase)} · ${s.silaKunci.map((k) => App.silaLabel(k)).join(", ")}`,
      });
    }
    return `${App.pageHead("Lab Role Playing", "Perankan tokoh dalam situasi musyawarah. Setiap pilihan dialogmu dinilai dari sisi sikap demokratis dan empati, lalu dievaluasi dan diperankan ulang.")}
      <div class="grid grid-3">${D.SCENARIOS.map((sc, i) => {
        const done = rpDone(sc.id);
        const total = App.RP_STAGES.length;
        return `<a class="card card-link ${i === 0 ? "accent" : "gold"}" href="#/bermain-peran/${sc.id}"><div class="row-between"><span class="chip gold">${esc(sc.fase)}</span><span class="chip ${done === total ? "ok" : ""}">${done}/${total}</span></div>
          <h3>${esc(sc.judul)}</h3><p>${esc(sc.ringkas)}</p><p class="small">Peran: ${sc.roles.map((r) => esc(r.nama.split(" — ")[1])).join(", ")}</p>
          <div class="progress"><span style="width:${(done / total) * 100}%"></span></div></a>`;
      }).join("")}</div>`;
  };

  // ---------- Kuis ----------
  R.kuis = function () {
    const q = App.state.quiz;
    const submitted = q.submitted;
    const res = submitted ? Core.scoreQuiz(D.QUIZ, q.current) : null;
    const answered = D.QUIZ.filter((x) => q.current[x.id] !== undefined).length;
    return `${App.pageHead("Kuis Konsep", "15 soal tentang Cooperative Learning, Role Playing, dan penerapannya dalam Pendidikan Pancasila. KKM " + D.QUIZ_KKM + ".")}
      ${res ? `<div class="alert ${res.score >= D.QUIZ_KKM ? "alert-ok" : "alert-warn"}"><strong>Skor: ${res.score}</strong> (${res.correct}/${res.total} benar) — ${res.score >= D.QUIZ_KKM ? "Tuntas" : "Belum tuntas, pelajari pembahasan lalu coba lagi"}. Skor terbaik: ${q.best}.</div>` : `<p class="chip">${answered}/${D.QUIZ.length} terjawab</p>`}
      ${D.QUIZ.map((x, i) => App.mcq("quiz.current", x, i, { reveal: submitted })).join("")}
      <div class="row">${submitted ? `<button class="btn" data-action="quiz-reset">Ulangi kuis</button>` : `<button class="btn" data-action="quiz-submit">Kumpulkan</button>`}</div>
      ${q.attempts.length ? `<h3>Riwayat</h3><ul>${q.attempts.map((a) => `<li>${Core.formatDate(a.at)} — skor ${a.score}</li>`).join("")}</ul>` : ""}`;
  };
  App.actions["quiz-submit"] = function () {
    const q = App.state.quiz;
    if (!App.allAnswered("quiz.current", D.QUIZ)) return App.toast("Jawab semua soal terlebih dahulu.", true);
    const res = Core.scoreQuiz(D.QUIZ, q.current);
    q.submitted = true;
    q.attempts.push({ score: res.score, at: new Date().toISOString() });
    q.best = q.best === null ? res.score : Math.max(q.best, res.score);
    App.save(true);
    App.rerender();
    window.scrollTo(0, 0);
  };
  App.actions["quiz-reset"] = function () {
    App.state.quiz.current = {};
    App.state.quiz.submitted = false;
    App.save(true);
    App.rerender();
    window.scrollTo(0, 0);
  };

  // ---------- Refleksi & Sikap ----------
  R.refleksi = function (tab) {
    const t = ["sikap", "teman", "refleksi"].includes(tab) ? tab : "sikap";
    const tabs = [
      ["sikap", "Penilaian diri"],
      ["teman", "Penilaian antarteman"],
      ["refleksi", "Refleksi"],
    ];
    let body = "";
    if (t === "sikap") {
      const res = Core.attitudeScore(D.ATTITUDE, D.DIMENSIONS, App.state.sikap.self);
      const rows = D.ATTITUDE.map((s) => `<tr><td>${esc(s.teks)}</td>${D.SCALE.map((_, i) => `<td><input type="radio" name="self-${s.id}" aria-label="${esc(D.SCALE[i])}" data-bind="sikap.self.${s.id}" data-num value="${i + 1}" data-rerender ${Number(App.state.sikap.self[s.id]) === i + 1 ? "checked" : ""} /></td>`).join("")}</tr>`).join("");
      body = `<p>Nilailah sikapmu selama kegiatan kooperatif dan bermain peran secara jujur.</p>
        <div class="table-wrap"><table class="likert"><thead><tr><th>Pernyataan</th>${D.SCALE.map((s) => `<th>${s}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>
        <h3>Hasil</h3><div class="table-wrap"><table><thead><tr><th>Dimensi</th><th>Skor</th><th>Predikat</th></tr></thead><tbody>${res.dimensions.map((d) => `<tr><td>${esc(d.label)}</td><td>${d.score === null ? "-" : d.score}</td><td>${d.predicate.label}</td></tr>`).join("")}<tr><th>Rata-rata</th><th>${res.overall === null ? "-" : res.overall}</th><th></th></tr></tbody></table></div>`;
    } else if (t === "teman") {
      const peer = App.state.sikap.peer || {};
      body = `<p>Nilailah salah satu teman kelompokmu (skala 1–4).</p>${App.input("sikap.peerName", { label: "Nama teman yang dinilai" })}
        <div class="table-wrap"><table class="likert"><thead><tr><th>Aspek</th>${[1, 2, 3, 4].map((n) => `<th>${n}</th>`).join("")}</tr></thead><tbody>${D.PEER_ASPECTS.map((a) => `<tr><td>${esc(a.label)}</td>${[1, 2, 3, 4].map((n) => `<td><input type="radio" name="peer-${a.id}" aria-label="${esc(a.label)} ${n}" data-bind="sikap.peer.${a.id}" data-num value="${n}" ${Number(peer[a.id]) === n ? "checked" : ""} /></td>`).join("")}</tr>`).join("")}</tbody></table></div>
        ${App.textArea("sikap.peerNote", { label: "Catatan untuk teman (apresiasi dan saran)", rows: 3 })}`;
    } else {
      body = D.REFLECTION.map((r) => App.textArea("refleksi." + r.id, { label: esc(r.label), rows: 3 })).join("");
    }
    return `${App.pageHead("Refleksi & Sikap", "Penilaian sikap kerja sama, toleransi, tanggung jawab, demokratis, dan empati, serta refleksi pengalaman belajar.")}
      <div class="tabs" role="tablist">${tabs.map(([id, label]) => `<button role="tab" aria-selected="${id === t}" data-action="go" data-href="#/refleksi/${id}">${label}</button>`).join("")}</div>${body}
      <p class="small muted">Tersimpan otomatis.</p>`;
  };
})(typeof self !== "undefined" ? self : this);
