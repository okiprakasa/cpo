/*
 * DATA PRODUK: CPO, FAME & produk sampingnya
 * ------------------------------------------------------------
 * hs        : kode HS hasil analisis situs ini (BTKI 2022 / AHTN 2022, berbasis HS 2022 + KUMHS)
 * hsNote    : penjelasan singkat untuk kode di atas
 * basis     : dasar klasifikasi (Ketentuan Umum Menginterpretasi HS / Catatan Bab / Catatan Penjelasan)
 * conf      : "tinggi" | "sedang" | "uji"  (uji = bergantung hasil uji laboratorium)
 * perm      : kode yang tercantum di Lampiran Permenperin 32/2024 (ditampilkan sebagai perbandingan)
 * cmp       : "sama" | "sebagian" | "beda" | "na"  (perbandingan analisis vs Permenperin)
 *
 * Semua kode wajib diverifikasi ulang di BTKI 2022 resmi (PMK 26/2022) / portal INSW sebelum dipakai.
 */
window.FAME_DATA = {
  categories: {
    bahan:    { label: "Bahan baku",       desc: "Bahan utama yang diolah" },
    utama:    { label: "Produk utama",     desc: "Tujuan utama proses" },
    samping:  { label: "Produk samping",   desc: "Ikut terbentuk, masih bernilai jual" },
    residu:   { label: "Residu / limbah",  desc: "Sisa proses, nilai rendah" },
    penolong: { label: "Bahan penolong",   desc: "Bahan kimia pembantu proses" },
    antara:   { label: "Produk antara",    desc: "Setengah jadi, biasanya tidak dijual" }
  },

  items: {
    tbs: {
      name: "Tandan Buah Segar (TBS)", alias: "Fresh Fruit Bunch / FFB", cat: "bahan",
      analogy: "Seperti setandan anggur raksasa, tiap butirnya berisi daging buah berminyak dan biji (inti).",
      what: "Buah sawit yang baru dipanen dari kebun. Daging buahnya (mesokarp) menghasilkan CPO, bijinya menghasilkan minyak inti (PKO).",
      hs: "ex 1207.10", hsNote: "Kelompok buah & biji sawit. BTKI 2022: biji sawit untuk ditanam 1207.10.10, kernel 1207.10.30, lainnya 1207.10.90; tandan buah segar punya pos tarif sendiri 1207.99.50.",
      basis: "KUMHS 1: teks pos 12.07 (biji & buah mengandung minyak).", conf: "sedang",
      perm: "–", cmp: "na"
    },
    cpo: {
      name: "Minyak Sawit Mentah (CPO)", alias: "Crude Palm Oil", cat: "bahan",
      analogy: "Seperti santan kental berwarna oranye yang belum disaring, masih membawa getah, warna, dan bau.",
      what: "Minyak hasil pengepresan daging buah sawit di Pabrik Kelapa Sawit (PKS). Komponen utamanya trigliserida, ditambah sedikit asam lemak bebas (ALB/FFA, biasanya 3–5%), getah (gum), karoten, dan air.",
      hs: "1511.10.00", hsNote: "Minyak sawit kasar (crude).",
      basis: "KUMHS 1 & 6: subpos 1511.10 'Minyak kasar'.", conf: "tinggi",
      perm: "1511.10.00", cmp: "sama"
    },
    pk: {
      name: "Inti Sawit", alias: "Palm Kernel (PK)", cat: "bahan",
      analogy: "Seperti biji di dalam buah alpukat, dipisah dari daging buah dan cangkangnya.",
      what: "Biji keras di tengah buah sawit. Dipres untuk menghasilkan minyak inti sawit (CPKO) dan bungkil (PKE).",
      hs: "1207.10.xx", hsNote: "Pos 12.07 subpos 1207.10. BTKI 2022: biji sawit untuk disemai atau ditanam 1207.10.10, kernel 1207.10.30, lainnya 1207.10.90.",
      basis: "KUMHS 1 & 6: subpos 1207.10 'biji & inti sawit'.", conf: "sedang",
      perm: "1207.10.10 · 1207.10.30 · 1207.10.90", cmp: "sama"
    },
    cpko: {
      name: "Minyak Inti Sawit Mentah (CPKO)", alias: "Crude Palm Kernel Oil", cat: "samping",
      analogy: "Saudara CPO yang lebih 'ringan': kaya asam laurat seperti minyak kelapa.",
      what: "Minyak hasil pengepresan inti sawit. Bahan baku oleokimia (fatty alcohol, sabun): bukan bahan baku utama biodiesel di Indonesia.",
      hs: "1513.21.10", hsNote: "Subpos 1513.21 minyak mentah; BTKI 2022: 1513.21.10 minyak kernel kelapa sawit, 1513.21.90 lainnya (babassu).",
      basis: "KUMHS 1 & 6: subpos 1513.21 (minyak inti sawit / babassu, kasar).", conf: "sedang",
      perm: "1513.21.10", cmp: "sama"
    },
    pke: {
      name: "Bungkil Inti Sawit (PKE)", alias: "Palm Kernel Expeller / Meal", cat: "samping",
      analogy: "Ampas setelah biji diperas: seperti ampas kelapa sesudah santannya diambil.",
      what: "Padatan sisa pengepresan inti sawit. Dipakai untuk pakan ternak.",
      hs: "2306.60", hsNote: "Bungkil dari biji/inti sawit. BTKI 2022: 2306.60.10 ditumbuk atau dalam bentuk pelet, 2306.60.90 lainnya.",
      basis: "KUMHS 1: pos 23.06 (bungkil & residu padat ekstraksi minyak nabati).", conf: "tinggi",
      perm: "ex 2306.60.10 · ex 2306.60.90", cmp: "sama"
    },
    "pome-oil": {
      name: "Minyak dari Limbah Cair PKS (POME Oil / HAPOR)", alias: "Palm Oil Mill Effluent Oil · High Acid Palm Oil Residue", cat: "residu",
      analogy: "Seperti minyak yang mengambang di bak cucian piring, diambil kembali dari kolam limbah.",
      what: "Minyak yang dipulihkan dari kolam limbah cair pabrik sawit. Kadar ALB tinggi (10–70%). Sering dipakai sebagai bahan baku biodiesel/HVO generasi lanjut.",
      hs: "1511.10.00 / 3823.19.90", hsNote: "Bergantung komposisi: dominan minyak (trigliserida) → 1511.10.00; dominan asam lemak → 3823.19.90. Gunakan Pemeriksa Komposisi di bagian Fatty Matter.",
      basis: "KUMHS 3(b) karakter utama / 3(c) urutan terakhir: sejalan dengan Sutartib & Purwana (Jurnal Perspektif Bea dan Cukai, 2025). Pos 23.06 ditujukan untuk bungkil/residu PADAT, bukan minyak.", conf: "uji",
      perm: "ex 2306.60.90 · ex 2306.90.90", cmp: "beda"
    },
    "h3po4": {
      name: "Asam Fosfat", alias: "Phosphoric acid", cat: "penolong",
      analogy: "Seperti cuka yang 'menggumpalkan' kotoran agar mudah disaring.",
      what: "Dipakai pada tahap degumming untuk mengikat getah (fosfatida) dalam CPO.",
      hs: "2809.20", hsNote: "Asam fosfat & polifosfat. BTKI 2022: asam fosfat mutu pangan 2809.20.32, lainnya 2809.20.92.",
      basis: "KUMHS 1: pos 28.09.", conf: "tinggi", perm: "–", cmp: "na"
    },
    "bleaching-earth": {
      name: "Tanah Pemucat", alias: "Bleaching Earth (activated clay)", cat: "penolong",
      analogy: "Seperti tisu penyerap: tanah liat aktif yang 'menyedot' warna dan kotoran.",
      what: "Lempung yang diaktifkan dengan asam, dicampur ke minyak untuk menyerap pigmen, logam, dan sisa getah.",
      hs: "3802.90", hsNote: "Produk mineral alami yang diaktifkan; BTKI 2022: tanah liat aktif atau tanah aktif 3802.90.20. Jika tidak diaktifkan → Bab 25 (mis. 2508).",
      basis: "KUMHS 1: pos 38.02 (tanah aktif / activated natural mineral products).", conf: "sedang", perm: "–", cmp: "na"
    },
    rbdpo: {
      name: "RBD Palm Oil (RBDPO)", alias: "Refined, Bleached & Deodorized Palm Oil", cat: "utama",
      analogy: "CPO yang sudah 'mandi bersih': disaring getahnya, dipucatkan warnanya, dihilangkan baunya.",
      what: "Minyak sawit murni hasil pemurnian. Bahan baku utama biodiesel FAME di Indonesia, juga minyak goreng (setelah difraksinasi).",
      hs: "1511.90.20", hsNote: "Minyak sawit dimurnikan (refined). RBDPO non-pangan (inedible) tetap di pos ini selama belum dimodifikasi kimia.",
      basis: "KUMHS 1 & 6: subpos 1511.90 'lain-lain', pos 8 digit 'minyak dimurnikan'. Catatan Bab 15: denaturasi saja tidak mengubah pos.", conf: "tinggi",
      perm: "ex 1511.90.20", cmp: "sama"
    },
    olein: {
      name: "RBD Palm Olein", alias: "Fraksi cair: minyak goreng sawit", cat: "samping",
      analogy: "Seperti santan yang didinginkan: bagian yang tetap cair diambil = olein.",
      what: "Fraksi cair RBDPO setelah didinginkan dan disaring. Dikenal sebagai minyak goreng sawit.",
      hs: "1511.90.36 / .37 / .39", hsNote: "Fraksi cair minyak dimurnikan. BTKI 2022: .36 kemasan berat bersih ≤ 25 kg; .37 lainnya dengan angka yodium 55 sampai < 60; .39 lainnya.",
      basis: "KUMHS 1 & 6: subpos 1511.90, kelompok 'fraksi minyak dimurnikan'.", conf: "sedang",
      perm: "ex 1511.90.36 · ex 1511.90.37 · ex 1511.90.39", cmp: "sama"
    },
    stearin: {
      name: "RBD Palm Stearin", alias: "Fraksi padat", cat: "samping",
      analogy: "Bagian yang membeku saat minyak didinginkan, seperti lemak putih di atas kuah dingin.",
      what: "Fraksi padat RBDPO. Untuk margarin, shortening, sabun, oleokimia.",
      hs: "1511.90.31 / .32", hsNote: "Fraksi padat minyak dimurnikan. BTKI 2022: .31 angka yodium 30 sampai < 40; .32 lainnya.",
      basis: "KUMHS 1 & 6: subpos 1511.90, kelompok 'fraksi padat'.", conf: "sedang",
      perm: "ex 1511.90.31 · ex 1511.90.32", cmp: "sama"
    },
    pfad: {
      name: "Palm Fatty Acid Distillate (PFAD)", alias: "Distilat asam lemak sawit", cat: "samping",
      analogy: "Seperti uap 'bau' yang ditangkap saat minyak dihilangkan baunya, ternyata berisi asam lemak bernilai.",
      what: "Asam lemak bebas yang 'diuapkan' dari CPO pada tahap deodorisasi. ALB 70–90%. Dipakai untuk sabun, pakan, dan bahan baku biodiesel melalui esterifikasi.",
      hs: "3823.19.20", hsNote: "Distilat asam lemak sawit: disebut khusus di BTKI/AHTN.",
      basis: "KUMHS 1 & 6: pos 38.23 'asam lemak monokarboksilat industri; acid oil dari pemurnian'. Catatan Penjelasan 38.23 menyebut distilat asam lemak.", conf: "tinggi",
      perm: "3823.19.20", cmp: "sama"
    },
    sbe: {
      name: "Tanah Pemucat Bekas (SBE)", alias: "Spent Bleaching Earth", cat: "residu",
      analogy: "Tisu bekas yang sudah menyerap minyak, padat, coklat-hitam, berminyak.",
      what: "Tanah pemucat setelah dipakai. Mengandung sekitar 20–30% minyak. Terdaftar sebagai limbah non-B3 (kode N108, PP 22/2021) bila kadar minyaknya di bawah ambang.",
      hs: "ex 1522.00.90", hsNote: "Diperlakukan sebagai residu pengolahan zat lemak. Bila minyaknya sudah diekstraksi (de-oiled), padatan sisa dapat ditinjau ulang.",
      basis: "KUMHS 1: pos 15.22 'residu hasil pengolahan zat lemak'. Masih dapat diperdebatkan (alternatif: Bab 25/38).", conf: "sedang",
      perm: "ex 1522.00.90", cmp: "sama"
    },
    "sbe-oil": {
      name: "Minyak dari SBE", alias: "Recovered Oil / SBE Oil", cat: "samping",
      analogy: "Minyak yang 'diperas' kembali dari tisu bekas dengan pelarut.",
      what: "Minyak yang diekstraksi dari SBE (biasanya dengan heksana). ALB tinggi, tidak layak pangan; dipakai untuk biodiesel/biofuel.",
      hs: "1511.10.00 / 3823.19.90", hsNote: "Minyak sawit tunggal yang tidak dimodifikasi kimia → tetap 15.11; jika dominan asam lemak → 3823.19.90. Pos 15.18 hanya bila teroksidasi/dimodifikasi kimia atau berupa campuran minyak berbeda.",
      basis: "KUMHS 1, 3(b): teks pos 15.18 (minyak dimodifikasi kimia / campuran tidak dapat dimakan).", conf: "uji",
      perm: "ex 1518.00.38", cmp: "beda"
    },
    soapstock: {
      name: "Soap Stock", alias: "Sabun kasar hasil netralisasi", cat: "residu",
      analogy: "Seperti busa sabun yang terbentuk saat minyak dicampur soda.",
      what: "Hanya muncul pada pemurnian KIMIA (netralisasi dengan soda kaustik). Di Indonesia sebagian besar refinery memakai pemurnian FISIK, sehingga yang keluar PFAD, bukan soap stock.",
      hs: "ex 1522.00.90", hsNote: "Soap-stock disebut tegas masuk pos 15.22.",
      basis: "Catatan Bab 15 (soap-stocks, oil foots & dregs, stearin pitch, glycerol pitch → pos 15.22).", conf: "tinggi",
      perm: "ex 1522.00.90", cmp: "sama"
    },
    "acid-oil": {
      name: "Acid Oil", alias: "Hasil asidulasi soap stock", cat: "samping",
      analogy: "Soap stock yang 'dikembalikan' menjadi minyak asam dengan menambah asam kuat.",
      what: "Soap stock yang diurai dengan asam mineral sehingga menjadi campuran asam lemak dan minyak.",
      hs: "3823.19 (cek 8 digit 'acid oils')", hsNote: "Acid oil dari pemurnian disebut di teks pos 38.23. Pos 8 digit khusus acid oil: verifikasi di BTKI.",
      basis: "KUMHS 1: teks pos 38.23 menyebut 'acid oils from refining'.", conf: "tinggi",
      perm: "–", cmp: "na"
    },
    methanol: {
      name: "Metanol", alias: "Methanol (CH₃OH)", cat: "penolong",
      analogy: "'Gunting' kimia: memotong ekor asam lemak dari tulang gliserol, lalu menempel menjadi ujung FAME.",
      what: "Alkohol paling sederhana. Diberikan berlebih (±2× kebutuhan) agar reaksi tuntas; kelebihannya diuapkan dan dipakai ulang.",
      hs: "2905.11.00", hsNote: "Metanol (metil alkohol).",
      basis: "KUMHS 1 & 6: subpos 2905.11.", conf: "tinggi", perm: "–", cmp: "na"
    },
    naome: {
      name: "Natrium Metoksida (katalis)", alias: "Sodium methylate / NaOCH₃", cat: "penolong",
      analogy: "'Mak comblang' reaksi: mempercepat pertemuan minyak dan metanol tanpa ikut menjadi produk.",
      what: "Katalis basa yang paling umum di pabrik biodiesel modern (biasanya larutan 30% dalam metanol). Alternatif: NaOH/KOH.",
      hs: "2905.19.00", hsNote: "Alkoholat logam dari metanol ikut pos alkoholnya (29.05). NaOH padat → 2815.11; KOH → 2815.20.",
      basis: "KUMHS 1 & 6: Catatan Penjelasan 29.05 (alkoholat logam).", conf: "sedang", perm: "–", cmp: "na"
    },
    h2so4: {
      name: "Asam Sulfat (katalis esterifikasi)", alias: "Sulphuric acid", cat: "penolong",
      analogy: "Katalis 'asam' untuk mengubah asam lemak bebas menjadi FAME sebelum masuk reaktor utama.",
      what: "Dipakai pada pra-perlakuan bahan baku ber-ALB tinggi (CPO kualitas rendah, PFAD, minyak SBE, POME oil). Bisa juga katalis padat (resin).",
      hs: "2807.00.10", hsNote: "Asam sulfat; oleum.",
      basis: "KUMHS 1: pos 28.07.", conf: "tinggi", perm: "–", cmp: "na"
    },
    hcl: {
      name: "Asam Klorida (untuk asidulasi)", alias: "Hydrochloric acid", cat: "penolong",
      analogy: "Asam kuat yang 'memecah' sabun di fasa gliserin menjadi asam lemak yang mengapung (fatty matter).",
      what: "Ditambahkan ke fasa gliserin untuk menetralkan katalis dan memecah sabun. Alternatif: asam fosfat (menghasilkan garam kalium fosfat untuk pupuk).",
      hs: "2806.10.00", hsNote: "Hidrogen klorida (asam klorida).",
      basis: "KUMHS 1 & 6: subpos 2806.10.", conf: "tinggi", perm: "–", cmp: "na"
    },
    "esterified-oil": {
      name: "Minyak Hasil Esterifikasi", alias: "Pre-treated feedstock", cat: "antara",
      analogy: "Bahan baku yang sudah 'dijinakkan': ALB-nya sudah diubah jadi FAME sehingga tidak membentuk sabun.",
      what: "Campuran trigliserida dan sedikit FAME dengan ALB < 0,5%. Langsung masuk reaktor transesterifikasi; tidak diperdagangkan.",
      hs: "– (tidak diperdagangkan)", hsNote: "Jika suatu saat dijual, klasifikasi mengikuti komposisi dominan (KUMHS 3).",
      basis: "–", conf: "uji", perm: "–", cmp: "na"
    },
    "crude-fame": {
      name: "FAME Kasar", alias: "Crude methyl ester / fasa ester", cat: "antara",
      analogy: "Lapisan atas yang lebih ringan setelah campuran reaksi didiamkan, seperti minyak di atas air.",
      what: "Fasa atas hasil transesterifikasi: FAME + sisa metanol, sabun, gliserol, katalis. Harus dicuci/didistilasi sebelum memenuhi standar biodiesel.",
      hs: "– (antara)", hsNote: "Tidak diperdagangkan. Bila memenuhi spesifikasi bahan bakar → 38.26; jika tidak → 3824.99.99.",
      basis: "–", conf: "uji", perm: "–", cmp: "na"
    },
    "glycerin-phase": {
      name: "Fasa Gliserin", alias: "Glycerol phase / bottom layer", cat: "antara",
      analogy: "Lapisan bawah yang berat dan gelap, seperti madu kotor yang mengendap.",
      what: "±50–60% gliserol + metanol + sabun + katalis + sedikit FAME. Diolah lebih lanjut menjadi crude glycerin, fatty matter, dan metanol daur ulang.",
      hs: "– (antara)", hsNote: "Tidak diperdagangkan dalam bentuk ini.",
      basis: "–", conf: "uji", perm: "–", cmp: "na"
    },
    fame: {
      name: "Biodiesel FAME (B100)", alias: "Fatty Acid Methyl Ester", cat: "utama",
      analogy: "Ekor asam lemak yang sudah dilepas dari tulangnya dan diberi 'topi' metil: lebih encer, bisa dibakar di mesin diesel.",
      what: "Metil ester asam lemak dengan spesifikasi bahan bakar (kadar metil ester minimal 96,5% massa sesuai SNI Biodiesel). Dicampur ke solar menjadi B40/B50.",
      hs: "3826.00.21 / 3826.00.22", hsNote: "Metil ester sawit: .21 = kadar metil ester 96,5%–98%; .22 = di atas 98%. Metil ester sawit < 96,5% → 3826.00.29; biodiesel bukan sawit atau kelapa → 3826.00.30; campuran dengan solar (minyak bumi < 70%) → 3826.00.90.",
      basis: "KUMHS 1 & 6: pos 38.26 + Catatan Bab 38 (definisi biodiesel: mono-alkil ester asam lemak yang dipakai sebagai bahan bakar).", conf: "tinggi",
      perm: "3826.00.21 · 3826.00.22 · ex 3826.00.90", cmp: "sama"
    },
    dfame: {
      name: "Distilled FAME", alias: "FAME hasil distilasi", cat: "utama",
      analogy: "FAME yang 'disuling' lagi agar lebih jernih dan stabil, seperti air yang direbus lalu uapnya ditampung.",
      what: "FAME yang dimurnikan dengan distilasi vakum: kadar monogliserida & kotoran lebih rendah, cocok untuk campuran tinggi (B40, B50). Distilasi memisahkan 'light end' (atas) dan 'heavy end' (bawah).",
      hs: "3826.00.21 / 3826.00.22", hsNote: "Sama dengan FAME: distilasi tidak mengubah pos selama tetap biodiesel.",
      basis: "KUMHS 1 & 6: pos 38.26.", conf: "tinggi",
      perm: "3826.00.21 · 3826.00.22 · ex 3826.00.90", cmp: "sama"
    },
    "light-end": {
      name: "Fatty Matter: Light End", alias: "Fraksi ringan distilasi FAME", cat: "samping",
      analogy: "Bagian paling 'ringan' yang menguap duluan saat FAME disuling.",
      what: "Fraksi atas dari distilasi FAME: umumnya metil ester rantai pendek–menengah (C8–C14) plus sedikit asam lemak. Komposisinya sangat bergantung bahan baku dan kondisi kolom.",
      hs: "3824.99.99 (umumnya)", hsNote: "Jika dominan metil ester campuran non-bahan-bakar → 3824.99.99; jika jelas jenis yang dipakai sebagai bahan bakar → 3826.00.29; jika dominan asam lemak → 3823.19.90. Wajib uji lab.",
      basis: "KUMHS 3(b) karakter utama; Catatan Bab 15 (asam lemak & produk Bagian VI dikecualikan dari Bab 15).", conf: "uji",
      perm: "ex 1522.00.90 (sebagai 'Fatty Matter Light End')", cmp: "beda"
    },
    "heavy-end": {
      name: "Fatty Matter: Heavy End", alias: "Residu dasar kolom distilasi", cat: "residu",
      analogy: "Endapan 'gosong' di dasar panci penyulingan: yang tidak ikut menguap.",
      what: "Sisa di dasar kolom distilasi FAME: mono-/di-/trigliserida, ester terpolimerisasi, sterol, sabun, dan sebagian FAME. Coklat-hitam.",
      hs: "1522.00.90 / 3824.99.99", hsNote: "Dominan gliserida/polimer/residu → ex 1522.00.90; dominan metil ester → 3824.99.99. Wajib uji lab.",
      basis: "KUMHS 3(b)/3(c); pos 15.22 residu pengolahan zat lemak.", conf: "uji",
      perm: "ex 1522.00.90 (sebagai 'Fatty Matter Heavy End')", cmp: "sebagian"
    },
    "fatty-matter": {
      name: "Fatty Matter (dari fasa gliserin)", alias: "Asam lemak hasil asidulasi / MONG", cat: "samping",
      analogy: "Saat fasa gliserin diberi asam, sabun 'pecah' dan lapisan minyak asam mengapung, itulah fatty matter.",
      what: "Lapisan atas setelah asidulasi fasa gliserin. Isinya terutama asam lemak bebas (dari sabun yang terurai), sebagian FAME, dan sedikit gliserida. Di laboratorium bagian ini dihitung sebagai MONG (Matter Organic Non-Glycerol). Biasanya dikembalikan ke unit esterifikasi atau dijual.",
      hs: "3823.19.90 (umumnya)", hsNote: "Dominan asam lemak → ex 3823.19.90 (sejenis acid oil). Jika dominan FAME → 3824.99.99/3826.00.29. Jika dominan gliserida/residu → ex 1522.00.90.",
      basis: "KUMHS 1 & 3(b): pos 38.23 mencakup asam lemak monokarboksilat industri & acid oil; Catatan Bab 15 mengecualikan asam lemak dari Bab 15.", conf: "uji",
      perm: "ex 1522.00.90", cmp: "beda"
    },
    "crude-glycerin": {
      name: "Gliserin Kasar", alias: "Crude Glycerin (±80%)", cat: "samping",
      analogy: "'Tulang' trigliserida yang tertinggal setelah ekornya dilepas, manis, kental, coklat.",
      what: "Fasa gliserin yang sudah dinetralkan dan dibebaskan dari metanol. Kadar gliserol ±80–88%, sisanya air, garam, MONG.",
      hs: "1520.00.10", hsNote: "Gliserol kasar. Bila kemurnian ≥95% (berat kering) pindah ke 2905.45.",
      basis: "KUMHS 1: pos 15.20 'gliserol kasar; air & lindi gliserol'.", conf: "tinggi",
      perm: "1520.00.10", cmp: "sama"
    },
    "refined-glycerin": {
      name: "Gliserin Murni", alias: "Refined Glycerin (≥99,5% USP)", cat: "samping",
      analogy: "Gliserin kasar yang disuling sampai bening seperti air, bahan farmasi & kosmetik.",
      what: "Hasil distilasi + pemucatan gliserin kasar. Untuk farmasi, kosmetik, makanan, dan kimia.",
      hs: "2905.45.00", hsNote: "Gliserol dengan kemurnian ≥95% (dihitung atas berat kering).",
      basis: "KUMHS 1 & 6: subpos 2905.45; Catatan Penjelasan 15.20 (batas 95%).", conf: "tinggi",
      perm: "ex 2905.45.00", cmp: "sama"
    },
    "glycerin-pitch": {
      name: "Glycerin Pitch", alias: "Residu distilasi gliserin", cat: "residu",
      analogy: "Kerak hitam di dasar penyulingan gliserin.",
      what: "Residu akhir pemurnian gliserin: garam, gliserol terpolimerisasi, sabun, material organik. Semipadat, coklat gelap–hitam.",
      hs: "ex 1522.00.90", hsNote: "Glycerol pitch disebut tegas masuk pos 15.22.",
      basis: "Catatan Bab 15 (glycerol pitch → pos 15.22).", conf: "tinggi",
      perm: "ex 1522.00.90", cmp: "sama"
    },
    blend: {
      name: "Campuran Biodiesel–Solar (B40/B50)", alias: "Biodiesel blend", cat: "utama",
      analogy: "Seperti kopi susu: proporsi susu (FAME) menentukan apakah masih disebut 'kopi' (solar) atau 'susu kopi'.",
      what: "FAME yang dicampur solar. B40 = 40% FAME (volume). Garis batas HS memakai persen BERAT minyak bumi (70%).",
      hs: "3826.00.90 / 2710.20", hsNote: "Minyak bumi < 70% berat → 38.26 (campuran biodiesel); ≥ 70% berat → 2710.20 (minyak bumi mengandung biodiesel). Coba kalkulator campuran.",
      basis: "KUMHS 1: teks pos 38.26 & subpos 2710.20.", conf: "sedang",
      perm: "–", cmp: "na"
    },
    "fatty-acid": {
      name: "Asam Lemak Industri", alias: "Fatty acids (oleokimia)", cat: "samping",
      analogy: "Ekor-ekor trigliserida yang dilepas dengan air panas (splitting), lalu disuling.",
      what: "Produk oleokimia dasar dari splitting minyak/PFAD: asam stearat, palmitat, oleat, laurat, dsb.",
      hs: "3823.11.00 / 3823.12.00 / 3823.19.90", hsNote: "Stearat → 3823.11; oleat → 3823.12; lainnya → 3823.19.90. Kemurnian ≥90% (oleat ≥85%) berat kering → Bab 29 (2915/2916).",
      basis: "KUMHS 1 & 6; Catatan Penjelasan 38.23 (batas kemurnian ke Bab 29); Catatan Bab 29 (senyawa terpisah yang ditentukan secara kimia).", conf: "tinggi",
      perm: "2915.70.10 · ex 3823.19.90 (asam lemak berbasis palmitat)", cmp: "sebagian"
    },
    "oleic-acid": {
      name: "Asam Oleat", alias: "Oleic acid", cat: "samping",
      analogy: "Asam lemak 'berlekuk' (tak jenuh): cair pada suhu ruang.",
      what: "Asam lemak tak jenuh C18:1 hasil fraksionasi/distilasi asam lemak sawit.",
      hs: "3823.12.00 / 2916.15.00", hsNote: "Mutu industri → 3823.12.00; kemurnian ≥85% berat kering → 2916.15.00. BUKAN 2915 (pos 29.15 untuk asam JENUH).",
      basis: "KUMHS 1 & 6: subpos 3823.12 & 2916.15 (asam oleat, linoleat, linolenat).", conf: "tinggi",
      perm: "ex 2915.90.90 · 3823.12.00", cmp: "beda"
    },
    "fatty-alcohol": {
      name: "Alkohol Lemak", alias: "Fatty alcohol", cat: "samping",
      analogy: "FAME yang 'dihidrogenasi' sehingga ujungnya berubah menjadi alkohol, bahan dasar deterjen.",
      what: "Dibuat dari metil ester (atau asam lemak) melalui hidrogenasi. Bahan surfaktan, kosmetik.",
      hs: "3823.70", hsNote: "Alkohol lemak industri. Kemurnian ≥90% → Bab 29 (2905.1x). BTKI 2022: 3823.70.10 dalam bentuk malam, 3823.70.90 lainnya.",
      basis: "KUMHS 1: pos 38.23; Catatan Penjelasan 38.23.", conf: "tinggi",
      perm: "3823.70.10 · 3823.70.90", cmp: "sama"
    },
    "me-oleo": {
      name: "Metil Ester Oleokimia (non-bahan bakar)", alias: "Methyl ester single/mid cut", cat: "samping",
      analogy: "Kimiawi sama dengan FAME, tetapi dipakai sebagai bahan kimia, bukan bahan bakar.",
      what: "Metil ester hasil fraksionasi (mis. C12–C14, C16–C18) untuk fatty alcohol, MES, pelumas.",
      hs: "3824.99.99 / 2915.70 / 2916.15", hsNote: "Campuran metil ester → 3824.99.99. Ester tunggal yang ditentukan secara kimia → Bab 29 (metil palmitat/stearat 2915.70; metil oleat 2916.15). Jika jenis bahan bakar → 38.26.",
      basis: "KUMHS 1 & 6; Catatan Bab 29 (senyawa terpisah); pos 38.24 untuk campuran.", conf: "sedang",
      perm: "2915.70.10 · 2915.70.30 · 2915.90.20 · 2915.90.30 · 2915.90.40 · 2915.90.90 · 3824.99.99", cmp: "sebagian"
    }
  },

  /* Peta proses: setiap tahap punya input, proses, output */
  stages: [
    {
      id: "s1", no: 1, title: "Pabrik Kelapa Sawit (PKS)", place: "Di dekat kebun",
      process: "TBS direbus (sterilisasi), dirontokkan, lalu daging buahnya dipres. Minyak disaring & dikeringkan menjadi CPO. Bijinya dipecah untuk diambil intinya.",
      inputs: ["tbs"], outputs: ["cpo", "pk", "pome-oil"]
    },
    {
      id: "s1b", no: 2, title: "Pabrik Inti Sawit (KCP)", place: "Kernel crushing plant",
      process: "Inti sawit dipres untuk mengambil minyaknya (CPKO). Ampasnya menjadi bungkil pakan ternak.",
      inputs: ["pk"], outputs: ["cpko", "pke"]
    },
    {
      id: "s2", no: 3, title: "Pemurnian & Fraksinasi (Refinery)", place: "Pabrik pemurnian",
      process: "Degumming (asam fosfat) → Bleaching (tanah pemucat) → Deodorisasi (uap panas, vakum) menghasilkan RBDPO. ALB menguap menjadi PFAD. Bila didinginkan, RBDPO terpisah menjadi olein (cair) & stearin (padat).",
      inputs: ["cpo", "h3po4", "bleaching-earth"], outputs: ["rbdpo", "pfad", "olein", "stearin", "sbe", "sbe-oil", "soapstock", "acid-oil"]
    },
    {
      id: "s3", no: 4, title: "Pra-perlakuan / Esterifikasi", place: "Pabrik biodiesel: tahap awal (bila perlu)",
      process: "Bahan baku ber-ALB tinggi (CPO mutu rendah, PFAD, minyak SBE, POME oil) direaksikan dengan metanol + katalis asam: ALB berubah menjadi FAME + air. Tujuannya agar tidak terbentuk sabun di reaktor utama. RBDPO biasanya melewati tahap ini.",
      inputs: ["pfad", "sbe-oil", "pome-oil", "methanol", "h2so4"], outputs: ["esterified-oil"]
    },
    {
      id: "s4", no: 5, title: "Transesterifikasi (Reaktor)", place: "Pabrik biodiesel: jantung proses",
      process: "Minyak + metanol berlebih + katalis basa diaduk ±60 °C selama ±1 jam (biasanya 2 tahap). Trigliserida 'dipotong' menjadi 3 FAME + 1 gliserol. Campuran didiamkan/disentrifus sehingga terpisah dua lapisan.",
      inputs: ["rbdpo", "esterified-oil", "methanol", "naome"], outputs: ["crude-fame", "glycerin-phase"]
    },
    {
      id: "s5", no: 6, title: "Pemurnian FAME", place: "Pencucian, pengeringan, distilasi",
      process: "Metanol diuapkan & didaur ulang. FAME dicuci/dikeringkan (atau diserap adsorben) sampai memenuhi standar. Untuk Distilled FAME, ester disuling vakum: bagian atas = light end, bagian bawah = heavy end.",
      inputs: ["crude-fame"], outputs: ["fame", "dfame", "light-end", "heavy-end", "methanol"]
    },
    {
      id: "s6", no: 7, title: "Pengolahan Fasa Gliserin", place: "Unit gliserin",
      process: "Fasa gliserin diasamkan (asidulasi, HCl/asam fosfat): sabun pecah menjadi asam lemak yang mengapung = FATTY MATTER. Metanol diuapkan & didaur ulang. Yang tersisa = gliserin kasar ±80%. Bila disuling lagi → gliserin murni, residunya glycerin pitch.",
      inputs: ["glycerin-phase", "hcl"], outputs: ["fatty-matter", "crude-glycerin", "methanol", "refined-glycerin", "glycerin-pitch"]
    },
    {
      id: "s7", no: 8, title: "Pencampuran & Distribusi", place: "Terminal BBM",
      process: "FAME dicampur solar sesuai mandatori pemerintah (B40 sejak 2025, lalu menuju B50). Campuran inilah yang dijual di SPBU sebagai biosolar.",
      inputs: ["fame", "dfame"], outputs: ["blend"]
    },
    {
      id: "s8", no: 9, title: "Cabang Oleokimia (sekilas)", place: "Pabrik oleokimia",
      process: "Jalur 'saudara' biodiesel: minyak/PFAD dipecah dengan air panas (splitting) menjadi asam lemak + air gliserin, atau metil ester difraksionasi lalu dihidrogenasi menjadi alkohol lemak.",
      inputs: ["rbdpo", "pfad", "cpko"], outputs: ["fatty-acid", "oleic-acid", "me-oleo", "fatty-alcohol", "crude-glycerin"]
    }
  ],

  steps: [
    {
      title: "Siapkan bahan baku",
      short: "Bahan baku",
      body: "Bahan baku biodiesel di Indonesia umumnya <b>RBDPO</b> (CPO yang sudah dimurnikan). Syarat pentingnya: kadar asam lemak bebas (ALB) rendah (&lt;0,5%) dan kering, karena ALB + katalis basa = <b>sabun</b> (seperti membuat sabun di dapur), dan sabun membuat FAME sulit dipisahkan.",
      facts: ["Bahan: RBDPO / CPO / PFAD / minyak residu", "Kunci: ALB rendah & air rendah"],
      mode: "tg"
    },
    {
      title: "Pra-perlakuan (jika ALB tinggi)",
      short: "Esterifikasi",
      body: "Jika bahan baku asam (PFAD, minyak SBE, POME oil), ALB diubah dulu menjadi FAME dengan metanol + katalis <b>asam</b>. Reaksinya: <b>asam lemak + metanol → FAME + air</b>. Di sini <b>tidak</b> terbentuk gliserin.",
      facts: ["Katalis: asam sulfat / resin asam", "Hasil samping: air (bukan gliserin)"],
      mode: "ffa"
    },
    {
      title: "Reaksi transesterifikasi",
      short: "Reaksi",
      body: "Trigliserida itu seperti huruf <b>E</b>: satu 'tulang' gliserol dengan tiga 'ekor' asam lemak. Metanol (dibantu katalis natrium metoksida) <b>memotong ketiga ekor</b> dan menempel di ujungnya → <b>3 FAME + 1 gliserol</b>. Kondisi umum: ±60 °C, ±1 jam, metanol 6 : 1 (mol) terhadap minyak.",
      facts: ["1 trigliserida + 3 metanol → 3 FAME + 1 gliserol", "Katalis ±0,5–1% dari berat minyak"],
      mode: "tg"
    },
    {
      title: "Pemisahan dua lapisan",
      short: "Pemisahan",
      body: "Campuran didiamkan atau disentrifus. FAME yang ringan naik ke atas; <b>fasa gliserin</b> yang berat (gliserol, sabun, sisa katalis, metanol) turun ke bawah, seperti minyak dan air.",
      facts: ["Atas: FAME kasar", "Bawah: fasa gliserin (±50–60% gliserol)"],
      mode: "sep"
    },
    {
      title: "Pemurnian FAME",
      short: "Pemurnian",
      body: "Metanol diuapkan dan dipakai lagi. FAME dicuci/dikeringkan sampai memenuhi standar biodiesel (kadar metil ester ≥96,5%, air, monogliserida, stabilitas oksidasi, dll.). Untuk <b>Distilled FAME</b> (B40/B50), FAME disuling: fraksi ringan = <b>light end</b>, residu bawah = <b>heavy end</b>.",
      facts: ["Produk utama: FAME B100", "Samping: light end & heavy end (keduanya disebut 'fatty matter')"],
      mode: "dist"
    },
    {
      title: "Mengolah fasa gliserin",
      short: "Gliserin",
      body: "Fasa gliserin diberi asam (<b>asidulasi</b>). Sabun 'pecah' menjadi asam lemak yang mengapung, inilah <b>fatty matter</b>. Metanol diuapkan, sisanya <b>gliserin kasar ±80%</b>. Gliserin kasar bisa disuling menjadi gliserin murni (farmasi) dengan residu <b>glycerin pitch</b>.",
      facts: ["Fatty matter → kembali ke esterifikasi atau dijual", "Gliserin kasar → dijual / dimurnikan"],
      mode: "gly"
    }
  ],

  glossary: [
    ["ALB / FFA", "Asam Lemak Bebas (Free Fatty Acid): 'ekor' asam lemak yang sudah lepas dari tulang gliserol. Makin tinggi ALB, makin rendah mutu minyak."],
    ["Trigliserida", "Molekul utama minyak/lemak: 1 gliserol + 3 asam lemak. Bentuknya seperti huruf E."],
    ["Transesterifikasi", "Reaksi trigliserida + metanol → FAME + gliserol, dengan katalis basa."],
    ["Esterifikasi", "Reaksi asam lemak bebas + metanol → FAME + air, dengan katalis asam. Dipakai untuk bahan baku ber-ALB tinggi."],
    ["FAME", "Fatty Acid Methyl Ester: metil ester asam lemak. Jika memenuhi spesifikasi bahan bakar disebut biodiesel."],
    ["B40 / B50", "Persentase FAME (volume) dalam campuran solar. B40 = 40% FAME + 60% solar."],
    ["Fatty Matter", "Istilah dagang untuk produk samping/residu pabrik FAME yang kaya zat lemak: (1) lapisan asam lemak dari asidulasi fasa gliserin, (2) light end, (3) heavy end distilasi FAME. Komposisinya beragam: maka klasifikasinya harus berdasarkan uji lab."],
    ["MONG", "Matter Organic Non-Glycerol: semua bahan organik di gliserin yang bukan gliserol (asam lemak, sabun, FAME, gliserida)."],
    ["Asidulasi", "Penambahan asam kuat untuk memecah sabun menjadi asam lemak + garam."],
    ["PFAD", "Palm Fatty Acid Distillate: asam lemak yang diuapkan dari CPO saat deodorisasi."],
    ["SBE", "Spent Bleaching Earth: tanah pemucat bekas yang mengandung minyak."],
    ["HS Code", "Harmonized System: sistem penomoran barang internasional (WCO). 6 digit pertama sama di seluruh dunia."],
    ["AHTN", "ASEAN Harmonised Tariff Nomenclature, perluasan HS menjadi 8 digit untuk negara ASEAN."],
    ["BTKI 2022", "Buku Tarif Kepabeanan Indonesia 2022, daftar resmi pos tarif 8 digit Indonesia (berbasis AHTN 2022), ditetapkan melalui PMK 26/2022."],
    ["KUMHS", "Ketentuan Umum untuk Menginterpretasi HS, 6 aturan dasar cara menentukan kode HS. Aturan 1: teks pos & catatan; Aturan 3(b): karakter utama; 3(c): pos terakhir menurut urutan angka; Aturan 6: tingkat subpos."],
    ["'ex' pada kode", "Artinya hanya SEBAGIAN dari pos tersebut (bukan seluruh isinya). Mis. 'ex 1522.00.90' = sebagian barang di pos 1522.00.90."],
    ["Catatan Bab / Catatan Penjelasan", "Catatan Bab bersifat mengikat secara hukum. Catatan Penjelasan (Explanatory Notes WCO) adalah pedoman resmi tafsir."],
    ["Penetapan Klasifikasi", "Kewenangan Direktorat Jenderal Bea dan Cukai (DJBC). Eksportir/importir dapat mengajukan permohonan penetapan klasifikasi sebelum ekspor/impor untuk kepastian."]
  ],

  sources: [
    ["WCO: Nomenklatur HS 2022, pos 38.26 (Biodiesel)", "https://www.wcotradetools.org/en/harmonized-system/2022/en/063826"],
    ["Permenperin No. 32 Tahun 2024: Klasifikasi Komoditas Turunan Kelapa Sawit (pembanding)", "https://www.peraturan.go.id/files/permenperin-no-32-tahun-2024.pdf"],
    ["Sutartib & Purwana (2025). Potensi Penerimaan Ekspor dan Klasifikasi Produk Sampingan/Limbah Pabrik Minyak Sawit berupa POME Oil dan Produk Sejenis. Jurnal Perspektif Bea dan Cukai 9(1)", "https://jurnal.pknstan.ac.id/index.php/PBC/article/download/3306/1623/16386"],
    ["Myanmar Trade Portal (AHTN): 3826.00.21: alkil ester 96,5%–98%", "https://myanmartradeportal.gov.mm/commodity-search/view/28684"],
    ["Myanmar Trade Portal (AHTN): 3823.19.20: Palm Fatty Acid Distillate", "https://myanmartradeportal.gov.mm/commodity-search/view/28657"],
    ["Philippine National Trade Repository, Bab 38, pos 38.26", "https://www.pntr.gov.ph/hscode/38-26"],
    ["Portal INSW, cek BTKI & ketentuan ekspor/impor resmi", "https://www.insw.go.id/"],
    ["JDIH Kementerian Keuangan: PMK BTKI, Bea Keluar & Pungutan Ekspor", "https://jdih.kemenkeu.go.id/"]
  ]
};
