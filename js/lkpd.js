/* Generator LKPD (Lembar Kerja Peserta Didik) siap cetak A4: kosong atau terisi jawaban. */
(function (root) {
  "use strict";
  const App = root.App;
  const D = root.DATA;
  const Core = root.Core;
  const { esc } = Core;

  const lines = (n) => Array.from({ length: n || 3 }, () => `<div class="lines"></div>`).join("");
  const ans = (filled, text, n) => (filled && text ? `<div class="answer">${esc(text)}</div>` : lines(n));
  const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

  function header(title, sub, filled) {
    const p = App.state.profile;
    const v = (x) => (filled && x ? esc(x) : "………………………………");
    return `<h1>LEMBAR KERJA PESERTA DIDIK (LKPD)</h1><div class="sub"><strong>${esc(title)}</strong><br />${esc(sub)}</div>
      <table class="ident"><tr><td>Nama</td><td>: ${v(p.nama)}</td><td>Kelompok</td><td>: ${filled ? esc(D.TEAM.nama) : "………………"}</td></tr>
      <tr><td>Kelas</td><td>: ${v(p.kelas)}</td><td>Tanggal</td><td>: ${filled ? new Date().toLocaleDateString("id-ID") : "………………"}</td></tr></table>`;
  }

  function koopLkpd(type, filled) {
    const d = App.record("koop", type.id).data;
    let html = header("Pendidikan Pancasila — Keberagaman Suku, Agama, dan Budaya", "Model Cooperative Learning tipe " + type.nama, filled);
    html += `<h2>A. Tujuan Pembelajaran</h2><p>Melalui model kooperatif tipe ${esc(type.nama)}, peserta didik mampu mengidentifikasi keberagaman suku, agama, budaya, dan bahasa di Indonesia serta menunjukkan sikap kerja sama, toleransi, dan tanggung jawab.</p>
      <h2>B. Petunjuk</h2><ol><li>Bacalah materi dan pertanyaan dengan saksama.</li><li>Kerjakan sesuai tahapan bersama kelompokmu.</li><li>Hargai pendapat setiap anggota kelompok.</li><li>Setiap anggota bertanggung jawab memahami seluruh jawaban.</li></ol><h2>C. Langkah Kegiatan</h2>`;
    if (type.id === "jigsaw") {
      const t = d.topik ? App.topicById(d.topik) : null;
      html += `<div class="box"><strong>1. Tim asal.</strong> Tuliskan pembagian subtopik keahlian di kelompokmu.${table(["Anggota", "Subtopik keahlian"], filled && t ? [["Saya", esc(t.judul)], ...App.jigsawAssign(t.id).map((a) => [a.nama, esc(a.topik.judul)])] : [1, 2, 3, 4].map(() => ["", ""]))}</div>
        <div class="box"><strong>2. Kelompok ahli.</strong> ${t && filled ? esc(t.diskusi) : "Diskusikan pertanyaan ahli sesuai subtopikmu."}${ans(filled, d.diskusi, 4)}</div>
        <div class="box"><strong>3. Catatan ahli</strong> (memuat contoh, sikap, dan kaitan sila).${ans(filled, d.catatan, 5)}</div>
        <div class="box"><strong>4. Kesimpulan tim asal:</strong> bagaimana keberagaman suku, agama, budaya, dan bahasa berkaitan dengan persatuan Indonesia?${ans(filled, d.kesimpulan, 4)}</div>
        <div class="box"><strong>5. Kuis individu.</strong> Skor: ${filled && d.kuisSkor !== undefined ? esc(d.kuisSkor) : "………"}</div>`;
    } else if (type.id === "stad") {
      const lkk = d.lkk || {};
      const name = (id) => (D.TOPICS.find((t) => t.id === id) || { judul: "" }).judul.replace("Keberagaman ", "");
      const rows = App.stadRows(d);
      html += `<div class="box"><strong>1. Presentasi kelas.</strong> Tuliskan tiga hal penting.${ans(filled, d.catatan, 3)}</div>
        <div class="box"><strong>2. Kerja tim.</strong> Golongkan contoh berikut (suku / agama / budaya / bahasa).${table(["No", "Contoh", "Jenis keberagaman"], D.STAD_WORKSHEET.map((w, i) => [i + 1, esc(w.teks), filled ? esc(name(lkk[w.id])) : ""]))}
          <p>Bima menggolongkan “Hari Raya Nyepi” sebagai budaya. Jelaskan kepadanya dengan santun.</p>${ans(filled, d.tutor, 3)}</div>
        <div class="box"><strong>3–4. Kuis &amp; skor perkembangan.</strong>${table(["Anggota", "Skor dasar", "Skor kuis", "Poin perkembangan"], filled ? rows.rows.map((r) => [r.me ? "Saya" : r.nama, esc(r.dasar), esc(r.kuis === undefined ? "" : r.kuis), r.poin === null ? "" : r.poin]) : [1, 2, 3, 4].map(() => ["", "", "", ""]))}
          <p>Rata-rata poin tim: ${filled && rows.avg !== null ? rows.avg + " (" + rows.award.label + ")" : "………"}</p></div>
        <div class="box"><strong>5. Refleksi kerja sama.</strong>${ans(filled, d.refleksi, 3)}</div>`;
    } else if (type.id === "nht") {
      html += `<div class="box"><strong>1. Penomoran.</strong> Nomor kepala saya: ${filled && d.nomor ? d.nomor : "……"}</div>`;
      D.NHT_QUESTIONS.forEach((q, i) => {
        html += `<div class="box"><strong>Pertanyaan ${i + 1}.</strong> ${esc(q.soal)}<p><em>Ide awal saya:</em></p>${ans(filled, (d.ide || {})[q.id], 2)}<p><em>Jawaban tim (berpikir bersama):</em></p>${ans(filled, (d.tim || {})[q.id], 3)}</div>`;
      });
      html += `<div class="box"><strong>Kesimpulan.</strong>${ans(filled, d.kesimpulan, 3)}</div>`;
    } else {
      const P = D.TPS_PROMPT;
      html += `<div class="box"><strong>Kasus: ${esc(P.judul)}</strong><p>${esc(P.kasus)}</p><p><strong>${esc(P.pertanyaan)}</strong></p></div>
        <div class="box"><strong>1. Think</strong> — jawabanku sendiri.${ans(filled, d.think, 4)}</div>
        <div class="box"><strong>2. Pair</strong> — jawaban bersama pasangan.${ans(filled, d.pair, 5)}</div>
        <div class="box"><strong>3. Share</strong> — kesimpulan kelas.${ans(filled, d.share, 4)}<p>Sila yang relevan: ${filled && (d.sila || []).length ? d.sila.map((n) => "Sila ke-" + n).join(", ") : "……………………"}</p></div>`;
    }
    return html;
  }

  function rpLkpd(s, filled) {
    const d = App.record("rp", s.id).data;
    const tampak = d.tampak || [];
    let html = header("Pendidikan Pancasila — Musyawarah dan Sikap Demokratis", "Model Role Playing (Bermain Peran): " + s.judul, filled);
    html += `<h2>A. Tujuan Pembelajaran</h2><p>Melalui bermain peran, peserta didik mampu menunjukkan sikap demokratis dan empati dalam musyawarah serta mengaitkannya dengan sila ke-4 Pancasila.</p>
      <h2>B. Situasi</h2><div class="box">${s.narasi.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
      <h2>C. Kartu Peran</h2>${table(["Tokoh", "Watak", "Tujuan", "Perasaan"], s.roles.map((r) => [esc(r.nama), esc(r.watak), esc(r.tujuan), esc(r.perasaan)]))}
      <p>Peran saya: ${filled && d.peran ? esc(App.roleOf(s, d.peran).nama) : "……………………………………"}</p>
      <h2>D. Kegiatan</h2>
      <div class="box"><strong>1. Pemanasan.</strong> ${esc(s.pemantik[0])}${ans(filled, d.pemanasan, 3)}</div>
      <div class="box"><strong>2. Kalimat pembuka peranku.</strong>${ans(filled, d.pembuka, 2)}</div>
      <div class="box"><strong>3. Lembar pengamatan</strong> (diisi pengamat; beri tanda ✓).${table(["No", "Indikator", "Sikap", "Tampak", "Tidak"], D.OBSERVER.map((o, i) => [i + 1, esc(o.teks), o.dim, filled && tampak.includes(o.id) ? "✓" : "", filled && (d.fokus || []).includes(o.id) && !tampak.includes(o.id) ? "✓" : ""]))}</div>
      <div class="box"><strong>4. Diskusi &amp; evaluasi.</strong>${D.RP_EVAL.map((e) => `<p>${esc(e.label)}</p>${ans(filled, (d.eval || {})[e.id], 2)}`).join("")}</div>
      <div class="box"><strong>5. Setelah pemeranan ulang:</strong> apa yang berubah?${ans(filled, d.eval2, 3)}</div>
      <div class="box"><strong>6. Generalisasi.</strong>${ans(filled, d.generalisasi, 3)}<p><strong>Komitmen sikapku:</strong></p>${ans(filled, d.komitmen, 2)}</div>`;
    return html;
  }

  App.buildLkpd = function (key, filled) {
    const [kind, id] = String(key).split(":");
    if (kind === "koop") {
      const type = D.COOP_TYPES.find((c) => c.id === id);
      if (type) return koopLkpd(type, filled);
    }
    const s = App.scenarioById(id);
    return s ? rpLkpd(s, filled) : "";
  };

  App.routes.lkpd = function () {
    const sel = App.state.lkpdSel || "koop:jigsaw";
    const filled = Boolean(App.state.lkpdFilled);
    const opts = D.COOP_TYPES.map((c) => [`koop:${c.id}`, "Kooperatif — " + c.nama]).concat(D.SCENARIOS.map((s) => [`rp:${s.id}`, "Bermain Peran — " + s.judul]));
    return `${App.pageHead("Perangkat Ajar", "Cetak Lembar Kerja Peserta Didik untuk dipakai di kelas SD. Pilih versi kosong untuk siswa, atau versi terisi sebagai contoh/portofolio.")}
      ${App.perangkatTabs("lkpd")}
      <div class="card row">
        <div class="field grow"><label for="lkpd-sel">Jenis LKPD</label><select id="lkpd-sel" data-bind="lkpdSel" data-rerender>${opts.map(([v, l]) => `<option value="${v}" ${v === sel ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></div>
        <label class="check"><input type="checkbox" data-bind="lkpdFilled" data-rerender ${filled ? "checked" : ""} /><span>Isi dengan jawaban saya</span></label>
        <button class="btn" data-action="lkpd-print">🖨 Cetak / simpan PDF</button>
      </div>
      <div class="lkpd-preview"><div class="lkpd">${App.buildLkpd(sel, filled)}</div></div>`;
  };

  App.actions["lkpd-print"] = function () {
    const area = document.getElementById("print-area");
    area.innerHTML = `<div class="lkpd">${App.buildLkpd(App.state.lkpdSel || "koop:jigsaw", Boolean(App.state.lkpdFilled))}</div>`;
    window.print();
  };
})(typeof self !== "undefined" ? self : this);
