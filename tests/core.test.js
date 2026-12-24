/* Uji logika murni SERASI. Jalankan: `node tests/core.test.js` atau buka tests/index.html. */
(function () {
  "use strict";
  const isNode = typeof module === "object" && typeof require === "function";
  const Core = isNode ? require("../js/core.js") : self.Core;
  const DATA = isNode ? require("../js/data.js").DATA : self.DATA;
  const results = [];

  function test(name, fn) {
    try {
      fn();
      results.push({ name, ok: true });
    } catch (e) {
      results.push({ name, ok: false, error: e.message });
    }
  }
  function eq(actual, expected, msg) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      throw new Error((msg || "nilai berbeda") + ": dapat " + JSON.stringify(actual) + ", harap " + JSON.stringify(expected));
    }
  }
  function ok(cond, msg) {
    if (!cond) throw new Error(msg || "kondisi salah");
  }

  test("poin perkembangan STAD mengikuti batas Slavin", () => {
    eq(Core.improvementPoints(70, 55), 5, "lebih dari 10 di bawah");
    eq(Core.improvementPoints(70, 60), 10, "tepat 10 di bawah");
    eq(Core.improvementPoints(70, 69), 10, "1 di bawah");
    eq(Core.improvementPoints(70, 70), 20, "sama dengan skor dasar");
    eq(Core.improvementPoints(70, 80), 20, "tepat 10 di atas");
    eq(Core.improvementPoints(70, 81), 30, "lebih dari 10 di atas");
    eq(Core.improvementPoints(100, 100), 30, "nilai sempurna");
    eq(Core.improvementPoints("", 80), null, "skor dasar kosong");
    eq(Core.improvementPoints(120, 80), null, "skor dasar di luar rentang");
  });

  test("penghargaan tim STAD", () => {
    eq(Core.teamAward(25).code, "super");
    eq(Core.teamAward(20).code, "hebat");
    eq(Core.teamAward(15).code, "baik");
    eq(Core.teamAward(14.9).code, "belum");
    eq(Core.teamAward(null).code, "-");
  });

  test("pemungutan suara: suara pengguna dapat memutus atau menyebabkan seri", () => {
    const v = DATA.SCENARIOS[0].voting;
    const a = Core.tallyVotes(v.pilihan, v.suaraLain, "Raka");
    eq(a.winner, "Raka");
    eq(a.total, 27);
    const b = Core.tallyVotes(v.pilihan, v.suaraLain, "Lia");
    ok(b.tie && b.winner === null, "tiga calon seri 9-9-9");
    eq(b.leaders.length, 3);
  });

  test("skor bermain peran dinormalisasi dan butuh semua keputusan", () => {
    const decisions = DATA.SCENARIOS[0].roles[0].keputusan;
    const partial = Core.roleplayScore(decisions, { 0: "a" });
    ok(!partial.complete && partial.demokratis === null, "belum lengkap");
    const best = Core.roleplayScore(decisions, { 0: "a", 1: "a", 2: "a" });
    eq(best.demokratis, 100);
    eq(best.empati, 100);
    const worst = Core.roleplayScore(decisions, { 0: "b", 1: "b", 2: "b" });
    eq(worst.overall, 0);
  });

  test("pickNumber selalu dalam rentang 1..max", () => {
    eq(Core.pickNumber(4, () => 0), 1);
    eq(Core.pickNumber(4, () => 0.9999), 4);
  });

  test("validasi portofolio dan umpan balik memakai APP_ID SERASI", () => {
    ok(!Core.validatePortfolio({ app: "prakarsa-pancasila", type: "portfolio", data: { profile: { nim: "1" } } }).ok);
    ok(Core.validatePortfolio({ app: "serasi-pancasila", type: "portfolio", data: { profile: { nim: "1" } } }).ok);
    ok(!Core.validateFeedback({ app: "serasi-pancasila", type: "feedback", nim: "2" }, "1").ok);
  });

  test("integritas data: kunci kuis, opsi, dan voting konsisten", () => {
    const allQuiz = DATA.QUIZ.concat(DATA.STAD_QUIZ, DATA.TES, ...DATA.TOPICS.map((t) => t.soal));
    const ids = new Set();
    for (const q of allQuiz) {
      ok(!ids.has(q.id), "id soal ganda: " + q.id);
      ids.add(q.id);
      ok(q.answer >= 0 && q.answer < q.opsi.length, "kunci di luar opsi: " + q.id);
    }
    const topicIds = DATA.TOPICS.map((t) => t.id);
    for (const w of DATA.STAD_WORKSHEET) ok(topicIds.includes(w.kunci), "kategori LKK tidak dikenal: " + w.id);
    for (const s of DATA.SCENARIOS) {
      for (const p of Object.keys(s.voting.suaraLain)) ok(s.voting.pilihan.includes(p), "pilihan voting tidak dikenal: " + p);
      for (const r of s.roles) {
        ok(r.keputusan.length === 3, "keputusan peran " + r.id + " harus 3");
        for (const d of r.keputusan) eq(new Set(d.opsi.map((x) => x.id)).size, d.opsi.length, "id opsi ganda pada " + r.id);
      }
    }
  });

  test("N-gain mengikuti rumus dan kategori Hake", () => {
    eq(Core.nGain(40, 82), { g: 0.7, kategori: "Tinggi" });
    eq(Core.nGain(50, 70), { g: 0.4, kategori: "Sedang" });
    eq(Core.nGain(60, 66), { g: 0.15, kategori: "Rendah" });
    eq(Core.nGain(100, 100), null, "pretest sempurna tidak bisa dihitung");
    eq(Core.nGain(null, 80), null);
  });

  test("analisis butir: kesukaran, daya beda, dan KR-20", () => {
    const qs = [{ id: "a", answer: 0 }, { id: "b", answer: 1 }, { id: "c", answer: 2 }];
    const resp = [
      { a: 0, b: 1, c: 2 },
      { a: 0, b: 1, c: 0 },
      { a: 0, b: 0, c: 0 },
      { a: 1, b: 0, c: 0 },
    ];
    const r = Core.itemAnalysis(qs, resp);
    eq(r.items.map((x) => x.p), [0.75, 0.5, 0.25]);
    eq(r.items.map((x) => x.pLabel), ["Mudah", "Sedang", "Sukar"]);
    eq(r.items.map((x) => x.d), [1, 1, 1], "satu siswa atas vs satu siswa bawah");
    eq(r.kr20, 0.75, "sama dengan alpha SPSS untuk data ini");
    eq(Core.itemAnalysis(qs, []).kr20, null);
  });

  test("roster dan kelompok heterogen seimbang", () => {
    const roster = Core.parseRoster("Ani; P; 90; Jawa\nBudi;L;80;Batak\nCici;P;70;Bugis\nDodi;L;60;Jawa\nEka;P;50;Sunda\nFajar;L;40;Bali\nGita;P;30;Jawa\n\n");
    eq(roster.length, 7);
    eq(roster[1], { nama: "Budi", jk: "L", skor: 80, latar: "Batak" });
    const groups = Core.heterogeneousGroups(roster, 4, () => 0.5);
    eq(groups.length, 2);
    eq(groups.map((g) => g.length).sort(), [3, 4]);
    eq(groups.flat().length, 7, "tidak ada siswa hilang atau ganda");
    ok(groups.every((g) => g.some((s) => s.jk === "L") && g.some((s) => s.jk === "P")), "setiap kelompok campuran jenis kelamin");
    const avg = groups.map((g) => g.reduce((a, s) => a + s.skor, 0) / g.length);
    ok(Math.abs(avg[0] - avg[1]) <= 15, "rata-rata skor kelompok berdekatan: " + avg);
    eq(Core.parseRoster("Rina").map((s) => s.skor), [null]);
  });

  const failed = results.filter((r) => !r.ok);
  if (isNode) {
    for (const r of results) console.log((r.ok ? "✔ " : "✘ ") + r.name + (r.ok ? "" : " — " + r.error));
    console.log(results.length - failed.length + "/" + results.length + " lulus");
    if (failed.length) process.exitCode = 1;
  } else {
    self.TEST_RESULTS = results;
  }
})();
