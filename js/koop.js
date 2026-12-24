/* Kerangka aktivitas bertahap + tahapan Cooperative Learning (Jigsaw, STAD, NHT, TPS). */
(function (root) {
  "use strict";
  const App = root.App;
  const D = root.DATA;
  const Core = root.Core;
  const { esc } = Core;

  const topicById = (id) => D.TOPICS.find((t) => t.id === id);
  const ALL_TOPIC_QUIZ = D.TOPICS.flatMap((t) => t.soal);
  App.QUIZ_SETS = { jigsaw: ALL_TOPIC_QUIZ, stad: D.STAD_QUIZ };

  App.record = function (kind, id) {
    if (!App.state[kind][id]) App.state[kind][id] = { done: {}, data: {} };
    const rec = App.state[kind][id];
    rec.done = rec.done || {};
    rec.data = rec.data || {};
    return rec;
  };

  /** Merender halaman aktivitas bertahap generik. */
  App.renderActivity = function (cfg) {
    const { kind, id, stages, sintaks, baseHash, title, crumb, intro } = cfg;
    const rec = App.record(kind, id);
    const access = Core.stageAccess(stages.length, rec.done);
    let n = Number(cfg.n);
    if (!n || n < 1 || n > stages.length) n = (access.find((a) => !a.done && a.available) || access[access.length - 1]).n;
    if (!access[n - 1].available) n = access.filter((a) => a.available).pop().n;
    const stage = stages[n - 1];
    const ctx = { rec, d: rec.data, p: kind + "." + id + ".data", locked: Boolean(rec.done[n]), n, cfg };
    const doneCount = Core.countDone(rec.done, stages.length);
    const syn = sintaks && sintaks[n - 1];
    const next = n < stages.length ? `<a class="btn" href="${baseHash}/${n + 1}">Lanjut ke tahap ${n + 1} →</a>` : "";
    const allDone = doneCount === stages.length;
    return `${App.pageHead(title, intro, crumb, cfg.icon)}
      <div class="row-between"><span class="chip ${allDone ? "ok" : "gold"}">${doneCount}/${stages.length} tahap selesai</span>
      <div class="progress grow"><span style="width:${(doneCount / stages.length) * 100}%"></span></div></div>
      ${App.stepper(stages, rec, n, baseHash)}
      <section class="card accent stack" aria-labelledby="stage-title">
        <h2 id="stage-title">Tahap ${n}: ${esc(stage.nama)}</h2>
        ${syn ? `<div class="role-split small"><div><strong>Peran guru:</strong> ${esc(syn.guru)}</div><div><strong>Peran siswa:</strong> ${esc(syn.siswa)}</div></div>` : ""}
        ${stage.render(ctx)}
        <div class="row stage-actions">
          ${ctx.locked ? `<span class="chip ok">✓ Tahap ini selesai</span>${next}` : `<button class="btn" data-action="complete-stage" data-kind="${kind}" data-id="${esc(id)}" data-n="${n}">Selesaikan tahap ${n}</button>`}
        </div>
      </section>
      ${allDone ? `<div class="alert alert-ok">🎉 Semua tahap selesai. Lanjutkan ke <a href="#/refleksi">Refleksi &amp; Sikap</a> atau cetak <a href="#/lkpd">LKPD</a>.</div>` : ""}`;
  };

  App.actions["complete-stage"] = function (el) {
    const { kind, id } = el.dataset;
    const n = Number(el.dataset.n);
    const stages = kind === "rp" ? App.RP_STAGES : App.KOOP_STAGES[id];
    const rec = App.record(kind, id);
    const ctx = { rec, d: rec.data, p: kind + "." + id + ".data", locked: false, n };
    const err = stages[n - 1].validate(ctx);
    if (err) return App.toast(err, true);
    rec.done[n] = true;
    if (n === stages.length) {
      rec.completedAt = new Date().toISOString();
      if (App.confetti) App.confetti();
    }
    App.save(true);
    App.toast("Tahap " + n + " selesai.");
    const base = kind === "rp" ? "#/bermain-peran/" : "#/kooperatif/";
    if (n < stages.length) location.hash = base + id + "/" + (n + 1);
    else App.rerender();
  };

  App.actions.flag = function (el) {
    App.set(el.dataset.path, true);
    App.rerender();
  };

  App.actions["submit-set"] = function (el) {
    const questions = App.QUIZ_SETS[el.dataset.set];
    const path = el.dataset.path;
    if (!App.allAnswered(path, questions)) return App.toast("Jawab semua soal terlebih dahulu.", true);
    const res = Core.scoreQuiz(questions, App.get(path));
    App.set(el.dataset.score, res.score);
    App.rerender();
  };

  const quizBlock = (ctx, set, scoreKey) => {
    const questions = App.QUIZ_SETS[set];
    const score = ctx.d[scoreKey];
    const reveal = score !== undefined && score !== null;
    return `${questions.map((q, i) => App.mcq(ctx.p + ".kuis", q, i, { reveal })).join("")}
      ${reveal ? `<div class="alert alert-info"><strong>Skor kuis individumu: ${score}</strong></div>` : `<button class="btn btn-secondary" data-action="submit-set" data-set="${set}" data-path="${ctx.p}.kuis" data-score="${ctx.p}.${scoreKey}">Kumpulkan kuis</button>`}`;
  };

  const teamTable = (rows) =>
    `<div class="table-wrap"><table><thead><tr>${rows[0].map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
      .slice(1)
      .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
      .join("")}</tbody></table></div>`;

  // ---------- JIGSAW ----------
  const jigsawAssign = (myTopic) => {
    const rest = D.TOPICS.filter((t) => t.id !== myTopic);
    return D.TEAM.anggota.map((nama, i) => ({ nama, topik: rest[i] }));
  };
  const jigsawAward = (avg) => (avg >= 85 ? "Tim Super" : avg >= 75 ? "Tim Hebat" : avg >= 60 ? "Tim Baik" : "Perlu berlatih lagi");
  const JIGSAW_TEAM_SCORES = [87.5, 75, 100];
  const EXPERT_PEERS = ["Rizki (Tim Rajawali)", "Putri (Tim Cendrawasih)", "Yoga (Tim Merpati)"];
  const NOTE_CHECKS = [
    { value: "contoh", label: "Catatanku memuat contoh nyata" },
    { value: "sikap", label: "Catatanku memuat sikap yang perlu ditunjukkan" },
    { value: "sila", label: "Catatanku mengaitkan materi dengan sila Pancasila" },
  ];

  const JIGSAW = [
    {
      nama: "Tim asal & pembagian subtopik",
      render(ctx) {
        const my = ctx.d.topik;
        const assign = my ? jigsawAssign(my) : [];
        const cards = D.TOPICS.map(
          (t) => `<label class="option topic-option ${my === t.id ? "selected" : ""}"><input type="radio" name="jig-topik" data-bind="${ctx.p}.topik" value="${t.id}" data-rerender ${my === t.id ? "checked" : ""} ${ctx.locked ? "disabled" : ""} />
            <span><strong>${t.ikon} ${esc(t.judul)}</strong><br /><span class="small muted">${t.poin.map(esc).join(" · ")}</span></span></label>`
        ).join("");
        return `<p>Kamu tergabung dalam <strong>${D.TEAM.nama}</strong> bersama ${D.TEAM.anggota.join(", ")}. Tema besar: <em>Keberagaman suku, agama, budaya, dan bahasa di Indonesia</em>. Pilih satu subtopik yang akan kamu kuasai sebagai <strong>ahli</strong>.</p>
          <div class="grid grid-2">${cards}</div>
          ${my ? `<h3>Pembagian ahli ${D.TEAM.nama}</h3>${teamTable([["Anggota", "Subtopik keahlian"], ["<strong>Kamu</strong>", esc(topicById(my).judul)], ...assign.map((a) => [a.nama, esc(a.topik.judul)])])}` : ""}`;
      },
      validate: (ctx) => (ctx.d.topik ? null : "Pilih subtopik keahlianmu."),
    },
    {
      nama: "Diskusi kelompok ahli",
      render(ctx) {
        const t = topicById(ctx.d.topik);
        const reveal = Boolean(ctx.d.ahliCek);
        return `<p>Kamu berkumpul dengan para ahli <strong>${esc(t.judul)}</strong> dari tim lain: ${EXPERT_PEERS.join(", ")}.</p>
          <div class="case-reader"><h3>${t.ikon} ${esc(t.judul)}</h3>${t.teks.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
          ${App.textArea(ctx.p + ".diskusi", { label: "Pertanyaan diskusi ahli: " + esc(t.diskusi), min: 15, locked: ctx.locked })}
          <h3>Cek pemahaman ahli</h3>
          ${t.soal.map((q, i) => App.mcq(ctx.p + ".ahli", q, i, { reveal, locked: ctx.locked })).join("")}
          ${reveal || ctx.locked ? "" : `<button class="btn btn-secondary" data-action="jigsaw-check">Periksa jawaban bersama kelompok ahli</button>`}`;
      },
      validate(ctx) {
        const t = topicById(ctx.d.topik);
        return App.needWords(ctx.d.diskusi, 15, "Jawaban diskusi") || (!App.allAnswered(ctx.p + ".ahli", t.soal) ? "Jawab soal cek pemahaman." : null) || (!ctx.d.ahliCek ? "Periksa jawaban cek pemahaman terlebih dahulu." : null);
      },
    },
    {
      nama: "Menyiapkan penjelasan",
      render(ctx) {
        const t = topicById(ctx.d.topik);
        return `<p>Sebagai ahli <strong>${esc(t.judul)}</strong>, susun catatan singkat untuk mengajari ${D.TEAM.anggota.join(", ")}. Teman-temanmu hanya akan tahu materi ini dari penjelasanmu.</p>
          <details><summary>Lihat kembali poin materi</summary><ul>${t.poin.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></details>
          ${App.textArea(ctx.p + ".catatan", { label: "Catatan ahli untuk tim asal", min: 30, rows: 6, locked: ctx.locked, placeholder: "Contoh: Aku ahli … Hal penting yang perlu kalian tahu adalah …" })}
          <fieldset><legend>Periksa catatanmu</legend>${App.checkList(ctx.p + ".cek", NOTE_CHECKS, { locked: ctx.locked })}</fieldset>`;
      },
      validate: (ctx) => App.needWords(ctx.d.catatan, 30, "Catatan ahli") || ((ctx.d.cek || []).length < NOTE_CHECKS.length ? "Centang semua daftar periksa catatan." : null),
    },
    {
      nama: "Kembali ke tim asal",
      render(ctx) {
        const t = topicById(ctx.d.topik);
        const others = jigsawAssign(ctx.d.topik);
        return `<p>Setiap ahli bergiliran menjelaskan kepada ${D.TEAM.nama}.</p>
          <div class="grid grid-2">
            <div class="card bubble-card me"><h3>Kamu — ${t.ikon} ${esc(t.judul)}</h3><p class="pre">${esc(ctx.d.catatan || "")}</p></div>
            ${others.map((a) => `<div class="card bubble-card"><h3>${a.nama} — ${a.topik.ikon} ${esc(a.topik.judul)}</h3><p>${esc(a.topik.ringkasanTeman)}</p></div>`).join("")}
          </div>
          ${App.textArea(ctx.p + ".kesimpulan", { label: "Kesimpulan tim: bagaimana keempat keberagaman ini berkaitan dengan persatuan Indonesia (sila ke-3)?", min: 25, rows: 5, locked: ctx.locked })}
          ${App.textArea(ctx.p + ".tanya", { label: "Pertanyaan yang masih ingin kamu tanyakan kepada teman (opsional)", rows: 2, locked: ctx.locked })}`;
      },
      validate: (ctx) => App.needWords(ctx.d.kesimpulan, 25, "Kesimpulan tim"),
    },
    {
      nama: "Kuis individu & penghargaan",
      render(ctx) {
        const score = ctx.d.kuisSkor;
        let team = "";
        if (score !== undefined && score !== null) {
          const all = JIGSAW_TEAM_SCORES.concat([score]);
          const avg = Math.round((all.reduce((a, b) => a + b, 0) / all.length) * 100) / 100;
          team = `<h3>Skor ${D.TEAM.nama}</h3>${teamTable([["Anggota", "Skor kuis"], ...D.TEAM.anggota.map((n, i) => [n, JIGSAW_TEAM_SCORES[i]]), ["<strong>Kamu</strong>", "<strong>" + score + "</strong>"], ["<strong>Rata-rata tim</strong>", "<strong>" + avg + "</strong>"]])}
            <div class="award">🏆 ${jigsawAward(avg)}</div><p class="small muted">Kuis dikerjakan sendiri (tanggung jawab perseorangan), tetapi skor setiap anggota menentukan keberhasilan tim (saling ketergantungan positif).</p>`;
        }
        return `<p>Kerjakan kuis tentang <strong>keempat</strong> subtopik secara mandiri — termasuk yang dijelaskan oleh temanmu.</p>${quizBlock(ctx, "jigsaw", "kuisSkor")}${team}`;
      },
      validate: (ctx) => (ctx.d.kuisSkor === undefined || ctx.d.kuisSkor === null ? "Kumpulkan kuis terlebih dahulu." : null),
    },
  ];

  App.actions["jigsaw-check"] = function () {
    const rec = App.record("koop", "jigsaw");
    const t = topicById(rec.data.topik);
    if (!App.allAnswered("koop.jigsaw.data.ahli", t.soal)) return App.toast("Jawab kedua soal terlebih dahulu.", true);
    App.set("koop.jigsaw.data.ahliCek", true);
    App.rerender();
  };

  // ---------- STAD ----------
  const TOPIC_OPTIONS = D.TOPICS.map((t) => ({ value: t.id, label: t.judul.replace("Keberagaman ", "") }));
  const stadRows = (d) => {
    const mine = Core.improvementPoints(d.skorDasar, d.kuisSkor);
    const rows = D.STAD_TEAMMATES.map((m) => ({ nama: m.nama, dasar: m.dasar, kuis: m.kuis, poin: Core.improvementPoints(m.dasar, m.kuis) }));
    rows.push({ nama: "Kamu", dasar: d.skorDasar === undefined || d.skorDasar === "" ? "-" : d.skorDasar, kuis: d.kuisSkor, poin: mine, me: true });
    const avg = mine === null ? null : Math.round((rows.reduce((a, r) => a + r.poin, 0) / rows.length) * 100) / 100;
    return { rows, avg, award: Core.teamAward(avg) };
  };
  App.stadRows = stadRows;

  const STAD = [
    {
      nama: "Presentasi kelas",
      render(ctx) {
        return `<p>Guru menyajikan materi pokok keberagaman di Indonesia. Simak ringkasannya.</p>
          <div class="grid grid-2">${D.TOPICS.map((t) => `<div class="card gold"><h3>${t.ikon} ${esc(t.judul)}</h3><ul>${t.poin.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
          ${App.textArea(ctx.p + ".catatan", { label: "Tuliskan tiga hal penting dari presentasi guru", min: 15, locked: ctx.locked })}`;
      },
      validate: (ctx) => App.needWords(ctx.d.catatan, 15, "Catatan presentasi"),
    },
    {
      nama: "Kerja tim",
      render(ctx) {
        const reveal = Boolean(ctx.d.lkkCek);
        const lkk = ctx.d.lkk || {};
        const rows = D.STAD_WORKSHEET.map((w) => {
          const v = lkk[w.id] || "";
          const ok = v === w.kunci;
          const sel = `<select data-bind="${ctx.p}.lkk.${w.id}" aria-label="Kategori untuk ${esc(w.teks)}" ${reveal || ctx.locked ? "disabled" : ""}><option value="">— pilih —</option>${TOPIC_OPTIONS.map((t) => `<option value="${t.value}" ${v === t.value ? "selected" : ""}>${esc(t.label)}</option>`).join("")}</select>`;
          const res = reveal ? (ok ? `<span class="chip ok">✓ benar</span>` : `<span class="chip warn">✗ seharusnya ${esc(TOPIC_OPTIONS.find((t) => t.value === w.kunci).label)}</span>`) : "";
          return [esc(w.teks), sel, res];
        });
        return `<p><strong>Lembar Kerja Kelompok (LKK):</strong> bersama ${D.TEAM.anggota.join(", ")}, golongkan contoh berikut ke dalam jenis keberagaman yang tepat. Pastikan setiap anggota memahami alasannya.</p>
          ${teamTable([["Contoh", "Jenis keberagaman", "Hasil"], ...rows])}
          ${reveal || ctx.locked ? "" : `<button class="btn btn-secondary" data-action="stad-check">Periksa bersama tim</button>`}
          ${App.textArea(ctx.p + ".tutor", { label: "Tutor sebaya: Bima menggolongkan “Hari Raya Nyepi” sebagai budaya. Bagaimana kamu menjelaskannya dengan santun?", min: 15, locked: ctx.locked })}`;
      },
      validate(ctx) {
        const lkk = ctx.d.lkk || {};
        if (!D.STAD_WORKSHEET.every((w) => lkk[w.id])) return "Lengkapi semua baris LKK.";
        if (!ctx.d.lkkCek) return "Periksa LKK bersama tim terlebih dahulu.";
        return App.needWords(ctx.d.tutor, 15, "Penjelasan tutor sebaya");
      },
    },
    {
      nama: "Kuis individu",
      render: (ctx) => `<div class="alert alert-warn small">Kerjakan sendiri tanpa bantuan teman. Skor kuismu akan dibandingkan dengan skor dasarmu sendiri.</div>${quizBlock(ctx, "stad", "kuisSkor")}`,
      validate: (ctx) => (ctx.d.kuisSkor === undefined || ctx.d.kuisSkor === null ? "Kumpulkan kuis terlebih dahulu." : null),
    },
    {
      nama: "Skor perkembangan individu",
      render(ctx) {
        const { rows, avg, award } = stadRows(ctx.d);
        return `<p>Skor dasar adalah nilai rata-ratamu sebelumnya (misalnya nilai ulangan terakhir). Poin perkembangan: <span class="small">lebih dari 10 poin di bawah skor dasar = 5; 1–10 di bawah = 10; sama s.d. 10 di atas = 20; lebih dari 10 di atas atau nilai sempurna = 30.</span></p>
          ${App.input(ctx.p + ".skorDasar", { label: "Skor dasarmu (0–100)", type: "number", attrs: 'min="0" max="100" step="1" inputmode="numeric"', rerender: true, locked: ctx.locked })}
          ${teamTable([["Anggota", "Skor dasar", "Skor kuis", "Poin perkembangan"], ...rows.map((r) => [r.me ? "<strong>Kamu</strong>" : r.nama, r.dasar, r.kuis, r.poin === null ? "-" : "<strong>" + r.poin + "</strong>"])])}
          ${avg === null ? `<p class="muted">Isi skor dasar untuk menghitung poin tim.</p>` : `<div class="alert alert-info">Rata-rata poin tim: <strong>${avg}</strong> → <strong>${award.label}</strong></div>`}`;
      },
      validate: (ctx) => (Core.improvementPoints(ctx.d.skorDasar, ctx.d.kuisSkor) === null ? "Isi skor dasar yang valid (0–100)." : null),
    },
    {
      nama: "Penghargaan tim",
      render(ctx) {
        const { avg, award } = stadRows(ctx.d);
        return `<div class="award">🏆 ${D.TEAM.nama}: ${award.label} <span class="small">(rata-rata ${avg} poin)</span></div>
          <p class="small muted">Kriteria: Tim Baik ≥ 15, Tim Hebat ≥ 20, Tim Super ≥ 25 poin. Setiap anggota — pandai maupun yang sedang berkembang — dapat menyumbang poin maksimal.</p>
          ${App.textArea(ctx.p + ".refleksi", { label: "Refleksi kerja sama: apa yang membuat tim berhasil atau belum? Apa yang akan kamu lakukan agar tim lebih baik?", min: 15, locked: ctx.locked })}`;
      },
      validate: (ctx) => App.needWords(ctx.d.refleksi, 15, "Refleksi"),
    },
  ];

  App.actions["stad-check"] = function () {
    const lkk = App.get("koop.stad.data.lkk") || {};
    if (!D.STAD_WORKSHEET.every((w) => lkk[w.id])) return App.toast("Lengkapi semua baris LKK terlebih dahulu.", true);
    App.set("koop.stad.data.lkkCek", true);
    App.rerender();
  };

  // ---------- NHT ----------
  const nhtNumbers = (mine) => {
    const rest = [1, 2, 3, 4].filter((x) => x !== mine);
    return D.TEAM.anggota.map((nama, i) => ({ nama, nomor: rest[i] }));
  };
  const OTHER_TEAMS = ["Tim Rajawali", "Tim Merpati", "Tim Cendrawasih"];

  const NHT = [
    {
      nama: "Penomoran",
      render(ctx) {
        const me = ctx.d.nomor;
        if (!me) return `<p>Setiap anggota ${D.TEAM.nama} mendapat nomor kepala 1–4. Nanti guru memanggil nomor secara acak, jadi <strong>setiap anggota harus siap menjawab</strong>.</p><button class="btn btn-secondary" data-action="nht-number">🎲 Ambil nomor kepala</button>`;
        return `<div class="row"><span class="head-number" aria-label="Nomormu ${me}">${me}</span><p>Nomor kepalamu <strong>${me}</strong>. Kenakan “topi nomor” ini sampai akhir kegiatan.</p></div>
          ${teamTable([["Anggota", "Nomor"], ["<strong>Kamu</strong>", "<strong>" + me + "</strong>"], ...nhtNumbers(me).map((a) => [a.nama, a.nomor])])}`;
      },
      validate: (ctx) => (ctx.d.nomor ? null : "Ambil nomor kepala terlebih dahulu."),
    },
    {
      nama: "Pengajuan pertanyaan",
      render: (ctx) =>
        `<p>Guru mengajukan tiga pertanyaan. Tuliskan ide awalmu untuk setiap pertanyaan.</p>` +
        D.NHT_QUESTIONS.map((q, i) => `<div class="card"><h3>Pertanyaan ${i + 1}</h3><p>${esc(q.soal)}</p>${App.textArea(ctx.p + ".ide." + q.id, { label: "Ide awalku", min: 5, rows: 2, locked: ctx.locked })}</div>`).join(""),
      validate: (ctx) => {
        for (const [i, q] of D.NHT_QUESTIONS.entries()) {
          const e = App.needWords((ctx.d.ide || {})[q.id], 5, "Ide awal pertanyaan " + (i + 1));
          if (e) return e;
        }
        return null;
      },
    },
    {
      nama: "Berpikir bersama",
      render: (ctx) =>
        `<p>“Satukan kepala”: gabungkan ide semua anggota menjadi jawaban tim, lalu pastikan <em>setiap</em> anggota mampu menjelaskannya.</p>` +
        D.NHT_QUESTIONS.map(
          (q, i) => `<div class="card"><h3>Pertanyaan ${i + 1}</h3><p>${esc(q.soal)}</p>
            <ul class="idea-list"><li><strong>Kamu:</strong> ${esc((ctx.d.ide || {})[q.id] || "")}</li>${q.ideTim.map((x) => `<li><strong>${x.nama}:</strong> ${esc(x.ide)}</li>`).join("")}</ul>
            ${App.textArea(ctx.p + ".tim." + q.id, { label: "Jawaban tim", min: 12, rows: 3, locked: ctx.locked })}</div>`
        ).join("") +
        App.checkBool(ctx.p + ".paham", "Kami sudah memastikan setiap anggota (nomor 1–4) mampu menjelaskan semua jawaban tim.", { locked: ctx.locked }),
      validate: (ctx) => {
        for (const [i, q] of D.NHT_QUESTIONS.entries()) {
          const e = App.needWords((ctx.d.tim || {})[q.id], 12, "Jawaban tim pertanyaan " + (i + 1));
          if (e) return e;
        }
        return ctx.d.paham ? null : "Centang pernyataan bahwa semua anggota memahami jawaban.";
      },
    },
    {
      nama: "Menjawab",
      render(ctx) {
        const me = ctx.d.nomor;
        return D.NHT_QUESTIONS.map((q, i) => {
          const called = (ctx.d.panggil || {})[q.id];
          let body;
          if (!called) body = ctx.locked ? "" : `<button class="btn btn-secondary" data-action="nht-call" data-q="${q.id}">📣 Guru memanggil nomor…</button>`;
          else if (called === me) {
            body = `<div class="alert alert-warn"><strong>Nomor ${called} dipanggil — itu kamu!</strong> Sampaikan jawaban timmu:</div>
              <div class="locked-answer">${esc((ctx.d.tim || {})[q.id] || "")}</div>
              <fieldset><legend>Centang poin kunci yang sudah termuat dalam jawaban timmu</legend>${App.checkList(ctx.p + ".cek." + q.id, q.kunci.map((k, j) => ({ value: j, label: esc(k) })), { locked: ctx.locked })}</fieldset>`;
          } else {
            body = `<div class="alert alert-info">Nomor <strong>${called}</strong> dipanggil. Yang menjawab: siswa bernomor ${called} dari ${OTHER_TEAMS[i % OTHER_TEAMS.length]}.</div>
              <blockquote class="quote">${esc(q.jawabanLain)}</blockquote>
              ${App.textArea(ctx.p + ".tanggapan." + q.id, { label: "Tanggapanmu (setuju/menambahkan/meluruskan) dengan santun", min: 8, rows: 2, locked: ctx.locked })}`;
          }
          return `<div class="card"><h3>Pertanyaan ${i + 1}</h3><p>${esc(q.soal)}</p>${body}</div>`;
        }).join("");
      },
      validate(ctx) {
        for (const [i, q] of D.NHT_QUESTIONS.entries()) {
          const called = (ctx.d.panggil || {})[q.id];
          if (!called) return "Panggil nomor untuk pertanyaan " + (i + 1) + ".";
          if (called === ctx.d.nomor) {
            if (!((ctx.d.cek || {})[q.id] || []).length) return "Centang minimal satu poin kunci pada pertanyaan " + (i + 1) + ".";
          } else {
            const e = App.needWords((ctx.d.tanggapan || {})[q.id], 8, "Tanggapan pertanyaan " + (i + 1));
            if (e) return e;
          }
        }
        return null;
      },
    },
    {
      nama: "Penguatan & kesimpulan",
      render: (ctx) =>
        `<p>Guru menguatkan jawaban dengan poin-poin kunci berikut.</p>` +
        D.NHT_QUESTIONS.map((q, i) => `<details ${i === 0 ? "open" : ""}><summary>Pertanyaan ${i + 1}</summary><p>${esc(q.soal)}</p><ul>${q.kunci.map((k) => `<li>${esc(k)}</li>`).join("")}</ul></details>`).join("") +
        App.textArea(ctx.p + ".kesimpulan", { label: "Kesimpulan: sikap apa yang perlu kita tunjukkan di tengah keberagaman?", min: 20, locked: ctx.locked }),
      validate: (ctx) => App.needWords(ctx.d.kesimpulan, 20, "Kesimpulan"),
    },
  ];

  App.actions["nht-number"] = function () {
    App.set("koop.nht.data.nomor", Core.pickNumber(4));
    App.rerender();
  };
  App.actions["nht-call"] = function (el) {
    App.set("koop.nht.data.panggil." + el.dataset.q, Core.pickNumber(4));
    App.rerender();
  };

  // ---------- TPS ----------
  const P = D.TPS_PROMPT;
  const caseBox = () => `<div class="case-reader"><h3>${esc(P.judul)}</h3><p>${esc(P.kasus)}</p><p><strong>${esc(P.pertanyaan)}</strong></p></div>`;
  const diffHtml = (a, b) => {
    const segs = Core.diffWords(a || "", b || "");
    const s = Core.summarizeDiff(segs);
    const body = segs.map((x) => (x.op === "insert" ? `<ins>${esc(x.text)}</ins>` : x.op === "delete" ? `<del>${esc(x.text)}</del>` : esc(x.text))).join("");
    return `<p class="small"><span class="chip ok">+${s.added} kata</span> <span class="chip warn">−${s.removed} kata</span> <span class="chip">${Math.round(s.changeRatio * 100)}% berubah</span></p><div class="diff">${body}</div>`;
  };
  App.diffHtml = diffHtml;

  const TPS = [
    {
      nama: "Think (berpikir mandiri)",
      render: (ctx) => `${caseBox()}<p class="small muted">Tuliskan pendapatmu sendiri terlebih dahulu. Jawaban ini akan dikunci setelah tahap selesai.</p>${App.textArea(ctx.p + ".think", { label: "Jawabanku", min: 25, rows: 5, locked: ctx.locked })}`,
      validate: (ctx) => App.needWords(ctx.d.think, 25, "Jawaban Think"),
    },
    {
      nama: "Pair (berpasangan)",
      render(ctx) {
        const pair = ctx.d.pair || "";
        return `${caseBox()}<div class="grid grid-2">
            <div class="card bubble-card me"><h3>Jawabanku (Think)</h3><p class="pre">${esc(ctx.d.think || "")}</p></div>
            <div class="card bubble-card"><h3>Jawaban ${esc(P.pasangan.nama)} (pasanganmu)</h3><p>${esc(P.pasangan.jawaban)}</p></div></div>
          <p>Bandingkan kedua jawaban. Apa yang sama? Apa yang berbeda? Susun jawaban pasangan yang menggabungkan ide terbaik kalian.</p>
          ${!ctx.locked && !pair ? `<button class="btn btn-ghost btn-sm" data-action="tps-copy">Salin jawabanku sebagai titik awal</button>` : ""}
          ${App.textArea(ctx.p + ".pair", { label: "Jawaban berpasangan", min: 30, rows: 6, locked: ctx.locked })}
          ${pair ? `<h3>Perubahan dari jawaban Think ke Pair</h3>${diffHtml(ctx.d.think, pair)}${ctx.locked ? "" : `<button class="btn btn-ghost btn-sm" data-action="rerender">Perbarui perbandingan</button>`}` : ""}`;
      },
      validate: (ctx) => App.needWords(ctx.d.pair, 30, "Jawaban berpasangan"),
    },
    {
      nama: "Share (berbagi)",
      render(ctx) {
        return `<p>Pasangan lain berbagi jawaban di depan kelas. Centang ide yang memperkaya jawaban kalian.</p>
          <div class="card"><h3>Jawaban pasanganmu</h3><p class="pre">${esc(ctx.d.pair || "")}</p></div>
          <fieldset><legend>Ide dari pasangan lain</legend>${App.checkList(ctx.p + ".ide", P.pasanganLain.map((x, i) => ({ value: i, label: `<strong>${esc(x.nama)}:</strong> ${esc(x.ide)}` })), { locked: ctx.locked })}</fieldset>
          ${App.textArea(ctx.p + ".share", { label: "Kesimpulan kelas: usulan akhir pentas seni yang menghargai keberagaman", min: 25, rows: 5, locked: ctx.locked })}
          <fieldset><legend>Sila Pancasila yang paling relevan</legend>${App.checkList(ctx.p + ".sila", D.SILA.map((s) => ({ value: s.n, label: s.ikon + " Sila ke-" + s.n + ": " + esc(s.nama) })), { locked: ctx.locked })}</fieldset>`;
      },
      validate: (ctx) => App.needWords(ctx.d.share, 25, "Kesimpulan kelas") || (!(ctx.d.sila || []).length ? "Pilih minimal satu sila yang relevan." : null),
    },
  ];

  App.actions["tps-copy"] = function () {
    App.set("koop.tps.data.pair", App.get("koop.tps.data.think") || "");
    App.rerender();
  };

  App.KOOP_STAGES = { jigsaw: JIGSAW, stad: STAD, nht: NHT, tps: TPS };
  App.topicById = topicById;
  App.jigsawAssign = jigsawAssign;
})(typeof self !== "undefined" ? self : this);
