/* Tahapan Role Playing (Shaftel & Shaftel): dialog bercabang, pengamatan, dan musyawarah/voting. */
(function (root) {
  "use strict";
  const App = root.App;
  const D = root.DATA;
  const Core = root.Core;
  const { esc } = Core;

  const scenarioById = (id) => D.SCENARIOS.find((s) => s.id === id);
  const roleOf = (scn, roleId) => scn.roles.find((r) => r.id === roleId);
  App.scenarioById = scenarioById;
  App.roleOf = roleOf;
  const scnOf = (ctx) => scenarioById(ctx.p.split(".")[1]);

  const roleCard = (r, extra) =>
    `<div class="role-card ${extra || ""}"><h3>🎭 ${esc(r.nama)}</h3><dl><dt>Watak</dt><dd>${esc(r.watak)}</dd><dt>Tujuan</dt><dd>${esc(r.tujuan)}</dd><dt>Perasaan</dt><dd>${esc(r.perasaan)}</dd></dl></div>`;
  App.roleCard = roleCard;

  const roleChooser = (ctx, scn, key, locked, resetPath) =>
    `<div class="grid grid-3">${scn.roles
      .map((r) => {
        const sel = ctx.d[key] === r.id;
        return `<label class="role-pick ${sel ? "selected" : ""}"><input type="radio" name="${ctx.p}.${key}" data-bind="${ctx.p}.${key}" value="${r.id}" data-rerender ${resetPath ? `data-reset="${resetPath}"` : ""} ${sel ? "checked" : ""} ${locked ? "disabled" : ""} />${roleCard(r)}</label>`;
      })
      .join("")}</div>`;

  /** Dialog bertahap: setiap keputusan terbuka setelah keputusan sebelumnya diambil. */
  function dialog(scn, role, runPath, locked) {
    const choices = App.get(runPath) || {};
    const answered = role.keputusan.filter((d, i) => d.opsi.some((x) => x.id === choices[i])).length;
    const fresh = (i, isMe) => (!locked && answered > 0 && (isMe ? i === answered - 1 : i === answered) ? " enter" : "");
    let html = `<div class="dialog" aria-live="polite">`;
    for (const [i, dec] of role.keputusan.entries()) {
      html += `<div class="bubble npc${fresh(i, false)}"><span class="who">Adegan ${i + 1}</span>${esc(dec.situasi)}</div>`;
      const chosen = dec.opsi.find((x) => x.id === choices[i]);
      if (chosen) {
        html += `<div class="bubble me${fresh(i, true)}"><span class="who">${esc(role.nama.split(" — ")[0])} (kamu)</span>${esc(chosen.teks)}</div>`;
        continue;
      }
      if (!locked) {
        html += `<div class="choices${answered > 0 ? " enter" : ""}" role="group" aria-label="Pilihan tindakan adegan ${i + 1}"><p class="small muted">Apa yang kamu katakan atau lakukan sebagai ${esc(role.nama.split(" — ")[0])}?</p>${dec.opsi
          .map((x) => `<button type="button" class="choice" data-action="rp-choose" data-path="${runPath}" data-i="${i}" data-opt="${x.id}">${esc(x.teks)}</button>`)
          .join("")}</div>`;
      }
      break;
    }
    return html + `</div>`;
  }

  function scoreBars(res) {
    return `<div class="bars">${App.bar("Demokratis", res.demokratis)}${App.bar("Empati", res.empati, "alt")}</div>`;
  }
  App.rpScoreBars = scoreBars;

  function review(role, choices) {
    return role.keputusan
      .map((dec, i) => {
        const c = dec.opsi.find((x) => x.id === (choices || {})[i]);
        const best = dec.opsi.reduce((a, b) => (b.demokratis + b.empati > a.demokratis + a.empati ? b : a));
        const isBest = c && c.id === best.id;
        return `<div class="card review"><h3>Adegan ${i + 1}</h3><p class="small muted">${esc(dec.situasi)}</p>
          <p><strong>Pilihanmu:</strong> ${c ? esc(c.teks) : "-"} ${c ? `<span class="chip info">D ${c.demokratis}/2</span> <span class="chip gold">E ${c.empati}/2</span>` : ""}</p>
          ${c ? `<div class="alert ${isBest ? "alert-ok" : "alert-warn"} small">${esc(c.umpanBalik)}</div>` : ""}
          ${!isBest ? `<p class="small"><strong>Alternatif yang lebih baik:</strong> ${esc(best.teks)}</p>` : ""}</div>`;
      })
      .join("");
  }

  function votingBlock(ctx, scn) {
    const v = scn.voting;
    const vote = ctx.d.suara;
    if (!ctx.d.voteDone) {
      return `<div class="card gold"><h3>🗳 ${esc(v.judul)}</h3><p>Musyawarah sudah dilakukan, tetapi kelas belum mencapai mufakat. Sebagai jalan terakhir, kelas melakukan pemungutan suara secara <strong>jujur dan bebas</strong>. Berikan suaramu sesuai hati nurani.</p>
        ${v.pilihan.map((p) => `<label class="option"><input type="radio" name="${ctx.p}.suara" data-bind="${ctx.p}.suara" value="${esc(p)}" ${vote === p ? "checked" : ""} /><span>${esc(p)}</span></label>`).join("")}
        <button class="btn btn-secondary" data-action="rp-vote" data-path="${ctx.p}">Masukkan suara &amp; hitung</button></div>`;
    }
    const t = Core.tallyVotes(v.pilihan, v.suaraLain, vote);
    const max = Math.max(...t.counts.map((c) => c.votes)) || 1;
    const bars = t.counts.map((c) => `<div class="bar-row"><span>${esc(c.name)}${c.name === vote ? " <span class='chip'>suaramu</span>" : ""}</span><div class="progress vote"><span style="width:${(c.votes / max) * 100}%"></span></div><strong>${c.votes}</strong></div>`).join("");
    const result = t.tie
      ? `<div class="alert alert-warn"><strong>Hasil seri</strong> antara ${t.leaders.map(esc).join(", ")}. Dalam musyawarah nyata, pemandu mengajak kelas bermusyawarah kembali atau melakukan voting ulang di antara pilihan yang seri. Inilah mengapa setiap suara berarti!</div>`
      : `<div class="alert alert-ok"><strong>Hasil: ${esc(t.winner)}</strong> mendapat suara terbanyak (${t.counts.find((c) => c.name === t.winner).votes} dari ${t.total}). Semua pihak menerima hasil dengan lapang dada.</div>`;
    return `<div class="card gold"><h3>🗳 ${esc(v.judul)} — hasil</h3><div class="bars">${bars}</div>${result}</div>`;
  }

  const RP_STAGES = [
    {
      nama: "Pemanasan",
      render(ctx) {
        const s = scnOf(ctx);
        return `<div class="case-reader"><h3>${esc(s.judul)}</h3>${s.narasi.map((p) => `<p>${esc(p)}</p>`).join("")}</div>
          <h3>Pertanyaan pemantik</h3><ul>${s.pemantik.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
          ${App.textArea(ctx.p + ".pemanasan", { label: "Jawab salah satu pertanyaan pemantik dengan pendapatmu", min: 15, locked: ctx.locked })}`;
      },
      validate: (ctx) => App.needWords(ctx.d.pemanasan, 15, "Jawaban pemanasan"),
    },
    {
      nama: "Memilih pemeran",
      render(ctx) {
        const s = scnOf(ctx);
        return `<p>Baca kartu peran, lalu pilih tokoh yang akan kamu perankan. Cobalah memahami cara berpikir dan perasaan tokoh itu — bukan hanya dirimu sendiri.</p>${roleChooser(ctx, s, "peran", ctx.locked)}`;
      },
      validate: (ctx) => (ctx.d.peran ? null : "Pilih peran terlebih dahulu."),
    },
    {
      nama: "Menyiapkan pengamat",
      render(ctx) {
        const groups = ["demokratis", "empati"].map(
          (dim) => `<fieldset><legend>Sikap ${dim}</legend>${App.checkList(ctx.p + ".fokus", D.OBSERVER.filter((x) => x.dim === dim).map((x) => ({ value: x.id, label: esc(x.teks) })), { locked: ctx.locked })}</fieldset>`
        );
        return `<p>Di kelas, siswa yang tidak memerankan tokoh menjadi <strong>pengamat</strong> dengan lembar observasi. Di sini kamu juga akan mengamati dirimu sendiri. Pilih <strong>minimal 3 indikator</strong> yang akan menjadi fokus pengamatan.</p><div class="grid grid-2">${groups.join("")}</div>`;
      },
      validate: (ctx) => ((ctx.d.fokus || []).length >= 3 ? null : "Pilih minimal 3 indikator pengamatan."),
    },
    {
      nama: "Menata panggung",
      render(ctx) {
        const s = scnOf(ctx);
        const r = roleOf(s, ctx.d.peran);
        return `<div class="grid grid-2"><div class="card gold"><h3>🎬 Latar</h3><p><strong>Tempat:</strong> ${esc(s.latar.tempat)}<br /><strong>Waktu:</strong> ${esc(s.latar.waktu)}</p>
            <h4>Urutan adegan</h4><ol>${s.latar.adegan.map((a) => `<li>${esc(a)}</li>`).join("")}</ol></div>${roleCard(r)}</div>
          ${App.textArea(ctx.p + ".pembuka", { label: "Tuliskan kalimat pembukamu sebagai " + esc(r.nama.split(" — ")[0]) + " saat adegan dimulai", min: 10, rows: 3, locked: ctx.locked })}`;
      },
      validate: (ctx) => App.needWords(ctx.d.pembuka, 10, "Kalimat pembuka"),
    },
    {
      nama: "Pemeranan",
      render(ctx) {
        const s = scnOf(ctx);
        const r = roleOf(s, ctx.d.peran);
        const res = Core.roleplayScore(r.keputusan, ctx.d.run1);
        return `<div class="row"><span class="chip">Peranmu: ${esc(r.nama)}</span><span class="chip gold">${res.answered}/${res.total} adegan</span></div>
          ${ctx.d.pembuka ? `<div class="bubble me opening"><span class="who">Kalimat pembukamu</span>${esc(ctx.d.pembuka)}</div>` : ""}
          ${dialog(s, r, ctx.p + ".run1", ctx.locked)}
          ${res.complete ? votingBlock(ctx, s) : ""}`;
      },
      validate(ctx) {
        const s = scnOf(ctx);
        const res = Core.roleplayScore(roleOf(s, ctx.d.peran).keputusan, ctx.d.run1);
        if (!res.complete) return "Selesaikan semua adegan pemeranan.";
        return ctx.d.voteDone ? null : "Berikan suaramu dalam pemungutan suara.";
      },
    },
    {
      nama: "Diskusi & evaluasi",
      render(ctx) {
        const s = scnOf(ctx);
        const r = roleOf(s, ctx.d.peran);
        const res = Core.roleplayScore(r.keputusan, ctx.d.run1);
        const fokus = D.OBSERVER.filter((x) => (ctx.d.fokus || []).includes(x.id));
        return `<h3>Skor sikap pemeranan pertama</h3>${scoreBars(res)}
          <p class="small muted">Skor menunjukkan seberapa dekat pilihanmu dengan sikap demokratis dan empati yang ideal — bukan nilai benar-salah tentang dirimu.</p>
          ${review(r, ctx.d.run1)}
          <fieldset><legend>Lembar pengamatan: indikator fokusmu yang benar-benar tampak dalam pemeranan</legend>${App.checkList(ctx.p + ".tampak", fokus.map((x) => ({ value: x.id, label: esc(x.teks) })), { locked: ctx.locked })}</fieldset>
          ${D.RP_EVAL.map((e) => App.textArea(ctx.p + ".eval." + e.id, { label: esc(e.label), min: 10, rows: 3, locked: ctx.locked })).join("")}`;
      },
      validate: (ctx) => {
        for (const e of D.RP_EVAL) {
          const err = App.needWords((ctx.d.eval || {})[e.id], 10, "Jawaban “" + e.label + "”");
          if (err) return err;
        }
        return null;
      },
    },
    {
      nama: "Pemeranan ulang",
      render(ctx) {
        const s = scnOf(ctx);
        const r2 = ctx.d.peran2 ? roleOf(s, ctx.d.peran2) : null;
        const res = r2 ? Core.roleplayScore(r2.keputusan, ctx.d.run2) : null;
        return `<p>Perankan kembali dengan perbaikan hasil diskusi. Kamu boleh memakai peran yang sama atau mencoba peran lain untuk merasakan sudut pandang berbeda.</p>
          ${roleChooser(ctx, s, "peran2", ctx.locked, ctx.p + ".run2")}
          ${r2 ? `<div class="row"><span class="chip">Peran pemeranan ulang: ${esc(r2.nama)}</span>${ctx.d.peran2 === ctx.d.peran ? `<span class="chip gold">peran sama</span>` : `<span class="chip info">peran berbeda</span>`}</div>${dialog(s, r2, ctx.p + ".run2", ctx.locked)}${res.complete ? `<h3>Skor pemeranan ulang</h3>${scoreBars(res)}` : ""}` : ""}`;
      },
      validate(ctx) {
        if (!ctx.d.peran2) return "Pilih peran untuk pemeranan ulang.";
        const s = scnOf(ctx);
        return Core.roleplayScore(roleOf(s, ctx.d.peran2).keputusan, ctx.d.run2).complete ? null : "Selesaikan semua adegan pemeranan ulang.";
      },
    },
    {
      nama: "Diskusi & evaluasi II",
      render(ctx) {
        const s = scnOf(ctx);
        const r1 = roleOf(s, ctx.d.peran);
        const r2 = roleOf(s, ctx.d.peran2);
        const a = Core.roleplayScore(r1.keputusan, ctx.d.run1);
        const b = Core.roleplayScore(r2.keputusan, ctx.d.run2);
        const delta = (x, y) => {
          const v = Math.round((y - x) * 100) / 100;
          return v > 0 ? `<span class="chip ok">+${v}</span>` : v < 0 ? `<span class="chip warn">${v}</span>` : `<span class="chip">0</span>`;
        };
        return `<div class="table-wrap"><table><thead><tr><th>Aspek</th><th>Pemeranan 1<br /><span class="small muted">${esc(r1.nama)}</span></th><th>Pemeranan ulang<br /><span class="small muted">${esc(r2.nama)}</span></th><th>Perubahan</th></tr></thead><tbody>
          <tr><td>Demokratis</td><td>${a.demokratis}</td><td>${b.demokratis}</td><td>${delta(a.demokratis, b.demokratis)}</td></tr>
          <tr><td>Empati</td><td>${a.empati}</td><td>${b.empati}</td><td>${delta(a.empati, b.empati)}</td></tr>
          <tr><th>Rata-rata</th><th>${a.overall}</th><th>${b.overall}</th><th>${delta(a.overall, b.overall)}</th></tr></tbody></table></div>
          ${review(r2, ctx.d.run2)}
          ${App.textArea(ctx.p + ".eval2", { label: "Apa yang berubah dari pemeranan pertama ke pemeranan ulang? Mengapa kamu memilih berbeda (atau tetap sama)?", min: 15, rows: 4, locked: ctx.locked })}`;
      },
      validate: (ctx) => App.needWords(ctx.d.eval2, 15, "Evaluasi pemeranan ulang"),
    },
    {
      nama: "Berbagi pengalaman & generalisasi",
      render(ctx) {
        const s = scnOf(ctx);
        return `<div class="grid grid-3">${s.silaKunci
          .map((n) => {
            const x = D.SILA.find((y) => y.n === n);
            return `<div class="card sila-card"><div class="ikon" aria-hidden="true">${x.ikon}</div><strong>Sila ke-${n}</strong><p class="small">${esc(x.nama)}</p></div>`;
          })
          .join("")}</div>
          <div class="alert alert-info">${esc(s.penjelasanSila)}</div>
          ${App.textArea(ctx.p + ".generalisasi", { label: "Generalisasi: apa pelajaran tentang musyawarah, sikap demokratis, dan empati yang bisa diterapkan di rumah, sekolah, atau masyarakat?", min: 20, rows: 4, locked: ctx.locked })}
          ${App.textArea(ctx.p + ".komitmen", { label: "Komitmen sikapku mulai minggu ini", min: 10, rows: 2, locked: ctx.locked, placeholder: "Mulai minggu ini aku akan …" })}`;
      },
      validate: (ctx) => App.needWords(ctx.d.generalisasi, 20, "Generalisasi") || App.needWords(ctx.d.komitmen, 10, "Komitmen sikap"),
    },
  ];

  App.actions["rp-choose"] = function (el) {
    const path = el.dataset.path;
    const choices = App.get(path) || {};
    choices[el.dataset.i] = el.dataset.opt;
    App.set(path, choices);
    App.rerender();
  };
  App.actions["rp-vote"] = function (el) {
    const p = el.dataset.path;
    if (!App.get(p + ".suara")) return App.toast("Pilih salah satu pilihan terlebih dahulu.", true);
    App.set(p + ".voteDone", true);
    App.rerender();
    if (App.confetti) App.confetti(50);
  };

  App.RP_STAGES = RP_STAGES;
})(typeof self !== "undefined" ? self : this);
