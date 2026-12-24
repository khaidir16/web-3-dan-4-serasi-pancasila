/* Generator Modul Ajar Kurikulum Merdeka untuk setiap tipe kooperatif dan skenario bermain peran. */
(function (root) {
  "use strict";
  const App = root.App;
  const D = root.DATA;
  const Core = root.Core;
  const { esc } = Core;

  const FASE = {
    A: { kelas: "I", cp: 0 },
    B: { kelas: "IV", cp: 1 },
    C: { kelas: "V", cp: 2 },
  };

  const SARANA_KOOP = {
    jigsaw: "teks bacaan empat subtopik keberagaman, kartu penanda kelompok ahli, LKPD Jigsaw, lembar kuis individu",
    stad: "bahan presentasi keberagaman, Lembar Kerja Kelompok (LKK), lembar kuis individu, papan skor perkembangan tim",
    nht: "kartu atau topi nomor kepala 1–4, kartu pertanyaan, LKPD NHT",
    tps: "lembar kasus “Pentas Seni Satu Warna?”, LKPD Think-Pair-Share, penanda waktu",
  };
  const SARANA_RP = "kartu peran, papan nama tokoh, lembar observasi untuk pengamat, kotak suara dan kertas suara";

  const PUSTAKA = {
    umum: [
      "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2024). Keputusan Kepala BSKAP Nomor 032/H/KR/2024 tentang Capaian Pembelajaran pada PAUD, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah pada Kurikulum Merdeka.",
    ],
    koop: [
      "Johnson, D. W., & Johnson, R. T. (2009). An educational psychology success story: Social interdependence theory and cooperative learning. Educational Researcher, 38(5), 365–379.",
      "Slavin, R. E. (2005). Cooperative learning: Teori, riset dan praktik. Bandung: Nusa Media.",
    ],
    jigsaw: ["Aronson, E., & Patnoe, S. (2011). Cooperation in the classroom: The jigsaw method (3rd ed.). London: Pinter & Martin."],
    nht: ["Kagan, S., & Kagan, M. (2009). Kagan cooperative learning. San Clemente, CA: Kagan Publishing."],
    tps: ["Lyman, F. (1981). The responsive classroom discussion: The inclusion of all students. Dalam A. S. Anderson (Ed.), Mainstreaming Digest (hlm. 109–113). College Park: University of Maryland."],
    rp: [
      "Joyce, B., Weil, M., & Calhoun, E. (2015). Models of teaching (9th ed.). Boston: Pearson.",
      "Shaftel, F. R., & Shaftel, G. (1967). Role-playing for social values: Decision-making in the social studies. Englewood Cliffs, NJ: Prentice-Hall.",
    ],
  };

  function spec(key) {
    const [kind, id] = String(key).split(":");
    if (kind === "koop") {
      const t = D.COOP_TYPES.find((c) => c.id === id) || D.COOP_TYPES[0];
      return {
        kind,
        id: t.id,
        judul: "Keberagaman Suku, Agama, Budaya, dan Bahasa di Indonesia",
        model: "Cooperative Learning tipe " + t.nama,
        elemen: "Bhinneka Tunggal Ika",
        faseDefault: "B",
        sintaks: t.sintaks,
        kompetensiAwal: "Peserta didik telah mengenal lambang dan sila Pancasila serta pernah bekerja dalam kelompok kecil.",
        profil: "Kolaborasi, Kewargaan, dan Komunikasi (Dimensi Profil Lulusan); setara dengan dimensi Bergotong royong dan Berkebinekaan global pada Profil Pelajar Pancasila.",
        sarana: SARANA_KOOP[t.id],
        tujuan: [
          `Melalui model kooperatif tipe ${t.nama}, peserta didik dapat mengidentifikasi minimal tiga contoh keberagaman suku, agama, budaya, atau bahasa di Indonesia dengan tepat.`,
          "Peserta didik dapat menjelaskan kaitan keberagaman dengan sila ke-3 Pancasila dan semboyan Bhinneka Tunggal Ika dengan kalimat sendiri.",
          "Peserta didik dapat menunjukkan sikap kerja sama, toleransi, dan tanggung jawab selama kegiatan kelompok.",
        ],
        pemahaman: "Keberagaman suku, agama, budaya, dan bahasa adalah kekayaan bangsa. Dengan bekerja sama dan saling menghargai, kita menjaga persatuan Indonesia.",
        pemantik: ["Apakah semua teman di kelas kita berasal dari suku dan agama yang sama?", "Apa yang terjadi jika kita hanya mau berteman dengan teman yang sama dengan kita?", "Bagaimana cara kita menghargai teman yang berbeda?"],
        sikap: D.ATTITUDE.filter((a) => ["kerjasama", "toleransi", "tanggung"].includes(a.dim)).map((a) => a.teks.replace(/^Saya /, "")),
        pustaka: PUSTAKA.umum.concat(PUSTAKA.koop, PUSTAKA[t.id] || []),
        lkpd: "koop:" + t.id,
        glosarium: [
          ["Kelompok heterogen", "kelompok yang anggotanya beragam kemampuan, jenis kelamin, dan latar belakang"],
          ["Bhinneka Tunggal Ika", "semboyan bangsa Indonesia yang berarti berbeda-beda tetapi tetap satu"],
          ["Toleransi", "sikap menghargai pendapat, kepercayaan, dan kebiasaan orang lain yang berbeda"],
        ],
      };
    }
    const s = App.scenarioById(id) || D.SCENARIOS[0];
    return {
      kind: "rp",
      id: s.id,
      judul: s.judul,
      model: "Role Playing (Bermain Peran) menurut Shaftel & Shaftel",
      elemen: s.id === "kesepakatan-kelas" ? "Undang-Undang Dasar Negara Republik Indonesia Tahun 1945 (aturan dan kesepakatan)" : "Pancasila",
      faseDefault: s.fase.match(/Fase ([ABC])/)[1],
      sintaks: D.RP_SYNTAX,
      kompetensiAwal: "Peserta didik pernah mengikuti kegiatan kelas yang memerlukan keputusan bersama dan mengenal bunyi sila ke-4 Pancasila.",
      profil: "Kewargaan, Komunikasi, dan Penalaran kritis (Dimensi Profil Lulusan); setara dengan dimensi Bergotong royong, Bernalar kritis, serta Beriman, bertakwa, dan berakhlak mulia (akhlak kepada manusia) pada Profil Pelajar Pancasila.",
      sarana: SARANA_RP,
      tujuan: [
        `Melalui bermain peran “${s.judul}”, peserta didik dapat menjelaskan langkah musyawarah untuk mufakat sesuai sila ke-4 Pancasila dengan tepat.`,
        "Peserta didik dapat menunjukkan sikap demokratis, yaitu menghargai pendapat, tidak memaksakan kehendak, dan menerima keputusan bersama, saat memerankan tokoh.",
        "Peserta didik dapat menunjukkan empati terhadap perasaan tokoh lain melalui tanggapan yang santun.",
      ],
      pemahaman: "Keputusan bersama yang adil diambil melalui musyawarah. Setiap orang berhak didengar, dan perasaannya perlu dihargai.",
      pemantik: s.pemantik,
      sikap: D.OBSERVER.map((o) => o.teks),
      pustaka: PUSTAKA.umum.concat(PUSTAKA.rp),
      lkpd: "rp:" + s.id,
      scenario: s,
      glosarium: [
        ["Musyawarah", "pembahasan bersama untuk mencapai keputusan atas penyelesaian masalah"],
        ["Mufakat", "kesepakatan yang dicapai bersama melalui musyawarah"],
        ["Empati", "kemampuan merasakan dan memahami perasaan orang lain"],
        ["Pengamat", "peserta didik yang mengamati pemeranan dengan lembar observasi"],
      ],
    };
  }

  /** Membagi waktu inti ke setiap tahap sintaks dengan pembulatan 5 menit dan total yang tetap. */
  function splitTime(total, n) {
    const step = total >= 5 * n ? 5 : 1;
    const base = Math.max(1, Math.floor(total / n / step) * step);
    const parts = Array.from({ length: n }, () => base);
    let rest = total - base * n;
    for (let i = 0; rest > 0; i = (i + 1) % n) {
      const add = Math.min(step, rest);
      parts[i] += add;
      rest -= add;
    }
    return parts;
  }
  App.splitTime = splitTime;

  function build(opt) {
    const sp = spec(opt.key);
    const fase = FASE[opt.fase] ? opt.fase : sp.faseDefault;
    const total = Math.max(35, Number(opt.menit) || 70);
    const pend = Math.round((total * 0.15) / 5) * 5 || 5;
    const tutup = pend;
    const inti = total - pend - tutup;
    const times = splitTime(inti, sp.sintaks.length);
    const row = (a, b) => `<tr><td style="width:32%"><strong>${a}</strong></td><td>${b}</td></tr>`;
    const list = (xs, ordered) => `<${ordered ? "ol" : "ul"}>${xs.map((x) => `<li>${x}</li>`).join("")}</${ordered ? "ol" : "ul"}>`;
    const v = (x) => esc(x || "………………………………");
    const intiRows = sp.sintaks.map((s, i) => `<tr><td>${i + 1}. ${esc(s.nama)}</td><td>${esc(s.guru)}</td><td>${esc(s.siswa)}</td><td>${times[i]}′</td></tr>`).join("");
    const bacaan =
      sp.kind === "koop"
        ? D.TOPICS.map((t) => `<h3>${esc(t.judul)}</h3>${t.teks.map((p) => `<p>${esc(p)}</p>`).join("")}`).join("")
        : `<p>${sp.scenario.narasi.map(esc).join(" ")}</p><p>${esc(sp.scenario.penjelasanSila)}</p>`;

    return `<h1>MODUL AJAR PENDIDIKAN PANCASILA</h1><div class="sub"><strong>${esc(sp.judul)}</strong><br />Model ${esc(sp.model)}</div>
      <h2>A. Informasi Umum</h2>
      <h3>1. Identitas modul</h3><table>${[
        row("Penyusun", v(opt.penyusun)),
        row("Satuan pendidikan", v(opt.sekolah)),
        row("Tahun pelajaran", v(opt.tahun)),
        row("Mata pelajaran", "Pendidikan Pancasila"),
        row("Fase / kelas", `${fase} / ${v(opt.kelas || FASE[fase].kelas)}`),
        row("Elemen", esc(sp.elemen)),
        row("Alokasi waktu", `${total} menit (1 pertemuan)`),
        row("Model pembelajaran", esc(sp.model)),
      ].join("")}</table>
      <h3>2. Kompetensi awal</h3><p>${esc(sp.kompetensiAwal)}</p>
      <h3>3. Profil lulusan</h3><p>${esc(sp.profil)}</p>
      <h3>4. Sarana dan prasarana</h3><p>Papan tulis atau proyektor, buku siswa Pendidikan Pancasila, ${esc(sp.sarana)}. Guru dapat memakai Mode Kelas SERASI untuk membentuk kelompok, memanggil nomor, dan mengatur waktu.</p>
      <h3>5. Target peserta didik</h3><p>Peserta didik reguler. Peserta didik yang mengalami kesulitan mendapat pendampingan dari teman sebaya dalam kelompok heterogen.</p>
      <h2>B. Komponen Inti</h2>
      <h3>1. Capaian pembelajaran (Fase ${fase})</h3><p>${esc(D.CP.poin[FASE[fase].cp])}</p>
      <h3>2. Tujuan pembelajaran</h3>${list(sp.tujuan.map(esc), true)}
      <h3>3. Pemahaman bermakna</h3><p>${esc(sp.pemahaman)}</p>
      <h3>4. Pertanyaan pemantik</h3>${list(sp.pemantik.map(esc), true)}
      <h3>5. Kegiatan pembelajaran</h3>
      <table><thead><tr><th>Tahap</th><th>Kegiatan guru</th><th>Kegiatan peserta didik</th><th>Waktu</th></tr></thead><tbody>
        <tr><td><strong>Pendahuluan</strong></td><td>Memberi salam dan mengajak berdoa menurut agama dan kepercayaan masing-masing; memeriksa kehadiran; mengajukan pertanyaan pemantik; menyampaikan tujuan pembelajaran dan langkah kegiatan.</td><td>Berdoa, menjawab pertanyaan pemantik, dan menyimak tujuan pembelajaran.</td><td>${pend}′</td></tr>
        <tr><td colspan="4"><strong>Kegiatan inti (sintaks ${esc(sp.model)})</strong></td></tr>${intiRows}
        <tr><td><strong>Penutup</strong></td><td>Membimbing peserta didik menyimpulkan pembelajaran, memberi umpan balik, memfasilitasi refleksi, menyampaikan rencana pertemuan berikutnya, dan menutup dengan doa.</td><td>Menyimpulkan, mengisi refleksi, dan berdoa.</td><td>${tutup}′</td></tr>
      </tbody></table>
      <h3>6. Asesmen</h3><table>${[
        row("Diagnostik", "Pertanyaan pemantik secara lisan di awal pembelajaran untuk mengetahui pengalaman peserta didik."),
        row("Formatif", sp.kind === "koop" ? "Observasi sikap kerja sama, toleransi, dan tanggung jawab (Lampiran 2), hasil LKPD, dan kuis individu." : "Lembar observasi sikap demokratis dan empati oleh guru dan pengamat (Lampiran 2), serta jawaban LKPD pada tahap diskusi dan generalisasi."),
        row("Sumatif", "Tes tertulis pada akhir bab sesuai tujuan pembelajaran."),
      ].join("")}</table>
      <h3>7. Pengayaan dan remedial</h3><table>${[
        row("Pengayaan", sp.kind === "koop" ? "Peserta didik membuat poster keberagaman daerah asal teman sekelas." : "Peserta didik memerankan tokoh dengan sudut pandang berbeda dan menulis dialog alternatif."),
        row("Remedial", "Guru membimbing ulang dengan contoh konkret dari lingkungan sekitar, lalu peserta didik mengerjakan soal serupa."),
      ].join("")}</table>
      <h3>8. Refleksi</h3>
      <p><strong>Guru:</strong> Apakah semua peserta didik terlibat aktif? Tahap mana yang memerlukan waktu lebih lama dari rencana? Bagaimana memperbaikinya pada pertemuan berikutnya?</p>
      <p><strong>Peserta didik:</strong> Apa yang saya pelajari hari ini? Sikap apa yang sudah dan belum saya tunjukkan? Apa yang akan saya lakukan di rumah atau sekolah?</p>
      <h2>C. Lampiran</h2>
      <h3>Lampiran 1. Lembar Kerja Peserta Didik</h3><div class="lampiran-lkpd">${App.buildLkpd(sp.lkpd, false)}</div>
      <h3>Lampiran 2. Lembar observasi sikap</h3>
      <table><thead><tr><th>No</th><th>Indikator</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody>${sp.sikap.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s)}</td><td></td><td></td><td></td><td></td></tr>`).join("")}</tbody></table>
      <p class="small">Skala: 1 = perlu bimbingan, 2 = cukup, 3 = baik, 4 = sangat baik. Nilai = jumlah skor ÷ (${sp.sikap.length} × 4) × 100.</p>
      <h3>Lampiran 3. Bahan bacaan guru dan peserta didik</h3>${bacaan}
      <h3>Lampiran 4. Glosarium</h3><table>${sp.glosarium.map(([a, b]) => row(esc(a), esc(b))).join("")}</table>
      <h3>Lampiran 5. Daftar pustaka</h3>${list(sp.pustaka.map(esc))}
      <p class="small"><em>Catatan: periksa kembali CP dengan dokumen resmi terbaru dari Kemendikdasmen sebelum modul dipakai.</em></p>
      <table class="ident sign"><tr><td>Mengetahui,<br />Kepala Sekolah<br /><br /><br /><br />………………………………</td><td>Guru Kelas<br /><br /><br /><br /><br />${v(opt.penyusun)}</td></tr></table>`;
  }

  const opts = () => {
    const m = App.state.modul || {};
    return {
      key: m.key || "koop:jigsaw",
      fase: m.fase || "",
      kelas: m.kelas || "",
      menit: m.menit || 70,
      sekolah: m.sekolah || "",
      tahun: m.tahun || "",
      penyusun: m.penyusun || App.state.profile.nama || "",
    };
  };

  const subTabs = (cur) =>
    `<div class="tabs" role="tablist">${[
      ["modul-ajar", "Modul Ajar"],
      ["lkpd", "LKPD"],
    ]
      .map(([id, label]) => `<button role="tab" aria-selected="${id === cur}" data-action="go" data-href="#/${id}">${label}</button>`)
      .join("")}</div>`;
  App.perangkatTabs = subTabs;

  App.routes["modul-ajar"] = function () {
    const o = opts();
    const sp = spec(o.key);
    const choices = D.COOP_TYPES.map((c) => [`koop:${c.id}`, "Kooperatif — " + c.nama]).concat(D.SCENARIOS.map((s) => [`rp:${s.id}`, "Bermain Peran — " + s.judul]));
    const fase = o.fase || sp.faseDefault;
    return `${App.pageHead("Perangkat Ajar", "Susun modul ajar Kurikulum Merdeka secara otomatis dari sintaks model, lalu unduh sebagai dokumen Word untuk disunting.")}
      ${subTabs("modul-ajar")}
      <div class="card"><div class="grid grid-3">
        <div class="field"><label for="m-key">Model dan materi</label><select id="m-key" data-bind="modul.key" data-rerender>${choices.map(([v, l]) => `<option value="${v}" ${v === o.key ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></div>
        <div class="field"><label for="m-fase">Fase</label><select id="m-fase" data-bind="modul.fase" data-rerender>${Object.keys(FASE).map((f) => `<option value="${f}" ${f === fase ? "selected" : ""}>Fase ${f}</option>`).join("")}</select></div>
        ${App.input("modul.kelas", { label: "Kelas", hint: "Kosongkan untuk kelas " + FASE[fase].kelas, rerender: true })}
        ${App.input("modul.menit", { label: "Alokasi waktu (menit)", type: "number", attrs: 'min="35" max="210" step="5"', rerender: true })}
        ${App.input("modul.sekolah", { label: "Satuan pendidikan", rerender: true })}
        ${App.input("modul.tahun", { label: "Tahun pelajaran", hint: "Contoh: 2026/2027", rerender: true })}
        ${App.input("modul.penyusun", { label: "Penyusun", hint: "Kosongkan untuk memakai nama di Portofolio", rerender: true })}
      </div>
      <div class="row"><button class="btn" data-action="modul-doc">⬇ Unduh Word (.doc)</button><button class="btn btn-secondary" data-action="modul-print">🖨 Cetak / simpan PDF</button></div></div>
      <div class="lkpd-preview"><div class="lkpd modul">${build(o)}</div></div>`;
  };

  App.actions["modul-print"] = () => {
    document.getElementById("print-area").innerHTML = `<div class="lkpd modul">${build(opts())}</div>`;
    root.print();
  };
  App.actions["modul-doc"] = () => {
    const o = opts();
    const style = "body{font-family:'Times New Roman',serif;font-size:12pt;line-height:1.4}h1{text-align:center;font-size:15pt}h2{font-size:13pt;border-bottom:1px solid #000}h3{font-size:12pt}.sub{text-align:center}table{border-collapse:collapse;width:100%;margin-bottom:8px}td,th{border:1px solid #000;padding:4px 6px;vertical-align:top}.sign td{border:none;width:50%;text-align:center}.small{font-size:10pt}";
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>Modul Ajar</title><style>${style}</style></head><body>${build(o)}</body></html>`;
    App.download(`modul-ajar-${o.key.replace(":", "-")}.doc`, "\ufeff" + html, "application/msword");
  };

  App.buildModul = build;
})(typeof self !== "undefined" ? self : this);
