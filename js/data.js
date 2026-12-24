/* Konten pembelajaran SERASI: Cooperative Learning + Role Playing terpadu untuk Pendidikan Pancasila SD. */
(function (root) {
  "use strict";

  const SILA = [
    { n: 1, nama: "Ketuhanan Yang Maha Esa", simbol: "Bintang", ikon: "★" },
    { n: 2, nama: "Kemanusiaan yang Adil dan Beradab", simbol: "Rantai", ikon: "⛓" },
    { n: 3, nama: "Persatuan Indonesia", simbol: "Pohon Beringin", ikon: "🌳" },
    { n: 4, nama: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan", simbol: "Kepala Banteng", ikon: "🐂" },
    { n: 5, nama: "Keadilan Sosial bagi Seluruh Rakyat Indonesia", simbol: "Padi dan Kapas", ikon: "🌾" },
  ];

  // Lima unsur pembelajaran kooperatif (Johnson & Johnson).
  const COOP_ELEMENTS = [
    { nama: "Saling ketergantungan positif", detail: "Keberhasilan kelompok bergantung pada kontribusi setiap anggota; tidak ada yang bisa berhasil sendirian." },
    { nama: "Tanggung jawab perseorangan", detail: "Setiap siswa tetap dinilai secara individu sehingga tidak ada yang sekadar “menumpang”." },
    { nama: "Interaksi tatap muka (promotif)", detail: "Siswa saling menjelaskan, membantu, dan menyemangati secara langsung." },
    { nama: "Keterampilan sosial", detail: "Bergiliran bicara, mendengarkan, menghargai pendapat, dan menyelesaikan perbedaan dengan santun." },
    { nama: "Evaluasi proses kelompok", detail: "Kelompok merefleksikan apa yang sudah berjalan baik dan apa yang perlu diperbaiki." },
  ];

  const TEAM = { nama: "Tim Garuda", anggota: ["Ayu", "Bima", "Citra"] };

  const TOPICS = [
    {
      id: "suku",
      judul: "Keberagaman Suku Bangsa",
      ikon: "👥",
      sila: [3, 2],
      teks: [
        "Indonesia memiliki lebih dari 1.300 suku bangsa (Sensus Penduduk BPS 2010). Contohnya suku Jawa, Sunda, Batak, Minangkabau, Bugis, Dayak, Bali, Sasak, dan Asmat.",
        "Setiap suku memiliki adat istiadat, pakaian, makanan khas, dan kebiasaan yang berbeda. Perbedaan itu bukan alasan untuk saling mengejek, melainkan kekayaan bangsa.",
        "Sikap yang tepat adalah saling mengenal, menghargai, dan tidak membeda-bedakan teman karena sukunya. Inilah wujud semboyan Bhinneka Tunggal Ika: berbeda-beda tetapi tetap satu.",
      ],
      poin: ["Lebih dari 1.300 suku bangsa", "Perbedaan adat adalah kekayaan bangsa", "Tidak membeda-bedakan teman karena suku"],
      diskusi: "Sebutkan suku teman-teman di sekitarmu dan satu kebiasaan baik dari suku tersebut. Bagaimana cara kita menghargainya?",
      soal: [
        { id: "su1", soal: "Semboyan yang berarti “berbeda-beda tetapi tetap satu” adalah …", opsi: ["Tut Wuri Handayani", "Bhinneka Tunggal Ika", "Gotong Royong", "Merdeka atau Mati"], answer: 1, bahas: "Bhinneka Tunggal Ika tertulis pada pita lambang Garuda Pancasila dan berasal dari Kitab Sutasoma karya Mpu Tantular." },
        { id: "su2", soal: "Sikap yang tepat terhadap teman yang berbeda suku adalah …", opsi: ["Hanya bermain dengan teman satu suku", "Menirukan logatnya sambil tertawa", "Mengajaknya bermain dan belajar bersama", "Menghindarinya karena berbeda"], answer: 2, bahas: "Mengajak bermain dan belajar bersama menunjukkan sikap menghargai dan menjaga persatuan (sila ke-3)." },
      ],
      ringkasanTeman: "Aku ahli suku bangsa. Indonesia punya lebih dari 1.300 suku, misalnya Jawa, Batak, Bugis, dan Dayak. Adat dan kebiasaannya berbeda-beda, tapi semuanya bagian dari Indonesia. Kita tidak boleh membeda-bedakan teman karena sukunya, sesuai Bhinneka Tunggal Ika.",
    },
    {
      id: "agama",
      judul: "Keberagaman Agama",
      ikon: "🕊",
      sila: [1, 3],
      teks: [
        "Di Indonesia terdapat enam agama yang dilayani pemerintah: Islam, Kristen Protestan, Katolik, Hindu, Buddha, dan Khonghucu. Selain itu, ada pula penghayat kepercayaan terhadap Tuhan Yang Maha Esa.",
        "Rumah ibadahnya berbeda: masjid, gereja, pura, vihara, dan klenteng. Hari rayanya juga berbeda, seperti Idulfitri, Natal, Nyepi, Waisak, dan Imlek.",
        "Toleransi berarti menghormati teman yang beribadah, tidak mengganggu, dan tidak memaksakan agama kepada orang lain. Sikap ini sesuai dengan sila pertama Pancasila.",
      ],
      poin: ["Enam agama dan penghayat kepercayaan", "Rumah ibadah dan hari raya berbeda", "Toleransi: menghormati dan tidak memaksakan"],
      diskusi: "Ceritakan contoh sikap toleransi yang pernah kamu lihat atau lakukan saat teman merayakan hari raya agamanya.",
      soal: [
        { id: "ag1", soal: "Rumah ibadah umat Hindu adalah …", opsi: ["Vihara", "Pura", "Klenteng", "Gereja"], answer: 1, bahas: "Pura adalah tempat ibadah umat Hindu; vihara untuk umat Buddha dan klenteng untuk umat Khonghucu." },
        { id: "ag2", soal: "Contoh sikap toleransi beragama adalah …", opsi: ["Mengganggu teman yang sedang berdoa", "Memaksa teman ikut ibadah agama kita", "Menjaga ketenangan saat teman beribadah", "Mengejek hari raya agama lain"], answer: 2, bahas: "Menjaga ketenangan saat teman beribadah adalah wujud sila ke-1: menghormati kebebasan beribadah." },
      ],
      ringkasanTeman: "Aku ahli agama. Di Indonesia ada enam agama: Islam, Kristen Protestan, Katolik, Hindu, Buddha, dan Khonghucu, juga penghayat kepercayaan. Rumah ibadah dan hari rayanya berbeda. Kita harus toleran: tidak mengganggu teman beribadah dan tidak memaksakan agama, sesuai sila pertama.",
    },
    {
      id: "budaya",
      judul: "Keberagaman Budaya Daerah",
      ikon: "🎭",
      sila: [3],
      teks: [
        "Setiap daerah memiliki budaya khas: rumah adat (Rumah Gadang dari Sumatra Barat, Joglo dari Jawa Tengah, Honai dari Papua), tarian daerah (Saman dari Aceh, Kecak dari Bali, Jaipong dari Jawa Barat), pakaian adat, alat musik, dan lagu daerah.",
        "Budaya daerah adalah warisan yang harus dilestarikan. Caranya dengan mempelajari, menampilkan, dan bangga terhadap budaya sendiri sekaligus menghargai budaya daerah lain.",
        "Kita boleh mempelajari budaya daerah lain. Justru dengan saling mengenal budaya, persatuan Indonesia menjadi semakin kuat sesuai sila ketiga.",
      ],
      poin: ["Rumah adat, tarian, pakaian, lagu daerah", "Melestarikan budaya sendiri", "Menghargai dan mempelajari budaya lain"],
      diskusi: "Pilih satu budaya daerah (tarian, rumah adat, atau lagu). Bagaimana cara siswa SD ikut melestarikannya?",
      soal: [
        { id: "bu1", soal: "Tari Saman berasal dari …", opsi: ["Bali", "Aceh", "Papua", "Jawa Barat"], answer: 1, bahas: "Tari Saman berasal dari Aceh (suku Gayo) dan telah diakui UNESCO sebagai warisan budaya takbenda." },
        { id: "bu2", soal: "Rumah adat Honai berasal dari …", opsi: ["Papua", "Sumatra Barat", "Jawa Tengah", "Kalimantan Barat"], answer: 0, bahas: "Honai adalah rumah adat masyarakat pegunungan Papua; Rumah Gadang dari Sumatra Barat, Joglo dari Jawa Tengah." },
      ],
      ringkasanTeman: "Aku ahli budaya daerah. Setiap daerah punya rumah adat, tarian, pakaian, dan lagu daerah, misalnya Rumah Gadang, Honai, Tari Saman, dan Tari Kecak. Kita perlu melestarikan budaya sendiri dan menghargai budaya daerah lain supaya persatuan Indonesia makin kuat.",
    },
    {
      id: "bahasa",
      judul: "Keberagaman Bahasa Daerah",
      ikon: "💬",
      sila: [3, 2],
      teks: [
        "Indonesia memiliki 718 bahasa daerah (data Badan Pengembangan dan Pembinaan Bahasa). Contohnya bahasa Jawa, Sunda, Bugis, Minang, Bali, dan ratusan bahasa di Papua.",
        "Bahasa Indonesia menjadi bahasa persatuan sejak Sumpah Pemuda 28 Oktober 1928. Bahasa ini memudahkan kita berkomunikasi dengan teman dari daerah mana pun.",
        "Logat atau cara bicara yang berbeda bukan bahan tertawaan. Kita bisa saling belajar kosakata bahasa daerah teman sebagai bentuk penghargaan.",
      ],
      poin: ["718 bahasa daerah", "Bahasa Indonesia sebagai bahasa persatuan", "Logat berbeda bukan bahan tertawaan"],
      diskusi: "Tuliskan satu kata dari bahasa daerah yang kamu kenal beserta artinya. Mengapa kita perlu menghargai bahasa dan logat teman?",
      soal: [
        { id: "ba1", soal: "Bahasa Indonesia dikukuhkan sebagai bahasa persatuan pada peristiwa …", opsi: ["Proklamasi Kemerdekaan", "Sumpah Pemuda", "Hari Pendidikan Nasional", "Kebangkitan Nasional"], answer: 1, bahas: "Ikrar ketiga Sumpah Pemuda (28 Oktober 1928) menjunjung bahasa persatuan, bahasa Indonesia." },
        { id: "ba2", soal: "Teman pindahan berbicara dengan logat daerahnya. Sikap yang tepat adalah …", opsi: ["Menirukan logatnya sambil tertawa", "Menyuruhnya diam", "Menghargai dan belajar kosakata daerahnya", "Tidak mau berteman dengannya"], answer: 2, bahas: "Menghargai logat dan belajar bahasa daerah teman menunjukkan sikap menghormati martabat (sila 2) dan menjaga persatuan (sila 3)." },
      ],
      ringkasanTeman: "Aku ahli bahasa daerah. Indonesia punya 718 bahasa daerah, seperti Jawa, Sunda, dan Bugis. Sejak Sumpah Pemuda 1928, bahasa Indonesia menjadi bahasa persatuan. Logat teman yang berbeda jangan ditertawakan; lebih baik kita belajar kata-kata dari bahasa daerahnya.",
    },
  ];

  const COOP_TYPES = [
    {
      id: "jigsaw",
      nama: "Jigsaw",
      tokoh: "Elliot Aronson (1978)",
      ikon: "🧩",
      ringkas: "Setiap anggota menjadi “ahli” satu subtopik, berdiskusi di kelompok ahli, lalu kembali mengajari tim asal.",
      fokus: "Tanggung jawab & saling ketergantungan",
      sintaks: [
        { nama: "Tim asal & pembagian subtopik", guru: "Membentuk tim heterogen dan membagi subtopik kepada setiap anggota.", siswa: "Bergabung dengan tim asal dan menerima subtopik keahlian." },
        { nama: "Diskusi kelompok ahli", guru: "Mengumpulkan siswa dengan subtopik sama dan memfasilitasi diskusi.", siswa: "Membaca materi, berdiskusi, dan menjawab pertanyaan ahli." },
        { nama: "Menyiapkan penjelasan", guru: "Membimbing siswa menyusun catatan untuk mengajar teman.", siswa: "Menyusun catatan ahli yang memuat contoh, sikap, dan kaitan sila." },
        { nama: "Kembali ke tim asal", guru: "Memantau agar setiap ahli mendapat giliran menjelaskan.", siswa: "Mengajarkan subtopik kepada tim dan menyimpulkan bersama." },
        { nama: "Kuis individu & penghargaan", guru: "Memberikan kuis individu dan menghargai tim.", siswa: "Mengerjakan kuis seluruh subtopik secara mandiri." },
      ],
    },
    {
      id: "stad",
      nama: "STAD",
      tokoh: "Robert E. Slavin",
      ikon: "🏅",
      ringkas: "Student Teams Achievement Division: presentasi kelas, kerja tim, kuis individu, skor perkembangan, dan penghargaan tim.",
      fokus: "Kerja sama & tanggung jawab belajar",
      sintaks: [
        { nama: "Presentasi kelas", guru: "Menyajikan materi pokok secara singkat dan jelas.", siswa: "Menyimak dan mencatat hal penting." },
        { nama: "Kerja tim", guru: "Membagikan lembar kerja dan memantau kerja tim.", siswa: "Mengerjakan lembar kerja bersama dan saling mengajari." },
        { nama: "Kuis individu", guru: "Memberikan kuis tanpa bantuan teman.", siswa: "Mengerjakan kuis secara mandiri dan jujur." },
        { nama: "Skor perkembangan individu", guru: "Menghitung poin perkembangan dari skor dasar.", siswa: "Mengetahui sumbangan poinnya bagi tim." },
        { nama: "Penghargaan tim", guru: "Memberikan penghargaan berdasarkan rata-rata poin tim.", siswa: "Merayakan hasil dan merefleksikan kerja sama." },
      ],
    },
    {
      id: "nht",
      nama: "Numbered Heads Together",
      tokoh: "Spencer Kagan",
      ikon: "🔢",
      ringkas: "Setiap anggota bernomor; tim berpikir bersama agar semua siap menjawab ketika nomornya dipanggil.",
      fokus: "Tanggung jawab & kesiapan setiap anggota",
      sintaks: [
        { nama: "Penomoran", guru: "Membagi tim dan memberi nomor kepala kepada setiap anggota.", siswa: "Menerima nomor dan mengenal anggota tim." },
        { nama: "Pengajuan pertanyaan", guru: "Mengajukan pertanyaan atau kasus.", siswa: "Memahami pertanyaan dan menuliskan ide awal." },
        { nama: "Berpikir bersama", guru: "Memastikan setiap anggota memahami jawaban tim.", siswa: "Menyatukan ide sehingga semua anggota mampu menjawab." },
        { nama: "Menjawab", guru: "Memanggil nomor secara acak.", siswa: "Siswa bernomor sama menjawab; yang lain menanggapi." },
        { nama: "Penguatan & kesimpulan", guru: "Meluruskan dan menguatkan jawaban.", siswa: "Menyimpulkan pembelajaran." },
      ],
    },
    {
      id: "tps",
      nama: "Think-Pair-Share",
      tokoh: "Frank Lyman (1981)",
      ikon: "💭",
      ringkas: "Berpikir sendiri, berdiskusi berpasangan, lalu berbagi dengan kelas.",
      fokus: "Menghargai pendapat & toleransi",
      sintaks: [
        { nama: "Think (berpikir mandiri)", guru: "Mengajukan pertanyaan terbuka dan memberi waktu berpikir.", siswa: "Menuliskan jawaban pribadi." },
        { nama: "Pair (berpasangan)", guru: "Memasangkan siswa dan memantau diskusi.", siswa: "Membandingkan jawaban dan menyusun jawaban bersama." },
        { nama: "Share (berbagi)", guru: "Memfasilitasi pasangan berbagi dengan kelas.", siswa: "Menyimak pasangan lain dan menyusun kesimpulan kelas." },
      ],
    },
  ];

  const STAD_WORKSHEET = [
    { id: "w1", teks: "Tari Kecak dari Bali", kunci: "budaya" },
    { id: "w2", teks: "Klenteng sebagai tempat ibadah", kunci: "agama" },
    { id: "w3", teks: "Suku Dayak di Kalimantan", kunci: "suku" },
    { id: "w4", teks: "Kata “matur nuwun” (terima kasih)", kunci: "bahasa" },
    { id: "w5", teks: "Hari Raya Nyepi", kunci: "agama" },
    { id: "w6", teks: "Rumah Gadang", kunci: "budaya" },
    { id: "w7", teks: "Suku Asmat di Papua", kunci: "suku" },
    { id: "w8", teks: "Salam “horas” dari Sumatra Utara", kunci: "bahasa" },
  ];

  const STAD_QUIZ = [
    { id: "st1", soal: "Bhinneka Tunggal Ika berasal dari kitab …", opsi: ["Negarakertagama", "Sutasoma", "Pararaton", "Arjunawiwaha"], answer: 1, bahas: "Semboyan Bhinneka Tunggal Ika berasal dari Kitab Sutasoma karya Mpu Tantular." },
    { id: "st2", soal: "Hari Raya Waisak dirayakan oleh umat …", opsi: ["Hindu", "Khonghucu", "Buddha", "Katolik"], answer: 2, bahas: "Waisak adalah hari raya umat Buddha." },
    { id: "st3", soal: "Contoh sikap menghargai keberagaman budaya adalah …", opsi: ["Menganggap budaya daerah sendiri paling hebat", "Ikut menyaksikan pentas tari daerah lain dengan antusias", "Menertawakan pakaian adat teman", "Menolak belajar lagu daerah lain"], answer: 1, bahas: "Antusias menyaksikan budaya daerah lain menunjukkan penghargaan terhadap keberagaman." },
    { id: "st4", soal: "Keberagaman suku, agama, dan budaya paling erat kaitannya dengan sila …", opsi: ["Ke-1 saja", "Ke-3", "Ke-4", "Ke-5"], answer: 1, bahas: "Sila ke-3 (Persatuan Indonesia) menekankan persatuan di tengah keberagaman." },
    { id: "st5", soal: "Saat kerja kelompok, ada teman berbeda agama yang izin sebentar untuk beribadah. Sikap yang tepat adalah …", opsi: ["Melarangnya karena tugas belum selesai", "Mempersilakannya dan melanjutkan tugas bersama setelahnya", "Mengadukannya ke guru", "Mengerjakan bagiannya lalu menyindirnya"], answer: 1, bahas: "Mempersilakan teman beribadah adalah wujud toleransi (sila 1) dan kerja sama yang saling menghargai." },
  ];

  const STAD_TEAMMATES = [
    { nama: "Ayu", dasar: 70, kuis: 80 },
    { nama: "Bima", dasar: 60, kuis: 45 },
    { nama: "Citra", dasar: 85, kuis: 100 },
  ];

  const NHT_QUESTIONS = [
    {
      id: "n1",
      soal: "Di kelas kalian ada teman beragama Islam, Kristen, dan Hindu. Bagaimana cara merayakan ulang tahun kelas agar semua teman merasa dihargai?",
      ideTim: [
        { nama: "Ayu", ide: "Makanannya dipilih yang boleh dimakan semua teman." },
        { nama: "Bima", ide: "Doa bersama dipimpin sesuai agama masing-masing." },
        { nama: "Citra", ide: "Waktunya jangan bersamaan dengan jam ibadah teman." },
      ],
      jawabanLain: "Tim Rajawali: Kami memilih makanan yang halal dan bisa dimakan semua teman, lalu berdoa menurut agama masing-masing.",
      kunci: ["Makanan dapat dinikmati semua teman", "Berdoa menurut agama/kepercayaan masing-masing", "Menghormati waktu ibadah", "Semua teman dilibatkan"],
    },
    {
      id: "n2",
      soal: "Seorang teman dari Nusa Tenggara Timur sering diejek karena warna kulit dan rambutnya. Apa yang sebaiknya dilakukan teman sekelas?",
      ideTim: [
        { nama: "Ayu", ide: "Menegur yang mengejek dengan sopan." },
        { nama: "Bima", ide: "Mengajak teman itu bermain bersama." },
        { nama: "Citra", ide: "Memberi tahu guru jika ejekan terus terjadi." },
      ],
      jawabanLain: "Tim Merpati: Kami akan menegur yang mengejek dan memberi tahu guru.",
      kunci: ["Menegur pelaku dengan santun", "Membela dan menemani teman yang diejek", "Melapor kepada guru bila berulang", "Menjelaskan bahwa perbedaan fisik adalah ciptaan Tuhan yang harus dihormati"],
    },
    {
      id: "n3",
      soal: "Kelas akan menampilkan pentas seni Hari Kemerdekaan. Bagaimana cara memilih penampilan agar keberagaman budaya teman sekelas terwakili?",
      ideTim: [
        { nama: "Ayu", ide: "Menampilkan beberapa tarian dari daerah asal teman-teman." },
        { nama: "Bima", ide: "Memakai pakaian adat yang berbeda-beda." },
        { nama: "Citra", ide: "Memutuskannya dengan musyawarah kelas." },
      ],
      jawabanLain: "Tim Cendrawasih: Kami usul medley lagu daerah dari berbagai provinsi.",
      kunci: ["Menampilkan budaya dari berbagai daerah", "Memutuskan melalui musyawarah", "Semua teman mendapat peran", "Saling belajar budaya daerah teman"],
    },
  ];

  const TPS_PROMPT = {
    judul: "Pentas Seni Satu Warna?",
    kasus: "Kelas 4 akan mengadakan pentas seni. Raka mengusulkan agar semua siswa menampilkan tarian Jawa saja karena sebagian besar siswa bersuku Jawa. Padahal di kelas itu ada juga siswa bersuku Batak, Bugis, Sunda, dan Tionghoa.",
    pertanyaan: "Bagaimana pendapatmu tentang usul Raka? Apa usulmu agar pentas seni mencerminkan keberagaman dan semua teman merasa dihargai?",
    pasangan: { nama: "Nadia", jawaban: "Menurutku usul Raka kurang adil karena teman dari suku lain tidak bisa menampilkan budayanya. Lebih baik setiap kelompok menampilkan tarian atau lagu dari daerah yang berbeda, lalu kita latihan bersama supaya saling belajar." },
    pasanganLain: [
      { nama: "Pasangan Bima & Ayu", ide: "Membuat pawai pakaian adat, setiap siswa boleh memakai pakaian adat daerah mana saja." },
      { nama: "Pasangan Citra & Yoga", ide: "Usul diputuskan lewat musyawarah kelas, dan Raka tetap boleh menampilkan tarian Jawa sebagai salah satu penampilan." },
    ],
  };

  // Sintaks Bermain Peran menurut Shaftel & Shaftel (dalam Joyce & Weil).
  const RP_SYNTAX = [
    { nama: "Pemanasan", guru: "Memperkenalkan masalah dan memantik keterlibatan siswa.", siswa: "Memahami situasi dan menjawab pertanyaan pemantik." },
    { nama: "Memilih pemeran", guru: "Menganalisis peran dan memilih pemeran.", siswa: "Memilih peran dan memahami kartu peran." },
    { nama: "Menyiapkan pengamat", guru: "Memberi tugas kepada pengamat.", siswa: "Menentukan indikator sikap yang diamati." },
    { nama: "Menata panggung", guru: "Menata latar dan alur adegan.", siswa: "Memahami latar dan menyiapkan kalimat pembuka." },
    { nama: "Pemeranan", guru: "Memandu jalannya pemeranan.", siswa: "Memerankan tokoh dan mengambil keputusan dalam dialog." },
    { nama: "Diskusi & evaluasi", guru: "Membahas tindakan pemeran dan akibatnya.", siswa: "Menilai pilihan peran berdasarkan nilai demokratis dan empati." },
    { nama: "Pemeranan ulang", guru: "Meminta pemeranan ulang dengan perbaikan.", siswa: "Memerankan kembali dengan pilihan yang lebih baik atau peran lain." },
    { nama: "Diskusi & evaluasi II", guru: "Membandingkan pemeranan pertama dan kedua.", siswa: "Menjelaskan perubahan sikap dan alasannya." },
    { nama: "Berbagi pengalaman & generalisasi", guru: "Mengaitkan pengalaman dengan kehidupan nyata dan nilai Pancasila.", siswa: "Menyimpulkan nilai dan menuliskan komitmen sikap." },
  ];

  const INTEGRATION_FLOW = [
    { label: "Belajar bersama", detail: "Memahami keberagaman suku, agama, budaya, dan bahasa melalui Jigsaw/STAD/NHT/TPS" },
    { label: "Sikap dalam tim", detail: "Melatih kerja sama, toleransi, dan tanggung jawab perseorangan" },
    { label: "Bermain peran", detail: "Menerapkan nilai dalam situasi musyawarah yang beragam pendapat" },
    { label: "Refleksi terpadu", detail: "Menilai sikap demokratis, empati, dan kerja sama yang telah dipraktikkan" },
  ];

  const OBSERVER = [
    { id: "o1", dim: "demokratis", teks: "Memberi kesempatan orang lain berbicara" },
    { id: "o2", dim: "demokratis", teks: "Menyampaikan pendapat tanpa memaksakan kehendak" },
    { id: "o3", dim: "demokratis", teks: "Menerima keputusan bersama dengan lapang dada" },
    { id: "o4", dim: "demokratis", teks: "Memilih secara jujur dan bebas" },
    { id: "o5", dim: "empati", teks: "Memahami perasaan teman yang berbeda pendapat" },
    { id: "o6", dim: "empati", teks: "Menanggapi dengan kata-kata santun" },
    { id: "o7", dim: "empati", teks: "Peduli pada teman yang kesulitan atau pemalu" },
    { id: "o8", dim: "empati", teks: "Tidak mengejek atau menertawakan teman" },
  ];

  const o = (id, teks, demokratis, empati, umpanBalik) => ({ id, teks, demokratis, empati, umpanBalik });

  const SCENARIOS = [
    {
      id: "ketua-kelas",
      judul: "Musyawarah Memilih Ketua Kelas",
      fase: "Fase B (Kelas 3–4)",
      silaKunci: [4, 2, 3],
      ringkas: "Kelas 4A memilih ketua kelas baru; siswa bersorak mendukung teman dekat sementara calon pemalu kurang didengar.",
      narasi: [
        "Awal semester, kelas 4A perlu memilih ketua kelas baru. Bu Ratna, wali kelas, meminta siswa bermusyawarah terlebih dahulu.",
        "Tiga teman diusulkan: Raka (pintar dan tegas, tetapi kadang memaksakan pendapat), Lia (rajin dan ramah, tetapi pemalu), dan Dani (populer dan jago olahraga, suka bercanda).",
        "Beberapa siswa langsung berteriak mendukung teman dekatnya, sementara siswa lain hanya diam.",
      ],
      pemantik: ["Mengapa ketua kelas sebaiknya dipilih bersama-sama?", "Apa ciri ketua kelas yang baik?", "Apa yang terjadi jika hanya suara yang paling keras yang didengar?"],
      latar: { tempat: "Ruang kelas 4A", waktu: "Senin pagi, jam pelajaran Pendidikan Pancasila", adegan: ["Pemandu membuka musyawarah", "Calon menyampaikan alasan", "Tanya jawab dan pertimbangan", "Mufakat atau pemungutan suara", "Penerimaan hasil"] },
      penjelasanSila: "Sila ke-4 (keputusan bersama melalui musyawarah; voting dilakukan jika mufakat tidak tercapai), sila ke-2 (menghargai setiap teman, termasuk yang pemalu), dan sila ke-3 (siapa pun yang terpilih didukung demi persatuan kelas).",
      voting: { judul: "Pemungutan suara ketua kelas", pilihan: ["Raka", "Lia", "Dani"], suaraLain: { Raka: 9, Lia: 8, Dani: 9 } },
      roles: [
        {
          id: "pemandu",
          nama: "Nisa — Pemandu Musyawarah",
          watak: "Sekretaris kelas yang tertib dan ingin semua teman didengar.",
          tujuan: "Memandu musyawarah agar adil dan setiap pendapat tercatat.",
          perasaan: "Gugup karena kelas sangat ramai.",
          keputusan: [
            { situasi: "Kelas ramai. Banyak yang berteriak, “Dani! Dani!” sebelum calon lain berbicara.", opsi: [
              o("a", "“Teman-teman, tolong tenang. Kita bergiliran bicara dengan mengangkat tangan. Setiap pendapat akan dicatat.”", 2, 1, "Tepat. Mengatur giliran bicara menjamin setiap orang punya hak yang sama untuk didengar."),
              o("b", "“Ya sudah, karena Dani paling banyak didukung, Dani saja ketuanya.”", 0, 0, "Keputusan tergesa-gesa mengabaikan musyawarah dan suara teman yang diam."),
              o("c", "Diam saja dan menunggu kelas tenang dengan sendirinya.", 0, 0, "Pemandu perlu aktif menjaga ketertiban agar musyawarah berjalan."),
            ] },
            { situasi: "Lia tampak ingin bicara tetapi ragu. Raka memotong, “Lia kan pemalu, mana bisa memimpin!”", opsi: [
              o("a", "“Terima kasih, Raka, tapi beri kesempatan Lia bicara dulu. Lia, silakan, kami mendengarkan.”", 2, 2, "Sangat baik. Kamu menghargai hak bicara Lia sekaligus menegur Raka dengan santun."),
              o("b", "“Betul juga kata Raka. Lia, kamu mundur saja.”", 0, 0, "Ini merendahkan Lia dan menutup haknya untuk dipilih."),
              o("c", "“Sudah, jangan ribut. Kita lanjut ke Dani.”", 1, 0, "Musyawarah berlanjut, tetapi Lia kehilangan kesempatan dan perasaannya terabaikan."),
            ] },
            { situasi: "Setelah semua calon bicara, kelas belum sepakat. Pendukung Raka dan Dani sama kuat.", opsi: [
              o("a", "“Kita sudah bermusyawarah tetapi belum mufakat. Bagaimana kalau kita voting, dan siapa pun yang terpilih kita dukung bersama?”", 2, 1, "Tepat. Voting adalah jalan terakhir jika mufakat tidak tercapai, disertai ajakan menerima hasil."),
              o("b", "“Aku pilih Raka saja karena dia teman dekatku.”", 0, 0, "Pemandu harus netral dan tidak memutuskan sendiri."),
              o("c", "“Kita tunda saja pemilihannya sampai semester depan.”", 0, 0, "Menunda tanpa alasan tidak menyelesaikan masalah; kelas tetap tanpa ketua."),
            ] },
          ],
        },
        {
          id: "calon",
          nama: "Lia — Calon Ketua Kelas",
          watak: "Rajin, bertanggung jawab, tetapi pemalu.",
          tujuan: "Menyampaikan alasan dengan percaya diri dan tetap menghargai calon lain.",
          perasaan: "Grogi dan takut ditertawakan.",
          keputusan: [
            { situasi: "Pemandu mempersilakan calon berbicara. Raka berkata, “Pilih aku, yang lain tidak sepintar aku.”", opsi: [
              o("a", "“Aku ingin kelas kita bersih dan rukun. Aku siap mendengarkan usul teman-teman. Raka dan Dani juga hebat; siapa pun yang terpilih akan kubantu.”", 2, 2, "Sangat baik. Kamu menyampaikan gagasan tanpa merendahkan calon lain."),
              o("b", "“Jangan pilih Raka, dia suka marah-marah!”", 0, 0, "Menjelekkan calon lain bukan cara berkampanye yang beradab."),
              o("c", "“Aku… tidak jadi saja, deh.”", 0, 1, "Wajar merasa grogi, tetapi setiap siswa berhak dan perlu berani menggunakan haknya untuk dipilih."),
            ] },
            { situasi: "Seorang teman bertanya, “Lia, kalau ada teman yang tidak mau piket, kamu bagaimana?”", opsi: [
              o("a", "“Aku akan mengajaknya bicara baik-baik, menanyakan alasannya, lalu kita cari jalan keluar bersama.”", 1, 2, "Tepat. Mendengar alasan dulu menunjukkan empati dan kepemimpinan yang bijaksana."),
              o("b", "“Aku laporkan ke Bu Ratna supaya dihukum.”", 0, 0, "Langsung melapor tanpa dialog belum menunjukkan kepemimpinan yang mengayomi."),
              o("c", "“Aku kerjakan sendiri saja piketnya.”", 0, 1, "Niatnya baik, tetapi tidak adil dan tidak mendidik teman bertanggung jawab."),
            ] },
            { situasi: "Sebelum pemungutan suara, Dani berbisik, “Lia, nanti kamu pilih aku ya, nanti kuberi jajan.”", opsi: [
              o("a", "“Terima kasih, Dani, tapi aku akan memilih sesuai hati nuraniku. Memilih itu harus jujur dan bebas.”", 2, 1, "Tepat. Pemilihan harus jujur dan bebas dari bujukan hadiah."),
              o("b", "“Boleh, asal jajannya banyak.”", 0, 0, "Menukar suara dengan hadiah merusak kejujuran musyawarah dan pemilihan."),
              o("c", "“Kamu curang! Aku laporkan ke semua orang!”", 1, 0, "Menolak sudah benar, tetapi cara mempermalukan teman kurang santun."),
            ] },
          ],
        },
        {
          id: "pemilih",
          nama: "Bima — Pemilih",
          watak: "Setia kawan, sahabat Dani, tetapi mudah ikut-ikutan.",
          tujuan: "Memilih berdasarkan pertimbangan, bukan hanya pertemanan.",
          perasaan: "Bingung dan takut dianggap tidak setia kawan.",
          keputusan: [
            { situasi: "Teman-teman menyorakimu, “Bima, kamu pasti pilih Dani, kan? Kalian kan sahabatan!”", opsi: [
              o("a", "“Aku mau dengar dulu alasan semua calon, baru memutuskan.”", 2, 1, "Tepat. Keputusan yang baik diambil setelah mendengar semua pertimbangan."),
              o("b", "“Iya dong, pasti Dani! Yang lain tidak usah.”", 0, 0, "Memilih hanya karena pertemanan mengabaikan hak calon lain untuk didengar."),
              o("c", "“Terserah kalian, aku ikut yang paling ramai.”", 0, 0, "Ikut-ikutan berarti tidak menggunakan hak pilih secara bertanggung jawab."),
            ] },
            { situasi: "Lia berbicara pelan dan beberapa teman menertawakannya.", opsi: [
              o("a", "“Teman-teman, jangan tertawa. Ayo dengarkan Lia sampai selesai.”", 1, 2, "Sangat baik. Kamu berani membela teman dan menjaga suasana saling menghargai."),
              o("b", "Ikut tertawa agar tidak dianggap aneh.", 0, 0, "Ikut menertawakan melukai perasaan Lia dan bertentangan dengan sila ke-2."),
              o("c", "Diam saja; tidak ikut tertawa tetapi juga tidak menegur.", 1, 1, "Tidak ikut tertawa sudah baik, tetapi teman yang diejek membutuhkan pembelaan."),
            ] },
            { situasi: "Pemandu bertanya, “Bima, menurutmu ketua kelas yang baik itu seperti apa?”", opsi: [
              o("a", "“Ketua kelas harus adil, mau mendengar pendapat, dan bertanggung jawab — bukan hanya yang populer.”", 2, 1, "Tepat. Kriteria yang jelas membantu kelas memilih secara bijaksana."),
              o("b", "“Yang penting yang paling terkenal.”", 0, 0, "Popularitas saja bukan ukuran pemimpin yang baik."),
              o("c", "“Aku tidak tahu, terserah.”", 0, 0, "Musyawarah membutuhkan sumbangan pendapat dari setiap anggota."),
            ] },
          ],
        },
      ],
    },
    {
      id: "karya-wisata",
      judul: "Rapat Menentukan Tujuan Karya Wisata",
      fase: "Fase C (Kelas 5–6)",
      silaKunci: [4, 5, 2],
      ringkas: "Mayoritas ingin ke pantai yang mahal, padahal ada teman yang khawatir tidak mampu membayar.",
      narasi: [
        "Kelas 5B diberi kesempatan memilih tujuan karya wisata: museum di kota, kebun raya, atau pantai yang jauh dengan biaya lebih mahal.",
        "Sebagian besar siswa bersemangat ingin ke pantai. Rio bahkan berkata yang tidak mau ke pantai tidak usah ikut.",
        "Diam-diam, Sinta khawatir orang tuanya tidak mampu membayar biaya tambahan. Ia malu menyampaikannya di depan kelas.",
      ],
      pemantik: ["Apakah suara terbanyak selalu adil bagi semua?", "Bagaimana jika keputusan membuat sebagian teman tidak bisa ikut?", "Bagaimana menyampaikan keberatan dengan sopan?"],
      latar: { tempat: "Ruang kelas 5B", waktu: "Rapat kelas hari Jumat", adegan: ["Ketua kelas membuka rapat", "Usulan tujuan dan alasannya", "Pertimbangan biaya dan keadilan", "Mufakat atau pemungutan suara", "Menerima keputusan bersama"] },
      penjelasanSila: "Sila ke-4 (musyawarah yang mempertimbangkan kepentingan bersama), sila ke-5 (keputusan yang adil sehingga semua siswa dapat ikut), dan sila ke-2 (peka terhadap kesulitan teman).",
      voting: { judul: "Pemungutan suara tujuan karya wisata", pilihan: ["Museum", "Kebun Raya", "Pantai"], suaraLain: { Museum: 5, "Kebun Raya": 12, Pantai: 11 } },
      roles: [
        {
          id: "ketua",
          nama: "Fajar — Ketua Kelas",
          watak: "Bertanggung jawab, tetapi sahabat-sahabatnya ingin ke pantai.",
          tujuan: "Memimpin rapat secara adil dan memastikan semua teman bisa ikut.",
          perasaan: "Terbebani karena tidak ingin mengecewakan sahabat.",
          keputusan: [
            { situasi: "Rapat dibuka. Rio langsung berkata, “Pokoknya pantai! Yang tidak mau ke pantai tidak usah ikut!”", opsi: [
              o("a", "“Rio, semua teman harus bisa ikut. Kita bahas dulu kelebihan dan kekurangan tiap pilihan, termasuk biayanya.”", 2, 2, "Tepat. Kamu mengarahkan rapat pada pertimbangan bersama tanpa mempermalukan Rio."),
              o("b", "“Setuju, yang tidak mau ke pantai tidak usah ikut.”", 0, 0, "Ini mengabaikan hak teman lain dan bertentangan dengan keadilan."),
              o("c", "“Jangan teriak-teriak, Rio! Kamu selalu bikin ribut.”", 1, 0, "Menegur perlu, tetapi kata-kata yang menyudutkan bisa memicu pertengkaran."),
            ] },
            { situasi: "Sinta memberimu catatan kecil: ia takut tidak bisa ikut ke pantai karena biayanya mahal.", opsi: [
              o("a", "Menyampaikan ke forum tanpa menyebut nama: “Ada teman yang keberatan soal biaya. Kita perlu pilihan yang bisa diikuti semua.”", 2, 2, "Sangat baik. Kamu menjaga perasaan Sinta sekaligus membawa pertimbangan penting ke musyawarah."),
              o("b", "Membacakan catatan Sinta keras-keras dengan menyebut namanya.", 1, 0, "Isinya penting, tetapi menyebut nama mempermalukan Sinta."),
              o("c", "Mengabaikan catatan itu karena mayoritas ingin ke pantai.", 0, 0, "Pemimpin perlu memperhatikan suara yang kecil, bukan hanya yang terbanyak."),
            ] },
            { situasi: "Kelas terbagi antara pantai dan kebun raya.", opsi: [
              o("a", "“Kebun raya biayanya terjangkau dan kita bisa mengadakan lomba di sana. Kalau masih belum sepakat, kita voting secara jujur.”", 2, 1, "Tepat. Kamu menawarkan jalan tengah dan menyiapkan voting sebagai langkah terakhir."),
              o("b", "“Aku ketua, jadi aku yang memutuskan: museum.”", 0, 0, "Keputusan sepihak bertentangan dengan musyawarah."),
              o("c", "“Kita undi saja pakai kertas, tidak usah dibahas.”", 1, 0, "Undian menghindari diskusi sehingga pertimbangan keadilan tidak dibahas."),
            ] },
          ],
        },
        {
          id: "pendukung",
          nama: "Rio — Pendukung Pantai",
          watak: "Bersemangat dan keras kepala.",
          tujuan: "Menyampaikan pendapat tanpa memaksa dan menerima keputusan bersama.",
          perasaan: "Sangat ingin ke pantai.",
          keputusan: [
            { situasi: "Ketua kelas membuka rapat dan meminta usulan.", opsi: [
              o("a", "“Aku usul pantai karena kita bisa belajar tentang ekosistem laut. Tapi aku mau dengar usul teman-teman juga.”", 2, 1, "Tepat. Usul disertai alasan dan keterbukaan pada pendapat lain."),
              o("b", "“Pokoknya pantai! Kalau tidak, aku tidak ikut!”", 0, 0, "Memaksakan kehendak bertentangan dengan semangat musyawarah."),
              o("c", "Diam saja padahal punya usul.", 0, 0, "Setiap anggota berhak dan sebaiknya menyumbangkan pendapat."),
            ] },
            { situasi: "Ketua menyampaikan ada teman yang keberatan dengan biaya ke pantai.", opsi: [
              o("a", "“Oh, aku tidak terpikir. Kalau begitu biaya harus jadi pertimbangan supaya semua bisa ikut.”", 1, 2, "Sangat baik. Kamu mau mengubah pandangan setelah memahami kesulitan teman."),
              o("b", "“Ya sudah, yang tidak mampu tidak usah ikut.”", 0, 0, "Ini tidak adil dan melukai perasaan teman."),
              o("c", "“Siapa orangnya? Sebutkan saja!”", 0, 0, "Memaksa membuka identitas teman dapat mempermalukannya."),
            ] },
            { situasi: "Hasil musyawarah menetapkan tujuan yang bukan pantai.", opsi: [
              o("a", "“Baik, aku terima. Ayo kita rencanakan kegiatan seru di sana!”", 2, 1, "Tepat. Menerima keputusan bersama dengan lapang dada adalah sikap demokratis."),
              o("b", "“Curang! Aku tidak mau ikut.”", 0, 0, "Menolak hasil musyawarah merusak kebersamaan."),
              o("c", "Menerima, tetapi terus menggerutu sepanjang hari.", 1, 0, "Menerima secara formal, tetapi sikap menggerutu memengaruhi suasana kelas."),
            ] },
          ],
        },
        {
          id: "khawatir",
          nama: "Sinta — Siswa yang Khawatir Biaya",
          watak: "Pendiam dan peduli pada keluarganya.",
          tujuan: "Menyampaikan keberatan dengan sopan.",
          perasaan: "Malu dan cemas.",
          keputusan: [
            { situasi: "Teman-teman bersorak memilih pantai.", opsi: [
              o("a", "Mengangkat tangan: “Boleh aku usul? Biayanya juga perlu dipertimbangkan supaya semua bisa ikut.”", 2, 1, "Tepat. Menyampaikan keberatan dengan sopan adalah hak dalam musyawarah."),
              o("b", "Diam saja dan diam-diam berencana tidak ikut.", 0, 0, "Pendapatmu penting; tanpa disampaikan, musyawarah tidak mengetahui masalahnya."),
              o("c", "Menangis dan keluar kelas.", 0, 0, "Perasaanmu wajar, tetapi masalah lebih baik disampaikan agar dicari jalan keluarnya."),
            ] },
            { situasi: "Rio berkata, “Yang tidak mampu tidak usah ikut!”", opsi: [
              o("a", "“Rio, karya wisata ini kegiatan kelas, jadi sebaiknya semua bisa ikut. Bisakah kita cari pilihan lain?”", 2, 1, "Tepat. Kamu tegas tetapi tetap santun dan menawarkan solusi."),
              o("b", "“Kamu jahat, Rio!”", 0, 0, "Membalas dengan kata kasar memperuncing perselisihan."),
              o("c", "Menunduk dan tidak berkata apa-apa.", 0, 0, "Kamu berhak membela kepentingan yang adil bagi semua."),
            ] },
            { situasi: "Rapat memutuskan tujuan yang terjangkau dan Rio terlihat kecewa.", opsi: [
              o("a", "Menghampiri Rio: “Terima kasih sudah mau mengalah. Nanti kita main bareng di sana, ya.”", 1, 2, "Sangat baik. Kamu peka terhadap perasaan Rio dan menjaga persahabatan."),
              o("b", "“Rasakan, kamu kalah!”", 0, 0, "Mengejek pihak yang kalah merusak persatuan kelas."),
              o("c", "Tidak peduli pada perasaan Rio.", 1, 0, "Keputusan diterima, tetapi kepedulian pada teman juga penting."),
            ] },
          ],
        },
      ],
    },
    {
      id: "kesepakatan-kelas",
      judul: "Menyusun Kesepakatan Kelas",
      fase: "Fase A–B (Kelas 2–3)",
      silaKunci: [4, 2, 5],
      ringkas: "Kelas mengusulkan hukuman berat bagi yang terlambat, padahal ada teman yang terlambat karena mengantar adiknya.",
      narasi: [
        "Kelas 3 sedang menyusun kesepakatan kelas untuk satu semester. Doni mengusulkan, “Yang terlambat harus berdiri di depan kelas satu jam!” Banyak teman bertepuk tangan.",
        "Gilang menunduk. Ia sering terlambat karena setiap pagi harus mengantar adiknya ke TK terlebih dahulu.",
        "Ayu, siswa yang bertugas memandu, harus memastikan kesepakatan dibuat bersama dan adil bagi semua.",
      ],
      pemantik: ["Untuk apa kesepakatan kelas dibuat?", "Apakah aturan yang adil harus sama persis untuk semua orang?", "Bagaimana sanksi yang mendidik?"],
      latar: { tempat: "Ruang kelas 3", waktu: "Minggu pertama semester", adegan: ["Pemandu membacakan usulan aturan", "Tanggapan dan cerita teman", "Mencari rumusan yang adil", "Mufakat atau pemungutan suara", "Menandatangani kesepakatan"] },
      penjelasanSila: "Sila ke-4 (aturan dibuat melalui musyawarah), sila ke-2 (memahami keadaan teman dan menghindari sanksi yang mempermalukan), dan sila ke-5 (aturan yang adil dan mendidik bagi semua).",
      voting: { judul: "Pemungutan suara sanksi keterlambatan", pilihan: ["Berdiri di depan kelas", "Menyampaikan alasan jujur & mengejar materi", "Tanpa sanksi"], suaraLain: { "Berdiri di depan kelas": 7, "Menyampaikan alasan jujur & mengejar materi": 14, "Tanpa sanksi": 4 } },
      roles: [
        {
          id: "pemandu",
          nama: "Ayu — Pemandu Kesepakatan",
          watak: "Tenang dan teliti.",
          tujuan: "Memastikan kesepakatan dibuat bersama dan adil.",
          perasaan: "Ragu karena usul Doni disambut tepuk tangan.",
          keputusan: [
            { situasi: "Usul “yang terlambat berdiri di depan kelas satu jam” disambut tepuk tangan.", opsi: [
              o("a", "“Usul dicatat. Sebelum memutuskan, ayo pikirkan: apakah aturan ini membantu teman menjadi lebih baik? Ada usul lain?”", 2, 1, "Tepat. Kamu membuka ruang pertimbangan sebelum memutuskan."),
              o("b", "“Oke, langsung disahkan saja!”", 0, 0, "Mengesahkan tanpa membahas mengabaikan pendapat yang mungkin berbeda."),
              o("c", "“Usul itu jelek.”", 0, 0, "Menolak usul dengan kata merendahkan tidak menghargai pendapat teman."),
            ] },
            { situasi: "Gilang mengangkat tangan dengan ragu-ragu.", opsi: [
              o("a", "“Silakan, Gilang. Kami mendengarkan.”", 2, 2, "Sangat baik. Memberi kesempatan teman yang ragu adalah inti musyawarah dan empati."),
              o("b", "“Nanti saja, Gilang, waktunya hampir habis.”", 0, 0, "Setiap teman berhak menyampaikan pendapat, terutama yang terdampak aturan."),
              o("c", "“Gilang pasti mau membela diri karena sering terlambat.”", 0, 0, "Prasangka seperti ini mempermalukan Gilang."),
            ] },
            { situasi: "Kelas mulai menyusun rumusan akhir aturan keterlambatan.", opsi: [
              o("a", "“Usulnya: datang tepat waktu; jika terlambat, menyampaikan alasan dengan jujur dan mengejar materi. Kalau belum sepakat, kita voting.”", 2, 2, "Tepat. Rumusan adil dan mendidik, disertai cara memutuskan yang demokratis."),
              o("b", "Menulis aturan versi sendiri tanpa bertanya kepada kelas.", 0, 0, "Kesepakatan harus menjadi milik bersama, bukan keputusan pemandu."),
              o("c", "“Hukuman berdiri tetap, tapi cukup 30 menit.”", 1, 0, "Lebih ringan, tetapi sanksi yang mempermalukan belum diganti dengan yang mendidik."),
            ] },
          ],
        },
        {
          id: "terlambat",
          nama: "Gilang — Siswa yang Sering Terlambat",
          watak: "Bertanggung jawab pada keluarga, tetapi pemalu.",
          tujuan: "Menyampaikan keadaannya dengan jujur dan berkomitmen memperbaiki diri.",
          perasaan: "Takut dan merasa disudutkan.",
          keputusan: [
            { situasi: "Teman-teman menatapmu ketika usul hukuman berat dibacakan.", opsi: [
              o("a", "Mengangkat tangan: “Boleh aku cerita? Aku sering terlambat karena mengantar adikku dulu. Aku ingin berubah, tapi butuh bantuan.”", 2, 1, "Tepat. Kejujuran membantu kelas memahami keadaanmu."),
              o("b", "“Kalian semua jahat!”", 0, 0, "Kemarahan membuat teman sulit memahami keadaanmu."),
              o("c", "Diam dan merasa dikucilkan.", 0, 0, "Kamu berhak bersuara dalam musyawarah, apalagi tentang aturan yang menyangkut dirimu."),
            ] },
            { situasi: "Doni berkata, “Itu alasan saja! Pokoknya terlambat ya dihukum.”", opsi: [
              o("a", "“Aku setuju aturan penting dan akan berangkat lebih pagi. Bolehkah sanksinya mendidik, misalnya mengejar materi?”", 2, 1, "Tepat. Kamu tetap tenang, mengakui aturan, dan menawarkan solusi."),
              o("b", "“Kamu juga pernah terlambat, Doni!”", 0, 0, "Saling menyalahkan tidak membantu musyawarah."),
              o("c", "“Ya sudah, terserah kalian.”", 0, 0, "Menyerah tanpa menyampaikan pendapat melewatkan kesempatan mencari aturan yang adil."),
            ] },
            { situasi: "Kesepakatan baru disahkan bersama.", opsi: [
              o("a", "“Terima kasih, teman-teman. Aku akan menepati kesepakatan ini.”", 2, 1, "Tepat. Komitmen menjalankan kesepakatan adalah tanggung jawab bersama."),
              o("b", "“Aturannya tetap tidak adil buatku.”", 0, 0, "Kesepakatan sudah dimusyawarahkan; keberatan sebaiknya disampaikan saat musyawarah."),
              o("c", "Menandatangani tetapi tidak berniat menaatinya.", 0, 0, "Tidak jujur terhadap kesepakatan merusak kepercayaan kelas."),
            ] },
          ],
        },
        {
          id: "tegas",
          nama: "Doni — Pengusul Hukuman Berat",
          watak: "Disiplin, tegas, tetapi kurang sabar.",
          tujuan: "Memperjuangkan kedisiplinan dengan tetap menghargai teman.",
          perasaan: "Kesal karena kelas sering terganggu oleh yang terlambat.",
          keputusan: [
            { situasi: "Pemandu menanyakan alasan usulmu.", opsi: [
              o("a", "“Supaya semua disiplin. Tapi kalau ada usul yang lebih baik, aku mau dengar.”", 2, 1, "Tepat. Kamu menjelaskan alasan dan terbuka pada usul lain."),
              o("b", "“Pokoknya harus begitu, titik!”", 0, 0, "Memaksakan pendapat menutup musyawarah."),
              o("c", "“Karena aku tidak suka anak yang terlambat.”", 0, 0, "Alasan berdasarkan rasa tidak suka tidak adil bagi teman."),
            ] },
            { situasi: "Gilang menceritakan bahwa ia terlambat karena mengantar adiknya.", opsi: [
              o("a", "“Oh, aku baru tahu. Maaf ya, Gilang. Mungkin sanksinya perlu diganti yang lebih mendidik.”", 1, 2, "Sangat baik. Kamu berempati dan berani mengubah pendapat."),
              o("b", "“Itu alasan saja!”", 0, 0, "Menuduh tanpa bukti melukai perasaan Gilang."),
              o("c", "Diam, tetapi tetap berpendapat hukumannya harus berat.", 1, 0, "Kamu tidak menyerang, tetapi belum mempertimbangkan keadaan teman."),
            ] },
            { situasi: "Usul hukuman beratmu tidak dipakai dalam kesepakatan akhir.", opsi: [
              o("a", "“Tidak apa-apa, kesepakatan bersama lebih penting. Aku ikut menjalankannya.”", 2, 1, "Tepat. Menerima keputusan bersama dengan lapang dada."),
              o("b", "“Kalau begitu aku tidak mau ikut aturan.”", 0, 0, "Menolak hasil musyawarah tidak mencerminkan sila ke-4."),
              o("c", "“Ya sudah, tapi aku tetap kesal.”", 1, 0, "Menerima, tetapi perlu belajar mengelola rasa kecewa."),
            ] },
          ],
        },
      ],
    },
  ];

  const RP_EVAL = [
    { id: "e1", label: "Pilihan mana yang paling sulit kamu ambil? Mengapa?" },
    { id: "e2", label: "Bagaimana perasaan tokoh lain atas pilihan-pilihanmu?" },
  ];

  const QUIZ = [
    { id: "q1", soal: "Lima unsur pembelajaran kooperatif menurut Johnson & Johnson, KECUALI …", opsi: ["Saling ketergantungan positif", "Tanggung jawab perseorangan", "Kompetisi antarindividu", "Evaluasi proses kelompok"], answer: 2, bahas: "Kooperatif menekankan kerja sama, bukan kompetisi antarindividu. Unsur lainnya: interaksi tatap muka dan keterampilan sosial." },
    { id: "q2", soal: "Dalam Jigsaw, siswa yang mempelajari subtopik yang sama dari tim berbeda berkumpul dalam …", opsi: ["Tim asal", "Kelompok ahli", "Kelompok pengamat", "Kelompok besar"], answer: 1, bahas: "Kelompok ahli mendalami satu subtopik lalu setiap ahli kembali mengajari tim asalnya." },
    { id: "q3", soal: "Pada STAD, poin perkembangan individu dihitung dengan membandingkan skor kuis dengan …", opsi: ["Skor tertinggi kelas", "Skor dasar siswa itu sendiri", "Rata-rata tim lain", "KKM sekolah"], answer: 1, bahas: "Skor dasar (nilai rata-rata sebelumnya) membuat setiap siswa berpeluang menyumbang poin bagi tim." },
    { id: "q4", soal: "Urutan sintaks STAD yang tepat adalah …", opsi: ["Kerja tim → presentasi kelas → kuis → penghargaan", "Presentasi kelas → kerja tim → kuis → skor perkembangan → penghargaan tim", "Kuis → presentasi → kerja tim → penghargaan", "Penomoran → pertanyaan → berpikir bersama → menjawab"], answer: 1, bahas: "STAD diawali presentasi kelas. Opsi terakhir adalah sintaks NHT." },
    { id: "q5", soal: "Ciri khas Numbered Heads Together adalah …", opsi: ["Setiap siswa menjadi ahli subtopik berbeda", "Guru memanggil nomor secara acak sehingga setiap anggota harus siap menjawab", "Siswa berpikir sendiri lalu berpasangan", "Siswa memerankan tokoh"], answer: 1, bahas: "Pemanggilan nomor acak menumbuhkan tanggung jawab perseorangan: semua anggota harus memahami jawaban tim." },
    { id: "q6", soal: "Tahap “Pair” dalam Think-Pair-Share bertujuan agar siswa …", opsi: ["Bekerja sendiri tanpa diskusi", "Membandingkan dan menyatukan pendapat dengan pasangannya", "Menyampaikan hasil di depan kelas", "Mengerjakan kuis"], answer: 1, bahas: "Pada tahap Pair, siswa berdiskusi dan menyatukan ide dengan pasangan sebelum berbagi ke kelas." },
    { id: "q7", soal: "Model Bermain Peran menurut Shaftel & Shaftel terdiri atas … tahap.", opsi: ["Lima", "Enam", "Delapan", "Sembilan"], answer: 3, bahas: "Sembilan tahap: pemanasan, memilih pemeran, menyiapkan pengamat, menata panggung, pemeranan, diskusi-evaluasi, pemeranan ulang, diskusi-evaluasi II, berbagi pengalaman & generalisasi." },
    { id: "q8", soal: "Peran pengamat dalam bermain peran adalah …", opsi: ["Menonton tanpa tugas", "Mengamati sikap dan tindakan pemeran berdasarkan indikator tertentu", "Menggantikan pemeran yang lupa dialog", "Memberi nilai akhir siswa"], answer: 1, bahas: "Pengamat diberi tugas spesifik agar tetap terlibat dan memberi masukan saat diskusi." },
    { id: "q9", soal: "Tujuan utama tahap pemeranan ulang adalah …", opsi: ["Menghafal naskah", "Mencoba alternatif sikap atau peran yang lebih baik", "Mengganti seluruh cerita", "Memberi hukuman pada pemeran"], answer: 1, bahas: "Pemeranan ulang memberi kesempatan mencoba perilaku alternatif hasil diskusi." },
    { id: "q10", soal: "Dalam musyawarah, pemungutan suara (voting) sebaiknya dilakukan ketika …", opsi: ["Sejak awal agar cepat", "Mufakat tidak tercapai setelah bermusyawarah", "Ketua ingin memutuskan sendiri", "Ada teman yang tidak hadir"], answer: 1, bahas: "Musyawarah mufakat diutamakan; voting adalah jalan terakhir dan hasilnya diterima bersama." },
    { id: "q11", soal: "Saat calon ketua kelas yang pemalu ditertawakan, sikap yang mencerminkan empati adalah …", opsi: ["Ikut tertawa", "Menegur dengan santun dan mengajak teman mendengarkan", "Menyuruh calon itu mundur", "Diam karena bukan urusan kita"], answer: 1, bahas: "Membela teman dan mengajak saling mendengar adalah wujud sila ke-2." },
    { id: "q12", soal: "Model Cooperative Learning paling cocok untuk menanamkan nilai …", opsi: ["Persaingan individu", "Kerja sama, toleransi, dan tanggung jawab", "Hafalan cepat", "Kepatuhan tanpa alasan"], answer: 1, bahas: "Struktur kelompok heterogen melatih kerja sama, toleransi terhadap perbedaan, dan tanggung jawab." },
    { id: "q13", soal: "Model Bermain Peran paling cocok untuk menanamkan sikap …", opsi: ["Demokratis dan empati", "Menghafal lambang negara", "Berhitung cepat", "Menyalin materi"], answer: 0, bahas: "Dengan memerankan tokoh, siswa merasakan sudut pandang orang lain (empati) dan mempraktikkan musyawarah (demokratis)." },
    { id: "q14", soal: "Pembentukan kelompok kooperatif yang baik di kelas yang beragam adalah …", opsi: ["Berdasarkan teman dekat", "Heterogen dari segi kemampuan, jenis kelamin, dan latar belakang", "Siswa pandai dikumpulkan dalam satu kelompok", "Satu suku dalam satu kelompok"], answer: 1, bahas: "Kelompok heterogen memberi kesempatan saling belajar dan menghargai perbedaan." },
    { id: "q15", soal: "Gabungan Cooperative Learning dan Role Playing paling tepat digambarkan sebagai …", opsi: ["Dua kegiatan terpisah tanpa kaitan", "Pemahaman keberagaman dibangun bersama, lalu diterapkan dalam situasi musyawarah melalui pemeranan", "Role playing menggantikan kerja kelompok", "Kooperatif hanya untuk kuis"], answer: 1, bahas: "Kooperatif membangun pemahaman dan keterampilan sosial; bermain peran menerapkannya dalam situasi nyata yang menuntut sikap demokratis dan empati." },
  ];
  const QUIZ_KKM = 75;

  // Instrumen pretest-posttest: soal berbeda dari kuis latihan agar pembahasan kuis tidak membocorkan kunci.
  const TES = [
    { id: "t1", soal: "Guru membagi kelas menjadi kelompok berisi siswa dengan kemampuan, jenis kelamin, dan latar belakang berbeda. Tujuan utamanya adalah …", opsi: ["Memudahkan guru menilai", "Memberi kesempatan siswa saling belajar dan menghargai perbedaan", "Memisahkan siswa yang pandai", "Mempercepat penyelesaian tugas"], answer: 1, bahas: "Kelompok heterogen adalah ciri pembelajaran kooperatif untuk saling belajar dan melatih toleransi." },
    { id: "t2", soal: "Dalam Jigsaw, seorang siswa tidak memahami subtopik temannya karena temannya menjelaskan asal-asalan. Unsur kooperatif yang belum berjalan adalah …", opsi: ["Interaksi tatap muka", "Tanggung jawab perseorangan", "Evaluasi proses kelompok", "Kompetisi antarkelompok"], answer: 1, bahas: "Setiap ahli bertanggung jawab mengajarkan subtopiknya dengan baik; inilah tanggung jawab perseorangan." },
    { id: "t3", soal: "Skor dasar Rani 80 dan skor kuisnya 75. Poin perkembangan Rani dalam STAD adalah …", opsi: ["5", "10", "20", "30"], answer: 1, bahas: "Skor kuis 1–10 poin di bawah skor dasar memberi 10 poin perkembangan." },
    { id: "t4", soal: "Guru ingin semua siswa menyiapkan jawaban karena siapa pun bisa ditunjuk mewakili kelompok. Tipe kooperatif yang paling sesuai adalah …", opsi: ["Think-Pair-Share", "Jigsaw", "Numbered Heads Together", "STAD"], answer: 2, bahas: "Pada NHT, nomor dipanggil secara acak sehingga setiap anggota harus siap menjawab." },
    { id: "t5", soal: "Siswa menuliskan pendapat sendiri, lalu mendiskusikannya dengan teman sebangku sebelum menyampaikannya ke kelas. Langkah ini adalah sintaks …", opsi: ["STAD", "Think-Pair-Share", "Jigsaw", "Group Investigation"], answer: 1, bahas: "Think (sendiri), Pair (berpasangan), Share (berbagi ke kelas)." },
    { id: "t6", soal: "Dalam bermain peran, siswa yang tidak memerankan tokoh sebaiknya …", opsi: ["Menunggu giliran tanpa tugas", "Mengamati dengan lembar observasi sikap", "Membaca buku lain", "Menilai nilai akhir pemeran"], answer: 1, bahas: "Pengamat diberi lembar observasi agar tetap terlibat dan memberi masukan saat diskusi." },
    { id: "t7", soal: "Setelah diskusi, guru meminta siswa memerankan kembali adegan dengan sikap yang lebih baik. Tahap ini disebut …", opsi: ["Pemanasan", "Menata panggung", "Pemeranan ulang", "Memilih pemeran"], answer: 2, bahas: "Pemeranan ulang memberi kesempatan mencoba perilaku alternatif hasil diskusi." },
    { id: "t8", soal: "Musyawarah kelas tidak mencapai mufakat setelah semua pendapat didengar. Langkah yang sesuai sila ke-4 adalah …", opsi: ["Ketua kelas memutuskan sendiri", "Pemungutan suara yang jujur dan hasilnya diterima bersama", "Keputusan ditunda tanpa batas", "Pendapat terbanyak diambil tanpa voting"], answer: 1, bahas: "Voting adalah jalan terakhir bila mufakat tidak tercapai, dan hasilnya diterima dengan lapang dada." },
    { id: "t9", soal: "Seorang siswa merasakan kecewanya teman yang kalah dalam pemilihan, lalu menghiburnya. Sikap ini menunjukkan …", opsi: ["Empati", "Kompetisi", "Kepatuhan", "Kemandirian"], answer: 0, bahas: "Empati adalah kemampuan merasakan dan memahami perasaan orang lain." },
    { id: "t10", soal: "Pasangan model dan nilai yang PALING tepat adalah …", opsi: ["Cooperative Learning – sikap demokratis dan empati; Role Playing – hafalan", "Cooperative Learning – kerja sama dan toleransi; Role Playing – sikap demokratis dan empati", "Cooperative Learning – persaingan; Role Playing – kerja sama", "Keduanya hanya untuk hafalan sila"], answer: 1, bahas: "Kooperatif menumbuhkan kerja sama, toleransi, dan tanggung jawab; bermain peran menumbuhkan sikap demokratis dan empati." },
  ];

  const LEVELS = ["Tidak terlihat", "Sangat terbatas", "Berkembang", "Baik", "Sangat baik"];
  const mk = (id, judul, fokus, weight, d) => ({ id, judul, fokus, weight, levels: d.map((descriptor, score) => ({ score, label: LEVELS[score], descriptor })) });

  const RUBRIC_KOOP = [
    mk("k1", "Pemahaman konsep keberagaman", "Ketepatan konsep suku, agama, budaya, dan bahasa.", 1, [
      "Tidak menunjukkan pemahaman.", "Konsep banyak yang keliru.", "Konsep sebagian tepat.", "Konsep tepat dengan contoh relevan.", "Konsep tepat, contoh kaya, dan saling dihubungkan."]),
    mk("k2", "Tanggung jawab perseorangan", "Kontribusi pribadi: catatan ahli, ide awal, jawaban individu.", 1.5, [
      "Tidak ada kontribusi pribadi.", "Kontribusi sangat minim.", "Kontribusi ada tetapi dangkal.", "Kontribusi jelas dan membantu tim.", "Kontribusi menonjol dan menjadi rujukan tim."]),
    mk("k3", "Kerja sama & interaksi", "Mengintegrasikan ide teman, saling mengajari, menanggapi tim lain.", 1.5, [
      "Tidak tampak kerja sama.", "Ide teman diabaikan.", "Sebagian ide teman dipertimbangkan.", "Ide teman diolah menjadi jawaban bersama.", "Jawaban bersama sinergis dan menunjukkan saling mengajari."]),
    mk("k4", "Penerapan sintaks model", "Mengikuti tahapan Jigsaw/STAD/NHT/TPS secara utuh.", 1, [
      "Tahapan tidak diikuti.", "Banyak tahapan terlewat.", "Sebagian besar tahapan diikuti.", "Semua tahapan diikuti dengan baik.", "Semua tahapan diikuti dan mampu menjelaskan fungsinya."]),
    mk("k5", "Sikap toleransi & kaitan sila", "Toleransi tampak dan dikaitkan dengan sila Pancasila.", 1, [
      "Tidak ada kaitan nilai.", "Nilai disebut tanpa alasan.", "Kaitan sila sederhana.", "Kaitan sila tepat dan beralasan.", "Kaitan sila mendalam dan terwujud dalam usulan sikap nyata."]),
  ];

  const RUBRIC_RP = [
    mk("r1", "Pemahaman situasi & peran", "Memahami masalah, watak, dan tujuan tokoh.", 1, [
      "Tidak memahami situasi.", "Pemahaman keliru.", "Memahami sebagian.", "Memahami situasi dan peran dengan tepat.", "Memahami secara mendalam termasuk perasaan tokoh lain."]),
    mk("r2", "Sikap demokratis dalam pemeranan", "Menghargai pendapat, tidak memaksa, menerima keputusan.", 1.5, [
      "Tidak tampak.", "Sering memaksakan kehendak.", "Kadang demokratis.", "Konsisten demokratis.", "Demokratis dan mendorong orang lain bermusyawarah."]),
    mk("r3", "Empati & komunikasi santun", "Peka terhadap perasaan tokoh lain dan santun.", 1.5, [
      "Tidak tampak.", "Sering menyakiti perasaan.", "Kadang berempati.", "Konsisten berempati dan santun.", "Empati kuat dan membela teman yang lemah."]),
    mk("r4", "Pengamatan & evaluasi", "Kualitas observasi dan evaluasi diri.", 1, [
      "Tidak ada evaluasi.", "Evaluasi sangat umum.", "Evaluasi menyebut sebagian indikator.", "Evaluasi jujur berdasarkan indikator.", "Evaluasi kritis, jujur, dan disertai alasan."]),
    mk("r5", "Perbaikan pada pemeranan ulang", "Peningkatan sikap pada pemeranan kedua.", 1, [
      "Tidak ada pemeranan ulang.", "Tidak ada perbaikan.", "Perbaikan kecil.", "Perbaikan jelas dan dijelaskan alasannya.", "Perbaikan signifikan dan reflektif."]),
    mk("r6", "Generalisasi nilai Pancasila", "Menghubungkan pengalaman dengan sila dan kehidupan nyata.", 1, [
      "Tidak ada generalisasi.", "Generalisasi tidak relevan.", "Generalisasi sederhana.", "Generalisasi tepat dan dikaitkan dengan sila.", "Generalisasi mendalam dengan komitmen sikap konkret."]),
  ];

  const FINAL_WEIGHTS = { koop: 0.4, rp: 0.4, kuis: 0.2 };

  const DIMENSIONS = [
    { id: "kerjasama", label: "Kerja sama (gotong royong)" },
    { id: "toleransi", label: "Toleransi (berkebinekaan)" },
    { id: "tanggung", label: "Tanggung jawab" },
    { id: "demokratis", label: "Sikap demokratis" },
    { id: "empati", label: "Empati" },
  ];

  const ATTITUDE = [
    { id: "s1", dim: "kerjasama", teks: "Saya aktif membantu tim sampai tugas selesai." },
    { id: "s2", dim: "kerjasama", teks: "Saya mau mengajari teman yang belum paham." },
    { id: "s3", dim: "toleransi", teks: "Saya menghargai teman yang berbeda suku, agama, atau budaya." },
    { id: "s4", dim: "toleransi", teks: "Saya tidak menertawakan logat, kebiasaan, atau penampilan teman." },
    { id: "s5", dim: "tanggung", teks: "Saya menyelesaikan bagian tugas saya tanpa menunggu diingatkan." },
    { id: "s6", dim: "tanggung", teks: "Saya siap menjelaskan jawaban tim kapan pun diminta." },
    { id: "s7", dim: "demokratis", teks: "Saya memberi kesempatan teman lain berpendapat." },
    { id: "s8", dim: "demokratis", teks: "Saya menerima keputusan bersama meskipun berbeda dengan usul saya." },
    { id: "s9", dim: "empati", teks: "Saya berusaha memahami perasaan teman yang berbeda pendapat." },
    { id: "s10", dim: "empati", teks: "Saya peduli pada teman yang pemalu atau mengalami kesulitan." },
  ];
  const SCALE = ["Tidak pernah", "Kadang-kadang", "Sering", "Selalu"];
  const PEER_ASPECTS = [
    { id: "kerjasama", label: "Kerja sama" },
    { id: "tanggung", label: "Tanggung jawab" },
    { id: "menghargai", label: "Menghargai pendapat" },
    { id: "santun", label: "Berbicara santun" },
  ];

  const REFLECTION = [
    { id: "r1", label: "Apa yang saya pahami tentang Cooperative Learning dan Role Playing setelah kegiatan ini?" },
    { id: "r2", label: "Tipe kooperatif mana yang paling cocok untuk kelas SD yang saya bayangkan? Mengapa?" },
    { id: "r3", label: "Bagaimana rasanya memerankan tokoh yang berbeda dari diri saya?" },
    { id: "r4", label: "Sikap demokratis dan empati apa yang paling sulit saya praktikkan?" },
    { id: "r5", label: "Bagaimana kontribusi saya dalam tim?" },
    { id: "r6", label: "Bagaimana saya akan menerapkan gabungan kedua model ini saat mengajar di SD?" },
  ];

  const CP = {
    judul: "Capaian Pembelajaran Pendidikan Pancasila (ringkasan)",
    poin: [
      "Fase A (Kelas 1–2): mengenal simbol dan sila Pancasila, menerapkan aturan di keluarga dan sekolah, serta menghargai keberagaman di sekitar.",
      "Fase B (Kelas 3–4): mengaitkan simbol dengan sila, menunjukkan sikap menghargai keberagaman suku, agama, dan budaya, serta bermusyawarah dalam kegiatan kelas.",
      "Fase C (Kelas 5–6): menganalisis penerapan nilai Pancasila, mempraktikkan musyawarah untuk mufakat, serta berperan aktif menjaga persatuan dalam keberagaman.",
    ],
    catatan: "Ringkasan disusun untuk keperluan perkuliahan; rujuk dokumen CP resmi terbaru dari Kemendikdasmen sebelum menyusun modul ajar.",
  };

  root.DATA = {
    SILA,
    COOP_ELEMENTS,
    TEAM,
    TOPICS,
    COOP_TYPES,
    STAD_WORKSHEET,
    STAD_QUIZ,
    STAD_TEAMMATES,
    NHT_QUESTIONS,
    TPS_PROMPT,
    RP_SYNTAX,
    INTEGRATION_FLOW,
    OBSERVER,
    SCENARIOS,
    RP_EVAL,
    QUIZ,
    QUIZ_KKM,
    TES,
    RUBRIC_KOOP,
    RUBRIC_RP,
    FINAL_WEIGHTS,
    DIMENSIONS,
    ATTITUDE,
    SCALE,
    PEER_ASPECTS,
    REFLECTION,
    CP,
  };
})(typeof self !== "undefined" ? self : this);
