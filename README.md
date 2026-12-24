# SERASI Pancasila

SERASI (Sinergi Kooperatif dan Bermain Peran) adalah laboratorium pembelajaran Pendidikan Pancasila SD untuk mahasiswa PGSD dan dosen. Situs ini menggabungkan model Cooperative Learning (Jigsaw, STAD, Numbered Heads Together, Think-Pair-Share) dengan materi keberagaman suku, agama, budaya, dan bahasa, serta Role Playing dengan materi musyawarah memilih ketua kelas.

Tampilannya mengikuti tema situs pendamping RAGAM: gaya ceria untuk SD dengan garis tepi tebal, warna lima sila, maskot, dan aksen motif batik kawung, parang, dan truntum.

Situs ini statis (HTML, CSS, dan JavaScript tanpa dependensi). Semua data tersimpan di localStorage browser, dan situs tetap bisa dipakai tanpa internet setelah dibuka sekali.

## Fitur

Untuk mahasiswa:

- Simulasi bertahap empat tipe kooperatif bersama tim virtual, dengan poin perkembangan STAD dan penghargaan tim.
- Bermain peran dalam 9 tahap menurut Shaftel. Pilihan dialog dinilai dari sisi sikap demokratis dan empati, lalu dilanjutkan pemungutan suara dan pemeranan ulang.
- Pretest dan posttest dengan N-gain, kuis latihan, penilaian sikap diri dan antarteman, serta refleksi.
- Portofolio dalam bentuk berkas JSON untuk dikirim ke dosen.

Untuk praktik mengajar:

- Generator Modul Ajar Kurikulum Merdeka yang bisa diunduh sebagai dokumen Word, ditambah LKPD siap cetak.
- Mode Kelas untuk proyektor: pembentuk kelompok heterogen, pemanggil nomor NHT, timer Think-Pair-Share, dan pembagi peran.

Untuk dosen:

- Penilaian dengan rubrik analitik, umpan balik dalam bentuk berkas, dan rekap nilai CSV.
- Data penelitian: N-gain individu dan kelas, analisis butir (kesukaran, daya beda, KR-20), rekap pilihan bermain peran per adegan, serta ekspor CSV untuk SPSS atau Excel.

## Menjalankan

Buka `index.html` langsung di browser. Mode offline dan pemasangan sebagai aplikasi (PWA) baru aktif bila situs dibuka lewat `http` atau `https`, misalnya:

```bash
python3 -m http.server 8000
```

## Publikasi di GitHub Pages

Buka **Settings › Pages** di repositori, pilih **Deploy from a branch**, lalu pilih branch `main` dan folder `/ (root)`. Situs akan tersedia di `https://<pengguna>.github.io/<nama-repo>/`.

## Pengujian

Uji logika inti ada di `tests/`. Buka `tests/index.html` di browser, atau jalankan `node tests/core.test.js` bila Node.js tersedia.

## Struktur

| Berkas | Isi |
|---|---|
| `js/core.js` | Logika murni yang dapat diuji: skor, rubrik, N-gain, analisis butir, pembentukan kelompok |
| `js/data.js` | Konten materi, skenario, soal, dan rubrik |
| `js/ui.js` | State, penyimpanan, dan komponen tampilan |
| `js/koop.js`, `js/rp.js` | Tahapan Cooperative Learning dan Role Playing |
| `js/pages.js`, `js/admin.js` | Halaman mahasiswa, ruang dosen, dan data penelitian |
| `js/lkpd.js`, `js/modul.js`, `js/kelas.js` | LKPD, Modul Ajar, dan Mode Kelas |
| `sw.js`, `manifest.webmanifest` | Dukungan offline dan pemasangan aplikasi |
| `js/anim.js` | Animasi muncul saat digulir, hitung naik, dan confetti (mati bila "Kurangi animasi" aktif) |
| `assets/fonts/` | Font Nunito (SIL Open Font License 1.1, lihat `OFL.txt`) |

Situs pendamping untuk model PBL dan PjBL adalah PRAKARSA Pancasila.
