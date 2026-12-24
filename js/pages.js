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
  const person = (x, y, shirt, skin) =>
    `<g><circle cx="${x}" cy="${y}" r="17" fill="${skin}"/><path d="M${x - 27} ${y + 50}q27-46 54 0z" fill="${shirt}"/></g>`;
  const HERO_ART = `<svg class="hero-art" viewBox="0 0 400 330" role="img" aria-label="Ilustrasi siswa beragam bekerja sama dan bermusyawarah">
      <ellipse cx="200" cy="300" rx="170" ry="18" fill="rgba(0,0,0,.18)"/>
      <circle cx="200" cy="170" r="128" fill="rgba(255,255,255,.12)"/>
      <path class="float" d="M200 22l6.6 13.4 14.8 2.2-10.7 10.4 2.5 14.7L200 55.8l-13.2 6.9 2.5-14.7-10.7-10.4 14.8-2.2z" fill="#ffd77a"/>
      <ellipse cx="200" cy="262" rx="118" ry="30" fill="#f2c14e"/>
      <ellipse cx="200" cy="256" rx="118" ry="30" fill="#ffd77a"/>
      ${person(112, 176, "#0d7a6b", "#c98d63")}${person(288, 176, "#6d3fc1", "#f2c7a5")}
      ${person(160, 200, "#ffffff", "#8d5a3b")}${person(240, 200, "#d99a1e", "#e8b48a")}
      <rect x="182" y="232" width="36" height="28" rx="5" fill="#b3202a"/><rect x="190" y="228" width="20" height="5" rx="2" fill="#7c121a"/>
      <path d="M194 246l5 5 9-10" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="float d2"><rect x="40" y="86" width="92" height="46" rx="16" fill="#fff"/><path d="M76 131l-4 15 18-15z" fill="#fff"/>
        <circle cx="66" cy="109" r="6" fill="#0d7a6b"/><circle cx="86" cy="109" r="6" fill="#d99a1e"/><circle cx="106" cy="109" r="6" fill="#6d3fc1"/></g>
      <g class="float d3"><rect x="268" y="80" width="96" height="48" rx="16" fill="#fff"/><path d="M318 127l4 15-18-15z" fill="#fff"/>
        <text x="316" y="112" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="18" fill="#b3202a">Setuju!</text></g>
      <g class="float"><circle cx="350" cy="232" r="22" fill="#fff"/><text x="350" y="240" text-anchor="middle" font-size="22">🧩</text></g>
      <g class="float d2"><circle cx="52" cy="228" r="22" fill="#fff"/><text x="52" y="236" text-anchor="middle" font-size="22">🎭</text></g>
    </svg>`;

  const statCard = (href, tile, value, label) =>
    `<a class="card card-link stat-card" href="${href}"><div class="tile ${tile[0]}" aria-hidden="true">${tile[1]}</div><div class="stat">${value}</div><span class="small muted">${label}</span></a>`;
  const miniBar = (done, total) => `<span class="mini-progress" aria-label="${done} dari ${total} tahap"><span style="width:${(done / total) * 100}%"></span></span>`;

  R.beranda = function () {
    const p = App.progressSummary();
    const nama = App.state.profile.nama;
    const koopTotal = (id) => App.KOOP_STAGES[id].length;
    return `<section class="hero"><div>
        <p class="chip gold">Model No. 3 + No. 4 · Pendidikan Pancasila SD</p>
        <h1>Belajar bersama, <span class="hl">berperan</span> dengan bijak.</h1>
        <p><strong>SERASI</strong> adalah laboratorium untuk mahasiswa PGSD. Rasakan sendiri Cooperative Learning untuk memahami keberagaman suku, agama, dan budaya, lalu terapkan nilainya lewat bermain peran musyawarah memilih ketua kelas.</p>
        <div class="row"><a class="btn" href="#/kooperatif">🧩 Mulai Kooperatif</a><a class="btn btn-outline" href="#/bermain-peran">🎭 Mulai Bermain Peran</a></div>
        <div class="hero-stats"><div><strong>4</strong><span>tipe kooperatif</span></div><div><strong>${D.SCENARIOS.length}</strong><span>skenario peran</span></div><div><strong>9</strong><span>tahap Shaftel</span></div><div><strong>${D.TOPICS.length}</strong><span>materi keberagaman</span></div></div>
      </div>${HERO_ART}</section>
      ${nama ? `<p class="greet">👋 Selamat datang kembali, <strong>${esc(nama)}</strong>.</p>` : `<div class="alert alert-info">Isi identitas di menu <a href="#/portofolio">Portofolio</a> agar hasil belajarmu dapat dikirim ke dosen.</div>`}
      ${App.state.tes.pre ? "" : `<div class="alert alert-warn">📝 Sebelum mulai, kerjakan <a href="#/kuis/pretest">pretest</a> (10 soal) agar peningkatan belajarmu bisa diukur.</div>`}
      <span class="eyebrow">Dua model, satu tujuan</span>
      <div class="grid grid-2">
        <section class="card model-card koop"><div class="tile" aria-hidden="true">🧩</div><span class="eyebrow tag">Model No. 3</span>
          <h2>Cooperative Learning</h2><p class="muted">Kerja sama, toleransi, dan tanggung jawab melalui materi keberagaman suku, agama, budaya, dan bahasa.</p>
          <ul>${D.COOP_TYPES.map((c) => `<li><span aria-hidden="true">${c.ikon}</span> ${esc(c.nama)} ${miniBar(App.koopDone(c.id), koopTotal(c.id))}</li>`).join("")}</ul>
          <a class="btn" href="#/kooperatif">Buka lab kooperatif →</a></section>
        <section class="card model-card rp"><div class="tile" aria-hidden="true">🎭</div><span class="eyebrow tag">Model No. 4</span>
          <h2>Role Playing</h2><p class="muted">Sikap demokratis dan empati lewat dialog bercabang, pemungutan suara, dan pemeranan ulang.</p>
          <ul>${D.SCENARIOS.map((s) => `<li><span aria-hidden="true">🗳</span> ${esc(s.judul)} ${miniBar(App.rpDone(s.id), App.RP_STAGES.length)}</li>`).join("")}</ul>
          <a class="btn" href="#/bermain-peran">Buka lab bermain peran →</a></section>
      </div>
      <h2>Alur belajar terpadu</h2>
      <div class="flow">${D.INTEGRATION_FLOW.map((f) => `<div class="flow-step"><strong>${esc(f.label)}</strong><span class="small muted">${esc(f.detail)}</span></div>`).join("")}</div>
      <h2>Progres belajarmu</h2>
      <div class="grid grid-5">
        ${statCard("#/kooperatif", ["teal", "🧩"], `${p.koopFull}/${D.COOP_TYPES.length}`, "tipe kooperatif tuntas")}
        ${statCard("#/bermain-peran", ["plum", "🎭"], `${p.rpFull}/${D.SCENARIOS.length}`, "skenario bermain peran")}
        ${statCard("#/kuis/latihan", ["gold", "🏅"], p.quizBest === null ? "-" : p.quizBest, "skor kuis terbaik")}
        ${statCard("#/refleksi", ["red", "💗"], p.sikap.overall === null ? "-" : p.sikap.overall, "skor sikap diri")}
        ${statCard("#/kuis/" + (App.state.tes.pre ? "posttest" : "pretest"), ["teal", "📈"], p.gain ? p.gain.g : "-", "N-gain pretest → posttest")}
      </div>
      <h2>Untuk praktik mengajar</h2>
      <div class="grid grid-3">
        <a class="card card-link feature-card" href="#/modul-ajar"><div class="tile red" aria-hidden="true">📄</div><h3>Modul Ajar</h3><p class="small muted">Susun modul ajar Kurikulum Merdeka dari sintaks model, lalu unduh sebagai dokumen Word.</p></a>
        <a class="card card-link feature-card" href="#/lkpd"><div class="tile gold" aria-hidden="true">🖨</div><h3>LKPD</h3><p class="small muted">Cetak lembar kerja kosong untuk siswa SD atau versi terisi sebagai contoh.</p></a>
        <a class="card card-link feature-card" href="#/kelas"><div class="tile teal" aria-hidden="true">📽</div><h3>Mode Kelas</h3><p class="small muted">Bentuk kelompok heterogen, panggil nomor NHT, jalankan timer Think-Pair-Share, dan bagi peran.</p></a>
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
