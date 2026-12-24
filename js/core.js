/*
 * Logika murni (tanpa DOM) agar dapat diuji terpisah.
 * Diadaptasi dari PRAKARSA: diff kata per kata, rubrik analitik 0–4 berbobot,
 * dan tahap berurutan yang terkunci; ditambah poin perkembangan STAD,
 * pemungutan suara, dan skor sikap bermain peran.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Core = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const APP_ID = "serasi-pancasila";
  const SCHEMA_VERSION = 1;

  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uid(prefix) {
    return (prefix || "id") + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function wordCount(text) {
    return (String(text || "").trim().match(/\S+/g) || []).length;
  }

  // ---------- Diff kata per kata (LCS) ----------
  function tokenize(text) {
    return String(text || "").match(/\s+|[^\s]+/g) || [];
  }

  function diffWords(before, after) {
    const a = tokenize(before);
    const b = tokenize(after);
    const table = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
    for (let i = a.length - 1; i >= 0; i -= 1) {
      for (let j = b.length - 1; j >= 0; j -= 1) {
        table[i][j] = a[i] === b[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
      }
    }
    const segments = [];
    const push = (op, text) => {
      const last = segments[segments.length - 1];
      if (last && last.op === op) last.text += text;
      else segments.push({ op, text });
    };
    let i = 0;
    let j = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) {
        push("equal", a[i]);
        i += 1;
        j += 1;
      } else if (table[i + 1][j] >= table[i][j + 1]) {
        push("delete", a[i]);
        i += 1;
      } else {
        push("insert", b[j]);
        j += 1;
      }
    }
    while (i < a.length) push("delete", a[i++]);
    while (j < b.length) push("insert", b[j++]);
    return segments;
  }

  function summarizeDiff(segments) {
    let added = 0;
    let removed = 0;
    let kept = 0;
    for (const seg of segments) {
      const n = wordCount(seg.text);
      if (seg.op === "insert") added += n;
      else if (seg.op === "delete") removed += n;
      else kept += n;
    }
    const total = added + removed + kept;
    return { added, removed, kept, changeRatio: total === 0 ? 0 : (added + removed) / total };
  }

  // ---------- Rubrik analitik berbobot ----------
  /**
   * Level dinormalisasi terhadap level tertinggi kriterianya sendiri,
   * lalu dirata-rata berbobot menjadi nilai 0–100.
   */
  function scoreRubric(criteria, selections) {
    if (!Array.isArray(criteria) || criteria.length === 0) return { ok: false, reason: "Rubrik kosong." };
    let weighted = 0;
    let totalWeight = 0;
    const perCriterion = [];
    for (const c of criteria) {
      const selected = selections ? selections[c.id] : undefined;
      if (selected === undefined || selected === null || selected === "") {
        return { ok: false, reason: "Semua kriteria harus dipilih levelnya.", missing: c.id };
      }
      const max = Math.max(...c.levels.map((l) => l.score));
      const valid = c.levels.some((l) => l.score === Number(selected));
      if (!valid || max <= 0) return { ok: false, reason: "Level tidak dikenal pada kriteria " + c.id + "." };
      const pct = (Number(selected) / max) * 100;
      perCriterion.push({ id: c.id, score: Math.round(pct * 100) / 100 });
      weighted += pct * c.weight;
      totalWeight += c.weight;
    }
    return { ok: true, score: Math.round((weighted / totalWeight) * 100) / 100, perCriterion };
  }

  function finalScore(parts, weights) {
    let sum = 0;
    let wsum = 0;
    for (const key of Object.keys(weights)) {
      if (typeof parts[key] !== "number" || Number.isNaN(parts[key])) return null;
      sum += parts[key] * weights[key];
      wsum += weights[key];
    }
    return wsum === 0 ? null : Math.round((sum / wsum) * 100) / 100;
  }

  function letterGrade(score) {
    if (score === null || score === undefined) return "-";
    if (score >= 85) return "A";
    if (score >= 75) return "B";
    if (score >= 60) return "C";
    if (score >= 45) return "D";
    return "E";
  }

  // ---------- Kuis ----------
  function scoreQuiz(questions, answers) {
    let correct = 0;
    const detail = questions.map((q) => {
      const chosen = answers ? answers[q.id] : undefined;
      const ok = chosen !== undefined && chosen !== null && Number(chosen) === q.answer;
      if (ok) correct += 1;
      return { id: q.id, chosen: chosen === undefined || chosen === null ? null : Number(chosen), ok };
    });
    const total = questions.length;
    return { correct, total, score: total === 0 ? 0 : Math.round((correct / total) * 10000) / 100, detail };
  }

  function shuffle(list, rng) {
    const random = rng || Math.random;
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const k = Math.floor(random() * (i + 1));
      [copy[i], copy[k]] = [copy[k], copy[i]];
    }
    return copy;
  }

  // ---------- Penilaian sikap (skala 1–4) ----------
  function predicate(avg) {
    if (avg === null) return { code: "-", label: "Belum diisi" };
    if (avg >= 3.5) return { code: "SB", label: "Sangat Baik" };
    if (avg >= 2.5) return { code: "B", label: "Baik" };
    if (avg >= 1.5) return { code: "C", label: "Cukup" };
    return { code: "PB", label: "Perlu Bimbingan" };
  }

  function attitudeScore(statements, dimensions, responses) {
    const result = dimensions.map((d) => {
      const items = statements.filter((s) => s.dim === d.id);
      const values = items.map((s) => Number(responses && responses[s.id])).filter((v) => v >= 1 && v <= 4);
      const avg = values.length === items.length && items.length > 0 ? values.reduce((a, b) => a + b, 0) / values.length : null;
      return { id: d.id, label: d.label, avg, score: avg === null ? null : Math.round((avg / 4) * 10000) / 100, predicate: predicate(avg) };
    });
    const complete = result.every((r) => r.avg !== null);
    const overall = complete ? Math.round((result.reduce((a, r) => a + r.score, 0) / result.length) * 100) / 100 : null;
    return { dimensions: result, complete, overall };
  }

  // ---------- Akses tahap berurutan ----------
  function stageAccess(totalStages, doneMap) {
    const list = [];
    for (let n = 1; n <= totalStages; n += 1) {
      const done = Boolean(doneMap && doneMap[n]);
      const prevDone = n === 1 || Boolean(doneMap && doneMap[n - 1]);
      list.push({ n, done, available: done || prevDone });
    }
    return list;
  }

  function countDone(doneMap, total) {
    let n = 0;
    for (let i = 1; i <= total; i += 1) if (doneMap && doneMap[i]) n += 1;
    return n;
  }

  // ---------- STAD (Slavin) ----------
  function improvementPoints(base, quiz) {
    if (base === "" || base === null || base === undefined || quiz === null || quiz === undefined) return null;
    const b = Number(base);
    const q = Number(quiz);
    if (!Number.isFinite(b) || !Number.isFinite(q) || b < 0 || b > 100 || q < 0 || q > 100) return null;
    if (q === 100) return 30;
    const d = q - b;
    if (d < -10) return 5;
    if (d < 0) return 10;
    if (d <= 10) return 20;
    return 30;
  }

  function teamAward(avg) {
    if (avg === null || avg === undefined || Number.isNaN(avg)) return { code: "-", label: "Belum dihitung" };
    if (avg >= 25) return { code: "super", label: "Tim Super" };
    if (avg >= 20) return { code: "hebat", label: "Tim Hebat" };
    if (avg >= 15) return { code: "baik", label: "Tim Baik" };
    return { code: "belum", label: "Belum mencapai penghargaan" };
  }

  // ---------- Musyawarah & pemungutan suara ----------
  function tallyVotes(options, baseVotes, myVote) {
    const counts = options.map((name) => ({ name, votes: Number((baseVotes && baseVotes[name]) || 0) + (myVote === name ? 1 : 0) }));
    const total = counts.reduce((a, c) => a + c.votes, 0);
    const max = Math.max(0, ...counts.map((c) => c.votes));
    const leaders = counts.filter((c) => c.votes === max && max > 0).map((c) => c.name);
    return { counts, total, tie: leaders.length > 1, winner: leaders.length === 1 ? leaders[0] : null, leaders };
  }

  // ---------- Bermain peran ----------
  /** Skor demokratis & empati dinormalisasi terhadap skor maksimum tiap keputusan. */
  function roleplayScore(decisions, choices) {
    let dem = 0;
    let emp = 0;
    let demMax = 0;
    let empMax = 0;
    let answered = 0;
    (decisions || []).forEach((d, i) => {
      demMax += Math.max(...d.opsi.map((x) => x.demokratis));
      empMax += Math.max(...d.opsi.map((x) => x.empati));
      const chosen = d.opsi.find((x) => x.id === (choices && choices[i]));
      if (chosen) {
        answered += 1;
        dem += chosen.demokratis;
        emp += chosen.empati;
      }
    });
    const total = (decisions || []).length;
    const complete = total > 0 && answered === total;
    const pct = (v, m) => (m === 0 ? 0 : Math.round((v / m) * 10000) / 100);
    const demokratis = complete ? pct(dem, demMax) : null;
    const empati = complete ? pct(emp, empMax) : null;
    return { complete, answered, total, demokratis, empati, overall: complete ? Math.round(((demokratis + empati) / 2) * 100) / 100 : null };
  }

  function pickNumber(max, rng) {
    const random = rng || Math.random;
    return Math.min(max, Math.floor(random() * max) + 1);
  }

  // ---------- Penelitian ----------
  /** N-gain ternormalisasi (Hake, 1998) dengan kategori tinggi ≥ 0,7, sedang ≥ 0,3, rendah < 0,3. */
  function nGain(pre, post) {
    if (typeof pre !== "number" || typeof post !== "number" || Number.isNaN(pre) || Number.isNaN(post)) return null;
    if (pre >= 100) return null;
    const g = Math.round(((post - pre) / (100 - pre)) * 100) / 100;
    const kategori = g >= 0.7 ? "Tinggi" : g >= 0.3 ? "Sedang" : "Rendah";
    return { g, kategori };
  }

  const mean = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null);
  const round2 = (x) => (x === null ? null : Math.round(x * 100) / 100);

  function difficultyLabel(p) {
    return p > 0.7 ? "Mudah" : p >= 0.3 ? "Sedang" : "Sukar";
  }
  function discriminationLabel(d) {
    if (d === null) return "-";
    if (d >= 0.4) return "Sangat baik";
    if (d >= 0.3) return "Baik";
    if (d >= 0.2) return "Cukup";
    return "Jelek";
  }

  /**
   * Analisis butir: tingkat kesukaran (p), daya beda (D) dari 27% kelompok atas dan bawah,
   * serta reliabilitas KR-20. `responses` adalah daftar objek {idSoal: indeksJawaban}.
   */
  function itemAnalysis(questions, responses) {
    const rows = (responses || []).map((r) => questions.map((q) => (r && r[q.id] !== undefined && r[q.id] !== null && Number(r[q.id]) === q.answer ? 1 : 0)));
    const n = rows.length;
    const k = questions.length;
    const totals = rows.map((r) => r.reduce((a, b) => a + b, 0));
    const order = totals.map((t, i) => [t, i]).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
    const g = n >= 2 ? Math.max(1, Math.round(n * 0.27)) : 0;
    const upper = order.slice(0, g);
    const lower = order.slice(n - g);
    const items = questions.map((q, j) => {
      const p = n ? rows.reduce((a, r) => a + r[j], 0) / n : null;
      const d = g ? upper.reduce((a, i) => a + rows[i][j], 0) / g - lower.reduce((a, i) => a + rows[i][j], 0) / g : null;
      return { id: q.id, p: round2(p), pLabel: p === null ? "-" : difficultyLabel(p), d: round2(d), dLabel: discriminationLabel(d === null ? null : round2(d)) };
    });
    let kr20 = null;
    if (n >= 2 && k >= 2) {
      const m = mean(totals);
      const variance = totals.reduce((a, t) => a + (t - m) ** 2, 0) / n;
      const spq = questions.reduce((a, _, j) => {
        const p = rows.reduce((s, r) => s + r[j], 0) / n;
        return a + p * (1 - p);
      }, 0);
      if (variance > 0) kr20 = round2((k / (k - 1)) * (1 - spq / variance));
    }
    return { n, k, items, kr20, matrix: rows };
  }

  // ---------- Pembentukan kelompok ----------
  /** Satu baris per siswa: "Nama; L/P; skor; latar belakang". Hanya nama yang wajib. */
  function parseRoster(text) {
    return String(text || "")
      .split(/\r?\n/)
      .map((line) => line.split(/[;,\t]/).map((s) => s.trim()))
      .filter((cols) => cols[0])
      .map((cols) => {
        const score = Number(String(cols[2] || "").replace(",", "."));
        return { nama: cols[0], jk: (cols[1] || "").toUpperCase().slice(0, 1), skor: Number.isFinite(score) && cols[2] !== "" && cols[2] !== undefined ? score : null, latar: cols[3] || "" };
      });
  }

  /**
   * Kelompok heterogen: siswa diurutkan dari skor tertinggi lalu dibagikan per putaran (pola ular),
   * dan dalam setiap putaran tiap siswa masuk ke kelompok yang paling sedikit memiliki
   * jenis kelamin dan latar belakang yang sama dengannya.
   */
  function heterogeneousGroups(students, size, rng) {
    const list = shuffle(students || [], rng);
    const n = list.length;
    if (n === 0) return [];
    const k = Math.max(1, Math.ceil(n / Math.max(2, Number(size) || 4)));
    const sorted = list.slice().sort((a, b) => (b.skor ?? -1) - (a.skor ?? -1));
    const groups = Array.from({ length: k }, () => []);
    for (let start = 0, round = 0; start < n; start += k, round += 1) {
      const batch = sorted.slice(start, start + k);
      const order = groups.map((_, i) => i);
      if (round % 2 === 1) order.reverse();
      const open = order.slice();
      for (const s of batch) {
        let best = open[0];
        let bestPenalty = Infinity;
        for (const gi of open) {
          const penalty = groups[gi].filter((x) => s.jk && x.jk === s.jk).length + 2 * groups[gi].filter((x) => s.latar && x.latar.toLowerCase() === s.latar.toLowerCase()).length;
          if (penalty < bestPenalty) {
            best = gi;
            bestPenalty = penalty;
          }
        }
        groups[best].push(s);
        open.splice(open.indexOf(best), 1);
      }
    }
    return groups;
  }

  // ---------- Portofolio ----------
  function validatePortfolio(obj) {
    if (!obj || typeof obj !== "object") return { ok: false, reason: "Berkas bukan JSON objek." };
    if (obj.app !== APP_ID) return { ok: false, reason: "Berkas bukan portofolio SERASI." };
    if (obj.type !== "portfolio") return { ok: false, reason: "Jenis berkas bukan portofolio mahasiswa." };
    if (!obj.data || !obj.data.profile || !String(obj.data.profile.nim || "").trim()) {
      return { ok: false, reason: "Portofolio tidak memuat NIM mahasiswa." };
    }
    return { ok: true };
  }

  function validateFeedback(obj, nim) {
    if (!obj || obj.app !== APP_ID || obj.type !== "feedback") return { ok: false, reason: "Berkas bukan umpan balik dosen SERASI." };
    if (nim && String(obj.nim) !== String(nim)) return { ok: false, reason: "Umpan balik ini untuk NIM " + obj.nim + ", bukan NIM Anda." };
    return { ok: true };
  }

  function csvCell(value) {
    const s = String(value ?? "");
    return /[",;\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function toCSV(rows) {
    return rows.map((r) => r.map(csvCell).join(",")).join("\r\n");
  }

  function formatDate(iso) {
    if (!iso) return "-";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "-";
    return d.toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  return {
    APP_ID,
    SCHEMA_VERSION,
    esc,
    uid,
    wordCount,
    diffWords,
    summarizeDiff,
    scoreRubric,
    finalScore,
    letterGrade,
    scoreQuiz,
    shuffle,
    predicate,
    attitudeScore,
    stageAccess,
    countDone,
    improvementPoints,
    teamAward,
    tallyVotes,
    roleplayScore,
    pickNumber,
    nGain,
    itemAnalysis,
    parseRoster,
    heterogeneousGroups,
    validatePortfolio,
    validateFeedback,
    toCSV,
    formatDate,
  };
});
