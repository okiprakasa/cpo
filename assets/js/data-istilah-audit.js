/*
 * ISTILAH HASIL AUDIT (Desember 2026)
 * ------------------------------------------------------------
 * 1) Variasi kata untuk istilah yang sudah ada, supaya bentuk lain
 *    (singkatan, kata berimbuhan, contoh molekul) ikut bisa diketuk.
 * 2) Istilah baru yang muncul di teks atau di dalam kartu istilah
 *    tetapi belum punya penjelasan.
 */
(function () {
  const D = window.FAME_DATA;
  const byT = {};
  D.glos.forEach((g) => { byT[g.t] = g; });
  const more = (t, vs) => { const g = byT[t]; if (g) g.v = (g.v || []).concat(vs); };

  /* ---------- 1. variasi untuk istilah yang sudah ada ---------- */
  more("Trigliserida", ["TG", "POP", "POO", "POS", "SOS", "PPS", "PLP", "OOO", "triolein", "tristearin", "triasilgliserol"]);
  more("Digliserida & monogliserida", ["DG", "MG", "DAG", "MAG", "digliserida", "monogliserida", "dipalmitin", "monopalmitin", "diolein", "monoolein"]);
  more("Metil ester", ["ME"]);
  more("Angka asam & angka penyabunan", ["AV", "SV", "angka penyabunan", "bilangan penyabunan", "angka asam"]);
  more("B40 / B50", ["B28", "B29", "B30", "B35", "B-xx"]);
  more("Bilangan anisidin (AnV) & TOTOX", ["anisidin", "bilangan anisidin"]);
  more("Fosfatida", ["sefalin", "lesitin", "terhidrasi", "tak terhidrasi"]);
  more("Interesterifikasi", ["IE", "IE fat", "lemak IE"]);
  more("Jamur & mikotoksin", ["okratoksin", "zearalenon"]);
  more("Etoksilasi", ["dietoksilasi", "teretoksilasi"]);
  more("Antioksidan sintetis: TBHQ, BHA, BHT", ["butilhidrokuinon", "tersier-butilhidrokuinon"]);
  more("Flotasi", ["flotation", "DAF", "dissolved air flotation"]);
  more("Stripping uap", ["stripper"]);
  more("Sulfatasi & sulfonasi", ["disulfasi"]);
  more("Bleaching (pemucatan)", ["pemucat", "bleacher", "dipucatkan"]);
  more("Hydrotreating / hidrodeoksigenasi", ["hydrotreater"]);
  more("Alkohol lemak", ["heksadekanol", "oktadekanol"]);
  more("Kalor & nilai kalor", ["MJ", "MJ/kg", "megajoule"]);
  more("Asam dikarboksilat", ["asam sebasat", "sebasat"]);
  more("Biogas & biometana", ["bio-CNG", "CNG"]);
  more("Poliester & polikarbonat", ["polikondensasi"]);
  more("Oksidasi lemak", ["dioksidasi", "teroksidasi"]);
  more("Oksida, hidroksida, halida", ["trioksida", "pentaoksida", "sulfur trioksida"]);
  more("Karotenoid", ["provitamin A", "provitamin"]);
  more("Misel", ["CMC", "konsentrasi misel kritis"]);
  more("SNI", ["BSN", "Badan Standardisasi Nasional"]);
  more("RBD", ["DB", "minyak DB"]);
  more("AOCS & ASTM", ["ASTM D6751", "ASTM D7566", "D6751", "D7566"]);
  more("TBS", ["tandan", "janjang"]);
  more("Limbah B3", ["limbah B3", "B3"]);
  more("Aflatoksin", ["aflatoksin B1"]);
  more("Pitch", ["glycerol pitch", "glycerin pitch", "stearin pitch"]);
  more("Olefin ringan: etilena, propilena, butadiena", ["1-dekena", "dekena", "bio-olefin"]);
  more("Fat splitting", ["di-split", "split"]);
  more("Parafin", ["heksadekana", "pentadekana", "heptadekana", "oktadekana"]);
  more("Epoksi", ["epoksidasi", "minyak terepoksidasi", "ESBO", "epoksistearat", "metil epoksistearat", "asam performat", "asam perasetat", "performat", "perasetat"]);
  more("Jenis surfaktan: anionik, kationik, nonionik", ["non-ionik", "amfoterik", "alkanolamida", "dietanolamida"]);
  more("Viskositas", ["kinematik"]);
  more("Kolom distilasi & rektifikasi", ["fraksionasi", "difraksionasi", "distilasi fraksionasi"]);

  /* ---------- 2. istilah baru ---------- */
  D.glos.push(
    { t: "Kode rantai karbon (C16, C18:1)", a: "Notasi Cn:d", c: "kimia",
      v: ["C4", "C6", "C8", "C9", "C10", "C12", "C14", "C15", "C16", "C18", "C20", "C22", "C24", "C12:0", "C14:0", "C16:0", "C16:1", "C18:0", "C18:1", "C18:2", "C18:3", "C20:0", "C22:1"],
      d: "Cara singkat menulis panjang rantai. Angka setelah C adalah jumlah atom karbon; angka setelah titik dua adalah jumlah ikatan rangkap C=C. C16:0 berarti 16 karbon tanpa ikatan rangkap (asam palmitat), C18:1 berarti 18 karbon dengan satu ikatan rangkap (asam oleat). Rentang seperti C8–C22 berarti rantai 8 sampai 22 karbon.",
      x: "Dari kode ini rumus kimianya bisa dihitung: asam lemak CₙH₂ₙ₋₂dO₂, jadi C18:1 = C₁₈H₃₄O₂. Lihat bagian Pola rumus di bab Kimia minyak & lemak." },
    { t: "Katalis NiMo & CoMo", c: "kimia", v: ["NiMo", "CoMo", "NiMo/CoMo"],
      d: "Katalis padat dari campuran nikel–molibdenum (NiMo) atau kobalt–molibdenum (CoMo) di atas penyangga alumina. Dipakai di kilang untuk hydrotreating: membuang oksigen, belerang, dan nitrogen sambil menjenuhkan ikatan rangkap dengan hidrogen. Pada HVO, katalis inilah yang mengubah trigliserida menjadi alkana." },
    { t: "Kelat (pengkelat)", a: "chelating agent", c: "kimia", v: ["kelat", "pengkelat", "mengkelat", "chelating agent"],
      d: "Zat yang 'menjepit' ion logam seperti besi dan tembaga sehingga logam itu tidak bisa lagi mempercepat oksidasi. Dalam pemurnian minyak, asam fosfat dan asam sitrat berperan sebagai pengkelat. Kata kelat berasal dari bahasa Yunani untuk capit kepiting." },
    { t: "Anhidrida", c: "kimia", v: ["anhidrida", "anhidrida asam"],
      d: "Senyawa yang terbentuk bila dua molekul asam (atau dua gugus asam dalam satu molekul) melepas satu molekul air dan menyatu. Lebih reaktif daripada asamnya, sehingga dipakai sebagai bahan antara di industri kimia. Dalam BTKI, anhidrida sering disebut bersama asamnya dalam satu pos." },
    { t: "Sterol glukosida", c: "kimia", v: ["glukosida", "sterol glukosida", "steril glukosida"],
      d: "Fitosterol yang terikat pada satu molekul gula glukosa. Terbawa sedikit di minyak dan biodiesel; karena sukar larut, ia bisa mengendap sebagai kabut atau endapan halus yang menyumbat filter mesin pada suhu dingin. Karena itu ikut terbuang di heavy end saat biodiesel didistilasi." },
    { t: "Terpena", c: "kimia", v: ["terpena", "terpen", "terpenoid"],
      d: "Golongan senyawa aroma alami yang tersusun dari unit isoprena (5 karbon). Isi utama minyak atsiri (misalnya limonena pada kulit jeruk). Berbeda sama sekali dari minyak dan lemak, karena tidak berupa trigliserida." },
    { t: "Asam akrilat", c: "kimia", v: ["akrilat", "asam akrilat"],
      d: "Asam organik kecil (C₃H₄O₂) dengan satu ikatan rangkap, bahan baku plastik akrilik, cat, dan bahan penyerap air pada popok. Bisa dibuat dari gliserol melalui akrolein, sehingga menjadi salah satu jalan memanfaatkan gliserin sisa biodiesel." },
    { t: "Serat sawit", a: "fibre · serat mesokarp", c: "bahan", once: true, v: ["serat", "serat mesokarp", "serat buah", "fibre", "fiber"],
      d: "Serabut dari daging buah sawit yang tersisa setelah minyaknya dipres, sekitar 12–13% berat TBS. Di PKS, serat dipisahkan dari biji dengan hembusan udara lalu dibakar di boiler sebagai bahan bakar utama pabrik. Sisanya bisa dijadikan pelet, papan serat, atau kompos.",
      x: "Nilai kalor ±17 MJ/kg. HS: bila diperdagangkan sebagai bahan nabati mentah, situs ini memakai ex 1404.90.99 (lihat produk Serat buah & pelepah); setelah dipadatkan menjadi pelet, kodenya mengikuti produk pelet." },
    { t: "ASI", a: "air susu ibu", c: "bahan", v: ["ASI", "air susu ibu"],
      d: "Air susu ibu. Lemaknya unik: asam palmitat banyak terikat di posisi tengah (sn-2) gliserol, berbeda dari minyak nabati biasa. Lemak OPO untuk susu formula bayi dibuat dari stearin sawit supaya susunannya meniru lemak ASI." },
    { t: "PBB", a: "Perserikatan Bangsa-Bangsa", c: "hs", v: ["PBB", "Perserikatan Bangsa-Bangsa"],
      d: "Organisasi antarnegara sedunia (United Nations). Beberapa badannya terkait isi situs ini: WHO untuk kesehatan, FAO untuk pangan dan pertanian, dan Codex Alimentarius untuk standar pangan." },
    { t: "Builder deterjen", c: "bahan", v: ["builder", "builder deterjen"],
      d: "Bahan pendamping surfaktan di deterjen yang mengikat ion kalsium dan magnesium penyebab air sadah, sehingga surfaktan bekerja lebih baik. Contohnya fosfat (STPP), zeolit, dan soda abu." },
    { t: "Polimer & plastik: PE, PP, PVC, PET", c: "bahan",
      v: ["polietilena", "polipropilena", "PVC", "PET", "PE"],
      d: "Plastik adalah polimer, yaitu molekul sangat panjang yang tersusun dari ribuan unit kecil yang sama. PE (polietilena) untuk kantong dan botol susu, PP (polipropilena) untuk wadah makanan, PVC (polivinil klorida) untuk pipa dan kabel, PET (polietilena tereftalat) untuk botol minum. Hampir semuanya dibuat dari minyak bumi, tetapi bahan aditifnya bisa dari sawit, misalnya plastisizer dari minyak terepoksidasi dan pelicin dari amida asam lemak.",
      x: "HS: plastik dalam bentuk primer di Bab 39 (PE 39.01, PP 39.02, PVC 39.04, PET 39.07)." },
    { t: "Bentuk primer (Bab 39)", c: "hs", v: ["bentuk primer"],
      d: "Istilah HS untuk plastik dan polimer yang belum dibentuk menjadi barang: cairan, pasta, bubuk, butiran, serpih, atau gumpalan. Polimer dalam bentuk primer masuk pos 39.01 sampai 39.14; setelah dibentuk menjadi lembaran, pipa, atau barang jadi, kodenya pindah ke pos lain di Bab 39." },
    { t: "Cake breaker conveyor", a: "pemecah ampas", c: "proses", v: ["cake breaker conveyor", "cake breaker", "conveyor"],
      d: "Ulir berputar di stasiun inti PKS yang memecah gumpalan ampas pres (campuran serat dan biji) sambil mengantarnya ke pemisah serat. Sambil berjalan, ampas juga sedikit mengering sehingga serat lebih mudah dihembus terpisah dari biji. Conveyor berarti alat pengangkut berjalan." },
    { t: "Pneumatik", c: "proses", v: ["pneumatik", "pneumatic"],
      d: "Bekerja dengan tekanan atau hembusan udara. Di PKS, pemisah serat memakai kolom hembusan udara: serat yang ringan terbawa ke atas, biji yang berat jatuh ke bawah." },
    { t: "Kogenerasi", a: "cogeneration · CHP", c: "energi", v: ["kogenerasi", "cogeneration", "CHP"],
      d: "Menghasilkan listrik dan panas sekaligus dari satu sumber bahan bakar. Di PKS, uap dari boiler (berbahan bakar serat dan cangkang) memutar turbin untuk listrik, lalu uap keluaran turbin yang masih panas dipakai merebus TBS. Efisiensinya jauh lebih tinggi daripada membangkitkan listrik saja." },
    { t: "FCC", a: "Fluid Catalytic Cracking", c: "energi", v: ["FCC"],
      d: "Unit di kilang minyak bumi yang memecah (merengkah) molekul minyak berat menjadi bensin dan gas memakai katalis bubuk panas yang dialirkan seperti cairan. Minyak nabati bisa ikut diumpankan sedikit (co-processing) sehingga sebagian bensin yang keluar berasal dari bahan terbarukan." },
    { t: "BBM", a: "Bahan Bakar Minyak", c: "energi", v: ["BBM"],
      d: "Sebutan umum di Indonesia untuk bahan bakar cair dari minyak bumi: bensin, solar, minyak tanah, avtur. Biodiesel dicampurkan ke solar oleh badan usaha BBM sebelum dijual." },
    { t: "LPG", a: "Liquefied Petroleum Gas", c: "energi", v: ["LPG", "elpiji"],
      d: "Gas propana dan butana yang dicairkan dengan tekanan, dijual dalam tabung untuk memasak. Propana sampingan pabrik HVO bisa dijual sebagai biopropana, yaitu LPG nabati." },
    { t: "Gas rumah kaca (GRK)", a: "greenhouse gas", c: "lingkungan", v: ["GRK", "gas rumah kaca", "emisi GRK"],
      d: "Gas di atmosfer yang menahan panas bumi sehingga suhu global naik: karbon dioksida (CO₂), metana (CH₄), dan dinitrogen oksida (N₂O). Kolam POME terbuka melepas banyak metana, yang daya pemanasnya puluhan kali CO₂; menangkapnya menjadi biogas mengurangi emisi GRK pabrik." },
    { t: "RED (Renewable Energy Directive)", a: "RED II · RED III", c: "lingkungan", v: ["RED", "RED II", "RED III", "Renewable Energy Directive"],
      d: "Aturan energi terbarukan Uni Eropa. Menentukan bahan bakar nabati mana yang dihitung untuk target energi terbarukan, membatasi bahan yang berisiko tinggi memicu alih fungsi lahan, dan memberi nilai lebih untuk bahan dari limbah dan residu seperti UCO dan POME oil." },
    { t: "Uni Eropa (UE / EU)", a: "European Union", c: "hs", v: ["UE", "EU", "Uni Eropa", "European Union"],
      d: "Gabungan 27 negara Eropa dengan pasar tunggal dan aturan bersama, termasuk aturan pangan, energi, dan bebas deforestasi (EUDR). Salah satu tujuan ekspor sawit Indonesia, dan aturannya sering menjadi acuan pasar lain." },
    { t: "WCO", a: "World Customs Organization", c: "hs", v: ["WCO", "World Customs Organization", "Organisasi Kepabeanan Dunia"],
      d: "Organisasi Kepabeanan Dunia yang menyusun dan memelihara Sistem Harmonisasi (HS). WCO menetapkan 6 digit pertama kode HS yang sama di seluruh negara anggota, beserta Catatan Penjelasan, dan memperbaruinya kira-kira setiap lima tahun (versi terakhir HS 2022)." },
    { t: "ASEAN", a: "Perhimpunan Bangsa-Bangsa Asia Tenggara", c: "hs", v: ["ASEAN"],
      d: "Perhimpunan sepuluh negara Asia Tenggara, termasuk Indonesia. Untuk kepabeanan, ASEAN menyusun AHTN, yaitu perincian kode HS sampai 8 digit yang dipakai bersama negara anggota." },
    { t: "Kementerian ESDM", a: "Energi dan Sumber Daya Mineral", c: "hs", v: ["ESDM", "Kementerian ESDM"],
      d: "Kementerian yang mengurus energi dan pertambangan. Menetapkan program mandatori biodiesel (B40, B50), alokasi volume biodiesel, dan harga indeks pasarnya melalui Ditjen EBTKE." },
    { t: "WHO", a: "World Health Organization", c: "hs", v: ["WHO", "Organisasi Kesehatan Dunia"],
      d: "Organisasi Kesehatan Dunia di bawah PBB. Menerbitkan rekomendasi kesehatan pangan, misalnya ajakan menghapus lemak trans industri dari pangan." },
    { t: "USDA FAS GAIN", c: "hs", v: ["USDA", "FAS", "GAIN", "USDA FAS GAIN"],
      d: "Laporan rutin dari Departemen Pertanian Amerika Serikat (USDA), dibuat oleh atase pertaniannya (Foreign Agricultural Service, FAS) di tiap negara dan diterbitkan lewat sistem GAIN. Laporan 'Oilseeds Annual' untuk Indonesia sering dipakai sebagai rujukan data produksi, konsumsi, dan ekspor sawit." },
    { t: "NMR", a: "Nuclear Magnetic Resonance", c: "mutu", v: ["NMR", "pNMR"],
      d: "Alat ukur yang memakai medan magnet kuat untuk 'mendengar' atom hidrogen. Pada lemak, NMR denyut (pulsed NMR) membedakan hidrogen di bagian padat dan cair, sehingga persentase lemak padat (SFC) bisa diukur cepat pada berbagai suhu." },
    { t: "Spektrofotometri UV-Vis", c: "mutu", v: ["UV-Vis", "UV", "spektrofotometer", "absorbansi"],
      d: "Cara mengukur kadar zat dari seberapa banyak cahaya ultraungu (UV) dan cahaya tampak (Vis) yang diserapnya pada panjang gelombang tertentu. Pada CPO, serapan di 446 nm menunjukkan karoten dan serapan di 269 nm menunjukkan hasil oksidasi; perbandingan keduanya adalah DOBI." },
    { t: "Warna balik (colour reversion)", c: "mutu", v: ["colour reversion", "color reversion", "reversion", "warna balik"],
      d: "Minyak yang sudah pucat setelah dimurnikan perlahan menguning atau menggelap lagi selama disimpan. Penyebabnya senyawa hasil oksidasi dan sisa logam yang tidak terbuang tuntas di refinery. CPO dengan DOBI rendah lebih rawan mengalaminya." },
    { t: "Refining factor", c: "mutu", v: ["refining factor"],
      d: "Perbandingan antara kehilangan minyak saat pemurnian dan kadar ALB awalnya. Pada rafinasi kimia, sebagian minyak netral ikut tersabunkan atau terbawa soapstock, sehingga yang hilang lebih banyak daripada ALB-nya saja; faktor 1,5 berarti tiap 1% ALB menghilangkan ±1,5% minyak." },
    { t: "Minyak & lemak dalam limbah (oil & grease)", c: "mutu", v: ["oil & grease", "oil and grease", "minyak & lemak (oil & grease)"],
      d: "Parameter limbah cair yang mengukur semua zat yang bisa diekstrak pelarut: minyak, lemak, dan lilin. Pada POME, angkanya menunjukkan berapa banyak minyak yang lolos ke limbah dan masih bisa dikutip, sekaligus beban yang harus diolah di kolam." },
    { t: "Koenzim Q10", a: "ubikuinon", c: "bahan", v: ["Q10", "koenzim Q10", "CoQ10", "ubikuinon"],
      d: "Senyawa larut lemak yang membantu sel menghasilkan energi dan berperan sebagai antioksidan. Terdapat sedikit di minyak sawit mentah dan dijual sebagai suplemen. Termasuk kelompok fitonutrien, bersama karoten dan vitamin E." },
    { t: "Minyak laurik", c: "bahan", v: ["laurik", "minyak laurik", "non-laurik"],
      d: "Minyak yang kaya asam laurat (C12:0), yaitu minyak inti sawit dan minyak kelapa. Rantainya pendek dan jenuh, sehingga keras tetapi meleleh tajam di bawah suhu tubuh, cocok untuk cokelat batangan murah dan krimer, serta menjadi bahan utama sabun yang berbusa banyak. Minyak sawit dari daging buah disebut non-laurik." },
    { t: "Klaster (di situs ini)", c: "bahan", once: true, v: ["klaster", "klasternya"],
      d: "Kelompok produk sawit yang dibuat dengan jenis proses yang mirip dan masuk ke pasar yang mirip. Situs ini membagi ±170 produk ke dalam 9 klaster: kebun & PKS, pemurnian & fraksinasi, inti sawit, pangan & lemak khusus, oleokimia dasar, oleokimia turunan, energi, fitonutrien, serta biomassa & limbah padat. Lihat bab Pohon industri & proses." },
    { t: "SME, RME, CME", a: "metil ester menurut bahan bakunya", c: "energi", v: ["SME", "RME", "CME", "PME"],
      d: "Singkatan biodiesel menurut minyak asalnya: SME dari kedelai (soybean), RME dari rapeseed, CME dari kelapa (coconut), PME dari sawit (palm). Kimianya sama-sama metil ester asam lemak, sehingga kodenya sama di 38.26; bedanya pada komposisi asam lemak, yang memengaruhi titik keruh dan stabilitas." }
  );

  /* ---------- 3. audit lanjutan (garam, titrasi, dst.) ---------- */
  const byV = (v) => D.glos.find((g) => g.t.toLowerCase() === v.toLowerCase() || (g.v || []).some((x) => String(x).toLowerCase() === v.toLowerCase()));
  const moreBy = (v, vs) => { const g = byV(v); if (g) g.v = (g.v || []).concat(vs); };
  more("Asam, basa & pH", ["asam", "bersifat asam", "basa", "alkali", "basa kuat", "asam kuat", "asam lemah"]);
  more("Asam lemak jenuh, tak jenuh tunggal, tak jenuh ganda", ["jenuh", "tak jenuh", "tidak jenuh", "kejenuhan", "dijenuhkan"]);
  more("Ikatan rangkap cis dan trans", ["cis", "isomer trans", "bentuk cis", "bentuk trans"]);
  more("Polimorfisme kristal lemak", ["polimorf", "bentuk kristal"]);
  more("Pelarut & ekstraksi pelarut", ["ekstraksi", "diekstraksi", "mengekstraksi"]);
  more("Sludge & decanter", ["dekanter"]);
  more("Residu vs limbah vs produk samping", ["residu", "limbah", "limbah cair", "limbah padat"]);
  more("Tekanan atmosfer & vakum", ["tekanan", "bertekanan", "tekanan tinggi"]);
  more("Boiler (ketel uap)", ["uap", "uap air", "uap bertekanan"]);
  more("Natrium & kalium", ["kalium", "K₂O", "K2O", "natrium sulfat", "Na₂SO₄"]);
  more("Permenperin 32/2024", ["Permenperin", "Permenperin No. 32 Tahun 2024"]);
  more("KUMHS", ["KUMHS 1", "KUMHS 2", "KUMHS 4", "KUMHS 6"]);
  moreBy("farmakope", ["farmasi", "mutu farmasi"]);
  moreBy("APHA", ["Klett", "skala Klett"]);
  D.glos.push(
    { t: "Garam (kimia)", c: "kimia", v: ["garam", "garam dapur", "NaCl", "natrium klorida", "garam logam", "garam katalis", "di-garam"],
      d: "Senyawa yang terbentuk ketika asam bereaksi dengan basa; airnya ikut terbentuk sebagai hasil samping. Garam dapur (NaCl) hanyalah satu contoh. Sabun pun secara kimia adalah garam, yaitu garam natrium atau kalium dari asam lemak. Di industri sawit, garam muncul sebagai sisa katalis yang dinetralkan (NaCl atau natrium sulfat di gliserin kasar), sebagai penyebab kadar abu, dan sebagai bahan pengatur kekerasan sabun.",
      x: "NaOH + HCl → NaCl + H₂O. Gliserin kasar biodiesel berisi ±4–7% garam (dihitung sebagai abu)." },
    { t: "Titrasi", c: "mutu", v: ["titrasi", "dititrasi", "titran", "titrasi asam-basa"],
      d: "Cara mengukur kadar zat dengan meneteskan larutan yang kadarnya sudah diketahui sampai reaksi tepat habis, ditandai perubahan warna indikator atau perubahan listrik. Murah dan cepat, karena itu dipakai untuk ALB, angka asam, angka penyabunan, angka yodium, dan kadar air (Karl Fischer).",
      x: "ALB: minyak dilarutkan dalam alkohol, ditetesi NaOH 0,1 N sampai fenolftalein berwarna merah muda." },
    { t: "Karl Fischer", a: "titrasi kadar air", c: "mutu", v: ["Karl Fischer", "KF", "titrasi Karl Fischer"],
      d: "Titrasi khusus air: pereaksi yodium-sulfur hanya bereaksi dengan molekul air, sehingga kadar air sampai tingkat ppm bisa diukur. Dipakai untuk biodiesel, minyak dimurnikan, dan gliserin, yang batas airnya terlalu kecil untuk diukur dengan cara dikeringkan." },
    { t: "Mikroba", c: "lingkungan", v: ["mikroba", "mikroorganisme", "bakteri", "mikrobial"],
      d: "Makhluk hidup renik: bakteri, ragi, dan jamur. Di industri sawit perannya dua arah. Mikroba yang merugikan tumbuh di air dasar tangki biodiesel dan membentuk lendir penyumbat filter. Mikroba yang menguntungkan dipakai untuk mengolah POME menjadi biogas, membuat kompos, dan memfermentasi gula menjadi etanol." },
    { t: "Gasifikasi", c: "proses", v: ["gasifikasi", "gasifier", "syngas", "gas sintesis"],
      d: "Pemanasan biomassa (cangkang, tandan kosong) pada suhu tinggi dengan oksigen terbatas sehingga berubah menjadi gas mudah terbakar (syngas: karbon monoksida dan hidrogen). Berbeda dengan pembakaran yang memakai oksigen berlebih, dan dengan pirolisis yang tanpa oksigen." },
    { t: "SOx & NOx", c: "lingkungan", v: ["SOx", "NOx", "sulfur oksida", "nitrogen oksida"],
      d: "Gas pencemar dari pembakaran. SOx berasal dari sulfur dalam bahan bakar dan memicu hujan asam; NOx terbentuk dari nitrogen udara pada suhu nyala tinggi. Biodiesel dan HVO hampir bebas sulfur sehingga SOx-nya sangat rendah." },
    { t: "EN 14112 (metode Rancimat)", c: "mutu", v: ["EN 14112", "EN 15751"],
      d: "Standar Eropa untuk mengukur stabilitas oksidasi biodiesel dengan alat Rancimat: sampel dipanaskan ±110 °C sambil dialiri udara, lalu dicatat waktu sampai uap asam hasil oksidasi melonjak. EN 15751 adalah versinya untuk campuran biodiesel-solar. SNI biodiesel memakai cara yang sama." },
    { t: "Karsinogen", c: "lingkungan", v: ["karsinogen", "karsinogenik", "dicurigai karsinogen", "pemicu kanker"],
      d: "Zat yang dapat memicu kanker. Badan riset kanker WHO (IARC) mengelompokkannya menurut kekuatan bukti: pasti (grup 1), kemungkinan besar (2A), mungkin (2B). Contoh yang dibahas di situs ini: aflatoksin, glisidol dari glisidil ester, 1,4-dioksan, dan formaldehida." },
    { t: "Iritan", c: "lingkungan", v: ["iritan", "iritasi"],
      d: "Zat yang menimbulkan rasa perih, gatal, atau kemerahan saat mengenai kulit, mata, atau saluran napas, tanpa merusak jaringan secara permanen. Sisa alkali bebas di sabun dan uap formaldehida dari papan adalah contohnya." },
    { t: "Ruminansia & monogastrik", c: "bahan", v: ["ruminansia", "monogastrik", "hewan ruminansia", "rumen", "memamah biak"],
      d: "Ruminansia (sapi, kambing, domba) memiliki lambung bertingkat dengan rumen berisi mikroba yang mampu mencerna serat. Monogastrik (ayam, babi, ikan) berlambung tunggal dan sulit mencerna serat. Karena itu bungkil inti sawit yang berserat tinggi lebih banyak dipakai untuk ruminansia, dan lemak bypass dibuat agar tidak dicerna di rumen." },
    { t: "Pakan ternak", c: "bahan", v: ["pakan", "pakan ternak", "ternak", "unggas", "ransum"],
      d: "Makanan hewan peliharaan produksi (sapi, ayam, ikan). Produk sawit yang masuk pakan antara lain bungkil inti sawit (protein dan serat), PFAD dan lemak bypass (sumber energi), serta gliserin dalam jumlah terbatas. Mutunya diatur SNI pakan dan dibatasi kadar aflatoksinnya." },
    { t: "Winnowing", a: "penampian", c: "proses", v: ["winnowing", "penampian", "kolom penampi"],
      d: "Pemisahan dengan hembusan udara: pecahan cangkang yang ringan dan pipih terbang, inti yang lebih berat jatuh. Di PKS dipakai setelah biji dipecah di ripple mill, sebelum pemisahan basah dengan hidrosiklon atau clay bath." },
    { t: "Clay bath", a: "bak lumpur", c: "proses", v: ["clay bath", "bak lumpur", "kolam lumpur"],
      d: "Bak berisi larutan tanah liat (kaolin) yang berat jenisnya diatur di antara berat jenis inti dan cangkang. Inti mengapung, cangkang tenggelam. Cara lama tetapi masih dipakai di sebagian PKS sebagai alternatif hidrosiklon." },
    { t: "Terminal BBM", a: "TBBM", c: "energi", v: ["terminal BBM", "TBBM", "depo BBM"],
      d: "Fasilitas penimbunan dan penyaluran BBM milik badan usaha BBM. Di sinilah biodiesel B100 dari pabrik dicampur dengan solar menjadi B40 sebelum dikirim ke SPBU dan pelanggan industri." },
    { t: "Penetapan klasifikasi sebelum ekspor/impor", a: "advance ruling", c: "hs", v: ["advance ruling", "penetapan klasifikasi", "PKBSI", "penetapan klasifikasi barang"],
      d: "Layanan DJBC yang memberikan keputusan resmi kode HS suatu barang sebelum barang itu diimpor atau diekspor. Pemohon menyerahkan uraian, spesifikasi, dan bila perlu contoh barang. Keputusannya mengikat untuk barang yang sama, sehingga mengurangi risiko sengketa klasifikasi." },
    { t: "Daya hantar listrik", a: "konduktivitas", c: "mutu", v: ["daya hantar listrik", "konduktivitas", "konduktometri"],
      d: "Kemampuan larutan menghantarkan listrik, naik bila ada ion (asam, garam) di dalamnya. Pada uji Rancimat, asam hasil oksidasi biodiesel ditangkap air; begitu daya hantar air melonjak, berarti bahan mulai rusak cepat." },
    { t: "Miliekuivalen (meq)", c: "mutu", v: ["miliekuivalen", "meq", "meq O₂/kg", "mEq"],
      d: "Satuan jumlah zat yang dihitung menurut daya reaksinya, bukan beratnya. Bilangan peroksida dinyatakan dalam miliekuivalen oksigen aktif per kg minyak; minyak goreng segar umumnya di bawah 10 meq/kg, SNI minyak goreng sawit membatasi lebih rendah lagi." },
    { t: "Panjang gelombang", a: "nm", c: "mutu", v: ["panjang gelombang", "nanometer", "nm"],
      d: "Jarak antarpuncak gelombang cahaya, dinyatakan dalam nanometer (nm). Setiap zat menyerap cahaya pada panjang gelombang tertentu, jadi alat spektrofotometer bisa mengukur kadarnya: karoten menyerap kuat di ±446 nm (jingga), hasil oksidasi minyak di ±233 dan 269 nm (ultraungu)." },
    { t: "Mikron (µm)", c: "mutu", v: ["mikron", "mikrometer", "µm"],
      d: "Seperseribu milimeter. Butiran di atas ±25 µm terasa berpasir di lidah, sehingga cokelat dan krimer digiling lebih halus dari itu. Filter bahan bakar umumnya menahan partikel beberapa mikron." },
    { t: "Bilangan kappa", c: "mutu", v: ["bilangan kappa", "kappa number"],
      d: "Ukuran sisa lignin di dalam pulp, dihitung dari banyaknya kalium permanganat yang dihabiskan. Makin rendah, makin sedikit lignin, makin mudah pulp diputihkan." },
    { t: "Rasio C/N", c: "lingkungan", v: ["rasio C/N", "C/N", "rasio karbon-nitrogen"],
      d: "Perbandingan karbon terhadap nitrogen dalam bahan organik. Tandan kosong segar sangat tinggi (±45–60); setelah dikomposkan turun ke ±15–20. Kompos dengan C/N terlalu tinggi masih 'merebut' nitrogen tanah dari tanaman." },
    { t: "Abu (kadar abu)", c: "mutu", v: ["abu", "kadar abu", "sisa pijar", "berabu"],
      d: "Sisa mineral yang tertinggal setelah bahan dibakar habis pada suhu tinggi. Pada gliserin, abu menunjukkan sisa garam katalis; pada bahan bakar biomassa, abu tinggi menurunkan nilai kalor dan membentuk kerak di boiler; abu tandan sendiri kaya kalium dan bisa menjadi pupuk." },
    { t: "Emisi", c: "lingkungan", v: ["emisi", "gas buang", "beremisi"],
      d: "Zat yang dilepas ke udara dari pembakaran atau proses: CO₂, metana, SOx, NOx, partikel, dan formaldehida. Dihitung untuk izin lingkungan dan untuk jejak gas rumah kaca produk, misalnya dalam sertifikasi keberlanjutan biodiesel." },
    { t: "1,4-dioksan", c: "kimia", v: ["dioksan", "1,4-dioksan", "1,4-dioxane"],
      d: "Hasil samping yang terbentuk sedikit saat etilena oksida ditambahkan pada pembuatan SLES dan etoksilat. Dicurigai karsinogen, sehingga kadarnya dibatasi ketat pada sampo dan kosmetik dan dihilangkan dengan stripping vakum." },
    { t: "Pulp", c: "bahan", v: ["pulp", "bubur kertas", "pulp kertas"],
      d: "Serat selulosa yang sudah dipisahkan dari lignin, bahan baku kertas, karton, dan turunan selulosa. Tandan kosong sawit bisa dijadikan pulp walaupun seratnya lebih pendek daripada serat kayu. Pulp masuk Bab 47." },
    { t: "Pupuk", c: "lingkungan", v: ["pupuk", "pupuk organik", "pupuk kalium", "pemupukan"],
      d: "Bahan yang menambah unsur hara tanah. Kebun sawit memakai banyak pupuk nitrogen, fosfor, dan kalium. Tandan kosong, kompos, abu tandan, dan lumpur POME dikembalikan ke kebun untuk mengurangi pupuk kimia." },
    { t: "Produk antara", c: "bahan", v: ["produk antara", "bahan antara", "intermediate"],
      d: "Bahan yang terbentuk di tengah proses dan langsung diolah lagi, biasanya tidak dijual, misalnya FAME kasar sebelum dimurnikan atau fasa gliserin sebelum diasamkan. Di situs ini dipakai sebagai salah satu kategori produk; kode HS-nya tetap ditentukan bila ternyata diperdagangkan." },
    { t: "Bahan penolong", c: "bahan", v: ["bahan penolong", "bahan pembantu", "bahan kimia penolong"],
      d: "Bahan yang dipakai dalam proses tetapi bukan bahan baku utama dan sebagian besar tidak ikut menjadi produk: metanol, katalis, asam fosfat, tanah pemucat, soda kaustik, hidrogen. Di situs ini menjadi satu kategori tersendiri karena kode HS-nya di luar Bab 15." },
    { t: "Curah vs kemasan", c: "hs", v: ["curah", "dalam kemasan", "kemasan", "minyak goreng curah", "bulk"],
      d: "Curah berarti dijual tanpa kemasan eceran (di tangki, drum, atau flexibag). Pembedaan ini berpengaruh di pos tarif: olein sawit dimurnikan dalam kemasan berat bersih ≤ 25 kg masuk 1511.90.36, yang lebih besar masuk baris lain. Kebijakan dalam negeri, misalnya harga eceran minyak goreng, juga membedakan keduanya." },
    { t: "Injektor", c: "energi", v: ["injektor", "nosel injektor", "penyemprot bahan bakar"],
      d: "Bagian mesin diesel yang menyemprotkan bahan bakar bertekanan tinggi menjadi kabut halus ke ruang bakar. Lubangnya sangat kecil, sehingga kekentalan, endapan, dan air dalam biodiesel sangat menentukan umur injektor." },
    { t: "Brix", c: "mutu", v: ["Brix", "°Brix", "derajat Brix"],
      d: "Ukuran kadar padatan terlarut (terutama gula) dalam larutan: 1 °Brix ≈ 1 gram padatan per 100 gram larutan. Diukur dengan refraktometer. Lampiran Permenperin 32/2024 memakainya untuk glukosa, xilosa, dan lignin pekat dari biomassa sawit." }
  );
})();
