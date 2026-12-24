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
    return { koopFull, rpFull, quizBest: App.state.quiz.best, sikap, gain: App.tesSummary(App.state).gain };
  };

  const synTable = (rows) =>
    `<div class="table-wrap"><table><thead><tr><th>No</th><th>Tahap</th><th>Kegiatan guru</th><th>Kegiatan siswa</th></tr></thead><tbody>${rows
      .map((s, i) => `<tr><td>${i + 1}</td><td><strong>${esc(s.nama)}</strong></td><td>${esc(s.guru)}</td><td>${esc(s.siswa)}</td></tr>`)
      .join("")}</tbody></table></div>`;

  // ---------- Beranda ----------
  const ring = (pct, color, label) =>
    `<div class="ring" style="--p:${Math.max(0, Math.min(100, Math.round(pct)))};--rc:${color}" aria-hidden="true"><span>${label}</span></div>`;
  const miniBar = (done, total) => `<span class="mini-progress" aria-label="${done} dari ${total} tahap"><span style="width:${(done / total) * 100}%"></span></span>`;
  const count = (v) => (typeof v === "number" ? `<span data-count="${v}">${v}</span>` : v);

  R.beranda = function () {
    const p = App.progressSummary();
    const st = App.state;
    const nama = st.profile.nama;
    const koopStages = D.COOP_TYPES.reduce((a, c) => a + App.KOOP_STAGES[c.id].length, 0);
    const koopDoneAll = D.COOP_TYPES.reduce((a, c) => a + App.koopDone(c.id), 0);
    const rpStages = D.SCENARIOS.length * App.RP_STAGES.length;
    const rpDoneAll = D.SCENARIOS.reduce((a, s) => a + App.rpDone(s.id), 0);
    const tes = App.tesSummary(st);
    const stations = [
      { href: "#/kooperatif", emo: "🧩", done: p.koopFull >= 1 },
      { href: "#/kooperatif", emo: "🤝", done: p.koopFull === D.COOP_TYPES.length },
      { href: "#/bermain-peran", emo: "🎭", done: p.rpFull >= 1 },
      { href: "#/refleksi", emo: "💭", done: p.sikap.complete },
    ];
    const flow = D.INTEGRATION_FLOW.map((f, i) => {
      const s = stations[i];
      return `<a class="flow-step ${s.done ? "done" : ""}" href="${s.href}"><span class="emo" aria-hidden="true">${s.emo}</span><strong>${esc(f.label)}</strong><span class="small">${esc(f.detail)}</span><span class="done-tag">${s.done ? "✓ Selesai" : "Belum selesai"}</span></a>`;
    }).join("");
    const pc = (r, label, value, note) => `<div class="card progress-card">${r}<div><p class="muted small" style="margin:0">${label}</p><p class="stat">${value}</p><p class="small muted" style="margin:0">${note}</p></div></div>`;
    const features = [
      ["#/materi", "📘", "Materi", "Lima unsur kooperatif, sintaks empat tipe, sembilan tahap bermain peran, serta sila dan CP."],
      ["#/kooperatif", "🧩", "Lab Kooperatif", "Jigsaw, STAD, NHT, dan TPS bersama Tim Garuda dengan materi keberagaman."],
      ["#/bermain-peran", "🎭", "Lab Bermain Peran", `${D.SCENARIOS.length} skenario musyawarah dengan dialog bercabang dan pemungutan suara.`],
      ["#/kuis", "📝", "Kuis & Tes", `Pretest, posttest dengan N-gain, dan ${D.QUIZ.length} soal latihan berpembahasan.`],
      ["#/refleksi", "💭", "Refleksi & Sikap", "Penilaian diri, penilaian antarteman, dan refleksi terstruktur."],
      ["#/modul-ajar", "📄", "Modul Ajar & LKPD", "Modul ajar Kurikulum Merdeka siap unduh Word dan LKPD siap cetak."],
      ["#/kelas", "📽️", "Mode Kelas", "Bentuk kelompok heterogen, panggil nomor NHT, timer TPS, dan bagi peran."],
      ["#/portofolio", "📂", "Portofolio", "Rekap progres, cadangan data, dan umpan balik dosen."],
      ["#/dosen", "🎓", "Mode Dosen", "Nilai dengan rubrik, rekap CSV, dan data penelitian (N-gain, analisis butir)."],
    ].map(([href, e, t, d]) => `<a class="card card-link feature" href="${href}"><span class="emo" aria-hidden="true">${e}</span><h3>${t}</h3><p class="muted small">${esc(d)}</p></a>`).join("");

    return `<section class="hero">
        <div>
          <span class="eyebrow">Pendidikan Pancasila SD · Model No. 3 + No. 4</span>
          <h1>Laboratorium <span class="hl">Cooperative Learning</span> &amp; <span class="hl">Bermain Peran</span></h1>
          <p>Pahami <strong>keberagaman suku, agama, budaya, dan bahasa</strong> bersama tim melalui <strong>Jigsaw, STAD, NHT, dan Think-Pair-Share</strong>,
          lalu latih <strong>sikap demokratis dan empati</strong> lewat bermain peran <strong>musyawarah memilih ketua kelas</strong>.</p>
          <div class="row"><a class="btn" href="#/kooperatif">🧩 Mulai kooperatif</a><a class="btn btn-secondary" href="#/bermain-peran">🎭 Mulai bermain peran</a></div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <img class="mascot" src="assets/maskot.svg" alt="">
          <span class="float f1">🤝</span><span class="float f2">🗳️</span><span class="float f3">🌏</span><span class="float f4">⭐</span>
        </div>
        <span class="batik-ribbon" aria-hidden="true"></span>
      </section>
      ${nama
        ? `<div class="alert alert-ok welcome"><img src="assets/maskot.svg" alt=""><p>Selamat datang kembali, <strong>${esc(nama)}</strong>! Kamu sudah menuntaskan <strong>${p.koopFull}/${D.COOP_TYPES.length}</strong> tipe kooperatif dan <strong>${p.rpFull}/${D.SCENARIOS.length}</strong> skenario bermain peran.</p></div>`
        : `<div class="alert alert-info welcome"><img src="assets/maskot.svg" alt=""><p>Isi identitas di menu <a href="#/portofolio">Portofolio</a> agar hasil belajarmu dapat dikirim ke dosen.</p></div>`}
      ${st.tes.pre ? "" : `<div class="alert alert-warn">📝 Sebelum mulai, kerjakan <a href="#/kuis/pretest">pretest</a> (10 soal) agar peningkatan belajarmu bisa diukur.</div>`}
      <section class="stack" aria-labelledby="model-title">
        <h2 id="model-title" class="section-title"><span class="tag" aria-hidden="true">🎯</span>Dua model, satu tujuan</h2>
        <div class="grid grid-2">
          <div class="card model-card koop"><div class="band"><span class="big" aria-hidden="true">🧩</span><div><span class="chip ok">Model No. 3</span><h2>Cooperative Learning</h2></div></div>
            <div class="body"><p class="muted">Kerja sama, toleransi, dan tanggung jawab melalui materi keberagaman suku, agama, budaya, dan bahasa.</p>
            <ul>${D.COOP_TYPES.map((c) => `<li><span aria-hidden="true">${c.ikon}</span> ${esc(c.nama)} ${miniBar(App.koopDone(c.id), App.KOOP_STAGES[c.id].length)}</li>`).join("")}</ul>
            <a class="btn" href="#/kooperatif">Buka lab kooperatif →</a></div></div>
          <div class="card model-card rp"><div class="band"><span class="big" aria-hidden="true">🎭</span><div><span class="chip">Model No. 4</span><h2>Role Playing</h2></div></div>
            <div class="body"><p class="muted">Sikap demokratis dan empati lewat dialog bercabang, pemungutan suara, dan pemeranan ulang.</p>
            <ul>${D.SCENARIOS.map((s) => `<li><span aria-hidden="true">🗳️</span> ${esc(s.judul)} ${miniBar(App.rpDone(s.id), App.RP_STAGES.length)}</li>`).join("")}</ul>
            <a class="btn" href="#/bermain-peran">Buka lab bermain peran →</a></div></div>
        </div>
      </section>
      <section class="stack" aria-labelledby="alur-title">
        <h2 id="alur-title" class="section-title"><span class="tag" aria-hidden="true">🗺️</span>Peta petualangan belajar</h2>
        <div class="flow">${flow}</div>
        <p class="small muted">Menghargai keberagaman adalah wujud sila ke-3, Persatuan Indonesia. Bermusyawarah dan menerima keputusan bersama adalah wujud sila ke-4.</p>
      </section>
      <section class="stack" aria-labelledby="progres-title">
        <h2 id="progres-title" class="section-title"><span class="tag" aria-hidden="true">📈</span>Progres Anda</h2>
        <div class="grid grid-4">
          ${pc(ring((koopDoneAll / koopStages) * 100, "var(--s3)", Math.round((koopDoneAll / koopStages) * 100) + "%"), "Tahap kooperatif selesai", `${count(koopDoneAll)}/${koopStages}`, `${p.koopFull} tipe tuntas`)}
          ${pc(ring((rpDoneAll / rpStages) * 100, "var(--s2)", Math.round((rpDoneAll / rpStages) * 100) + "%"), "Tahap bermain peran selesai", `${count(rpDoneAll)}/${rpStages}`, `${p.rpFull} skenario tuntas`)}
          ${pc(ring(p.quizBest || 0, "var(--s4)", p.quizBest === null ? "–" : Math.round(p.quizBest)), "Kuis latihan terbaik", p.quizBest === null ? "–" : count(p.quizBest), `KKM ${D.QUIZ_KKM}`)}
          ${pc(ring(tes.gain ? tes.gain.g * 100 : 0, "var(--s1)", tes.gain ? tes.gain.g : "–"), "N-gain pretest → posttest", tes.gain ? tes.gain.kategori : "–", `Pretest ${tes.pre ?? "–"} · posttest ${tes.post ?? "–"}`)}
        </div>
      </section>
      <section class="stack" aria-labelledby="fitur-title">
        <h2 id="fitur-title" class="section-title"><span class="tag" aria-hidden="true">🧰</span>Fitur</h2>
        <div class="grid grid-features">${features}</div>
      </section>`;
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
        title: esc(type.nama),
        icon: type.ikon,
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
        title: esc(s.judul),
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

  // ---------- Kuis, pretest, posttest ----------
  App.tesSummary = function (st) {
    const t = (st && st.tes) || {};
    const pre = t.pre ? t.pre.score : null;
    const post = t.post ? t.post.score : null;
    return { pre, post, gain: Core.nGain(pre, post) };
  };

  function tesPanel(kind) {
    const t = App.state.tes;
    const done = t[kind];
    const otherDone = kind === "pre" ? t.post : t.pre;
    const label = kind === "pre" ? "Pretest" : "Posttest";
    if (kind === "post" && !t.pre) {
      return `<div class="alert alert-warn">Kerjakan <a href="#/kuis/pretest">pretest</a> terlebih dahulu agar peningkatan belajarmu dapat diukur.</div>`;
    }
    const intro =
      kind === "pre"
        ? `<div class="alert alert-info">Kerjakan pretest <strong>sebelum</strong> memulai aktivitas Kooperatif dan Bermain Peran. Kunci jawaban tidak ditampilkan agar posttest tetap valid. Pretest hanya dapat dikerjakan sekali.</div>`
        : `<div class="alert alert-info">Kerjakan posttest <strong>setelah</strong> menyelesaikan aktivitas. Soalnya sama dengan pretest. Hasilnya dibandingkan dengan pretest memakai N-gain.</div>`;
    const reveal = Boolean(done && (kind === "post" || otherDone));
    const progress = App.progressSummary();
    const warn = kind === "post" && !done && (progress.koopFull < D.COOP_TYPES.length || progress.rpFull < 1) ? `<div class="alert alert-warn small">Aktivitasmu belum lengkap (${progress.koopFull}/${D.COOP_TYPES.length} tipe kooperatif, ${progress.rpFull}/${D.SCENARIOS.length} skenario bermain peran). Posttest tetap bisa dikerjakan, tetapi sebaiknya selesaikan aktivitas dulu.</div>` : "";
    const answersPath = done ? "tes." + kind + ".answers" : "tes.draft." + kind;
    const sum = App.tesSummary(App.state);
    const result = done
      ? `<div class="alert alert-ok"><strong>${label} selesai</strong> (${Core.formatDate(done.at)}). Skor: <strong>${done.score}</strong>.${kind === "post" && sum.gain ? ` N-gain: <strong>${sum.gain.g}</strong> (${sum.gain.kategori}).` : ""}${kind === "pre" && !reveal ? " Pembahasan muncul setelah posttest." : ""}</div>`
      : "";
    return `${intro}${warn}${result}
      ${D.TES.map((q, i) => App.mcq(answersPath, q, i, { reveal, locked: Boolean(done) })).join("")}
      ${done ? "" : `<button class="btn" data-action="tes-submit" data-kind="${kind}">Kumpulkan ${label.toLowerCase()}</button>`}`;
  }

  App.actions["tes-submit"] = function (el) {
    const kind = el.dataset.kind;
    const t = App.state.tes;
    if (t[kind]) return;
    if (!App.allAnswered("tes.draft." + kind, D.TES)) return App.toast("Jawab semua soal terlebih dahulu.", true);
    if (!confirm("Kumpulkan sekarang? Jawaban tidak dapat diubah lagi.")) return;
    const answers = Object.assign({}, t.draft[kind]);
    t[kind] = { answers, score: Core.scoreQuiz(D.TES, answers).score, at: new Date().toISOString() };
    App.save(true);
    App.rerender();
    if (kind === "post" && App.confetti) App.confetti();
    window.scrollTo(0, 0);
  };

  function latihanPanel() {
    const q = App.state.quiz;
    const submitted = q.submitted;
    const res = submitted ? Core.scoreQuiz(D.QUIZ, q.current) : null;
    const answered = D.QUIZ.filter((x) => q.current[x.id] !== undefined).length;
    return `${res ? `<div class="alert ${res.score >= D.QUIZ_KKM ? "alert-ok" : "alert-warn"}"><strong>Skor: ${res.score}</strong> (${res.correct}/${res.total} benar) — ${res.score >= D.QUIZ_KKM ? "Tuntas" : "Belum tuntas, pelajari pembahasan lalu coba lagi"}. Skor terbaik: ${q.best}.</div>` : `<p class="chip">${answered}/${D.QUIZ.length} terjawab</p>`}
      ${D.QUIZ.map((x, i) => App.mcq("quiz.current", x, i, { reveal: submitted })).join("")}
      <div class="row">${submitted ? `<button class="btn" data-action="quiz-reset">Ulangi kuis</button>` : `<button class="btn" data-action="quiz-submit">Kumpulkan</button>`}</div>
      ${q.attempts.length ? `<h3>Riwayat</h3><ul>${q.attempts.map((a) => `<li>${Core.formatDate(a.at)} — skor ${a.score}</li>`).join("")}</ul>` : ""}`;
  }

  R.kuis = function (tab) {
    const t = App.state.tes;
    const def = t.pre ? "latihan" : "pretest";
    const cur = ["pretest", "latihan", "posttest"].includes(tab) ? tab : def;
    const tabs = [
      ["pretest", "Pretest" + (t.pre ? " ✓" : "")],
      ["latihan", "Kuis latihan"],
      ["posttest", "Posttest" + (t.post ? " ✓" : "")],
    ];
    const body = cur === "pretest" ? tesPanel("pre") : cur === "posttest" ? tesPanel("post") : latihanPanel();
    const desc = cur === "latihan" ? "15 soal latihan tentang Cooperative Learning, Role Playing, dan penerapannya dalam Pendidikan Pancasila. KKM " + D.QUIZ_KKM + ". Boleh diulang." : "Tes 10 soal untuk mengukur peningkatan pemahaman sebelum dan sesudah belajar dengan SERASI.";
    return `${App.pageHead("Kuis & Tes", desc)}
      <div class="tabs" role="tablist">${tabs.map(([id, label]) => `<button role="tab" aria-selected="${id === cur}" data-action="go" data-href="#/kuis/${id}">${label}</button>`).join("")}</div>${body}`;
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
    if (res.score >= D.QUIZ_KKM && App.confetti) App.confetti();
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
