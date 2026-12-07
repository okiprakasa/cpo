/*
 * DATA BAB BARU: Pabrik Kelapa Sawit (PKS), produk samping & minyak residu
 * ------------------------------------------------------------
 * Sumber utama:
 *  - Hasanudin, U. (2026). Identifikasi By-product dalam Klasifikasi Produk Turunan Kelapa Sawit.
 *    Materi pelatihan karakterisasi produk sawit & kakao, Surabaya 4–6 Agustus 2026.
 *  - Hong Wai Onn. A Chemical Engineer in the Palm Oil Milling Industry (Bab 5, 10, 26, 30).
 *  - Lai, Tan & Akoh (eds.), Palm Oil (AOCS Press, 2012); Corley & Tinker, The Oil Palm.
 * Angka = nilai khas/kira-kira; tiap pabrik berbeda.
 */
(function () {
  const D = window.FAME_DATA;

  /* ---------- stasiun PKS (urut proses) ---------- */
  D.pks = {
    stations: [
      { id: "terima", name: "Penerimaan & sortasi TBS", glyph: "⚖️",
        what: "TBS ditimbang lalu disortir menurut kematangan. Buah mentah sedikit minyaknya; buah busuk atau yang lama menunggu sudah mulai rusak (ALB naik).",
        cond: ["Ideal diolah < 24 jam setelah panen"],
        out: [["brondolan", "Brondolan (buah lepas) ikut dikumpulkan"]] },
      { id: "rebus", name: "Sterilisasi (perebusan)", glyph: "♨️",
        what: "TBS dimasukkan ke bejana bertekanan dan dipanaskan dengan uap.",
        cond: ["135–150 °C (umumnya ±143 °C)", "2,5–3 bar", "±90 menit"],
        why: ["Buah menjadi lunak dan mudah rontok", "Enzim lipase dimatikan → ALB berhenti naik", "Lendir/getah terpisah", "Biji 'dikondisikan' agar inti tidak pecah saat diproses"],
        side: "Efek samping suhu & tekanan tinggi: sebagian minyak mencair dan terbawa ke air kondensat (cikal-bakal POME oil) dan ke tandan kosong (EFB oil); sebagian β-karoten rusak sehingga kadarnya turun.",
        out: [["kondensat", "Air kondensat rebusan → bagian dari POME"]] },
      { id: "rontok", name: "Perontokan (thresher)", glyph: "🥁",
        what: "Drum berputar mengangkat dan menjatuhkan tandan berulang-ulang; buah yang lepas jatuh melewati kisi, tandannya keluar.",
        out: [["efb", "Tandan kosong (tankos) 20–23% TBS"]] },
      { id: "press", name: "Pelumatan & pengempaan", glyph: "🗜️",
        what: "Buah dipanaskan dan diaduk di digester agar daging buah lepas dari biji dan sel minyak pecah, lalu diperas dengan screw press.",
        cond: ["Digester 85–95 °C", "Screw press ±50 kg/cm², 85–90 °C, 6–10 menit"],
        out: [["cairan", "Cairan pres (minyak + air + padatan) → klarifikasi"], ["ampas", "Ampas pres (serat + biji) → stasiun inti"]] },
      { id: "klarif", name: "Klarifikasi, pemurnian & pengeringan", glyph: "🫗",
        what: "Cairan pres diencerkan, disaring, lalu diendapkan di tangki klarifikasi: minyak yang ringan diambil dari atas, dimurnikan dengan sentrifus, lalu dikeringkan di pengering vakum. Lumpur (sludge) di bawah disentrifus lagi untuk mengambil sisa minyak; sisanya menjadi POME.",
        cond: ["±90 °C agar minyak encer", "Kadar air CPO ≤ 0,2–0,25%"],
        out: [["cpo", "CPO 20–23% TBS"], ["decanter-solid", "Solid decanter ±3,5% (bila memakai decanter)"], ["pome", "POME 0,6–1 m³ per ton TBS"]] },
      { id: "inti", name: "Stasiun inti (kernel)", glyph: "🥜",
        what: "Ampas pres dipecah (cake breaker conveyor), serat dipisah dari biji dengan hembusan udara (depericarper), biji dibersihkan (nut polishing drum), dipecah (ripple mill), lalu inti dipisah dari cangkang (winnowing, claybath/hidrosiklon) dan dikeringkan.",
        cond: ["Inti dikeringkan ke ±7% air"],
        out: [["fiber-frond", "Serat (mesokarp) 12–13% TBS"], ["pks-shell", "Cangkang 5–6% TBS"], ["pk", "Inti sawit 4–6% TBS → pabrik minyak inti (KCP)"]] },
      { id: "boiler", name: "Boiler & pembangkit listrik", glyph: "🔥",
        what: "Serat dan cangkang dibakar di boiler. Uapnya memutar turbin (listrik) dan dipakai untuk sterilisasi, digester, dan klarifikasi. PKS umumnya swasembada energi.",
        out: [["bunch-ash", "Abu boiler ±2,5%"]] },
      { id: "ipal", name: "Pengolahan limbah cair (POME)", glyph: "🌊",
        what: "POME mengalir ke fat pit (minyak dikutip), kolam pendingin, kolam anaerobik (menghasilkan biogas), kolam aerobik, lalu dipakai untuk aplikasi lahan atau dibuang sesuai baku mutu.",
        out: [["pome-oil", "POME oil, dikutip di fat pit/kolam"], ["hapor", "HAPOR, minyak residu ALB tinggi"], ["biogas", "Biogas ±20 m³ per ton TBS"]] }
    ],

    /* neraca padatan per 100 kg TBS (nilai tengah) */
    mass: [
      ["cpo", "CPO", 21.5, "utama"],
      ["pk", "Inti sawit", 5, "utama"],
      ["efb", "Tandan kosong", 21.5, "samping"],
      ["fiber-frond", "Serat", 12.5, "samping"],
      ["pks-shell", "Cangkang", 5.5, "samping"],
      ["decanter-solid", "Solid decanter", 3.5, "residu"],
      [null, "Air (menguap / menjadi POME)", 30.5, "antara"]
    ],

    /* mutu CPO Indonesia: rata-rata 205 sampel (Hasibuan 2012, dikutip Hasanudin 2026) */
    quality: [
      ["Asam lemak bebas (ALB)", "3,94%", "maks. 5%", "SNI 01-2901-2006", "ok"],
      ["Kadar air", "0,02%", "maks. 0,25%", "SNI 01-2901-2006", "ok"],
      ["Kadar kotoran", "0,02%", "maks. 0,25%", "SNI 01-2901-2006", "ok"],
      ["Karoten", "420 ppm", "500 ppm", "Codex Stan 210-1999", "low"],
      ["DOBI", "1,83", "2,3", "PORAM", "low"]
    ],

    /* karakteristik POME (mg/L): [parameter, A (Ahmad dkk. 2003; Ma dkk. 1993), B (Kan dkk. 2024)] */
    pome: [
      ["pH", "4,7", "–"], ["Minyak & lemak (oil & grease)", "4.000", "5.000–20.000"], ["BOD", "25.000", "–"],
      ["COD", "50.000", "–"], ["Total padatan", "40.500", "30.000–40.000"], ["Padatan tersuspensi", "18.000", "–"], ["Total nitrogen", "750", "–"]
    ],
    pomeUse: ["Minyak (POME oil)", "Biogas", "Bio-CNG", "Hidrogen", "Listrik", "Bahan bakar boiler", "Pupuk cair"],

    /* minyak residu vs CPO (Hasanudin 2026, Tabel 1): CP = cooling pond, AP = anaerobic pond */
    residue: [
      ["Asam lemak bebas, ALB (%)", "63,16", "51,3", "2–5"],
      ["Kadar air (%)", "7,69", "16,18", "0,15–3,0"],
      ["Angka asam (mg KOH/g)", "138,34", "112,86", "–"],
      ["Angka penyabunan (mg KOH/g)", "138,34", "127,9", "190–209"],
      ["Angka iodium (g I₂/100 g)", "34,10", "30,30", "50–55"],
      ["Karoten (ppm)", "130,0", "57,40", "500–600"],
      ["Angka anisidin (AnV)", "2,20", "1,10", "2–6"],
      ["Bilangan peroksida (meq O₂/kg)", "2,02", "2,72", "1,5–5,0"],
      ["TOTOX (2·PV + AnV)", "6,24", "6,52", "–"]
    ]
  };

  /* ---------- produk baru ---------- */
  const add = (id, o) => { if (!D.items[id]) D.items[id] = o; };
  add("decanter-solid", {
    name: "Solid Decanter (Lumpur Padat Decanter)", alias: "Decanter cake · decanter solid", cat: "residu", cluster: "biomassa", short: "Solid decanter",
    analogy: "Seperti ampas kopi yang mengendap di dasar saringan: padat, basah, dan masih sedikit berminyak.",
    what: "Padatan basah yang dipisahkan decanter dari lumpur (sludge) stasiun klarifikasi. Berisi serat halus, sisa sel buah, mineral, dan sedikit minyak (±10–12% berat kering). Jumlahnya ±3,5% TBS bila PKS memakai decanter.",
    use: "Pupuk/kompos (dicampur tankos), pakan ternak, media budidaya maggot BSF, bahan bakar campuran.",
    proc: "pks",
    hs: "ex 2306.90", hsNote: "Residu PADAT hasil ekstraksi minyak nabati (bukan dari inti sawit, sehingga bukan 2306.60) → subpos 'lainnya'. BTKI 2022: 2306.90.10 khusus lembaga jagung, jadi residu ini 2306.90.90. Bila diolah menjadi kompos/pupuk → Bab 31.",
    basis: "KUMHS 1 & 6: pos 23.06 (bungkil & residu padat lain hasil ekstraksi lemak/minyak nabati).", conf: "sedang",
    perm: "belum dicek", cmp: "na", dk: [], dc: ["2306.90"]
  });
  add("ha-palm-oil", {
    name: "Minyak Sawit Asam Tinggi (HA-Palm Oil / klaim 'brondolan')", alias: "High Acid Palm Oil · minyak brondolan", cat: "residu", cluster: "hulu", short: "HA-Palm Oil",
    analogy: "Seperti santan dari kelapa yang sudah terlalu lama dibiarkan: masih santan, tetapi sudah asam.",
    what: "Minyak sawit mutu rendah yang diklaim berasal dari brondolan (buah lepas) atau buah yang terlambat diolah, sehingga ALB-nya sangat tinggi. Menurut Hasanudin (2026), ALB dan kadar kotorannya bisa sama dengan POME oil/HAPOR, sehingga asal-usulnya sulit dibuktikan hanya dari hasil uji.",
    use: "Bahan baku biodiesel via esterifikasi, HVO/SAF, oleokimia teknis.",
    proc: "pks",
    hs: "1511.10.00 / 3823.19.90", hsNote: "Gliserida masih dominan → tetap minyak sawit kasar 1511.10.00; ALB dominan → asam lemak industri/acid oil 3823.19.90. Penentu: uji lab (komposisi), bukan nama dagangnya.",
    basis: "KUMHS 3(b) karakter utama; 3(c) bila seimbang.", conf: "uji",
    perm: "belum dicek", cmp: "na", dk: [], dc: ["1511.10.00", "3823.19.90"]
  });

  /* tautkan ke kamus HS */
  D.hsDict = D.hsDict || {};
  if (!D.hsDict["2306.90"]) D.hsDict["2306.90"] = { desc: "Lain-lain: bungkil dan residu padat lainnya hasil ekstraksi lemak/minyak nabati (selain yang disebut di subpos sebelumnya)", note: "Untuk residu padat dari daging buah sawit (mis. solid decanter). Bungkil inti sawit masuk 2306.60.", p: [], c: [] };
  const link = (code, id, cond) => { const e = D.hsDict[code]; if (!e) return; const k = cond ? "c" : "p"; e[k] = e[k] || []; if (!e[k].includes(id)) e[k].push(id); };
  link("2306.90", "decanter-solid", false);
  link("1511.10.00", "ha-palm-oil", true);
  link("3823.19.90", "ha-palm-oil", true);
  if (D.processes && D.processes.pks && !D.processes.pks.outs.includes("ha-palm-oil")) D.processes.pks.outs.push("ha-palm-oil");
  if (D.processes && D.processes.pks && !D.processes.pks.outs.includes("decanter-solid")) D.processes.pks.outs.push("decanter-solid");

  /* ---------- istilah baru (glosarium & popover) ---------- */
  const G = [
    { t: "Mesokarp, endokarp & kernel", a: "daging buah · cangkang · inti", c: "bahan", d: "Tiga lapisan buah sawit dari luar ke dalam: mesokarp (daging buah berserat, sumber CPO, berkadar minyak ±45–50% berat segar), endokarp (cangkang keras), dan kernel (inti, sumber minyak inti sawit/PKO). Gabungan cangkang + inti disebut biji (nut).", x: "Daging buah ±60–90% berat buah pada varietas tenera.", r: ["cpo", "pk", "pks-shell"] },
    { t: "Dura, Pisifera & Tenera", a: "varietas sawit", c: "bahan", d: "Tipe buah sawit menurut tebal cangkang. Dura bercangkang tebal, Pisifera hampir tanpa cangkang (bunga betinanya sering gugur sehingga jarang berbuah), Tenera adalah hasil silangan Dura × Pisifera dengan cangkang tipis dan daging buah tebal, tipe yang ditanam di hampir semua kebun modern karena minyaknya paling banyak.", r: ["tbs"] },
    { t: "Brondolan", a: "loose fruit · buah lepas", c: "bahan", d: "Buah sawit yang lepas dari tandan, baik jatuh sendiri saat matang maupun karena benturan saat panen/angkut. Brondolan harus dikutip karena berminyak tinggi, tetapi mudah memar sehingga ALB-nya cepat naik bila terlambat diolah.", r: ["tbs", "ha-palm-oil"] },
    { t: "OER", a: "Oil Extraction Rate · rendemen minyak", c: "mutu", d: "Persentase CPO yang dihasilkan terhadap berat TBS yang diolah. Ukuran kinerja utama PKS, tetapi tidak cukup sendirian: minyak juga hilang di serat, lumpur, tankos, dan air limbah (oil losses). Total minyak dalam buah = OER + kehilangan minyak.", x: "Umumnya ±19–23%, tergantung mutu buah dan kinerja pabrik.", r: ["cpo", "pks"] },
    { t: "KER", a: "Kernel Extraction Rate", c: "mutu", d: "Persentase inti sawit yang dihasilkan terhadap berat TBS yang diolah.", x: "Umumnya ±4–6%.", r: ["pk"] },
    { t: "Kehilangan minyak & efisiensi pabrik", a: "oil losses · milling efficiency", c: "mutu", d: "Kehilangan minyak = minyak yang ikut terbuang di serat pres, lumpur/solid decanter, tankos, dan air kondensat, dinyatakan sebagai % terhadap TBS. Efisiensi pabrik = OER ÷ (OER + kehilangan minyak). Pabrik ber-OER lebih tinggi belum tentu lebih efisien, bisa saja buahnya yang lebih baik.", x: "Contoh (Hong Wai Onn): OER 22% + losses 2,0% → efisiensi 91,7%; OER 20% + losses 1,3% → 93,9% (lebih efisien).", r: ["pks"] },
    { t: "Neraca massa", a: "material balance", c: "proses", d: "Perhitungan semua bahan yang masuk dan keluar dari suatu proses berdasarkan hukum kekekalan massa: yang masuk = yang keluar + yang tertahan (± yang bereaksi). Dipakai untuk mengecek rendemen, kehilangan, dan, dalam identifikasi barang, untuk menguji apakah jumlah suatu produk samping masuk akal.", r: ["pks", "pome-oil"] },
    { t: "Thresher", a: "perontok · drum perontok", c: "proses", d: "Drum berputar mendatar di PKS yang mengangkat dan menjatuhkan tandan rebus berulang kali sehingga buah lepas dari tandan. Keluarannya: buah (ke digester) dan tandan kosong.", r: ["efb", "pks"] },
    { t: "Digester", a: "pelumat", c: "proses", d: "Tangki tegak berpemanas uap dengan lengan pengaduk. Buah sawit dilumatkan pada ±85–95 °C agar daging buah lepas dari biji dan sel-sel minyak pecah sebelum dipres.", r: ["pks"] },
    { t: "Screw press", a: "pengempa ulir · pres ulir", c: "proses", d: "Mesin peras berulir (tunggal atau ganda) yang menekan hasil digester (±50 kg/cm²) untuk mengeluarkan cairan berminyak. Sisanya adalah ampas pres (press cake) berupa serat dan biji.", r: ["pks"] },
    { t: "Kondensat rebusan", a: "sterilizer condensate", c: "lingkungan", d: "Air hasil pengembunan uap di bejana sterilisasi. Membawa sebagian minyak yang mencair dari buah sehingga menjadi salah satu sumber POME dan POME oil.", r: ["pome-oil"] },
    { t: "Sludge & decanter", a: "lumpur minyak · sludge separator", c: "proses", d: "Sludge = lapisan bawah tangki klarifikasi berisi air, padatan halus, dan sisa minyak. Sludge disentrifus (sludge separator) atau dipisah dengan decanter (sentrifus ulir) untuk memulihkan minyak. Decanter menghasilkan tiga aliran: minyak, air (ke POME), dan padatan (solid decanter).", r: ["decanter-solid", "pks"] },
    { t: "Depericarper", a: "pemisah serat–biji", c: "proses", d: "Kolom hembusan udara (pneumatik) di stasiun inti PKS: serat yang ringan terbawa udara ke boiler, biji yang berat jatuh ke bawah.", r: ["fiber-frond", "pks"] },
    { t: "Ripple mill", a: "pemecah biji", c: "proses", d: "Mesin pemecah biji sawit dengan rotor bergerigi; cangkang pecah dan inti keluar. Campuran inti + cangkang lalu dipisahkan.", r: ["pk", "pks-shell"] },
    { t: "Claybath & hidrosiklon", a: "pemisahan basah inti–cangkang", c: "proses", d: "Cara memisahkan inti dari cangkang berdasarkan beda massa jenis: claybath memakai larutan lempung (inti mengapung, cangkang tenggelam); hidrosiklon memakai pusaran air. Biasanya didahului winnowing (hembusan udara).", r: ["pk", "pks-shell"] },
    { t: "KCP", a: "Kernel Crushing Plant · pabrik minyak inti", c: "proses", d: "Pabrik yang mengepres inti sawit menjadi minyak inti sawit mentah (CPKO) dan bungkil inti sawit (PKE). Bisa berdiri di samping PKS atau terpisah.", r: ["cpko", "pke", "kernel"] },
    { t: "Fat pit", a: "bak penangkap minyak", c: "lingkungan", d: "Bak pertama pengolahan POME tempat minyak yang mengapung dikutip kembali. Minyak yang terkumpul di sini dan di kolam-kolam berikutnya dijual sebagai POME oil / HAPOR.", r: ["pome-oil", "hapor"] },
    { t: "Sistem kolam POME", a: "kolam pendingin · anaerobik · aerobik", c: "lingkungan", d: "Rangkaian kolam pengolahan limbah cair PKS: kolam pendingin (menurunkan suhu), kolam anaerobik (bakteri tanpa oksigen mengurai bahan organik → biogas metana), lalu kolam aerobik/fakultatif sebelum dibuang atau dipakai untuk aplikasi lahan. Kolam anaerobik yang ditutup bisa menangkap biogas.", r: ["biogas", "pome"] },
    { t: "Aplikasi lahan", a: "land application", c: "lingkungan", d: "Pemanfaatan POME yang sudah diolah sebagai air irigasi/pupuk di kebun sawit, dengan batas BOD tertentu sesuai izin lingkungan.", r: [] },
    { t: "Minyak & lemak", a: "oil and grease · O&G", c: "mutu", d: "Parameter air limbah: semua zat yang larut dalam pelarut organik (minyak, lemak, asam lemak). Pada POME mentah ±4.000–20.000 mg/L (0,4–2%), meski kebanyakan data berada di ±0,4–1%. Dipakai juga untuk memperkirakan potensi POME oil.", r: ["pome-oil"] },
    { t: "Solid decanter", a: "decanter cake", c: "bahan", d: "Padatan basah keluaran decanter di stasiun klarifikasi PKS: serat halus, sisa sel buah, mineral, dan sedikit minyak. ±3,5% TBS.", r: ["decanter-solid"] },
    { t: "HAPOR", a: "High Acid Palm Oil Residue · PAO", c: "bahan", d: "Minyak residu ALB sangat tinggi (sering > 50%) yang dikutip dari kolam limbah PKS pada tahap lanjut. Dulu sering disebut palm acid oil (PAO). Kode HS-nya ditentukan komposisi: ALB dominan → 3823.19.90; gliserida dominan → 1511.10.00.", r: ["hapor", "pome-oil"] },
    { t: "EFB oil", a: "minyak tandan kosong", c: "bahan", d: "Minyak residu yang diperoleh dari tandan kosong, terutama karena sebagian minyak terserap tandan saat sterilisasi. ALB > 10% dan kotoran tinggi.", r: ["efb-oil"] },
    { t: "Bio-CNG", a: "biometana terkompresi", c: "energi", d: "Biogas yang dimurnikan (CO₂ & H₂S dibuang) hingga kadar metana tinggi lalu dikompresi seperti gas alam (CNG), sehingga bisa diangkut dalam tabung atau dipakai sebagai bahan bakar kendaraan/industri.", r: ["biogas"] },
    { t: "Faktor alokasi emisi", a: "allocation factor GRK", c: "lingkungan", d: "Cara membagi emisi gas rumah kaca suatu proses ke produk-produknya. Pada industri sawit, emisi umumnya dialokasikan hanya ke CPO dan PKO, sehingga residu (POME oil, HAPOR, EFB oil) dapat dianggap ber-emisi nol, salah satu alasan minyak residu dicari untuk bahan bakar terbarukan.", r: ["pome-oil", "hapor"] },
    { t: "Bab, Pos, Subpos & Pos tarif", a: "tingkat kode HS", c: "hs", d: "Tingkatan kode HS: Bab (2 digit, mis. 15), Pos (4 digit, mis. 15.11), Subpos (6 digit, mis. 1511.10). Ketiganya sama di seluruh dunia. Tingkat keempat, Pos tarif (8 digit, mis. 1511.10.00), ditambahkan ASEAN (AHTN) dan dipakai di BTKI Indonesia.", x: "15 → 15.11 → 1511.10 → 1511.10.00 = minyak sawit kasar.", r: ["cpo"] },
    { t: "Rendemen", a: "yield", c: "mutu", d: "Perbandingan jumlah produk yang dihasilkan terhadap jumlah bahan baku, biasanya dalam persen berat.", x: "Rendemen CPO ±20–23% TBS; rendemen RBDPO dari CPO ±93–95%.", r: ["cpo"] }
  ];
  const have = new Set((D.glos || []).map((g) => g.t.toLowerCase()));
  D.glos = (D.glos || []).concat(G.filter((g) => !have.has(g.t.toLowerCase())));

  /* ikon emoji klaster tidak dipakai di tampilan baru */
  Object.values(D.clusters || {}).forEach((c) => { c.icon = ""; });

  /* ---------- sumber tambahan ---------- */
  D.sources = (D.sources || []).concat([
    ["Hasanudin, U. (2026). Identifikasi By-product dalam Klasifikasi Produk Turunan Kelapa Sawit. Materi Pelatihan Karakterisasi Produk Sawit & Kakao, Surabaya, 4–6 Agustus 2026", ""],
    ["Hong Wai Onn. A Chemical Engineer in the Palm Oil Milling Industry, Bab 5 (proses PKS), 10 (neraca massa & OER), 26 (waste to wealth), 30 (enzim)", ""],
    ["Hasibuan (2012): mutu CPO Indonesia (rata-rata 205 sampel), dikutip dalam Hasanudin (2026)", ""],
    ["Hambali dkk. (2019): pengolahan & pemurnian minyak sawit, dikutip dalam Hasanudin (2026)", ""]
  ]);
})();
