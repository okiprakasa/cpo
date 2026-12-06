/*
 * TANYA-JAWAB: KENAPA, APA, BAGAIMANA, KAPAN, DI MANA
 * ------------------------------------------------------------
 * D.faq[idBab] = [[pertanyaan, jawaban], ...] untuk bab yang tidak punya data pabrik,
 * ditambah pertanyaan tambahan untuk empat bab pabrik (D.pabrik[k].faq).
 * Jawaban boleh berisi tautan <a href="#bab">. Semua pertanyaan ikut masuk pencarian utama.
 */
(function () {
  const D = window.FAME_DATA;
  D.faq = {
    /* ---------------- A · Bahan & pabrik ---------------- */
    bahan: [
      ["Kenapa buah sawit harus diolah paling lambat sehari setelah dipanen?", "Begitu buah memar atau terlepas dari tandan, enzim lipase di dalam buah mulai memecah trigliserida menjadi asam lemak bebas (ALB). Makin lama menunggu, makin tinggi ALB CPO yang dihasilkan. Karena itu PKS berusaha merebus TBS dalam 24 jam sejak panen; perebusan mematikan enzim tersebut."],
      ["Kenapa CPO setengah padat pada suhu ruang?", "Sekitar separuh asam lemaknya jenuh, terutama asam palmitat. Rantai jenuh yang lurus mudah tersusun rapat dan mengkristal, sedangkan bagian oleat yang bengkok tetap cair. Hasilnya campuran padat dan cair yang baru meleleh penuh sekitar 33–39 °C. Bagian padat inilah yang nanti dipisahkan sebagai stearin."],
      ["Kenapa minyak inti sawit lebih mirip minyak kelapa daripada CPO?", "Minyak inti kaya asam laurat (C12:0), hampir separuh dari seluruh asam lemaknya, sama seperti minyak kelapa. CPO justru didominasi palmitat (C16:0) dan oleat (C18:1). Karena itu minyak inti dan minyak kelapa disebut minyak laurik, dijual di pasar yang sama, dan kodenya pun berdekatan (15.13)."],
      ["Kenapa refinery memperhatikan DOBI, bukan hanya ALB?", "DOBI membandingkan karoten dengan hasil oksidasi di dalam CPO. Angka tinggi berarti buah segar dan diolah dengan baik, sehingga minyak mudah dipucatkan. Angka rendah berarti minyak sudah banyak teroksidasi: butuh tanah pemucat lebih banyak, warnanya mudah balik, dan biaya pemurnian naik. Dua CPO dengan ALB sama bisa sangat berbeda DOBI-nya."],
      ["Kenapa kadar air dan kotoran CPO dibatasi?", "Air memberi bahan bagi hidrolisis, sehingga ALB terus naik selama CPO disimpan dan dikirim. Kotoran membawa logam dan sisa jaringan buah yang mempercepat kerusakan. SNI membatasi air dan kotoran sekitar 0,5% supaya CPO tetap stabil sampai di refinery."],
      ["Kenapa TBS dan inti sawit kodenya di Bab 12, sedangkan CPO di Bab 15?", "Bab 12 adalah tempat biji dan buah yang mengandung minyak, dalam bentuk aslinya. TBS dan inti sawit masih berupa buah dan biji, jadi masuk 12.07. Begitu minyaknya dikeluarkan, yang diperdagangkan adalah lemak nabati, dan teks pos 15.11 menyebut minyak sawit secara tegas."]
    ],
    pabrikpeta: [
      ["Kenapa PKS dibangun dekat kebun, sedangkan refinery dekat pelabuhan?", "TBS cepat rusak dan berat, padahal minyaknya hanya sekitar seperlima beratnya. Mengangkut TBS jauh berarti ALB naik dan biaya angkut mahal. CPO justru tahan disimpan dan diangkut dalam tangki, sehingga refinery memilih lokasi dekat pelabuhan untuk melayani ekspor dan pabrik lain."],
      ["Kenapa refinery, pabrik biodiesel, dan pabrik oleokimia sering berada di satu kawasan?", "Produk satu pabrik adalah bahan baku pabrik berikutnya. RBDPO dan PFAD bisa langsung dialirkan lewat pipa, uap dan listrik bisa dipakai bersama, dan gliserin dari biodiesel bisa langsung dimurnikan di pabrik oleokimia. Biaya angkut dan penyimpanan jauh berkurang."],
      ["Kenapa satu produk bisa keluar dari beberapa jenis pabrik?", "Kimianya sama walaupun pabriknya berbeda. Gliserin keluar dari pabrik biodiesel dan dari fat splitting di pabrik oleokimia; asam lemak keluar dari refinery (sebagai PFAD) dan dari pabrik oleokimia. Kode HS mengikuti isi barangnya, bukan pabrik asalnya."],
      ["Apakah setiap PKS punya pabrik minyak inti sendiri?", "Tidak. Banyak PKS hanya menjual inti sawit ke pabrik minyak inti (KCP) yang terpisah. Inti yang sudah kering cukup tahan disimpan, sehingga bisa dikumpulkan dari banyak PKS dulu sebelum dipres."]
    ],
    pks: [
      ["Kenapa TBS direbus dengan uap bertekanan, bukan air mendidih biasa?", "Uap bertekanan (sekitar 3 bar) lebih panas dari 100 °C dan bisa menembus tandan yang tebal dengan merata dan cepat. Panasnya mematikan enzim lipase, melunakkan tangkai sehingga buah mudah rontok, dan memecah sel buah supaya minyak mudah diperas. Air mendidih biasa tidak cukup panas dan lebih lambat."],
      ["Kenapa minyak hasil pres masih harus dijernihkan (klarifikasi)?", "Cairan yang keluar dari pres adalah campuran minyak, air, lumpur halus, dan serat. Cairan ini diencerkan dengan air panas supaya minyak yang lebih ringan cepat naik ke atas di tangki pengendap. Minyak di atas diambil, dikeringkan, lalu disimpan sebagai CPO; bagian bawah diproses lagi untuk mengutip sisa minyaknya."],
      ["Kenapa serat dan cangkang dibakar di boiler pabrik sendiri?", "PKS butuh banyak uap untuk merebus TBS dan listrik untuk menjalankan mesin. Serat dan cangkang tersedia setiap hari dari proses itu sendiri dan nilai kalornya tinggi. Dengan membakarnya, pabrik hampir tidak perlu bahan bakar minyak dan limbah padatnya berkurang."],
      ["Kenapa OER bisa turun padahal mesinnya sama?", "OER lebih banyak ditentukan mutu buah daripada mesin. Buah mentah minyaknya sedikit, buah terlalu matang banyak brondolan yang tertinggal di kebun, dan tandan bertangkai panjang menambah berat tanpa minyak. Kinerja mesin sendiri dilihat dari kehilangan minyak di serat, biji, tandan kosong, dan limbah cair."],
      ["Kenapa POME tidak boleh langsung dibuang ke sungai?", "POME mengandung bahan organik sangat tinggi (BOD puluhan ribu mg/L). Bila dibuang langsung, bakteri yang menguraikannya menghabiskan oksigen di sungai sehingga ikan mati. POME harus diolah dulu di kolam anaerob dan aerob, atau metananya ditangkap sebagai biogas, sampai memenuhi baku mutu."],
      ["Kenapa minyak yang dikutip dari kolam limbah bisa berbeda kodenya?", "Minyak di kolam limbah lama-lama terurai, sehingga asam lemak bebasnya makin tinggi. Bila isinya masih didominasi gliserida, ia tetap minyak sawit (15.11); bila sudah didominasi asam lemak, ia masuk 38.23. Pembahasan lengkapnya ada di bab <a href=\"#residu\">Minyak residu PKS</a>."]
    ],

    /* ---------------- B · Pengolahan & produk ---------------- */
    kimia: [
      ["Apa bedanya lemak dengan asam lemak?", "Lemak (dan minyak) adalah trigliserida: satu molekul gliserol yang mengikat tiga asam lemak lewat ikatan ester. Asam lemak hanyalah satu rantai karbon panjang dengan gugus asam (–COOH) di ujungnya, yaitu 'potongan' dari lemak. Lemak netral, tidak terasa asam, dan tidak bereaksi dengan soda pada suhu ruang; asam lemak bersifat asam lemah, bisa langsung dinetralkan menjadi sabun, dan berbau tajam bila rantainya pendek. Lemak dipecah menjadi asam lemak lewat hidrolisis: perlahan di dalam buah yang rusak (hasilnya disebut ALB, asam lemak bebas, tanda mutu turun) atau sengaja di pabrik oleokimia (fat splitting). Karena itu pula kodenya berbeda: lemak dan minyak masuk Bab 15, sedangkan asam lemak industri masuk pos 38.23 atau Bab 29 bila sudah murni."],
      ["Kenapa minyak yang ikatan rangkapnya banyak lebih cair?", "Ikatan rangkap cis membuat rantai bengkok. Rantai bengkok tidak bisa tersusun rapat, sehingga tarikan antarmolekulnya lemah dan minyak tetap cair pada suhu rendah. Rantai jenuh yang lurus bisa saling menempel rapat dan mudah memadat."],
      ["Kenapa minyak bisa menjadi tengik?", "Ada dua jalan. Hidrolisis memecah trigliserida menjadi asam lemak bebas, yang baunya tajam terutama pada minyak laurik. Oksidasi terjadi ketika oksigen menyerang ikatan rangkap dan menghasilkan aldehida dan keton yang berbau tengik. Panas, cahaya, air, dan logam mempercepat keduanya."],
      ["Kenapa hidrogenasi parsial menghasilkan lemak trans?", "Di permukaan katalis nikel, ikatan rangkap bisa lepas dan menempel lagi tanpa sempat dijenuhkan. Saat menempel kembali, sebagian berubah dari bentuk cis menjadi trans yang lebih stabil. Pada hidrogenasi penuh semua ikatan rangkap habis, sehingga lemak trans hampir tidak ada."],
      ["Kenapa penyabunan searah, sedangkan hidrolisis bolak-balik?", "Pada hidrolisis, asam lemak dan gliserol bisa bereaksi kembali menjadi minyak. Pada penyabunan, asam lemak yang lepas langsung diikat basa menjadi garam (sabun). Garam ini tidak bisa lagi bereaksi dengan gliserol, sehingga reaksi tidak bisa berbalik."],
      ["Kenapa oleat dan elaidat rumusnya sama tetapi sifatnya berbeda?", "Keduanya C₁₈H₃₄O₂ dengan satu ikatan rangkap. Oleat berbentuk cis sehingga rantainya bengkok dan meleleh sekitar 13 °C; elaidat berbentuk trans sehingga rantainya lurus dan meleleh sekitar 44 °C. Senyawa dengan rumus sama tetapi susunan ruang berbeda disebut isomer."],
      ["Kenapa sabun bisa mengangkat minyak dari kain?", "Molekul sabun punya ekor yang suka minyak dan kepala yang suka air. Ekornya masuk ke kotoran berminyak, kepalanya tetap di air, lalu kotoran terbungkus dalam bola kecil (misel) yang terbawa air bilasan."]
    ],
    pohon: [
      ["Kenapa makin jauh diolah, kode HS makin sering pindah Bab?", "Bab 15 hanya untuk minyak dan lemak serta olahan sederhananya. Setelah molekulnya dipecah atau diubah (menjadi asam lemak, alkohol lemak, gliserin murni, surfaktan), barangnya bukan lagi lemak dalam arti Bab 15. Kodenya pindah ke Bab 38, 29, atau 34 sesuai jenis barang barunya."],
      ["Kenapa satu produk bisa muncul di lebih dari satu klaster?", "Klaster di situs ini dikelompokkan menurut proses dan pasar. Gliserin misalnya keluar dari klaster energi (biodiesel) dan klaster oleokimia (fat splitting). Produknya satu, jalurnya dua; kode HS-nya tetap mengikuti mutu dan isi barang."],
      ["Kenapa fitonutrien bernilai tinggi padahal jumlahnya sedikit?", "Karoten dan vitamin E hanya ratusan ppm di CPO, tetapi dicari industri suplemen, pangan, dan kosmetik. Mengambilnya butuh proses khusus seperti distilasi molekuler, sehingga harga per kilogramnya jauh di atas minyak sawit itu sendiri."],
      ["Kenapa margarin dan shortening tidak masuk pos 15.11 walaupun dari sawit?", "Pos 15.11 untuk minyak sawit dan fraksinya. Margarin adalah emulsi lemak dengan air, dan shortening umumnya campuran beberapa lemak yang sudah diolah. Keduanya disebut di pos 15.17 sebagai margarin dan campuran atau olahan lemak yang dapat dimakan."],
      ["Kenapa tandan kosong dan cangkang dihitung sebagai produk, bukan sekadar limbah?", "Jumlahnya besar (tandan kosong sekitar seperlima berat TBS) dan masih bernilai sebagai bahan bakar, pupuk, pelet, dan arang aktif. Karena diperdagangkan, keduanya punya kode HS sendiri di pos 14.04."]
    ],

    /* ---------------- C · Kode HS ---------------- */
    hs: [
      ["Kenapa nama dagang tidak cukup untuk menentukan kode HS?", "Aturan pertama KUMHS menyatakan yang mengikat adalah teks pos dan Catatan, bukan nama barang. Nama dagang seperti \"fatty matter\" atau \"POME oil\" bisa dipakai untuk barang yang isinya berbeda. Yang menentukan adalah apa isi barang itu dan bagaimana ia dibuat."],
      ["Kenapa enam digit pertama sama di semua negara, tetapi digit 7–8 berbeda?", "Enam digit pertama ditetapkan WCO dan dipakai bersama oleh negara pemakai HS. Digit berikutnya dirinci tiap kawasan atau negara: Indonesia memakai AHTN (bersama ASEAN) dalam BTKI. Karena itu kode 8 digit Indonesia bisa berbeda dari kode di negara tujuan, walaupun 6 digit awalnya sama."],
      ["Kenapa Catatan Bab bisa \"mengalahkan\" judul Bab?", "Judul hanya petunjuk untuk memudahkan pencarian. Catatan Bab adalah bagian dari teks hukum yang mengikat. Contohnya, Catatan Bab 15 mengeluarkan asam lemak monokarboksilat industri, sehingga PFAD tidak masuk Bab 15 walaupun berasal dari minyak."],
      ["Kenapa produk sawit sering butuh uji laboratorium?", "Banyak produk sawit tampak mirip: cairan kuning sampai coklat berbau lemak. Bedanya ada pada komposisi, misalnya berapa persen asam lemak bebas dibanding gliserida atau metil ester. Komposisi itulah yang menentukan pos 15.11, 15.22, 38.23, 38.24, atau 38.26."],
      ["Kenapa kode HS yang tepat penting bagi eksportir?", "Kode HS menentukan bea masuk di negara tujuan, bea keluar dan pungutan ekspor di Indonesia, perizinan atau pembatasan yang berlaku, dan data statistik. Kode yang keliru bisa berujung koreksi, denda, atau barang tertahan."],
      ["Kenapa ada tanda \"ex\" di depan beberapa kode?", "\"ex\" berarti hanya sebagian barang di pos itu yang dimaksud. Misalnya ex 1522.00.90 berarti produk tersebut termasuk dalam pos itu, tetapi pos itu juga memuat barang lain."]
    ],
    kamus: [
      ["Kenapa satu kode bisa memuat banyak produk?", "Pos HS disusun menurut jenis barang, bukan merek atau asal. Satu pos seperti 38.23 menampung semua asam lemak monokarboksilat industri dan alkohol lemak, dari sawit, kelapa, atau lemak hewan."],
      ["Kenapa ada pos \"Lainnya\"?", "Tidak mungkin menyebut semua barang satu per satu. Pos atau subpos \"Lainnya\" menampung barang yang sejenis tetapi tidak disebut di subpos sebelumnya. Pos ini baru dipilih setelah subpos yang lebih spesifik dipastikan tidak cocok (KUMHS 6)."],
      ["Apa beda Bagian, Bab, Pos, Subpos, dan Pos tarif?", "Bagian (angka Romawi) mengelompokkan beberapa Bab. Bab memakai 2 digit, pos 4 digit, subpos 6 digit, dan pos tarif nasional 8 digit. Makin panjang kodenya, makin sempit barang yang dicakup."],
      ["Kenapa kode di kamus ini bisa berbeda dari kode di negara tujuan?", "Kamus ini memakai BTKI 2022, yaitu rincian 8 digit untuk Indonesia. Negara di luar ASEAN merinci digit 7 ke atas dengan cara sendiri, dan ada negara yang masih memakai versi HS lebih lama. Yang biasanya sama adalah 6 digit pertamanya."]
    ],
    tabel: [
      ["Kenapa beberapa produk punya dua atau tiga kemungkinan kode?", "Satu nama dagang bisa berisi barang dengan komposisi berbeda. Misalnya minyak residu bisa didominasi gliserida (15.11) atau asam lemak (38.23). Tabel menampilkan semua kemungkinan yang wajar beserta syaratnya, dan kode pastinya ditentukan dari hasil uji."],
      ["Kenapa ada kolom tingkat keyakinan?", "Tidak semua penetapan sama pastinya. Produk yang disebut tegas di teks pos (misalnya biodiesel di 38.26) keyakinannya tinggi. Produk campuran yang kodenya bergantung pada komposisi diberi tanda \"bergantung uji lab\"."],
      ["Kenapa sebagian kode di tabel berbeda dari lampiran Permenperin 32/2024?", "Permenperin 32/2024 adalah peraturan yang berlaku dan mengikat. Kolom pembanding hanya menunjukkan di mana analisis penyusun situs ini berbeda, sebagai bahan diskusi. Alasannya dijelaskan di <a href=\"#permenperin\">Catatan penyusun</a>."],
      ["Bagaimana bila produk yang dicari tidak ada di tabel?", "Cari produk yang proses dan komposisinya paling mirip, lalu telusuri dengan <a href=\"#hs\">pohon keputusan</a> di bab Dasar kode HS. Setelah itu cocokkan teks pos dan Catatannya di BTKI."]
    ],

    /* ---------------- D · Pendalaman ---------------- */
    peta: [
      ["Kenapa transesterifikasi berlangsung tiga tahap?", "Trigliserida melepas asam lemaknya satu per satu: menjadi digliserida, lalu monogliserida, lalu gliserol. Setiap tahap bolak-balik, sehingga bila reaksi kurang tuntas masih tersisa mono- dan digliserida di dalam biodiesel."],
      ["Kenapa batas monogliserida di biodiesel sawit ketat?", "Monogliserida jenuh, seperti monopalmitin, titik lelehnya tinggi. Pada suhu dingin ia mengkristal dan menyumbat filter bahan bakar. Biodiesel sawit kaya palmitat, sehingga reaksi harus tuntas supaya sisa monogliseridanya kecil."],
      ["Kenapa B40 dan B50 masuk 38.26, padahal sebagian besar isinya solar?", "Pos 38.26 mencakup biodiesel dan campurannya yang mengandung minyak bumi kurang dari 70% berat. B40 berisi sekitar 60% solar, jadi masih di bawah batas itu. Campuran dengan minyak bumi 70% berat atau lebih (sekitar B29 ke bawah) masuk 27.10."],
      ["Kenapa gliserin kasar dari pabrik biodiesel kadarnya hanya sekitar 80%?", "Fase gliserol membawa sisa metanol, air, garam dari katalis, dan MONG (sisa asam lemak, sabun, dan ester). Setelah metanol dipulihkan dan sabunnya dipecah, gliserolnya baru sekitar 80%. Untuk mutu farmasi masih perlu distilasi."],
      ["Kenapa Indonesia mewajibkan campuran biodiesel?", "Program mandatori mengurangi impor solar, menyerap produksi CPO dalam negeri, dan menurunkan emisi. Persentasenya dinaikkan bertahap mengikuti kesiapan bahan baku, pabrik, dan mesin kendaraan."]
    ],
    fatty: [
      ["Kenapa satu nama \"fatty matter\" bisa punya kode berbeda?", "Di dokumen dagang, nama ini dipakai untuk beberapa aliran berbeda di pabrik biodiesel. Ada yang didominasi asam lemak bebas, ada yang masih banyak gliserida atau metil ester. Kode HS mengikuti komponen yang dominan, jadi komposisi hasil uji yang menentukan."],
      ["Kenapa komposisi lebih penting daripada asal pabriknya?", "KUMHS menilai barang dari isinya. Dua fatty matter dari pabrik yang sama bisa berbeda bila bahan bakunya berganti atau pengolahannya berubah. Karena itu situs ini menyarankan cek komposisi untuk setiap pengapalan, bukan sekali untuk selamanya."],
      ["Kenapa fatty matter makin banyak bila ALB bahan baku tinggi?", "Katalis basa bereaksi dengan ALB menjadi sabun, dan sabun ini terbawa ke fase gliserol. Saat fase gliserol diasamkan, sabun pecah kembali menjadi asam lemak yang terkumpul sebagai fatty matter. Makin tinggi ALB, makin banyak sabun, makin banyak fatty matter."],
      ["Kenapa kode di situs ini bisa berbeda dari lampiran Permenperin 32/2024?", "Lampiran Permenperin 32/2024 mencantumkan 1522.00.90 dan peraturan itu berlaku serta mengikat. Situs ini menunjukkan analisis penyusun berdasarkan komposisi khasnya, sebagai bahan diskusi. Penjelasan lengkapnya ada di <a href=\"#permenperin\">Catatan penyusun</a>."]
    ],
    residu: [
      ["Kenapa minyak residu berwarna gelap dan ALB-nya tinggi?", "Minyak ini lama tertahan di kolam limbah bersama air, panas, dan mikroba. Selama itu trigliserida terhidrolisis menjadi asam lemak bebas dan teroksidasi menjadi senyawa berwarna gelap. Makin lama di kolam, makin tinggi ALB dan makin gelap warnanya."],
      ["Kenapa minyak residu banyak dicari pembeli luar negeri?", "Dalam aturan energi terbarukan di beberapa negara, bahan berstatus limbah atau residu dinilai lebih ramah lingkungan dan mendapat insentif. Harganya juga di bawah CPO. Kombinasi ini membuat minyak residu menarik untuk bahan baku biodiesel dan HVO."],
      ["Kenapa POME oil sulit dibedakan dari CPO mutu rendah?", "Satu parameter saja tidak cukup: ALB, warna, dan kotoran keduanya bisa bertumpang tindih. Pembedanya dilihat dari kombinasi beberapa uji (misalnya DOBI, karoten, dan pengotor khas) ditambah dokumen asal-usul dan uji kewajaran jumlahnya."],
      ["Kenapa jumlah ekspor minyak residu perlu dibandingkan dengan produksi CPO?", "Minyak yang bisa dikutip dari limbah cair hanya sebagian kecil dari minyak yang diolah PKS. Bila volume ekspor jauh melampaui perkiraan itu, wajar dicurigai ada minyak lain yang ikut dicampur. Hasil uji kewajaran ini sinyal untuk pemeriksaan, bukan bukti."]
    ],
    olahan: [
      ["Kenapa Indonesia lebih banyak mengekspor minyak sawit olahan daripada CPO?", "Pungutan ekspor dan bea keluar disusun bertingkat: CPO dikenai tarif lebih tinggi daripada produk olahan. Kebijakan ini mendorong pemurnian dan pengolahan dilakukan di dalam negeri, sehingga nilai tambahnya tinggal di Indonesia."],
      ["Kenapa bea keluar sawit berubah setiap bulan?", "Besarnya mengikuti harga referensi CPO yang ditetapkan setiap bulan. Bila harga dunia naik melewati ambang tertentu, bea keluarnya ikut naik; bila turun di bawah ambang, bea keluar bisa nol."],
      ["Kenapa olein dan stearin dibedakan pos tarifnya menurut angka yodium?", "Angka yodium menunjukkan banyaknya ikatan rangkap, jadi menggambarkan seberapa cair fraksinya. Olein (lebih cair) angka yodiumnya tinggi, stearin (lebih padat) rendah. BTKI memakai batas angka yodium untuk memisahkan pos tarif 8 digit di subpos 1511.90."],
      ["Kenapa 3-MCPD ester dan glisidil ester dibatasi?", "Keduanya terbentuk saat minyak dipanaskan sangat tinggi di deodorizer, terutama bila ada klorida dan digliserida. Di dalam tubuh, glisidil ester melepas glisidol yang dinilai berpotensi memicu kanker. Uni Eropa menetapkan batas ketat, terutama untuk pangan bayi."],
      ["Kenapa EUDR penting bagi eksportir sawit ke Eropa?", "EUDR mewajibkan bukti bahwa sawit tidak berasal dari lahan yang dibuka setelah 31 Desember 2020, lengkap dengan titik koordinat kebunnya. Tanpa ketertelusuran sampai kebun, produk tidak boleh dipasarkan di Uni Eropa."]
    ]
  };

  /* tambahan untuk bab pabrik yang sudah punya tanya-jawab */
  const more = {
    kcp: [
      ["Kenapa inti sawit dipanaskan dulu sebelum dipres?", "Pemanasan (pengkondisian) melunakkan inti, mengencerkan minyak di dalamnya, dan membantu memecah dinding sel. Minyak jadi lebih mudah keluar, sehingga sisa minyak di bungkil lebih sedikit."],
      ["Kenapa ekstraksi pelarut memakai heksana?", "Heksana melarutkan minyak dengan baik tetapi tidak melarutkan protein dan serat. Titik didihnya rendah (sekitar 69 °C), sehingga mudah diuapkan dari minyak dan bungkil lalu dipakai ulang."],
      ["Kenapa bungkil inti sawit dipakai untuk pakan, bukan pangan manusia?", "Bungkil kaya serat kasar dengan protein sekitar 14–18%. Komposisi ini cocok untuk ternak ruminansia seperti sapi, yang bisa mencerna serat, tetapi kurang cocok untuk pangan manusia."]
    ],
    ref: [
      ["Kenapa refinery sawit memakai rafinasi fisik, bukan rafinasi kimia?", "ALB CPO cukup tinggi (sekitar 3–5%). Rafinasi kimia menyabunkan ALB itu dan ikut membuang sebagian minyak netral, sehingga kehilangannya besar. Rafinasi fisik menguapkan ALB sebagai PFAD yang masih bisa dijual, dan cocok karena getah minyak sawit rendah."],
      ["Kenapa olein dan stearin dipisahkan dengan pendinginan yang pelan?", "Pendinginan pelan membentuk kristal stearin yang besar dan seragam, sehingga mudah disaring dan olein tidak banyak terperangkap. Pendinginan cepat membentuk kristal halus yang menyumbat saringan."],
      ["Kenapa minyak goreng sawit wajib diberi vitamin A?", "Karoten, sumber provitamin A alami di CPO, hilang saat pemurnian. Pemerintah mewajibkan fortifikasi vitamin A pada minyak goreng sawit (SNI 7709) sebagai upaya mencegah kekurangan vitamin A di masyarakat."]
    ],
    bio: [
      ["Kenapa biodiesel harus dicuci atau dimurnikan setelah reaksi?", "Biodiesel mentah masih membawa sisa katalis, sabun, metanol, dan gliserol. Sisa ini bisa merusak injektor, menyumbat filter, dan menurunkan titik nyala. Pencucian dan pengeringan menurunkan semuanya sampai di bawah batas standar."],
      ["Kenapa bahan baku dengan ALB tinggi diesterifikasi dulu?", "Esterifikasi dengan katalis asam mengubah ALB menjadi metil ester sebelum masuk reaktor katalis basa. Dengan begitu ALB tidak lagi membentuk sabun, dan bahan murah seperti PFAD atau minyak residu tetap bisa diolah."]
    ],
    oleo: [
      ["Kenapa fat splitting memakai suhu dan tekanan tinggi tanpa katalis?", "Pada sekitar 250 °C dan tekanan tinggi, air cukup larut di dalam minyak sehingga hidrolisis berjalan cepat dan hampir tuntas. Tanpa katalis, gliserin yang keluar lebih bersih dan mudah dimurnikan."],
      ["Kenapa alkohol lemak dibuat dari metil ester, bukan langsung dari asam lemak?", "Metil ester tidak bersifat asam sehingga tidak merusak katalis hidrogenasi, dan mudah dipisah menurut panjang rantai sebelum diubah. Asam lemak juga bisa langsung dihidrogenasi, tetapi butuh katalis dan peralatan yang lebih tahan."],
      ["Kenapa gliserin murni masuk 29.05, sedangkan gliserin kasar di 15.20?", "Pos 15.20 untuk gliserol kasar, air gliserol, dan larutan gliserol. Gliserol dengan kemurnian sekitar 95% atau lebih (dihitung dari berat keringnya) dianggap senyawa kimia tersendiri dan masuk 29.05."]
    ]
  };
  Object.entries(more).forEach(([k, list]) => { if (D.pabrik && D.pabrik[k]) D.pabrik[k].faq = (D.pabrik[k].faq || []).concat(list); });

  /* pertanyaan apa, bagaimana, kapan, di mana, berapa: melengkapi pertanyaan "kenapa" */
  const ragam = {
    bahan: [
      ["Apa saja bagian buah sawit yang menghasilkan minyak?", "Ada dua. Daging buah (mesokarp) menghasilkan minyak sawit mentah (CPO), yang berwarna jingga karena karoten. Inti (kernel) di dalam cangkang keras menghasilkan minyak inti sawit (CPKO), yang pucat dan bersifat laurik. Dari 100 kg TBS biasanya didapat sekitar 20–23 kg CPO dan 4–6 kg inti; inti itu sendiri berisi kira-kira separuh minyak."],
      ["Bagaimana cara sederhana menilai mutu CPO?", "Lihat tiga angka di sertifikat analisis: ALB (makin rendah makin baik; kontrak dagang umumnya ≤ 5%, CPO premium < 3%), kadar air dan kotoran (≤ 0,25% gabungan), dan DOBI (≥ 2,3 dianggap baik). Ketiganya menggambarkan kesegaran buah, kebersihan pengolahan, dan kemudahan dimurnikan."],
      ["Kapan buah sawit siap dipanen?", "Saat kulit buah berubah dari ungu kehitaman menjadi jingga kemerahan dan beberapa buah (brondolan) mulai lepas sendiri dari tandan. Pohon mulai berbuah sekitar 30 bulan setelah tanam dan produktif sampai sekitar 25 tahun, lalu diremajakan."],
      ["Di mana sawit Indonesia paling banyak ditanam?", "Sebagian besar di Sumatra dan Kalimantan. Provinsi dengan kebun terluas antara lain Riau, Kalimantan Barat, Kalimantan Tengah, Sumatera Utara, dan Sumatera Selatan. Karena itu PKS paling rapat ada di provinsi-provinsi tersebut."]
    ],
    pabrikpeta: [
      ["Bagaimana urutan pabrik dari kebun sampai produk jadi?", "Kebun → PKS (CPO dan inti) → pabrik minyak inti (CPKO dan bungkil) → refinery dan fraksinasi (RBDPO, olein, stearin, PFAD) → pabrik pangan (minyak goreng, margarin), pabrik biodiesel (FAME), dan pabrik oleokimia (asam lemak, alkohol lemak, gliserin). Setiap langkah menaikkan nilai sekaligus sering mengubah kode HS."],
      ["Bagaimana CPO dibawa dari PKS ke refinery?", "Dengan truk tangki untuk jarak dekat, lalu tongkang atau kapal untuk jarak jauh. Selama disimpan dan diangkut, CPO dijaga hangat (sekitar 40–55 °C) agar tetap cair dan mudah dipompa, tetapi tidak terlalu panas supaya tidak cepat teroksidasi."],
      ["Di mana refinery dan pabrik oleokimia biasanya berada?", "Di kawasan industri dekat pelabuhan ekspor, misalnya Dumai (Riau), Belawan, Kuala Tanjung, dan Sei Mangkei (Sumatera Utara), serta Gresik (Jawa Timur). Di sana bahan baku dari banyak PKS bisa dikumpulkan dan produk langsung dimuat ke kapal."]
    ],
    pks: [
      ["Apa itu OER dan KER?", "OER (oil extraction rate) adalah CPO yang didapat dibagi berat TBS yang diolah, biasanya sekitar 20–23%. KER (kernel extraction rate) adalah inti dibagi berat TBS, sekitar 4–6%. Keduanya ukuran utama efisiensi PKS dan sangat dipengaruhi kematangan buah."],
      ["Bagaimana inti dipisahkan dari cangkang?", "Biji dipecah di ripple mill. Campuran inti dan pecahan cangkang lalu dipisah dua kali: hembusan udara (winnowing) membuang pecahan ringan, kemudian hidrosiklon atau bak lumpur (clay bath) memisahkan menurut berat jenis, karena cangkang lebih berat daripada inti."],
      ["Berapa kapasitas PKS pada umumnya?", "Kapasitas dinyatakan dalam ton TBS per jam, umumnya 30, 45, atau 60 ton/jam. PKS 60 ton/jam yang bekerja 20 jam sehari mengolah sekitar 1.200 ton TBS dan menghasilkan sekitar 250 ton CPO per hari."]
    ],
    kcp: [
      ["Apa bedanya PKE dan PKM?", "Keduanya bungkil inti sawit. PKE (palm kernel expeller) adalah ampas pengepresan, masih berisi sekitar 8–10% minyak. PKM (palm kernel meal) adalah ampas ekstraksi pelarut, minyaknya tinggal di bawah 2%. Keduanya masuk pos 23.06 dan dipakai sebagai pakan."],
      ["Di mana pabrik minyak inti biasanya dibangun?", "Ada yang menyatu dengan PKS sehingga inti langsung diolah, ada pula yang berdiri sendiri di dekat refinery atau pelabuhan dan membeli inti dari banyak PKS. Pabrik ekstraksi pelarut biasanya lebih besar karena butuh skala agar ekonomis."]
    ],
    ref: [
      ["Apa saja tahap rafinasi fisik?", "Tiga tahap: degumming (asam fosfat mengikat getah), bleaching (tanah pemucat menyerap warna dan logam), lalu deodorisasi (uap air pada vakum dan sekitar 240–260 °C). Deodorisasi sekaligus menguapkan ALB, yang ditampung sebagai PFAD."],
      ["Bagaimana olein dan stearin dibedakan di laboratorium?", "Dengan angka yodium dan titik keruh. Olein sawit dimurnikan umumnya beryodium sekitar 56 atau lebih dan tetap jernih sampai sekitar 10 °C; stearin beryodium lebih rendah (sekitar 48 ke bawah) dan meleleh pada suhu lebih tinggi. Angka yodium juga dipakai pos tarif untuk memisahkan baris olein dan stearin."],
      ["Apa itu PFAD dan ke mana perginya?", "PFAD (Palm Fatty Acid Distillate) adalah ALB yang menguap saat deodorisasi, sekitar 3–5% dari CPO. Karena kaya asam lemak, PFAD dipakai pabrik oleokimia, sabun, pakan ternak, dan bahan bakar nabati. Kodenya 3823.19.20, sudah keluar dari Bab 15."]
    ],
    bio: [
      ["Apa arti B40?", "Campuran 40% biodiesel (FAME) dan 60% solar fosil. Angka di belakang huruf B menunjukkan persen biodiesel. Indonesia menerapkan B40 secara wajib sejak 2025 setelah sebelumnya B30 dan B35."],
      ["Bagaimana biodiesel dibuat secara singkat?", "Minyak (biasanya RBDPO atau CPO yang sudah diolah) direaksikan dengan metanol dan katalis natrium metoksida pada sekitar 60 °C. Hasilnya metil ester (biodiesel) dan gliserol. Keduanya dipisah, lalu biodiesel dicuci atau dimurnikan dan dikeringkan."],
      ["Di mana biodiesel dicampur dengan solar?", "Di terminal BBM milik badan usaha BBM, bukan di SPBU. Biodiesel B100 dikirim dari pabrik ke terminal, dicampur dengan solar dalam takaran yang ditetapkan, baru kemudian campurannya disalurkan ke SPBU dan konsumen industri."]
    ],
    oleo: [
      ["Apa saja produk utama pabrik oleokimia?", "Asam lemak (dari splitting), metil ester (dari transesterifikasi), alkohol lemak (dari hidrogenasi metil ester), gliserin (hasil samping semua proses itu), dan soap noodle. Produk-produk ini menjadi bahan sabun, deterjen, kosmetik, pelumas, dan bahan kimia lain."],
      ["Bagaimana asam lemak dipisahkan menurut panjang rantainya?", "Dengan distilasi fraksinasi pada vakum tinggi. Rantai pendek lebih mudah menguap, sehingga C8–C10 keluar paling atas, lalu C12–C14, kemudian C16–C18. Vakum dipakai agar suhu cukup rendah dan asam lemak tidak rusak."],
      ["Ke mana saja gliserin dipakai?", "Gliserin murni dipakai di farmasi (sirop, salep), kosmetik dan pasta gigi (pelembap), pangan, resin, serta bahan baku kimia seperti epiklorohidrin dan propilena glikol. Gliserin kasar biasanya dimurnikan dulu atau dipakai sebagai bahan bakar dan pakan dalam jumlah terbatas."]
    ],
    kimia: [
      ["Bagaimana cara membaca kode seperti C18:1?", "Angka sebelum titik dua adalah jumlah atom karbon, angka sesudahnya jumlah ikatan rangkap. C16:0 adalah asam palmitat (16 karbon, jenuh), C18:1 asam oleat (18 karbon, satu ikatan rangkap), C18:2 asam linoleat. Kode ini cara singkat menggambarkan bentuk dan sifat asam lemak."],
      ["Apa bedanya minyak dengan lemak?", "Secara kimia sama-sama trigliserida. Bedanya hanya wujud pada suhu ruang: minyak cair, lemak padat. Wujud itu ditentukan oleh komposisi asam lemaknya; makin banyak asam lemak jenuh, makin padat. Itulah sebabnya CPO setengah padat, olein cair, dan stearin padat."],
      ["Kapan asam lemak bebas (ALB) terbentuk dan bagaimana mencegahnya?", "ALB terbentuk ketika trigliserida bertemu air dan dibantu enzim lipase atau panas: di buah yang memar, di TBS yang menunggu lama, atau di minyak yang basah dan disimpan terlalu panas. Pencegahannya: olah TBS cepat, keringkan minyak sampai kadar air rendah, dan simpan pada suhu secukupnya."]
    ],
    pohon: [
      ["Apa beda produk utama, produk samping, dan residu?", "Produk utama adalah tujuan sebuah proses (misalnya RBDPO di refinery). Produk samping keluar bersamaan dan tetap laku dijual (misalnya PFAD). Residu adalah sisa yang nilainya rendah atau masih perlu diolah (misalnya tanah pemucat bekas). Pembagian ini membantu membaca pohon industri, tetapi tidak menentukan kode HS."],
      ["Berapa banyak produk turunan sawit?", "Lampiran Permenperin 32/2024 mencantumkan 121 komoditas turunan dalam lima kelompok (I sampai V). Situs ini memuat 173 produk karena juga memasukkan bahan penolong, produk antara, dan produk hilir yang tidak dirinci di lampiran itu."],
      ["Bagaimana cara memakai pohon industri di bab ini?", "Mulailah dari bahan di kiri atau atas (TBS, CPO, inti), ikuti panah ke proses, lalu ke produk. Ketuk produk untuk melihat penjelasan, parameter mutu, dan kode HS-nya. Pilih klaster bila hanya ingin melihat satu jalur, misalnya oleokimia atau biodiesel."]
    ],
    hs: [
      ["Apa itu BTKI 2022?", "Buku Tarif Kepabeanan Indonesia 2022: daftar pos tarif 8 digit yang dipakai di Indonesia. Enam digit pertamanya mengikuti HS 2022 dari WCO, digit ke-7 dan ke-8 mengikuti AHTN (ASEAN). Berlaku sejak 1 April 2022."],
      ["Bagaimana urutan menentukan kode HS?", "Ikuti Ketentuan Umum Menginterpretasi (KUMHS) secara berurutan: (1) baca teks pos dan Catatan Bagian/Bab; bila belum selesai, (2) barang belum lengkap atau campuran; (3) pilih uraian paling spesifik, sifat utama, atau pos terakhir; (4) barang paling mirip. KUMHS 6 dipakai untuk memilih subpos dengan cara yang sama."],
      ["Di mana bisa meminta kepastian kode HS?", "Ke Direktorat Jenderal Bea dan Cukai melalui permohonan penetapan klasifikasi sebelum impor atau ekspor (advance ruling). Tarif dan ketentuan per pos dapat dicek di portal INSW."],
      ["Kapan sistem HS berubah?", "WCO memperbarui HS kira-kira tiap lima tahun. Edisi yang berlaku sekarang HS 2022; edisi berikutnya, HS 2028, dijadwalkan berlaku 1 Januari 2028, dan BTKI akan menyesuaikan."]
    ],
    kamus: [
      ["Bagaimana mencari produk dari sebuah kode?", "Ketik 4, 6, atau 8 digit kode di kotak pencarian kanan atas atau di kamus ini. Hasilnya menunjukkan uraian pos dan produk sawit yang masuk ke sana."],
      ["Apa arti 'lain-lain' pada uraian pos?", "Baris 'lain-lain' menampung semua barang dalam pos itu yang tidak cocok dengan baris lain di atasnya. Karena itu barang baru atau tidak lazim sering jatuh ke baris ini."]
    ],
    tabel: [
      ["Bagaimana cara mengurutkan tabel?", "Klik judul kolom untuk mengurutkan, klik sekali lagi untuk membalik arah. Kolom 'No.' menyimpan urutan awal dari hulu ke hilir; tombol 'Kembali ke urutan hulu → hilir' mengembalikannya. Filter kategori, klaster, dan pencarian tetap berlaku saat diurutkan."],
      ["Apa arti nomor seperti III.05 di kolom komoditas Permenperin?", "Angka Romawi adalah kelompok komoditas turunan di lampiran Permenperin 32/2024 (I: hasil olahan TBS dan biomassa, sampai V: produk pangan kemasan dan turunan lanjut). Angka di belakangnya adalah nomor urut baris. III.05, misalnya, adalah PKFAD."],
      ["Kolom mana yang dipakai untuk urusan resmi?", "Untuk hal yang diatur Permenperin 32/2024, lampirannya adalah ketentuan yang sah dan mengikat. Kolom analisis HS di situs ini adalah bacaan penyusun terhadap BTKI dan dimaksudkan untuk belajar. Penetapan kode HS untuk kepabeanan tetap dilakukan oleh DJBC."]
    ],
    peta: [
      ["Apa beda biodiesel (FAME) dengan diesel hijau (HVO)?", "FAME adalah ester hasil reaksi minyak dengan metanol; masih mengandung oksigen dan masuk pos 38.26. HVO dibuat dengan mereaksikan minyak dengan hidrogen sehingga menjadi hidrokarbon murni seperti solar; masuk pos 27.10 dan bisa dipakai 100% tanpa campuran."],
      ["Bagaimana mutu biodiesel diawasi?", "Biodiesel harus memenuhi SNI 7182 dan spesifikasi yang ditetapkan Dirjen EBTKE, misalnya kadar ester, monogliserida, air, dan stabilitas oksidasi. Sampel diuji di pabrik dan saat diterima di terminal BBM sebelum dicampur."],
      ["Kapan biodiesel mudah bermasalah?", "Saat cuaca dingin (ester jenuh mengkristal dan menyumbat filter), saat disimpan terlalu lama (teroksidasi), dan saat tangki kemasukan air (mikroba tumbuh). Karena itu batas monogliserida, air, dan stabilitas oksidasi makin ketat pada campuran yang lebih tinggi."]
    ],
    fatty: [
      ["Apa itu fatty matter?", "Bahan berlemak yang terpisah saat biodiesel atau gliserin dimurnikan: campuran asam lemak bebas, metil ester, dan sedikit gliserida. Di lampiran Permenperin 32/2024 tercantum sebagai Fatty Matter (IV.32)."],
      ["Di mana fatty matter terbentuk di pabrik biodiesel?", "Terutama di dua tempat: saat fasa gliserin diasamkan (sabun berubah menjadi asam lemak yang mengapung) dan saat metil ester didistilasi (bagian ringan dan bagian berat yang dibuang, disebut light end dan heavy end)."],
      ["Bagaimana fatty matter dimanfaatkan?", "Diolah kembali menjadi biodiesel lewat esterifikasi, dijadikan bahan sabun atau asam lemak teknis, atau dibakar sebagai bahan bakar boiler. Pilihannya bergantung pada komposisi dan kadar pengotornya."]
    ],
    residu: [
      ["Apa saja yang termasuk minyak residu PKS?", "Minyak yang dikutip dari limbah cair (POME oil), minyak asam tinggi dari sisa pengolahan (HAPOR), dan minyak yang diperas dari tandan kosong (EFB oil). Ketiganya ber-ALB tinggi dan tidak layak pangan."],
      ["Bagaimana minyak residu dikumpulkan?", "POME oil dikutip dari permukaan kolam atau bak penangkap minyak (fat pit), lalu dipanaskan dan diendapkan. EFB oil didapat dengan mencacah dan mengepres tandan kosong. Hasilnya ditampung terpisah dari CPO."],
      ["Ke mana minyak residu biasanya dijual?", "Banyak yang diekspor sebagai bahan baku biodiesel dan diesel hijau. Di beberapa negara, bahan baku yang tergolong limbah atau residu mendapat insentif dalam aturan energi terbarukan, sehingga harganya bisa menarik."]
    ],
    olahan: [
      ["Apa beda RBDPO dengan RBD olein?", "RBDPO adalah minyak sawit utuh yang sudah dimurnikan dan masih setengah padat. RBD olein adalah fraksi cairnya setelah RBDPO difraksinasi. Olein inilah yang dijual sebagai minyak goreng."],
      ["Bagaimana minyak goreng kemasan dibuat dari olein?", "RBD olein diberi vitamin A sesuai SNI, kadang dicampur antioksidan, lalu dikemas. Dalam kemasan berat bersih ≤ 25 kg, olein dimurnikan masuk pos tarif 1511.90.36; dalam curah masuk baris lain di subpos yang sama."],
      ["Kapan olein disebut super olein?", "Bila difraksinasi sekali lagi sehingga lebih cair, dengan angka yodium sekitar 60 atau lebih dan titik keruh lebih rendah. Super olein lebih tahan keruh di daerah sejuk dan banyak dicari untuk ekspor."]
    ]
  };
  Object.entries(ragam).forEach(([k, list]) => {
    if (D.faq[k]) D.faq[k] = D.faq[k].concat(list);
    else if (D.pabrik && D.pabrik[k]) D.pabrik[k].faq = (D.pabrik[k].faq || []).concat(list);
  });
})();
