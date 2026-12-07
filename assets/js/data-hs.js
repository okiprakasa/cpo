/*
 * DATA KAMUS HS, BAGAN ALIR & POHON KEPUTUSAN
 * ------------------------------------------------------------
 * hsDict : kamus HS → produk. Kunci = kode (2 digit Bab, 4 digit Pos "xx.xx",
 *          6 digit Subpos "xxxx.xx", 8 digit Pos tarif "xxxx.xx.xx").
 *   desc : uraian ringkas (parafrase bahasa Indonesia, cek teks resmi BTKI 2022)
 *   note : penjelasan awam
 *   ex   : contoh barang lain (di luar situs ini) yang juga masuk kode tsb
 *   p    : produk di situs ini yang MASUK kode ini
 *   c    : produk yang BISA masuk kode ini, tergantung komposisi/kemurnian
 */
Object.assign(window.FAME_DATA, {
  chapters: {
    "12": { sec: "Bagian II: Produk nabati", short: "Biji & buah berminyak" },
    "15": { sec: "Bagian III: Lemak & minyak", short: "Lemak & minyak" },
    "23": { sec: "Bagian IV: Olahan pangan & pakan", short: "Residu industri pangan" },
    "27": { sec: "Bagian V: Produk mineral", short: "Bahan bakar mineral" },
    "28": { sec: "Bagian VI: Produk industri kimia", short: "Kimia anorganik" },
    "29": { sec: "Bagian VI: Produk industri kimia", short: "Kimia organik" },
    "38": { sec: "Bagian VI: Produk industri kimia", short: "Berbagai produk kimia" }
  },

  hsDict: {
    /* ---------- BAB 12 ---------- */
    "12": { desc: "Biji dan buah mengandung minyak; biji-bijian, benih dan buah lain-lain; tanaman industri atau obat; jerami dan pakan ternak",
      note: "Bahan nabati mentah dari kebun, sebelum diolah menjadi minyak." },
    "12.07": { desc: "Biji dan buah mengandung minyak lainnya, dipecah maupun tidak",
      note: "Biji/buah berminyak yang tidak punya pos sendiri (kedelai, kacang tanah, kopra punya pos tersendiri).",
      ex: ["Biji wijen", "Biji bunga matahari", "Biji jarak"] },
    "1207.10": { desc: "Biji dan inti kelapa sawit (palm nuts and kernels)",
      note: "Biji sawit dan intinya. Digit ke-7–8 di BTKI membedakan, antara lain, benih untuk ditanam dan lainnya.",
      p: ["pk", "tbs"] },

    /* ---------- BAB 15 ---------- */
    "15": { desc: "Lemak dan minyak hewani, nabati atau mikroba serta produk pemisahannya; lemak olahan yang dapat dimakan; malam hewani atau nabati",
      note: "Rumah utama minyak sawit dan fraksinya. Catatan Bab 15 MENGECUALIKAN asam lemak, sabun, dan produk kimia Bagian VI, itu sebabnya asam lemak & metil ester tidak masuk sini." },
    "15.11": { desc: "Minyak kelapa sawit dan fraksinya, dimurnikan maupun tidak, tetapi tidak dimodifikasi secara kimia",
      note: "Khusus minyak dari DAGING buah sawit (mesokarp). Mentah, dimurnikan, maupun dipisah-pisah (fraksinasi) tetap di sini: asalkan tidak diubah secara kimia.",
      ex: ["Minyak sawit merah", "Super olein", "Palm mid fraction"] },
    "1511.10": { desc: "Minyak kasar", note: "Minyak sawit yang belum dimurnikan." },
    "1511.10.00": { desc: "Minyak kasar (crude palm oil)", note: "CPO, termasuk CPO mutu rendah selama masih didominasi trigliserida.",
      p: ["cpo"], c: ["pome-oil", "sbe-oil"] },
    "1511.90": { desc: "Lain-lain (minyak dimurnikan, fraksi minyak dimurnikan, fraksi minyak kasar)", note: "Semua minyak sawit yang bukan CPO." },
    "1511.90.20": { desc: "Minyak dimurnikan (refined oil)", note: "RBDPO: CPO yang sudah dihilangkan getah, warna, dan baunya.", p: ["rbdpo"] },
    "1511.90.3x": { desc: "Fraksi minyak dimurnikan: pos tarif 1511.90.31 s.d. 1511.90.39", note: "Olein (cair) dan stearin (padat) dari RBDPO. BTKI 2022: fraksi padat .31 (angka yodium 30 sampai < 40) dan .32; fraksi cair .36 (kemasan ≤ 25 kg), .37 (angka yodium 55 sampai < 60), dan .39.",
      p: ["olein", "stearin"], ex: ["Minyak goreng sawit kemasan", "Super olein"] },
    "1511.90.4x": { desc: "Fraksi minyak tidak dimurnikan, pos tarif 1511.90.41 s.d. 1511.90.49", note: "Fraksi dari CPO tanpa pemurnian.", ex: ["Crude palm olein", "Crude palm stearin"] },
    "15.13": { desc: "Minyak kelapa (kopra), minyak inti sawit atau minyak babassu dan fraksinya, dimurnikan maupun tidak, tetapi tidak dimodifikasi secara kimia",
      note: "Minyak 'laurat': dari inti sawit dan kelapa. Terpisah dari 15.11 karena sifatnya berbeda.", ex: ["Minyak kelapa", "RBD palm kernel olein"] },
    "1513.21": { desc: "Minyak inti sawit atau minyak babassu, minyak kasar" },
    "1513.21.10": { desc: "Minyak inti sawit kasar (CPKO)", note: "BTKI 2022: minyak mentah, minyak kernel kelapa sawit; 1513.21.90 untuk babassu.", p: ["cpko"] },
    "15.16": { desc: "Lemak & minyak dan fraksinya yang dihidrogenasi sebagian atau seluruhnya, diinteresterifikasi, direesterifikasi atau dielaidinisasi",
      note: "Minyak yang sudah DIUBAH STRUKTURNYA secara kimia agar lebih padat/stabil.", ex: ["Hydrogenated palm stearin", "Lemak interesterifikasi untuk margarin"] },
    "15.18": { desc: "Lemak & minyak yang direbus, dioksidasi, didehidrasi, disulfurisasi, ditiup, dipolimerisasi dengan panas atau dimodifikasi kimia lainnya (kecuali 15.16); campuran/olahan tidak dapat dimakan dari lemak/minyak yang berbeda",
      note: "Untuk minyak yang sengaja dimodifikasi atau campuran minyak berbeda yang tidak untuk pangan. Minyak sawit tunggal yang hanya 'kotor/asam' tidak otomatis masuk sini.",
      ex: ["Minyak ditiup (blown oil)", "Campuran minyak nabati untuk industri"], c: ["sbe-oil"] },
    "15.20": { desc: "Gliserol, kasar; air gliserol dan lindi gliserol",
      note: "Gliserin yang belum murni. Jika kemurniannya ≥95% (berat kering) pindah ke 29.05.", ex: ["Sweet water dari splitting"] },
    "1520.00": { desc: "Gliserol kasar; air gliserol dan lindi gliserol" },
    "1520.00.10": { desc: "Gliserol kasar", note: "Gliserin kasar ±80% dari pabrik biodiesel atau oleokimia.", p: ["crude-glycerin"] },
    "1520.00.90": { desc: "Lain-lain (air gliserol, lindi gliserol)", note: "Larutan gliserin encer.", ex: ["Glycerine water", "Spent soap lye"] },
    "15.22": { desc: "Degras; residu hasil pengolahan zat lemak atau malam hewani atau nabati",
      note: "'Tempat sampah' resmi Bab 15. Catatan Bab 15 menyebut tegas: soap-stock, oil foots & dregs, stearin pitch, glycerol pitch, residu lemak wol.",
      ex: ["Oil foots & dregs", "Stearin pitch", "Degras (lemak wol)"] },
    "1522.00": { desc: "Degras; residu hasil pengolahan zat lemak atau malam" },
    "1522.00.90": { desc: "Lain-lain (residu pengolahan zat lemak selain degras)", note: "Lampiran Permenperin 32/2024 mencantumkan fatty matter di sini. Menurut analisis penyusun: hanya bila komposisinya memang residu (bukan dominan asam lemak/metil ester).",
      p: ["soapstock", "glycerin-pitch", "sbe"], c: ["heavy-end", "fatty-matter"] },

    /* ---------- BAB 23 ---------- */
    "23": { desc: "Residu dan sisa dari industri makanan; makanan hewan olahan", note: "Ampas & sisa padat industri pangan, umumnya untuk pakan." },
    "23.06": { desc: "Bungkil dan residu padat lainnya hasil ekstraksi lemak/minyak nabati atau mikroba (selain pos 23.04 & 23.05)",
      note: "Kata kuncinya PADAT: ampas setelah minyak diambil. Minyak (cair) tidak masuk sini.", ex: ["Bungkil kopra", "Bungkil biji kapas"] },
    "2306.60": { desc: "Dari biji atau inti kelapa sawit", p: ["pke"] },

    /* ---------- BAB 27 ---------- */
    "27": { desc: "Bahan bakar mineral, minyak mineral dan produk distilasinya; bahan mengandung bitumen; malam mineral", note: "Bahan bakar fosil." },
    "27.10": { desc: "Minyak bumi (selain minyak mentah) dan olahan yang mengandung minyak bumi ≥70% berat sebagai unsur utama",
      note: "Solar, bensin, pelumas dari minyak bumi. Solar yang dicampur sedikit biodiesel tetap di sini selama minyak buminya ≥70% berat." },
    "2710.19": { desc: "Lain-lain: minyak sedang & berat (termasuk solar/minyak diesel) tanpa biodiesel", ex: ["Solar murni (B0)"] },
    "2710.20": { desc: "Minyak bumi ... mengandung biodiesel, selain sisa minyak", note: "Campuran solar + biodiesel dengan minyak bumi ≥70% berat (kira-kira ≤B29).", c: ["blend"] },

    /* ---------- BAB 28 ---------- */
    "28": { desc: "Bahan kimia anorganik; senyawa organik atau anorganik dari logam mulia, logam tanah jarang, unsur radioaktif atau isotop", note: "Asam & basa kuat yang dipakai sebagai bahan penolong." },
    "28.06": { desc: "Hidrogen klorida (asam klorida); asam klorosulfurik" },
    "2806.10.00": { desc: "Hidrogen klorida (asam klorida)", p: ["hcl"] },
    "28.07": { desc: "Asam sulfat; oleum" },
    "2807.00.10": { desc: "Asam sulfat dengan kadar H₂SO₄ lebih dari 80% menurut berat", note: "Asam sulfat teknis 98% yang dipakai di pabrik oleokimia; kadar 80% atau kurang masuk 2807.00.90.", p: ["h2so4"] },
    "28.09": { desc: "Difosfor pentaoksida; asam fosfat; asam polifosfat" },
    "2809.20": { desc: "Asam fosfat dan asam polifosfat", p: ["h3po4"] },

    /* ---------- BAB 29 ---------- */
    "29": { desc: "Bahan kimia organik", note: "Senyawa TUNGGAL yang ditentukan secara kimia (Catatan Bab 29). Campuran komersial biasanya tidak masuk sini, kecuali kemurniannya sangat tinggi." },
    "29.05": { desc: "Alkohol asiklik dan turunannya yang dihalogenasi, disulfonasi, dinitrasi atau dinitrosasi", note: "Termasuk alkoholat logam dari alkohol tersebut." },
    "2905.11.00": { desc: "Metanol (metil alkohol)", p: ["methanol"] },
    "2905.17": { desc: "Dodekan-1-ol (lauril alkohol), heksadekan-1-ol (setil alkohol), oktadekan-1-ol (stearil alkohol)", note: "Alkohol lemak murni (≥90% berat kering).", c: ["fatty-alcohol"] },
    "2905.19.00": { desc: "Lain-lain monoalkohol jenuh (termasuk alkoholat logam, mis. natrium metoksida)", p: ["naome"] },
    "2905.45.00": { desc: "Gliserol", note: "Gliserin dengan kemurnian ≥95% (berat kering).", p: ["refined-glycerin"] },
    "29.15": { desc: "Asam monokarboksilat asiklik JENUH dan anhidrida, halida, peroksida & peroksiasamnya; turunannya", note: "Asam lemak jenuh (tanpa ikatan rangkap) yang murni, beserta garam & esternya." },
    "2915.70": { desc: "Asam palmitat, asam stearat, garam dan esternya", note: "Hanya bila senyawa tunggal/kemurnian ≥90%. Contoh ester: metil palmitat murni.", c: ["fatty-acid", "me-oleo"] },
    "29.16": { desc: "Asam monokarboksilat asiklik TAK JENUH, asam monokarboksilat siklik ... dan turunannya", note: "Asam lemak tak jenuh (ada ikatan rangkap) yang murni." },
    "2916.15": { desc: "Asam oleat, linoleat atau linolenat, garam dan esternya", note: "Asam oleat murni ≥85% (berat kering), metil oleat murni.", c: ["oleic-acid", "me-oleo"] },

    /* ---------- BAB 38 ---------- */
    "38": { desc: "Berbagai produk kimia", note: "Produk kimia campuran/industri. Di sinilah biodiesel, asam lemak industri, alkohol lemak industri, dan campuran metil ester berada." },
    "38.02": { desc: "Karbon aktif; produk mineral alami yang diaktifkan; arang tulang; arang hewan bekas pakai" },
    "3802.90": { desc: "Lain-lain (mis. tanah liat yang diaktifkan)", p: ["bleaching-earth"] },
    "38.23": { desc: "Asam lemak monokarboksilat industri; acid oil dari pemurnian; alkohol lemak industri",
      note: "Rumah asam lemak CAMPURAN mutu industri, termasuk distilat asam lemak (PFAD) dan acid oil. Kemurnian ≥90% (oleat ≥85%) pindah ke Bab 29.",
      ex: ["Asam stearat dari lemak sapi", "Asam lemak tall oil", "Acid oil dari minyak kedelai"] },
    "3823.11.00": { desc: "Asam stearat (mutu industri)", p: ["fatty-acid"] },
    "3823.12.00": { desc: "Asam oleat (mutu industri)", p: ["oleic-acid"] },
    "3823.19": { desc: "Lain-lain (asam lemak industri lainnya & acid oil dari pemurnian)", p: ["acid-oil"] },
    "3823.19.20": { desc: "Distilat asam lemak sawit (PFAD)", p: ["pfad"] },
    "3823.19.30": { desc: "Distilat asam lemak inti sawit (PKFAD)", ex: ["PKFAD"] },
    "3823.19.90": { desc: "Lain-lain", note: "Campuran asam lemak lainnya. Analisis situs ini: fatty matter yang dominan asam lemak masuk sini.",
      p: ["fatty-acid"], c: ["fatty-matter", "pome-oil", "sbe-oil", "light-end"] },
    "3823.70": { desc: "Alkohol lemak industri", p: ["fatty-alcohol"] },
    "38.24": { desc: "Pengikat olahan untuk cetakan/inti tuang; produk & olahan kimia dari industri kimia (termasuk campuran produk alami), tidak dirinci di pos lain",
      note: "Pos 'serba ada' untuk campuran kimia yang tidak punya pos khusus, misalnya campuran metil ester yang bukan bahan bakar." },
    "3824.99": { desc: "Lain-lain" },
    "3824.99.99": { desc: "Lain-lain", note: "Campuran metil ester oleokimia; light end/heavy end yang dominan metil ester.",
      p: ["me-oleo"], c: ["light-end", "heavy-end", "fatty-matter"] },
    "38.26": { desc: "Biodiesel dan campurannya, tidak mengandung atau mengandung minyak bumi atau minyak dari mineral mengandung bitumen kurang dari 70% menurut berat",
      note: "Biodiesel = mono-alkil ester asam lemak yang digunakan sebagai bahan bakar (Catatan Bab 38). Asal minyaknya bebas: sawit, kedelai, jelantah.",
      ex: ["Biodiesel kedelai (SME)", "Biodiesel jelantah (UCOME)", "Coconut methyl ester"] },
    "3826.00": { desc: "Biodiesel dan campurannya (satu-satunya subpos)" },
    "3826.00.10": { desc: "Metil ester kelapa (CME)", ex: ["Coconut methyl ester"] },
    "3826.00.21": { desc: "Metil ester sawit (termasuk inti sawit), kadar metil ester 96,5% s.d. 98%", p: ["fame", "dfame"] },
    "3826.00.22": { desc: "Metil ester sawit (termasuk inti sawit), kadar metil ester di atas 98%", p: ["fame", "dfame"] },
    "3826.00.29": { desc: "Metil ester sawit (termasuk inti sawit), lain-lain: kadar metil ester di bawah 96,5%", note: "BTKI 2022: masih biodiesel tanpa minyak bumi, tetapi tidak memenuhi uraian kadar .21 atau .22." },
    "3826.00.30": { desc: "Biodiesel lain tanpa minyak bumi (bukan metil ester kelapa atau sawit)", note: "Misalnya metil ester dari jelantah campuran atau minyak lain." },
    "3826.00.90": { desc: "Lain-lain: campuran biodiesel dengan solar (mengandung minyak bumi kurang dari 70% berat)", note: "Termasuk B40/B50: minyak bumi < 70% berat.", p: ["blend"], c: ["light-end"] }
  },

  /* ---------- Bagan alir lengkap (atas → bawah) ---------- */
  pfd: {
    orient: "TB", cols: [95, 280, 465, 650, 835, 1020], top: 34, rowH: 82, w: 168, h: 50, width: 1115, height: 906,
    nodes: [
      { id: "tbs", c: 2, r: 0, item: "tbs", label: "TBS (buah sawit)" },
      { id: "p1", c: 2, r: 1, kind: "proc", label: "Pabrik Kelapa Sawit", stage: "s1" },
      { id: "pome", c: 0, r: 2, item: "pome-oil", label: "POME oil / HAPOR" },
      { id: "cpo", c: 2, r: 2, item: "cpo", label: "CPO" },
      { id: "pk", c: 4, r: 2, item: "pk", label: "Inti sawit" },
      { id: "p2", c: 2, r: 3, kind: "proc", label: "Refinery (D·B·D)", stage: "s2" },
      { id: "aux1", c: 3, r: 3, item: "bleaching-earth", label: "Tanah pemucat + H₃PO₄" },
      { id: "p3", c: 4, r: 3, kind: "proc", label: "Kernel crushing", stage: "s1b" },
      { id: "sbe", c: 0, r: 4, item: "sbe", label: "SBE" },
      { id: "pfad", c: 1, r: 4, item: "pfad", label: "PFAD" },
      { id: "rbdpo", c: 2, r: 4, item: "rbdpo", label: "RBDPO" },
      { id: "olein", c: 3, r: 4, item: "olein", label: "Olein & stearin" },
      { id: "cpko", c: 4, r: 4, item: "cpko", label: "CPKO" },
      { id: "pke", c: 5, r: 4, item: "pke", label: "Bungkil (PKE)" },
      { id: "sbeoil", c: 0, r: 5, item: "sbe-oil", label: "Minyak SBE" },
      { id: "p4", c: 1, r: 5, kind: "proc", label: "Esterifikasi", stage: "s3" },
      { id: "p5", c: 2, r: 5, kind: "proc", label: "Transesterifikasi", stage: "s4", core: true },
      { id: "meoh", c: 3, r: 5, item: "methanol", label: "Metanol + katalis" },
      { id: "cf", c: 1, r: 6, item: "crude-fame", label: "FAME kasar" },
      { id: "gp", c: 3, r: 6, item: "glycerin-phase", label: "Fasa gliserin" },
      { id: "le", c: 0, r: 7, item: "light-end", label: "Light end" },
      { id: "p6", c: 1, r: 7, kind: "proc", label: "Pemurnian / distilasi", stage: "s5" },
      { id: "p7", c: 3, r: 7, kind: "proc", label: "Asidulasi + uap MeOH", stage: "s6" },
      { id: "hcl", c: 4, r: 7, item: "hcl", label: "Asam (HCl)" },
      { id: "he", c: 0, r: 8, item: "heavy-end", label: "Heavy end" },
      { id: "fame", c: 1, r: 8, item: "fame", label: "FAME B100" },
      { id: "mr", c: 2, r: 8, item: "methanol", label: "Metanol daur ulang ↺" },
      { id: "cg", c: 3, r: 8, item: "crude-glycerin", label: "Gliserin kasar" },
      { id: "fm", c: 4, r: 8, item: "fatty-matter", label: "Fatty matter" },
      { id: "solar", c: 0, r: 9, kind: "ext", label: "Solar (fosil)", hs: "2710.19" },
      { id: "p8", c: 1, r: 9, kind: "proc", label: "Pencampuran", stage: "s7" },
      { id: "p9", c: 3, r: 9, kind: "proc", label: "Distilasi gliserin", stage: "s6" },
      { id: "blend", c: 1, r: 10, item: "blend", label: "Biosolar B40/B50" },
      { id: "rg", c: 3, r: 10, item: "refined-glycerin", label: "Gliserin murni" },
      { id: "gpitch", c: 4, r: 10, item: "glycerin-pitch", label: "Glycerin pitch" }
    ],
    edges: [
      ["tbs", "p1"], ["p1", "pome"], ["p1", "cpo"], ["p1", "pk"], ["cpo", "p2"], ["aux1", "p2"], ["pk", "p3"],
      ["p2", "sbe"], ["p2", "pfad"], ["p2", "rbdpo"], ["rbdpo", "olein"], ["p3", "cpko"], ["p3", "pke"],
      ["sbe", "sbeoil"], ["pfad", "p4"], ["sbeoil", "p4"], ["p4", "p5"], ["rbdpo", "p5"], ["meoh", "p5"],
      ["p5", "cf"], ["p5", "gp"], ["cf", "p6"], ["gp", "p7"], ["p6", "le"], ["p6", "he"], ["p6", "fame"],
      ["hcl", "p7"], ["p7", "mr"], ["p7", "cg"], ["p7", "fm"], ["fame", "p8"], ["solar", "p8"], ["p8", "blend"],
      ["cg", "p9"], ["p9", "rg"], ["p9", "gpitch"]
    ]
  },

  /* ---------- Bagan asal-usul fatty matter (kiri → kanan) ---------- */
  fmd: {
    orient: "LR", cols: [92, 282, 472, 668, 878], top: 34, rowH: 72, w: 170, h: 50, width: 975, height: 376,
    nodes: [
      { id: "re", c: 0, r: 2, kind: "proc", label: "Reaktor transesterifikasi", stage: "s4", core: true },
      { id: "cf", c: 1, r: 1, item: "crude-fame", label: "FAME kasar" },
      { id: "gp", c: 1, r: 3, item: "glycerin-phase", label: "Fasa gliserin" },
      { id: "dist", c: 2, r: 1, kind: "proc", label: "Kolom distilasi", stage: "s5" },
      { id: "acid", c: 2, r: 3, kind: "proc", label: "Asidulasi (+ asam)", stage: "s6" },
      { id: "le", c: 3, r: 0, item: "light-end", label: "Light end" },
      { id: "df", c: 3, r: 1, item: "dfame", label: "Distilled FAME" },
      { id: "he", c: 3, r: 2, item: "heavy-end", label: "Heavy end" },
      { id: "fm", c: 3, r: 3, item: "fatty-matter", label: "Fatty matter" },
      { id: "cg", c: 3, r: 4, item: "crude-glycerin", label: "Gliserin kasar" },
      { id: "h1", c: 4, r: 0, kind: "hs", code: "3824.99.99", label: "3824.99.99 *", sub: "Permenperin: 1522.00.90" },
      { id: "h2", c: 4, r: 1, kind: "hs", code: "3826.00.21", label: "3826.00.21 / .22", sub: "biodiesel" },
      { id: "h3", c: 4, r: 2, kind: "hs", code: "1522.00.90", label: "1522.00.90 / 3824.99.99 *", sub: "Permenperin: 1522.00.90" },
      { id: "h4", c: 4, r: 3, kind: "hs", code: "3823.19.90", label: "3823.19.90 *", sub: "Permenperin: 1522.00.90" },
      { id: "h5", c: 4, r: 4, kind: "hs", code: "1520.00.10", label: "1520.00.10", sub: "gliserol kasar" }
    ],
    edges: [
      ["re", "cf"], ["re", "gp"], ["cf", "dist"], ["gp", "acid"], ["dist", "le"], ["dist", "df"], ["dist", "he"],
      ["acid", "fm"], ["acid", "cg"], ["le", "h1"], ["df", "h2"], ["he", "h3"], ["fm", "h4"], ["cg", "h5"]
    ]
  },

  /* ---------- Pohon keputusan HS (disederhanakan untuk edukasi) ---------- */
  dtree: {
    questions: [
      { id: "q1", q: "Apakah berupa ampas/bungkil PADAT sisa pengepresan biji atau inti?", hint: "Contoh: bungkil inti sawit (PKE).",
        yes: { code: "23.06", label: "Pos 23.06: bungkil & residu padat" } },
      { id: "q2", q: "Apakah biodiesel (metil ester spesifikasi bahan bakar), atau campurannya dengan solar yang minyak buminya < 70% berat?", hint: "Jika minyak bumi ≥ 70% berat → pos 27.10.",
        yes: { code: "38.26", label: "Pos 38.26: biodiesel" } },
      { id: "q3", q: "Apakah senyawa tunggal dengan kemurnian tinggi?", hint: "Metanol; gliserol ≥95%; asam lemak ≥90% (oleat ≥85%); alkohol lemak ≥90%: dihitung atas berat kering.",
        yes: { code: "29", label: "Bab 29–29.05 / 29.15 / 29.16" } },
      { id: "q4", q: "Apakah gliserol kasar, air gliserin, atau lindi gliserin?", hint: "Gliserin kasar ±80% dari pabrik biodiesel.",
        yes: { code: "15.20", label: "Pos 15.20: gliserol kasar" } },
      { id: "q5", q: "Apakah residu yang disebut tegas di Catatan Bab 15?", hint: "Soap-stock, oil foots & dregs, stearin pitch, glycerol pitch.",
        yes: { code: "15.22", label: "Pos 15.22: residu zat lemak" } },
      { id: "q6", q: "Apakah minyak yang dimodifikasi kimia?", hint: "Dihidrogenasi, diinteresterifikasi, dioksidasi/ditiup, dipolimerisasi.",
        yes: { code: "15.16", label: "Pos 15.16 / 15.18: minyak dimodifikasi" } }
    ],
    final: {
      id: "q7", q: "Bahan campuran: komponen apa yang DOMINAN menurut uji lab?", hint: "KUMHS 3(b) karakter utama; bila seimbang, 3(c) pos dengan nomor terakhir.",
      leaves: [
        { key: "tg", label: "Trigliserida (minyak)", code: "15.11", sub: "15.11 minyak sawit · 15.13 minyak inti sawit" },
        { key: "ffa", label: "Asam lemak bebas", code: "38.23", sub: "38.23 asam lemak industri / acid oil" },
        { key: "me", label: "Metil ester campuran (bukan BBM)", code: "38.24", sub: "3824.99.99" },
        { key: "res", label: "Residu / pengotor", code: "15.22", sub: "1522.00.90" }
      ]
    },
    paths: {
      pke: "q1", fame: "q2", dfame: "q2", blend: "q2", methanol: "q3", "refined-glycerin": "q3",
      "crude-glycerin": "q4", soapstock: "q5", "glycerin-pitch": "q5",
      cpo: "q7:tg", rbdpo: "q7:tg", olein: "q7:tg", stearin: "q7:tg", cpko: "q7:tg", "sbe-oil": "q7:tg",
      pfad: "q7:ffa", "acid-oil": "q7:ffa", "fatty-acid": "q7:ffa", "oleic-acid": "q7:ffa", "fatty-matter": "q7:ffa", "pome-oil": "q7:ffa",
      "light-end": "q7:me", "me-oleo": "q7:me", "heavy-end": "q7:res", sbe: "q7:res"
    }
  }
});
